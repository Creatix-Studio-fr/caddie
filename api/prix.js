'use strict';
/* Moteur international de tarification Caddie à 6 niveaux de priorité :
   GET /api/prix?country=FR&store=leclerc&lat=45.75&lon=4.85
   1. magasin_local : Prix récent du magasin sélectionné dans la zone géographique (Open Prices / Kroger local) -> kind: 'live'
   2. magasin_pays  : Prix de la même enseigne dans le même pays (Open Prices)                                   -> kind: 'live'
   3. pays          : Prix relevés dans d'autres enseignes du même pays (Open Prices / Kroger US)                -> kind: 'live'
   4. stat_publique : Prix moyens issus de statistiques publiques officielles du pays (WFP/HDX, StatCan, BLS, ONS, CSO) -> kind: 'avg'
   5. estime_local  : Estimation locale documentée, UNIQUEMENT si une référence locale existe (France EUR)       -> kind: 'est'
   6. indisponible  : Aucun prix fiable dans ce pays (jamais inventé ni converti depuis une autre devise)        -> kind: 'na' */

const { INGREDIENTS } = require('../lib/catalogue.js');
const { getCountry, getStore } = require('../lib/countries.js');
const { buildPrices } = require('../lib/openprices.js');
const { getPublicStatPrices } = require('../lib/providers/public_stats.js');
const { getKrogerPrices, isConfigured: isKrogerConfigured } = require('../lib/providers/kroger.js');

const hits = new Map();
const MEM_CACHE = new Map();
const MEM_TTL_MS = 30 * 60 * 1000;
const MEM_MAX = 48;

function getMemCached(key) {
  const e = MEM_CACHE.get(key);
  if (!e) return null;
  if (Date.now() - e.at > MEM_TTL_MS) { MEM_CACHE.delete(key); return null; }
  return e.data;
}
function setMemCached(key, data) {
  if (MEM_CACHE.size >= MEM_MAX) {
    const oldest = MEM_CACHE.keys().next().value;
    if (oldest) MEM_CACHE.delete(oldest);
  }
  MEM_CACHE.set(key, { at: Date.now(), data });
}
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) hits.clear();
  return list.length > 24;
}

