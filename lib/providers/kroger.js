'use strict';
/* Fournisseur officiel Kroger Public API (États-Unis, USD — optionnel).
   Activé uniquement si KROGER_CLIENT_ID et KROGER_CLIENT_SECRET sont configurés dans les variables d'environnement serveur.
   Aucune clé n'est jamais exposée au navigateur. Respecte les quotas gratuits (10 000 req/jour Products, 1 600 req/jour Locations). */

const TOKEN_URL = 'https://api.kroger.com/v1/connect/oauth2/token';
const BASE_URL = 'https://api.kroger.com/v1';

let cachedToken = null;
let tokenExpiresAt = 0;
const locCache = new Map();

const KROGER_TERMS = {
  pates: 'spaghetti pasta', riz: 'long grain white rice', pdt: 'russet potatoes',
  poulet: 'boneless chicken breast', cuisses: 'chicken thighs', steak: 'ground beef',
  saumon: 'atlantic salmon fillets', crevettes: 'peeled shrimp', oeufs: 'large eggs',
  lait: 'whole milk', beurre: 'unsalted butter', cheddar: 'shredded cheddar cheese',
  mozza: 'mozzarella cheese', yaourt: 'plain yogurt', yaourtgrec: 'greek yogurt',
  oignons: 'yellow onions', ail: 'fresh garlic', carottes: 'whole carrots',
  tomates: 'roma tomatoes', brocoli: 'broccoli crowns', poivrons: 'bell peppers',
  champis: 'white mushrooms', salade: 'romaine lettuce', avocat: 'hass avocado',
  bananes: 'bananas', pommes: 'gala apples', citron: 'lemons',
  tomconc: 'diced tomatoes canned', passata: 'tomato sauce', harirouges: 'kidney beans canned',
  poischiches: 'chickpeas garbanzo beans', mais: 'sweet corn canned', thon: 'chunk light tuna',
  tortilla: 'flour tortillas', painmie: 'sliced white bread', bacon: 'sliced bacon',
  saucisses: 'dinner sausage', jambon: 'sliced cooked ham', tofu: 'firm tofu',
  laitcoco: 'coconut milk canned', epinards: 'frozen chopped spinach', petitspois: 'frozen sweet peas'
};

function isConfigured() {
  return Boolean((process.env.KROGER_CLIENT_ID || '').trim() && (process.env.KROGER_CLIENT_SECRET || '').trim());
}

async function getAccessToken(fetchImpl) {
  if (cachedToken && Date.now() < tokenExpiresAt) return cachedToken;
  const id = (process.env.KROGER_CLIENT_ID || '').trim();
  const secret = (process.env.KROGER_CLIENT_SECRET || '').trim();
  if (!id || !secret) return null;
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetchImpl(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json'
    },
    body: 'grant_type=client_credentials&scope=product.compact'
  });
  if (!res.ok) return null;
  const d = await res.json();
  if (!d || !d.access_token) return null;
  cachedToken = d.access_token;
  tokenExpiresAt = Date.now() + Math.max(60, (Number(d.expires_in) || 1800) - 90) * 1000;
  return cachedToken;
}

