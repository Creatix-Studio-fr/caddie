'use strict';
/* Géocodage international léger (code postal ou ville -> coordonnées arrondies au pas de 0,15° ≈ 16 km).
   100 % gratuit, sans clé API, mis en cache 7 jours par le CDN Vercel.
   Sources : Geoplateforme IGN (FR) -> Zippopotam.us -> OpenStreetMap Nominatim (filtré par pays). */

const { getCountry } = require('../lib/countries.js');

const snap = v => Math.round(Math.round(v / 0.15) * 0.15 * 100) / 100;

/* Chefs-lieux des principales wilayas d'Algérie (codes 01-58 -> résolution instantanée des codes postaux 5 chiffres & grandes villes). */
const DZ_WILAYAS = {
  '01': { n: 'Adrar', lat: 27.87, lon: -0.29 }, '02': { n: 'Chlef', lat: 36.17, lon: 1.33 },
  '03': { n: 'Laghouat', lat: 33.80, lon: 2.87 }, '04': { n: 'Oum El Bouaghi', lat: 35.88, lon: 7.11 },
  '05': { n: 'Batna', lat: 35.56, lon: 6.17 }, '06': { n: 'Béjaïa', lat: 36.75, lon: 5.06 },
  '07': { n: 'Biskra', lat: 34.85, lon: 5.73 }, '08': { n: 'Béchar', lat: 31.62, lon: -2.22 },
  '09': { n: 'Blida', lat: 36.47, lon: 2.83 }, '10': { n: 'Bouira', lat: 36.37, lon: 3.90 },
  '11': { n: 'Tamanrasset', lat: 22.79, lon: 5.52 }, '12': { n: 'Tébessa', lat: 35.40, lon: 8.12 },
  '13': { n: 'Tlemcen', lat: 34.88, lon: -1.31 }, '14': { n: 'Tiaret', lat: 35.37, lon: 1.32 },
  '15': { n: 'Tizi Ouzou', lat: 36.71, lon: 4.05 }, '16': { n: 'Alger', lat: 36.75, lon: 3.06 },
  '17': { n: 'Djelfa', lat: 34.67, lon: 3.25 }, '18': { n: 'Jijel', lat: 36.82, lon: 5.77 },
  '19': { n: 'Sétif', lat: 36.19, lon: 5.41 }, '20': { n: 'Saïda', lat: 34.83, lon: 0.15 },
  '21': { n: 'Skikda', lat: 36.88, lon: 6.91 }, '22': { n: 'Sidi Bel Abbès', lat: 35.19, lon: -0.63 },
  '23': { n: 'Annaba', lat: 36.90, lon: 7.77 }, '24': { n: 'Guelma', lat: 36.46, lon: 7.43 },
  '25': { n: 'Constantine', lat: 36.37, lon: 6.61 }, '26': { n: 'Médéa', lat: 36.26, lon: 2.75 },
  '27': { n: 'Mostaganem', lat: 35.93, lon: 0.09 }, '28': { n: "M'Sila", lat: 35.71, lon: 4.54 },
  '29': { n: 'Mascara', lat: 35.40, lon: 0.14 }, '30': { n: 'Ouargla', lat: 31.95, lon: 5.33 },
  '31': { n: 'Oran', lat: 35.70, lon: -0.63 }, '33': { n: 'Illizi', lat: 26.48, lon: 8.47 },
  '34': { n: 'Bordj Bou Arréridj', lat: 36.07, lon: 4.76 }, '35': { n: 'Boumerdès', lat: 36.76, lon: 3.48 },
  '36': { n: 'El Tarf', lat: 36.77, lon: 8.31 }, '38': { n: 'Tissemsilt', lat: 35.61, lon: 1.81 },
  '39': { n: 'El Oued', lat: 33.37, lon: 6.85 }, '40': { n: 'Khenchela', lat: 35.44, lon: 7.14 },
  '41': { n: 'Souk Ahras', lat: 36.29, lon: 7.95 }, '42': { n: 'Tipaza', lat: 36.59, lon: 2.45 },
  '43': { n: 'Mila', lat: 36.45, lon: 6.26 }, '44': { n: 'Aïn Defla', lat: 36.26, lon: 1.97 },
  '46': { n: 'Aïn Témouchent', lat: 35.30, lon: -1.14 }, '47': { n: 'Ghardaïa', lat: 32.49, lon: 3.67 },
  '48': { n: 'Relizane', lat: 35.74, lon: 0.56 }
};
const DZ_CITY_ALIASES = {
  alger: '16', algiers: '16', 'الجزائر': '16', oran: '31', 'وهران': '31',
  constantine: '25', 'قسنطينة': '25', annaba: '23', 'عنابة': '23',
  blida: '09', 'البليدة': '09', setif: '19', 'سطيف': '19',
  'tizi ouzou': '15', 'tizi-ouzou': '15', 'تيزي وزو': '15',
  bejaia: '06', bougie: '06', 'بجاية': '06', tlemcen: '13', 'تلمسان': '13',
  batna: '05', 'باتنة': '05', biskra: '07', 'بسكرة': '07',
  boumerdes: '35', tipaza: '42', mostaganem: '27', skikda: '21', jijel: '18',
  chlef: '02', tiaret: '14', djelfa: '17', ouargla: '30', ghardaia: '47', bechar: '08'
};