function cleanGeo(lat, lon, bounds) {
  lat = Number(lat); lon = Number(lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (Array.isArray(bounds) && bounds.length === 4) {
    if (lat < bounds[0] || lat > bounds[1] || lon < bounds[2] || lon > bounds[3]) return null;
  } else if (lat < -85 || lat > 85 || lon < -180 || lon > 180) {
    return null;
  }
  const snap = v => Math.round(Math.round(v / 0.15) * 0.15 * 100) / 100;
  return { lat: snap(lat), lon: snap(lon) };
}

const round2 = x => Math.round(x * 100) / 100;

async function buildInternationalPrices({ country, store, lat, lon, budgetMs = 46000, fetchImpl = fetch, ua }) {
  const countryCfg = getCountry(country || 'FR');
  const storeCfg = getStore(countryCfg.code, store);
  const geo = cleanGeo(lat, lon, countryCfg.bounds);
  const realStores = countryCfg.stores.filter(s => !s.isOther);
  const avgK = realStores.length ? realStores.reduce((a, s) => a + s.k, 0) / realStores.length : 1;
  const chainRatio = (storeCfg.k || 1) / (avgK || 1);
  const deadline = Date.now() + budgetMs;

  // Run Open Prices (Tiers 1-3) and Official Public Statistics (Tier 4) in parallel!
  const [opOut, statOut] = await Promise.all([
    buildPrices({
      country: countryCfg.code,
      store: storeCfg.id,
      lat: geo && geo.lat,
      lon: geo && geo.lon,
      catalogue: INGREDIENTS,
      fetchImpl,
      ua: ua || process.env.OPEN_PRICES_UA,
      budgetMs: Math.max(12000, budgetMs - 6000)
    }),
    getPublicStatPrices({
      country: countryCfg.code,
      lat: geo && geo.lat,
      lon: geo && geo.lon,
      catalogue: INGREDIENTS,
      chainRatio,
      fetchImpl,
      timeoutMs: 6500
    })
  ]);

  const items = { ...opOut.items };
  const sources = ['Open Prices (Open Food Facts · ODbL)'];

  // Optional Kroger Public API for US (Tier 1 when store=kroger & local store found, or Tier 3 for other US stores)
  if (countryCfg.code === 'US' && isKrogerConfigured() && geo && Date.now() < deadline - 2500) {
    const missingForLive = Object.keys(INGREDIENTS).filter(id => !items[id] || (storeCfg.id === 'kroger' && items[id].tier > 1));
    const krOut = await getKrogerPrices({
      storeId: storeCfg.id,
      lat: geo.lat,
      lon: geo.lon,
      catalogue: INGREDIENTS,
      missingIds: missingForLive,
      fetchImpl,
      deadline: deadline - 800
    });
    Object.entries(krOut.items || {}).forEach(([id, val]) => {
      if (!items[id] || val.tier < items[id].tier) items[id] = val;
    });
    if (Object.keys(krOut.items || {}).length) sources.push('Kroger Public API');
  }

  // Merge Tier 4: Official Public Statistics where Tiers 1-3 had no observation
  if (statOut && statOut.items && Object.keys(statOut.items).length) {
    sources.push(statOut.source);
    Object.entries(statOut.items).forEach(([id, val]) => {
      if (!items[id]) items[id] = val;
    });
  }

  // Merge Tier 5: Documented local reference baseline ONLY if documented for this country (France EUR; never FX-converted!)
  if (countryCfg.hasLocalBaseline) {
    sources.push(countryCfg.baselineLabel || 'Référence locale documentée');
    Object.entries(INGREDIENTS).forEach(([id, ing]) => {
      if (items[id]) return;
      const p = round2(ing.price * (storeCfg.k || 1));
      const unitBase = ing.unit === 'ml' ? 'L' : ing.unit === 'pc' ? 'pc' : 'kg';
      const unitP = ing.unit === 'pc' ? round2(p / Math.max(1, ing.pack)) : round2(p / (ing.pack / 1000));
      items[id] = {
        p,
        unitP,
        unitBase,
        kind: 'est',
        tier: 5,
        src: 'estime_local',
        n: 0,
        d: '2026-01',
        st: '',
        provider: countryCfg.baselineLabel || 'Référence locale documentée'
      };
    });
  }

  // Compute detailed coverage & Tier 6 (indisponible) statistics
  const allIds = Object.keys(INGREDIENTS);
  const bySrc = {}, byKind = { live: 0, avg: 0, est: 0, na: 0 };
  const missingIds = [];
  allIds.forEach(id => {
    const x = items[id];
    if (!x) {
      byKind.na++;
      missingIds.push(id);
    } else {
      byKind[x.kind] = (byKind[x.kind] || 0) + 1;
      bySrc[x.src] = (bySrc[x.src] || 0) + 1;
    }
  });
  const priced = allIds.length - missingIds.length;

  return {
    country: countryCfg.code,
    currency: countryCfg.currency,
    store: storeCfg.id,
    storeName: storeCfg.n,
    geo: Boolean(geo),
    generated: new Date().toISOString(),
    items,
    stats: {
      live: byKind.live,
      avg: byKind.avg,
      est: byKind.est,
      na: byKind.na,
      priced,
      total: allIds.length,
      coveragePct: Math.round((priced / allIds.length) * 1000) / 10,
      countryOpenPricesTotal: opOut.countryTotalRecords || 0,
      bySrc,
      byKind
    },
    sources,
    debug: opOut.debug
  };
}

async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(405).json({ error: 'method' });
  }
  const ip = String((req.headers && (req.headers['x-forwarded-for'] || '')) || '').split(',')[0].trim() || 'inconnue';
  if (tooMany(ip)) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(429).json({ error: 'trop_de_demandes' });
  }
  const q = req.query || {};
  try {
    const cCfg = getCountry(q.country || 'FR');
    const sCfg = getStore(cCfg.code, q.store);
    const g = cleanGeo(q.lat, q.lon, cCfg.bounds);
    const memKey = `${cCfg.code}|${cCfg.currency}|${sCfg.id}|${g ? g.lat + ',' + g.lon : ''}`;
    if (!q.debug) {
      const cached = getMemCached(memKey);
      if (cached) {
        res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=43200, stale-while-revalidate=172800');
        return res.status(200).json(cached);
      }
    }
    const out = await buildInternationalPrices({
      country: cCfg.code,
      store: sCfg.id,
      lat: q.lat,
      lon: q.lon,
      ua: process.env.OPEN_PRICES_UA,
      budgetMs: 48000
    });
    if (!q.debug) {
      delete out.debug;
      if (out.stats.live || out.stats.avg || out.stats.est) setMemCached(memKey, out);
    }
    res.setHeader('Cache-Control', (out.stats.live || out.stats.avg)
      ? 'public, max-age=3600, s-maxage=43200, stale-while-revalidate=172800'
      : 'public, max-age=300, s-maxage=900');
    return res.status(200).json(out);
  } catch (e) {
    console.error('Caddie prix :', e && e.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'prix_indisponibles' });
  }
}

handler._internal = { buildInternationalPrices, cleanGeo };
module.exports = handler;
