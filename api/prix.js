'use strict';
/* Prix réels pour Caddie, depuis Open Prices (Open Food Facts).
   GET /api/prix?store=leclerc&lat=49.44&lon=1.10   (lat et lon facultatifs : prix autour de chez toi)
   La réponse est mise en cache 12 h par le CDN de Vercel (avec 48 h de stale-while-revalidate)
   pour chaque combinaison enseigne + zone (~16 km, cohérent avec le rayon de 40 km d'Open Prices) :
   cela divise les appels Open Prices et le temps CPU Vercel par ~150 lors d'un pic de trafic. */
const { INGREDIENTS } = require('../lib/catalogue.js');
const { buildPrices, CHAINS } = require('../lib/openprices.js');

const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) hits.clear();
  return list.length > 15;
}

/* Position arrondie au pas de 0,15° (≈ 16 km) et limitée à la France :
   cohérent avec le rayon de recherche de 40 km tout en maximisant le taux de cache CDN (~200 zones en France). */
function cleanGeo(lat, lon) {
  lat = Number(lat); lon = Number(lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < 41 || lat > 51.5 || lon < -5.5 || lon > 9.8) return null;
  const snap = v => Math.round(Math.round(v / 0.15) * 0.15 * 100) / 100;
  return { lat: snap(lat), lon: snap(lon) };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Cache-Control', 'no-store'); return res.status(405).json({ error: 'method' }); }
  const ip = String((req.headers && (req.headers['x-forwarded-for'] || '')) || '').split(',')[0].trim() || 'inconnue';
  if (tooMany(ip)) { res.setHeader('Cache-Control', 'no-store'); return res.status(429).json({ error: 'trop_de_demandes' }); }
  const q = req.query || {};
  const store = Object.prototype.hasOwnProperty.call(CHAINS, q.store) ? q.store : 'leclerc';
  const geo = cleanGeo(q.lat, q.lon);
  try {
    const out = await buildPrices({
      store, lat: geo && geo.lat, lon: geo && geo.lon, catalogue: INGREDIENTS,
      ua: process.env.OPEN_PRICES_UA, budgetMs: 50000
    });
    if (!q.debug) delete out.debug;
    /* Bon résultat : 12 h de cache CDN + 48 h stale-while-revalidate (réponse instantanée) + 1 h navigateur.
       Résultat vide (API indisponible) : 5 min seulement. */
    res.setHeader('Cache-Control', out.stats.live
      ? 'public, max-age=3600, s-maxage=43200, stale-while-revalidate=172800'
      : 'public, s-maxage=300');
    return res.status(200).json(out);
  } catch (e) {
    console.error('Caddie prix :', e && e.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'prix_indisponibles' });
  }
};