async function jfetch(url, timeoutMs = 6000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': process.env.OPEN_PRICES_UA || 'CaddieIntl/3.0 (https://caddie.creatix-studio.fr)'
      },
      signal: ctrl.signal
    });
    if (!r.ok) return null;
    return await r.json();
  } catch (_) {
    return null;
  } finally {
    clearTimeout(t);
  }
}

function withinBounds(lat, lon, bounds) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
  if (!Array.isArray(bounds) || bounds.length !== 4) return true;
  return lat >= bounds[0] && lat <= bounds[1] && lon >= bounds[2] && lon <= bounds[3];
}

async function resolvePlace(countryCode, query) {
  const cfg = getCountry(countryCode);
  const cc = cfg.code;
  const q = String(query || '').replace(/[<>]/g, '').trim().slice(0, 40);
  if (q.length < 2) return null;

  // 1. France 5-digit postal code via official IGN Geoplateforme
  if (cc === 'FR' && /^\d{5}$/.test(q)) {
    const d = await jfetch(`https://data.geopf.fr/geocodage/search?q=${encodeURIComponent(q)}&type=municipality&limit=1`);
    const f = d && Array.isArray(d.features) && d.features[0];
    if (f && f.geometry && Array.isArray(f.geometry.coordinates)) {
      const [lon, lat] = f.geometry.coordinates;
      const pr = f.properties || {};
      if (withinBounds(lat, lon, cfg.bounds)) {
        return { cp: q, label: String(pr.city || pr.name || q).slice(0, 60), lat: snap(lat), lon: snap(lon) };
      }
    }
  }

  // 1b. Algérie : code postal à 5 chiffres (préfixe wilaya 01-48) ou grande ville
  if (cc === 'DZ') {
    if (/^\d{5}$/.test(q)) {
      const w = DZ_WILAYAS[q.slice(0, 2)];
      if (w && withinBounds(w.lat, w.lon, cfg.bounds)) {
        return { cp: q, label: w.n, lat: snap(w.lat), lon: snap(w.lon) };
      }
    }
    const normCity = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const wCode = DZ_CITY_ALIASES[normCity] || DZ_CITY_ALIASES[q.trim()];
    if (wCode && DZ_WILAYAS[wCode]) {
      const w = DZ_WILAYAS[wCode];
      return { cp: wCode + '000', label: w.n, lat: snap(w.lat), lon: snap(w.lon) };
    }
  }

  // 2. Zippopotam.us (supports FR, BE, CH, CA FSA, GB outcode, US, DE, ES, NL 4-digit, IT)
  const cleanZip = cc === 'CA' ? q.slice(0, 3).toUpperCase()
    : cc === 'GB' ? q.split(/\s+/)[0].toUpperCase()
    : cc === 'NL' ? q.replace(/\s+/g, '').slice(0, 4)
    : q;
  if (/^[A-Z0-9-]{2,10}$/i.test(cleanZip)) {
    const z = await jfetch(`https://api.zippopotam.us/${cc.toLowerCase()}/${encodeURIComponent(cleanZip)}`);
    const pl = z && Array.isArray(z.places) && z.places[0];
    if (pl) {
      const lat = Number(pl.latitude), lon = Number(pl.longitude);
      if (withinBounds(lat, lon, cfg.bounds)) {
        return { cp: q.toUpperCase(), label: String(pl['place name'] || q).slice(0, 60), lat: snap(lat), lon: snap(lon) };
      }
    }
  }

  // 3. OpenStreetMap Nominatim restricted strictly to countrycodes={cc} (handles IE Eircodes, MA postcodes, full CA/GB/NL postcodes & cities)
  const n = await jfetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&countrycodes=${cc.toLowerCase()}&format=jsonv2&addressdetails=1&limit=1`);
  const hit = Array.isArray(n) && n[0];
  if (hit) {
    const lat = Number(hit.lat), lon = Number(hit.lon);
    if (withinBounds(lat, lon, cfg.bounds)) {
      const ad = hit.address || {};
      const city = ad.city || ad.town || ad.village || ad.municipality || ad.suburb || ad.county || String(hit.display_name || q).split(',')[0];
      return { cp: q.toUpperCase(), label: String(city || q).trim().slice(0, 60), lat: snap(lat), lon: snap(lon) };
    }
  }
  return null;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(405).json({ error: 'method' });
  }
  const q = req.query || {};
  const out = await resolvePlace(q.country || 'FR', q.q || q.cp || '');
  if (!out) {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=900');
    return res.status(404).json({ error: 'introuvable' });
  }
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000');
  return res.status(200).json({ found: true, ...out });
};
module.exports._internal = { resolvePlace };
