'use strict';
/* Géocodage international léger (code postal ou ville -> coordonnées arrondies au pas de 0,15° ≈ 16 km).
   100 % gratuit, sans clé API, mis en cache 7 jours par le CDN Vercel.
   Sources : Geoplateforme IGN (FR) -> Zippopotam.us -> OpenStreetMap Nominatim (filtré par pays). */

const { getCountry } = require('../lib/countries.js');

const snap = v => Math.round(Math.round(v / 0.15) * 0.15 * 100) / 100;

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
  return res.status(200).json(out);
};
module.exports._internal = { resolvePlace };