async function findNearestLocation(token, lat, lon, fetchImpl) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  if (locCache.has(key)) return locCache.get(key);
  try {
    const qs = new URLSearchParams({
      'filter.latLong.near': `${lat},${lon}`,
      'filter.radiusInMiles': '30',
      'filter.limit': '1'
    });
    const r = await fetchImpl(`${BASE_URL}/locations?${qs}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
    });
    if (!r.ok) return null;
    const d = await r.json();
    const loc = ((d && d.data) || [])[0];
    if (!loc || !loc.locationId) return null;
    const out = { id: loc.locationId, name: loc.name || 'Kroger' };
    if (locCache.size > 100) locCache.clear();
    locCache.set(key, out);
    return out;
  } catch (_) {
    return null;
  }
}

function parseSizeToGramsOrCount(sizeStr) {
  const s = String(sizeStr || '').toLowerCase();
  const mLb = s.match(/([\d.]+)\s*(?:lb|lbs|pound)/);
  if (mLb) return { u: 'g', q: Number(mLb[1]) * 453.592 };
  const mGal = s.match(/([\d.]+)\s*gal/);
  if (mGal) return { u: 'ml', q: Number(mGal[1]) * 3785.41 };
  const mFl = s.match(/([\d.]+)\s*fl\s*oz/);
  if (mFl) return { u: 'ml', q: Number(mFl[1]) * 29.5735 };
  const mOz = s.match(/([\d.]+)\s*oz/);
  if (mOz) return { u: 'g', q: Number(mOz[1]) * 28.3495 };
  const mKg = s.match(/([\d.]+)\s*kg/);
  if (mKg) return { u: 'g', q: Number(mKg[1]) * 1000 };
  const mG = s.match(/([\d.]+)\s*g\b/);
  if (mG) return { u: 'g', q: Number(mG[1]) };
  const mCt = s.match(/(\d+)\s*(?:ct|pk|count|pack|doz)/);
  if (mCt) return { u: 'pc', q: s.includes('doz') ? Number(mCt[1]) * 12 : Number(mCt[1]) };
  return null;
}

async function getKrogerPrices({ storeId, lat, lon, catalogue, missingIds, fetchImpl = fetch, deadline }) {
  if (!isConfigured()) return { items: {}, configured: false };
  const token = await getAccessToken(fetchImpl);
  if (!token) return { items: {}, configured: true, authFailed: true };

  const loc = await findNearestLocation(token, lat, lon, fetchImpl);
  if (!loc) return { items: {}, configured: true }; // Kroger requires a locationId for live pricing

  const targets = (missingIds || Object.keys(KROGER_TERMS)).filter(id => KROGER_TERMS[id] && catalogue[id]).slice(0, 28);
  const items = {};
  const today = new Date().toISOString().slice(0, 10);
  const isKrogerSelected = storeId === 'kroger';

  let idx = 0;
  const worker = async () => {
    while (idx < targets.length && (!deadline || Date.now() < deadline)) {
      const id = targets[idx++];
      const ing = catalogue[id];
      try {
        const qs = new URLSearchParams({
          'filter.term': KROGER_TERMS[id],
          'filter.locationId': loc.id,
          'filter.limit': '4'
        });
        const r = await fetchImpl(`${BASE_URL}/products?${qs}`, {
          headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
        });
        if (!r.ok) continue;
        const d = await r.json();
        const prods = (d && d.data) || [];
        for (const pr of prods) {
          const it = (pr.items || [])[0];
          const reg = it && it.price && Number(it.price.regular);
          if (!(reg > 0)) continue;
          const sz = parseSizeToGramsOrCount(it.size || '');
          let packP = null, unitP = null, unitBase = 'kg';
          if (ing.unit === 'pc' && ing.pack === 1) {
            packP = reg; unitP = reg; unitBase = 'pc';
          } else if (sz && (sz.u === 'g' || sz.u === 'ml') && (ing.unit === 'g' || ing.unit === 'ml')) {
            unitP = reg / (sz.q / 1000);
            unitBase = ing.unit === 'ml' ? 'L' : 'kg';
            packP = unitP * (ing.pack / 1000);
          } else if (sz && sz.u === 'pc' && ing.unit === 'pc') {
            unitP = reg / sz.q;
            unitBase = 'pc';
            packP = unitP * ing.pack;
          }
          if (packP && packP > 0.1 && packP < 80) {
            items[id] = {
              p: Math.round(packP * 100) / 100,
              unitP: Math.round((unitP || packP) * 100) / 100,
              unitBase,
              kind: 'live',
              tier: isKrogerSelected ? 1 : 3,
              src: isKrogerSelected ? 'magasin_local' : 'pays',
              n: 1,
              d: today,
              st: loc.name,
              provider: 'Kroger Public API',
              url: 'https://www.kroger.com/'
            };
            break;
          }
        }
      } catch (_) {}
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  return { items, configured: true, location: loc.name };
}

module.exports = { getKrogerPrices, isConfigured };
