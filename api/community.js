'use strict';
/* API Serverless sécurisée des photos communautaires de Caddie (/api/community).
   - Aucune clé secrète exposée côté client (utilise SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY côté serveur).
   - Les photos en attente restent strictement privées (bucket privé `community-pending`).
   - Validation binaire des fichiers + suppression serveur EXIF/GPS/XMP + anti-spam / rate-limiting IP.
   - Retrait sans compte via jeton personnel haché en SHA-256 (`removal_token_hash`).
   - Modération protégée par `CADDIE_ADMIN_TOKEN` (comparaison en temps constant + anti-brute-force).
   - Repli local automatique sur disque (`.local-data/community`) uniquement en développement local. */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { INGREDIENTS } = require('../lib/catalogue.js');
const { computeRecipeSignature } = require('../lib/recipe_sig.js');
const { inspectAndSanitizeImage } = require('../lib/image_sanitize.js');

const UPLOAD_WINDOW_MS = 15 * 60 * 1000;
const UPLOAD_MAX_PER_WINDOW = 4;
const ADMIN_FAIL_WINDOW_MS = 10 * 60 * 1000;
const ADMIN_MAX_FAILS = 6;

const uploadHits = new Map();
const adminFails = new Map();

function getClientIpHash(req) {
  const h = (req && req.headers) || {};
  const rawIp = String(h['x-forwarded-for'] || h['x-real-ip'] || (req.socket && req.socket.remoteAddress) || '0.0.0.0')
    .split(',')[0]
    .trim();
  const salt = (process.env.CADDIE_ADMIN_TOKEN || process.env.SUPABASE_SERVICE_ROLE_KEY || 'caddie-community-salt').slice(0, 32);
  return crypto.createHmac('sha256', salt).update(rawIp).digest('hex').slice(0, 32);
}

function checkRateLimit(map, key, windowMs, maxCount) {
  const now = Date.now();
  const arr = (map.get(key) || []).filter(ts => now - ts < windowMs);
  if (arr.length >= maxCount) {
    map.set(key, arr);
    return false;
  }
  arr.push(now);
  map.set(key, arr);
  if (map.size > 500) {
    for (const [k, v] of map.entries()) {
      if (!v.length || now - v[v.length - 1] >= windowMs) map.delete(k);
    }
  }
  return true;
}

function sha256Hex(str) {
  return crypto.createHash('sha256').update(String(str || ''), 'utf8').digest('hex');
}

function verifyAdminToken(req) {
  const expected = (process.env.CADDIE_ADMIN_TOKEN || '').trim();
  if (!expected || expected.length < 8) return { ok: false, configured: false };

  const ipKey = getClientIpHash(req);
  const now = Date.now();
  const fails = (adminFails.get(ipKey) || []).filter(ts => now - ts < ADMIN_FAIL_WINDOW_MS);
  if (fails.length >= ADMIN_MAX_FAILS) return { ok: false, configured: true, locked: true };

  const auth = String((req.headers && req.headers.authorization) || '').trim();
  const provided = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!provided) return { ok: false, configured: true };

  const a = Buffer.from(sha256Hex(provided), 'hex');
  const b = Buffer.from(sha256Hex(expected), 'hex');
  const valid = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!valid) {
    fails.push(now);
    adminFails.set(ipKey, fails);
    return { ok: false, configured: true };
  }
  return { ok: true, configured: true };
}

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !key) return null;
  return { url, key };
}

function isLocalDevMode() {
  return !process.env.VERCEL && process.env.CADDIE_LOCAL_DEV === '1';
}

function getLocalStoreDir() {
  const dir = path.join(process.cwd(), '.local-data', 'community');
  fs.mkdirSync(path.join(dir, 'pending'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'approved'), { recursive: true });
  return dir;
}

function readLocalDb() {
  const dbPath = path.join(getLocalStoreDir(), 'db.json');
  if (!fs.existsSync(dbPath)) return [];
  try { return JSON.parse(fs.readFileSync(dbPath, 'utf8')) || []; } catch (_) { return []; }
}

function writeLocalDb(rows) {
  const dbPath = path.join(getLocalStoreDir(), 'db.json');
  fs.writeFileSync(dbPath, JSON.stringify(rows, null, 2), 'utf8');
}

