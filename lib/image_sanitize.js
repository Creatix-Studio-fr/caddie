'use strict';
/* Validation binaire stricte des images envoyées par les utilisateurs & suppression serveur
   de 100 % des métadonnées EXIF, GPS, XMP, IPTC et commentaires (zéro dépendance externe).
   Formats acceptés : WebP, JPEG, PNG uniquement. */

const MIN_BYTES = 1024;
const MAX_BYTES = 1850000; // ~1.8 Mo max après compression client
const MIN_DIM = 220;
const MAX_DIM = 2600;

function stripJpegExifAndComments(buf) {
  if (buf.length < 4 || buf[0] !== 0xFF || buf[1] !== 0xD8) {
    return { ok: false, reason: 'invalid_jpeg_soi' };
  }
  const chunks = [Buffer.from([0xFF, 0xD8])];
  let pos = 2;
  let width = 0, height = 0;

  while (pos < buf.length) {
    if (buf[pos] !== 0xFF) return { ok: false, reason: 'corrupt_jpeg_marker' };
    while (pos < buf.length && buf[pos] === 0xFF) pos++;
    if (pos >= buf.length) break;
    const marker = buf[pos++];

    if (marker === 0xD9) { // EOI
      chunks.push(Buffer.from([0xFF, 0xD9]));
      break;
    }
    if (marker === 0xD8 || (marker >= 0xD0 && marker <= 0xD7) || marker === 0x01) {
      chunks.push(Buffer.from([0xFF, marker]));
      continue;
    }
    if (pos + 2 > buf.length) return { ok: false, reason: 'truncated_jpeg_segment' };
    const segLen = buf.readUInt16BE(pos);
    if (segLen < 2 || pos + segLen > buf.length) return { ok: false, reason: 'invalid_jpeg_segment_len' };

    // Lecture des dimensions dans les marqueurs SOF0..SOF15 (hors DHT=0xC4, JPG=0xC8, DAC=0xCC)
    if (marker >= 0xC0 && marker <= 0xCF && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
      if (segLen >= 7) {
        height = buf.readUInt16BE(pos + 3);
        width = buf.readUInt16BE(pos + 5);
      }
    }

    // Supprimer APP1..APP15 (0xE1..0xEF : EXIF, GPS, XMP, IPTC, profils traceurs) et COM (0xFE)
    const isMetadataOrComment = (marker >= 0xE1 && marker <= 0xEF) || marker === 0xFE;
    if (!isMetadataOrComment) {
      chunks.push(Buffer.from([0xFF, marker]));
      chunks.push(buf.subarray(pos, pos + segLen));
    }
    pos += segLen;

    // Après SOS (0xDA), copier directement le flux entropique jusqu'à la fin
    if (marker === 0xDA) {
      chunks.push(buf.subarray(pos));
      break;
    }
  }

  if (!width || !height) return { ok: false, reason: 'missing_jpeg_dimensions' };
  return { ok: true, mime: 'image/jpeg', ext: 'jpg', width, height, cleanBuffer: Buffer.concat(chunks) };
}

function stripPngMetadata(buf) {
  const PNG_SIG = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    return { ok: false, reason: 'invalid_png_signature' };
  }
  const chunks = [PNG_SIG];
  let pos = 8;
  let width = 0, height = 0, sawIend = false;
  const DROP_TYPES = new Set(['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME', 'pHYs']);

  while (pos + 12 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (len > MAX_BYTES || pos + 12 + len > buf.length) return { ok: false, reason: 'corrupt_png_chunk' };

    if (type === 'IHDR' && len >= 8) {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
    }
    if (!DROP_TYPES.has(type)) {
      chunks.push(buf.subarray(pos, pos + 12 + len));
    }
    pos += 12 + len;
    if (type === 'IEND') { sawIend = true; break; }
  }

  if (!sawIend || !width || !height) return { ok: false, reason: 'incomplete_png' };
  return { ok: true, mime: 'image/png', ext: 'png', width, height, cleanBuffer: Buffer.concat(chunks) };
}