async function sbFetch(sb, endpoint, opts = {}) {
  const headers = Object.assign({
    apikey: sb.key,
    Authorization: `Bearer ${sb.key}`
  }, opts.headers || {});
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs || 15000);
  try {
    return await fetch(`${sb.url}${endpoint}`, {
      method: opts.method || 'GET',
      headers,
      body: opts.body,
      signal: ctrl.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

function toPublicPhotoDto(row) {
  return {
    id: row.id,
    imageUrl: row.public_url || row.publicUrl || '',
    recipeSig: row.recipe_sig || row.recipeSig || '',
    builtinId: row.builtin_id || row.builtinId || '',
    culinaryKey: row.culinary_key || row.culinaryKey || '',
    courseBucket: row.course_bucket || row.courseBucket || 'semaine',
    diet: row.diet || 'vegetarien',
    base: row.base_bucket || row.base || 'autre',
    primaryFamily: row.primary_family || row.primaryFamily || 'vegetal',
    coreIds: Array.isArray(row.core_ids) ? row.core_ids : (row.coreIds || []),
    recipeSnapshot: row.recipe_snapshot || row.recipeSnapshot || {},
    status: 'approved',
    isPrimary: Boolean(row.is_primary !== undefined ? row.is_primary : row.isPrimary),
    approvedAt: row.approved_at || row.approvedAt || row.created_at || ''
  };
}

function sanitizeRecipePayload(rawRecipe) {
  if (!rawRecipe || typeof rawRecipe !== 'object') return null;
  const rawIng = (rawRecipe.i && typeof rawRecipe.i === 'object') ? rawRecipe.i : {};
  const cleanIng = {};
  for (const [k, q] of Object.entries(rawIng)) {
    const id = String(k || '').trim();
    const qty = Number(q);
    if (INGREDIENTS[id] && Number.isFinite(qty) && qty > 0 && qty <= 2000) {
      cleanIng[id] = Math.round(qty * 100) / 100;
    }
  }
  const ingKeys = Object.keys(cleanIng);
  if (!ingKeys.length || ingKeys.length > 24) return null;

  const diet = ['viande', 'poisson', 'vegetarien'].includes(rawRecipe.d) ? rawRecipe.d : 'vegetarien';
  const base = ['pates', 'riz', 'pdt', 'autre'].includes(rawRecipe.b) ? rawRecipe.b : 'autre';
  const course = ['entree', 'plat', 'dessert'].includes(rawRecipe.course) ? rawRecipe.course : '';
  const cleanId = String(rawRecipe.id || '').replace(/[^a-z0-9-]/gi, '').slice(0, 40);
  const ai = Boolean(rawRecipe.ai);

  const normalized = {
    id: cleanId,
    ai,
    n: String(rawRecipe.n || '').replace(/[<>]/g, '').trim().slice(0, 100),
    frName: String(rawRecipe.frName || rawRecipe.n || '').replace(/[<>]/g, '').trim().slice(0, 100),
    t: Math.min(240, Math.max(5, Math.round(Number(rawRecipe.t) || 30))),
    p: Math.min(180, Math.max(0, Math.round(Number(rawRecipe.p) || 10))),
    d: diet,
    b: base,
    course,
    i: cleanIng,
    s: (Array.isArray(rawRecipe.s) ? rawRecipe.s : [])
      .map(st => String(st || '').replace(/[<>]/g, '').trim().slice(0, 420))
      .filter(st => st.length >= 4)
      .slice(0, 10),
    tip: String(rawRecipe.tip || '').replace(/[<>]/g, '').trim().slice(0, 260)
  };
  if (!normalized.n) return null;
  const sigObj = computeRecipeSignature(normalized);
  if (!sigObj) return null;
  return { normalized, sigObj };
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > 3200000) {
        reject(new Error('payload_too_large'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('invalid_json'));
      }
    });
    req.on('error', reject);
  });
}