function stripWebpMetadata(buf) {
  if (buf.length < 20 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    return { ok: false, reason: 'invalid_webp_header' };
  }
  const keptChunks = [];
  let pos = 12;
  let width = 0, height = 0;

  while (pos + 8 <= buf.length) {
    const fourCC = buf.toString('ascii', pos, pos + 4);
    const chunkSize = buf.readUInt32LE(pos + 4);
    const paddedSize = chunkSize + (chunkSize & 1);
    if (chunkSize > MAX_BYTES || pos + 8 + chunkSize > buf.length) break;
    const payload = Buffer.from(buf.subarray(pos + 8, pos + 8 + chunkSize));

    if (fourCC === 'VP8X' && payload.length >= 10) {
      // Effacer les bits EXIF (0x08) et XMP (0x04) de l'en-tête étendu VP8X
      payload[0] = payload[0] & ~(0x08 | 0x04);
      width = 1 + (payload[4] | (payload[5] << 8) | (payload[6] << 16));
      height = 1 + (payload[7] | (payload[8] << 8) | (payload[9] << 16));
    } else if (fourCC === 'VP8 ' && payload.length >= 10 && !width) {
      if (payload[3] === 0x9D && payload[4] === 0x01 && payload[5] === 0x2A) {
        width = payload.readUInt16LE(6) & 0x3FFF;
        height = payload.readUInt16LE(8) & 0x3FFF;
      }
    } else if (fourCC === 'VP8L' && payload.length >= 5 && !width) {
      if (payload[0] === 0x2F) {
        const b1 = payload[1], b2 = payload[2], b3 = payload[3], b4 = payload[4];
        width = 1 + (((b2 & 0x3F) << 8) | b1);
        height = 1 + (((b4 & 0x0F) << 10) | (b3 << 2) | ((b2 & 0xC0) >> 6));
      }
    }

    // Supprimer intégralement les chunks EXIF et XMP
    if (fourCC !== 'EXIF' && fourCC !== 'XMP ') {
      const hdr = Buffer.alloc(8);
      hdr.write(fourCC, 0, 4, 'ascii');
      hdr.writeUInt32LE(payload.length, 4);
      keptChunks.push(hdr, payload);
      if (payload.length & 1) keptChunks.push(Buffer.from([0x00]));
    }
    pos += 8 + paddedSize;
  }

  if (!width || !height) return { ok: false, reason: 'missing_webp_dimensions' };
  const body = Buffer.concat(keptChunks);
  const riffHdr = Buffer.alloc(12);
  riffHdr.write('RIFF', 0, 4, 'ascii');
  riffHdr.writeUInt32LE(4 + body.length, 4);
  riffHdr.write('WEBP', 8, 4, 'ascii');
  return { ok: true, mime: 'image/webp', ext: 'webp', width, height, cleanBuffer: Buffer.concat([riffHdr, body]) };
}

function inspectAndSanitizeImage(inputBuffer) {
  if (!Buffer.isBuffer(inputBuffer) || inputBuffer.length < MIN_BYTES) {
    return { ok: false, reason: 'file_too_small' };
  }
  if (inputBuffer.length > MAX_BYTES) {
    return { ok: false, reason: 'file_too_large' };
  }

  let parsed = null;
  if (inputBuffer[0] === 0x52 && inputBuffer[1] === 0x49 && inputBuffer[2] === 0x46 && inputBuffer[3] === 0x46) {
    parsed = stripWebpMetadata(inputBuffer);
  } else if (inputBuffer[0] === 0xFF && inputBuffer[1] === 0xD8 && inputBuffer[2] === 0xFF) {
    parsed = stripJpegExifAndComments(inputBuffer);
  } else if (inputBuffer[0] === 0x89 && inputBuffer[1] === 0x50 && inputBuffer[2] === 0x4E && inputBuffer[3] === 0x47) {
    parsed = stripPngMetadata(inputBuffer);
  } else {
    return { ok: false, reason: 'unsupported_format' };
  }

  if (!parsed || !parsed.ok) return parsed || { ok: false, reason: 'corrupt_image' };
  if (parsed.width < MIN_DIM || parsed.height < MIN_DIM) {
    return { ok: false, reason: 'dimensions_too_small' };
  }
  if (parsed.width > MAX_DIM || parsed.height > MAX_DIM) {
    return { ok: false, reason: 'dimensions_too_large' };
  }
  const ratio = parsed.width / parsed.height;
  if (ratio < 0.38 || ratio > 2.65) {
    return { ok: false, reason: 'invalid_aspect_ratio' };
  }
  return parsed;
}

module.exports = { inspectAndSanitizeImage, MAX_BYTES, MIN_DIM, MAX_DIM };