module.exports = async function handler(req, res) {
  const sb = getSupabaseConfig();
  const localDev = !sb && isLocalDevMode();
  const q = (req && req.query) || {};
  const action = String(q.action || '').trim();

  /* ---------- 1. GET : Galerie publique ou Images/Liste de modération ---------- */
  if (req.method === 'GET') {
    if (action === 'public_image' && localDev) {
      const file = path.basename(String(q.file || ''));
      const full = path.join(getLocalStoreDir(), 'approved', file);
      if (!file || !fs.existsSync(full)) return res.status(404).end();
      const ext = path.extname(file).toLowerCase();
      res.setHeader('Content-Type', ext === '.png' ? 'image/png' : ext === '.jpg' ? 'image/jpeg' : 'image/webp');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.status(200).send(fs.readFileSync(full));
    }

    if (action === 'admin_list') {
      res.setHeader('Cache-Control', 'private, no-store');
      const auth = verifyAdminToken(req);
      if (!auth.configured) return res.status(503).json({ ok: false, error: 'admin_not_configured' });
      if (auth.locked) return res.status(429).json({ ok: false, error: 'too_many_attempts' });
      if (!auth.ok) return res.status(401).json({ ok: false, error: 'unauthorized' });

      const statusFilter = ['pending', 'approved', 'rejected'].includes(q.status) ? q.status : 'pending';
      if (sb) {
        const r = await sbFetch(sb, `/rest/v1/community_photos?status=eq.${statusFilter}&order=created_at.desc&limit=80&select=id,recipe_sig,builtin_id,culinary_key,course_bucket,diet,base_bucket,primary_family,core_ids,recipe_snapshot,public_url,mime_type,width,height,status,is_primary,consent_version,consent_at,moderation_note,created_at,approved_at`);
        const rows = r.ok ? await r.json() : [];
        return res.status(200).json({ ok: true, items: rows });
      }
      if (localDev) {
        const rows = readLocalDb().filter(x => x.status === statusFilter).map(x => {
          const copy = Object.assign({}, x);
          delete copy.removal_token_hash;
          delete copy.ip_hash;
          return copy;
        });
        return res.status(200).json({ ok: true, items: rows });
      }
      return res.status(200).json({ ok: true, configured: false, items: [] });
    }

    if (action === 'admin_image') {
      res.setHeader('Cache-Control', 'private, no-store');
      const auth = verifyAdminToken(req);
      if (!auth.ok) return res.status(401).end();
      const id = String(q.id || '').replace(/[^a-f0-9-]/gi, '');
      if (!id) return res.status(400).end();

      if (sb) {
        const metaRes = await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(id)}&select=storage_bucket,storage_path,mime_type&limit=1`);
        const arr = metaRes.ok ? await metaRes.json() : [];
        if (!arr.length) return res.status(404).end();
        const row = arr[0];
        const imgRes = await sbFetch(sb, `/storage/v1/object/${encodeURIComponent(row.storage_bucket)}/${row.storage_path}`);
        if (!imgRes.ok) return res.status(404).end();
        const buf = Buffer.from(await imgRes.arrayBuffer());
        res.setHeader('Content-Type', row.mime_type || 'image/webp');
        return res.status(200).send(buf);
      }
      if (localDev) {
        const row = readLocalDb().find(x => x.id === id);
        if (!row) return res.status(404).end();
        const folder = row.storage_bucket === 'community-approved' ? 'approved' : 'pending';
        const full = path.join(getLocalStoreDir(), folder, path.basename(row.storage_path));
        if (!fs.existsSync(full)) return res.status(404).end();
        res.setHeader('Content-Type', row.mime_type || 'image/webp');
        return res.status(200).send(fs.readFileSync(full));
      }
      return res.status(404).end();
    }

    // Galerie publique : UNIQUEMENT les contributions explicitement approuvées (`status = 'approved'`)
    res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=60, stale-while-revalidate=300');
    if (sb) {
      try {
        const r = await sbFetch(sb, '/rest/v1/community_photos?status=eq.approved&order=is_primary.desc,approved_at.desc&limit=120&select=id,recipe_sig,builtin_id,culinary_key,course_bucket,diet,base_bucket,primary_family,core_ids,recipe_snapshot,public_url,is_primary,approved_at,created_at');
        if (!r.ok) return res.status(200).json({ ok: true, configured: true, photos: [] });
        const rows = await r.json();
        return res.status(200).json({ ok: true, configured: true, photos: (rows || []).map(toPublicPhotoDto).filter(p => p.imageUrl) });
      } catch (_) {
        return res.status(200).json({ ok: true, configured: true, photos: [] });
      }
    }
    if (localDev) {
      const rows = readLocalDb()
        .filter(x => x.status === 'approved')
        .sort((a, b) => (Number(b.is_primary) - Number(a.is_primary)) || String(b.approved_at || '').localeCompare(String(a.approved_at || '')));
      return res.status(200).json({ ok: true, configured: true, photos: rows.map(toPublicPhotoDto) });
    }
    return res.status(200).json({ ok: true, configured: false, photos: [] });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  res.setHeader('Cache-Control', 'private, no-store');
  let body = {};
  try {
    body = await readJsonBody(req);
  } catch (e) {
    return res.status(400).json({ ok: false, error: e.message || 'bad_request' });
  }

  const postAction = String(body.action || 'submit').trim();

  /* ---------- 2. POST submit : Envoi sécurisé d'une photo (statut 'pending' privé) ---------- */
  if (postAction === 'submit') {
    if (body.website_hp) return res.status(200).json({ ok: true }); // Honeypot anti-bot silencieux
    if (body.consentAccepted !== true || body.culinaryOnlyAccepted !== true) {
      return res.status(400).json({ ok: false, error: 'consent_required' });
    }

    const ipHash = getClientIpHash(req);
    if (!checkRateLimit(uploadHits, ipHash, UPLOAD_WINDOW_MS, UPLOAD_MAX_PER_WINDOW)) {
      return res.status(429).json({ ok: false, error: 'rate_limited' });
    }

    const parsedRecipe = sanitizeRecipePayload(body.recipe);
    if (!parsedRecipe) {
      return res.status(400).json({ ok: false, error: 'invalid_recipe' });
    }

    const rawB64 = String(body.imageBase64 || '').replace(/^data:image\/[a-z+]+;base64,/i, '').trim();
    if (!rawB64 || rawB64.length < 1200 || rawB64.length > 2600000) {
      return res.status(400).json({ ok: false, error: 'invalid_image_size' });
    }

    let imgBuf = null;
    try { imgBuf = Buffer.from(rawB64, 'base64'); } catch (_) {
      return res.status(400).json({ ok: false, error: 'invalid_base64' });
    }

    const cleanImg = inspectAndSanitizeImage(imgBuf);
    if (!cleanImg.ok) {
      return res.status(400).json({ ok: false, error: cleanImg.reason || 'invalid_image' });
    }

    if (!sb && !localDev) {
      return res.status(503).json({ ok: false, error: 'storage_not_configured' });
    }

    const id = crypto.randomUUID();
    const removalToken = crypto.randomBytes(20).toString('hex');
    const removalTokenHash = sha256Hex(removalToken);
    const fileName = `${id}.${cleanImg.ext}`;
    const nowIso = new Date().toISOString();
    const { normalized, sigObj } = parsedRecipe;

    const record = {
      id,
      recipe_sig: sigObj.sig,
      builtin_id: sigObj.builtinId,
      culinary_key: sigObj.culinaryKey,
      course_bucket: sigObj.courseBucket,
      diet: sigObj.diet,
      base_bucket: sigObj.base,
      primary_family: sigObj.primaryFamily,
      core_ids: sigObj.coreIds,
      recipe_snapshot: normalized,
      storage_bucket: 'community-pending',
      storage_path: fileName,
      public_url: '',
      mime_type: cleanImg.mime,
      width: cleanImg.width,
      height: cleanImg.height,
      status: 'pending',
      is_primary: false,
      consent_accepted: true,
      consent_version: 'v1-2026',
      consent_at: nowIso,
      removal_token_hash: removalTokenHash,
      ip_hash: ipHash,
      moderation_note: '',
      created_at: nowIso,
      approved_at: null
    };

    if (sb) {
      const upRes = await sbFetch(sb, `/storage/v1/object/community-pending/${fileName}`, {
        method: 'POST',
        headers: { 'Content-Type': cleanImg.mime, 'x-upsert': 'false' },
        body: cleanImg.cleanBuffer
      });
      if (!upRes.ok) {
        return res.status(502).json({ ok: false, error: 'storage_upload_failed' });
      }
      const dbRes = await sbFetch(sb, '/rest/v1/community_photos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(record)
      });
      if (!dbRes.ok) {
        await sbFetch(sb, `/storage/v1/object/community-pending/${fileName}`, { method: 'DELETE' }).catch(() => {});
        return res.status(502).json({ ok: false, error: 'db_insert_failed' });
      }
    } else if (localDev) {
      fs.writeFileSync(path.join(getLocalStoreDir(), 'pending', fileName), cleanImg.cleanBuffer);
      const rows = readLocalDb();
      rows.unshift(record);
      writeLocalDb(rows);
    }

    return res.status(200).json({
      ok: true,
      id,
      status: 'pending',
      removalToken,
      submittedAt: nowIso
    });
  }

  /* ---------- 3. POST withdraw : Demande de retrait immédiat sans compte ---------- */
  if (postAction === 'withdraw') {
    const rawToken = String(body.removalToken || '').trim().toLowerCase();
    const id = String(body.id || '').replace(/[^a-f0-9-]/gi, '');
    if (!/^[a-f0-9]{32,64}$/.test(rawToken)) {
      return res.status(400).json({ ok: false, error: 'invalid_token' });
    }
    const tokenHash = sha256Hex(rawToken);

    if (sb) {
      const filter = id ? `id=eq.${encodeURIComponent(id)}&removal_token_hash=eq.${tokenHash}` : `removal_token_hash=eq.${tokenHash}`;
      const r = await sbFetch(sb, `/rest/v1/community_photos?${filter}&select=id,storage_bucket,storage_path&limit=1`);
      const arr = r.ok ? await r.json() : [];
      if (!arr.length) return res.status(404).json({ ok: false, error: 'not_found' });
      const row = arr[0];
      await sbFetch(sb, `/storage/v1/object/${encodeURIComponent(row.storage_bucket)}/${row.storage_path}`, { method: 'DELETE' }).catch(() => {});
      await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(row.id)}`, { method: 'DELETE' });
      return res.status(200).json({ ok: true, withdrawnId: row.id });
    }
    if (localDev) {
      const rows = readLocalDb();
      const idx = rows.findIndex(x => x.removal_token_hash === tokenHash && (!id || x.id === id));
      if (idx === -1) return res.status(404).json({ ok: false, error: 'not_found' });
      const row = rows[idx];
      const folder = row.storage_bucket === 'community-approved' ? 'approved' : 'pending';
      try { fs.unlinkSync(path.join(getLocalStoreDir(), folder, path.basename(row.storage_path))); } catch (_) {}
      rows.splice(idx, 1);
      writeLocalDb(rows);
      return res.status(200).json({ ok: true, withdrawnId: row.id });
    }
    return res.status(503).json({ ok: false, error: 'storage_not_configured' });
  }

  /* ---------- 4. POST moderate : Approbation / Refus / Retrait / Photo principale ---------- */
  if (postAction === 'moderate') {
    const auth = verifyAdminToken(req);
    if (!auth.configured) return res.status(503).json({ ok: false, error: 'admin_not_configured' });
    if (auth.locked) return res.status(429).json({ ok: false, error: 'too_many_attempts' });
    if (!auth.ok) return res.status(401).json({ ok: false, error: 'unauthorized' });

    const id = String(body.id || '').replace(/[^a-f0-9-]/gi, '');
    const decision = String(body.decision || '').trim();
    const note = String(body.note || '').replace(/[<>]/g, '').trim().slice(0, 200);
    if (!id || !['approve', 'reject', 'unpublish', 'set_primary'].includes(decision)) {
      return res.status(400).json({ ok: false, error: 'invalid_decision' });
    }

    if (sb) {
      const r = await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(id)}&limit=1`);
      const arr = r.ok ? await r.json() : [];
      if (!arr.length) return res.status(404).json({ ok: false, error: 'not_found' });
      const row = arr[0];

      if (decision === 'approve') {
        let publicUrl = row.public_url;
        let bucket = row.storage_bucket;
        if (row.storage_bucket === 'community-pending') {
          const dl = await sbFetch(sb, `/storage/v1/object/community-pending/${row.storage_path}`);
          if (!dl.ok) return res.status(502).json({ ok: false, error: 'pending_blob_missing' });
          const buf = Buffer.from(await dl.arrayBuffer());
          const up = await sbFetch(sb, `/storage/v1/object/community-approved/${row.storage_path}`, {
            method: 'POST',
            headers: { 'Content-Type': row.mime_type || 'image/webp', 'x-upsert': 'true' },
            body: buf
          });
          if (!up.ok) return res.status(502).json({ ok: false, error: 'approve_copy_failed' });
          await sbFetch(sb, `/storage/v1/object/community-pending/${row.storage_path}`, { method: 'DELETE' }).catch(() => {});
          bucket = 'community-approved';
          publicUrl = `${sb.url}/storage/v1/object/public/community-approved/${row.storage_path}`;
        }
        await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: 'approved',
            storage_bucket: bucket,
            public_url: publicUrl,
            approved_at: new Date().toISOString(),
            is_primary: Boolean(body.makePrimary || row.is_primary),
            moderation_note: note
          })
        });
        return res.status(200).json({ ok: true, id, status: 'approved', publicUrl });
      }

      if (decision === 'set_primary') {
        const groupFilter = row.builtin_id ? `builtin_id=eq.${encodeURIComponent(row.builtin_id)}` : `culinary_key=eq.${encodeURIComponent(row.culinary_key)}`;
        await sbFetch(sb, `/rest/v1/community_photos?${groupFilter}&status=eq.approved`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ is_primary: false })
        });
        await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ is_primary: true })
        });
        return res.status(200).json({ ok: true, id, isPrimary: true });
      }

      // reject ou unpublish : retirer le fichier public et supprimer le fichier privé
      await sbFetch(sb, `/storage/v1/object/${encodeURIComponent(row.storage_bucket)}/${row.storage_path}`, { method: 'DELETE' }).catch(() => {});
      if (decision === 'unpublish') {
        await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
        return res.status(200).json({ ok: true, id, status: 'deleted' });
      }
      await sbFetch(sb, `/rest/v1/community_photos?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'rejected', public_url: '', is_primary: false, moderation_note: note })
      });
      return res.status(200).json({ ok: true, id, status: 'rejected' });
    }

    if (localDev) {
      const rows = readLocalDb();
      const idx = rows.findIndex(x => x.id === id);
      if (idx === -1) return res.status(404).json({ ok: false, error: 'not_found' });
      const row = rows[idx];
      const baseDir = getLocalStoreDir();

      if (decision === 'approve') {
        const src = path.join(baseDir, 'pending', path.basename(row.storage_path));
        const dst = path.join(baseDir, 'approved', path.basename(row.storage_path));
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dst);
          fs.unlinkSync(src);
        }
        row.status = 'approved';
        row.storage_bucket = 'community-approved';
        row.public_url = `/api/community?action=public_image&file=${encodeURIComponent(path.basename(row.storage_path))}`;
        row.approved_at = new Date().toISOString();
        row.moderation_note = note;
        if (body.makePrimary) row.is_primary = true;
        writeLocalDb(rows);
        return res.status(200).json({ ok: true, id, status: 'approved', publicUrl: row.public_url });
      }

      if (decision === 'set_primary') {
        rows.forEach(r => {
          if ((row.builtin_id && r.builtin_id === row.builtin_id) || (!row.builtin_id && r.culinary_key === row.culinary_key)) {
            r.is_primary = (r.id === id);
          }
        });
        writeLocalDb(rows);
        return res.status(200).json({ ok: true, id, isPrimary: true });
      }

      const folder = row.storage_bucket === 'community-approved' ? 'approved' : 'pending';
      try { fs.unlinkSync(path.join(baseDir, folder, path.basename(row.storage_path))); } catch (_) {}
      if (decision === 'unpublish') {
        rows.splice(idx, 1);
      } else {
        row.status = 'rejected';
        row.public_url = '';
        row.is_primary = false;
        row.moderation_note = note;
      }
      writeLocalDb(rows);
      return res.status(200).json({ ok: true, id, status: decision === 'unpublish' ? 'deleted' : 'rejected' });
    }
  }

  return res.status(400).json({ ok: false, error: 'unknown_action' });
};
