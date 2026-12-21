'use strict';
/* Recherche de photos culinaires HD filtrées par pertinence via Unsplash API (50 req/h gratuit),
   Pixabay API (100 req/min gratuit) et Pexels API (si clé existante).
   Variables d'environnement Vercel :
   - UNSPLASH_ACCESS_KEY
   - PIXABAY_API_KEY
   - PEXELS_API_KEY
   Scoring strict sur les tags/descriptions : rejette les photos hors-sujet (animaux vivants,
   paysages, boissons, portraits, emballages…) plutôt que d'afficher une image qui n'a aucun sens. */

const CACHE = new Map();
const CACHE_MAX = 350;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const STOP_WORDS = new Set([
  'food', 'dish', 'plate', 'plated', 'meal', 'recipe', 'french', 'style', 'homemade', 'fresh', 'warm', 'hot', 'cold',
  'creamy', 'crispy', 'crunchy', 'golden', 'tender', 'juicy', 'soft', 'mini',
  'roast', 'roasted', 'bake', 'baked', 'grill', 'grilled', 'sear', 'seared', 'pan', 'saute', 'sauteed',
  'poach', 'poached', 'braise', 'braised', 'steam', 'steamed', 'fry', 'fried', 'smoke', 'smoked',
  'stuffed', 'glazed', 'caramelized', 'marinated', 'gratinated', 'sliced', 'chopped', 'melted', 'cooked',
  'breast', 'fillet', 'filet', 'cutlet', 'piece', 'slice', 'slices', 'bowl', 'served',
  'with', 'and', 'the', 'for', 'sauce', 'glaze', 'gravy', 'cream', 'butter', 'wine', 'white', 'red', 'green',
  'black', 'dark', 'sweet', 'spiced', 'spicy', 'festive', 'christmas', 'gourmet', 'classic', 'simple', 'easy',
  'de', 'du', 'des', 'la', 'le', 'les', 'au', 'aux', 'en', 'et', 'a'
]);

const BAD_META_RE = /\b(live|alive|wildlife|aquarium|underwater|swimming|pond|lake|river|ocean|feather|bird|animal|farm|cow|pig|hen|rooster|dog|cat|pet|portrait|selfie|man|woman|girl|boy|child|people|crowd|chef|cooker|kitchen appliance|supermarket|grocery|aisle|packaging|package|label|bottle|cocktail|beer|smoothie|juice|sign|logo|vector|cartoon|illustration|drawing|sketch|clipart|icon|bouquet|garden|tree|forest|mountain|beach|landscape|city|street|building|car|interior)\b/i;

const DRINK_META_RE = /\b(coffee|espresso|latte|cappuccino|tea cup|cup of coffee|cup of tea|mug|matcha)\b/i;

const DISH_BONUS_RE = /\b(plate|bowl|dish|meal|cooked|roasted|baked|grilled|seared|dinner|lunch|dessert|cake|tart|pie|soup|veloute|salad|pasta|risotto|curry|stew|fillet|steak|breast|cuisine|gourmet|food|delicious|serving|plated)\b/i;

const SYNONYMS = {
  cod: ['fish', 'fillet', 'whitefish'],
  bream: ['fish', 'fillet', 'seafood'],
  hake: ['fish', 'fillet'],
  pollock: ['fish', 'fillet'],
  trout: ['fish', 'salmon', 'fillet'],
  bavette: ['steak', 'beef'],
  flank: ['steak', 'beef'],
  entrecote: ['steak', 'beef'],
  sirloin: ['steak', 'beef'],
  guinea: ['chicken', 'poultry', 'turkey'],
  fowl: ['chicken', 'poultry'],
  capon: ['chicken', 'poultry', 'turkey'],
  turkey: ['chicken', 'poultry'],
  veal: ['stew', 'meat', 'beef'],
  blanquette: ['stew', 'veal', 'cream'],
  butternut: ['pumpkin', 'squash', 'soup'],
  squash: ['pumpkin', 'soup'],
  chestnut: ['mushroom', 'soup', 'veloute'],
  veloute: ['soup'],
  potage: ['soup'],
  feuillete: ['pastry', 'tart', 'pie'],
  wellington: ['pastry', 'pie', 'beef'],
  puff: ['pastry', 'tart'],
  tagliatelle: ['pasta', 'spaghetti', 'noodles'],
  penne: ['pasta', 'noodles'],
  spaghetti: ['pasta', 'noodles'],
  fusilli: ['pasta'],
  gambas: ['shrimp', 'prawns'],
  prawn: ['shrimp', 'prawns'],
  prawns: ['shrimp'],
  scallop: ['scallops', 'seafood'],
  scallops: ['scallop', 'seafood'],
  fondant: ['chocolate', 'cake', 'lava'],
  moelleux: ['chocolate', 'cake'],
  buche: ['chocolate', 'cake', 'roll'],
  yule: ['chocolate', 'cake', 'roll'],
  verrine: ['tiramisu', 'parfait', 'dessert', 'mousse'],
  galette: ['crepe', 'pancake'],
  hachis: ['shepherds', 'casserole', 'gratin'],
  dauphinois: ['gratin', 'potato'],
  tartiflette: ['gratin', 'cheese', 'potato']
};

function cleanQuery(raw) {
  return String(raw || '')
    .replace(/<[^>]*>/g, '')
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 70);
}

function keywordsOf(q) {
  const words = cleanQuery(q).toLowerCase().split(/\s+/).filter(w => w.length >= 3 && !STOP_WORDS.has(w));
  return [...new Set(words)].slice(0, 5);
}

function stem(w) {
  return w.replace(/(ies)$/,'y').replace(/(es|s)$/,'');
}

function hasWord(txt, word) {
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (new RegExp(`\\b${esc(word)}(?:s|es)?\\b`, 'i').test(txt)) return true;
  const st = stem(word);
  if (st.length >= 4 && new RegExp(`\\b${esc(st)}(?:s|es|ies|y)?\\b`, 'i').test(txt)) return true;
  return false;
}

function scoreCandidate(metaText, keywords, rawQuery) {
  const txt = String(metaText || '').toLowerCase().replace(/[-_/]+/g, ' ');
  if (!txt || txt.length < 3) return -10;
  if (BAD_META_RE.test(txt)) return -20;
  if (!/\b(coffee|tiramisu|mocha|espresso|tea|matcha)\b/i.test(rawQuery) && DRINK_META_RE.test(txt)) return -20;

  // Vérifier combien de mots-clés réels (ou synonymes culinaires proches) apparaissent en mots entiers
  let exactHits = 0, synHits = 0;
  for (const kw of keywords) {
    if (hasWord(txt, kw)) {
      exactHits++;
    } else {
      const syns = SYNONYMS[kw] || SYNONYMS[stem(kw)] || [];
      if (syns.some(s => hasWord(txt, s))) synHits++;
    }
  }
  if (keywords.length > 0 && exactHits === 0 && synHits === 0) return -5; // Aucun lien avec le plat -> hors-sujet !

  let score = exactHits * 5 + synHits * 3;
  if (DISH_BONUS_RE.test(txt)) score += 2;
  // Pénalise les ingrédients crus non cuisinés (sauf tartare/salade/huîtres/foie gras)
  const rawAllowed = /\b(tartare|carpaccio|salad|oyster|foie|smoked|avocado|cheese|fruit)\b/i.test(rawQuery);
  if (!rawAllowed && /\b(raw|uncooked|harvest|field|market stall|basket of)\b/i.test(txt)) score -= 4;
  return score;
}

function pickBest(items, keywords, rawQuery, toEntry) {
  let best = null;
  for (const item of items) {
    const entry = toEntry(item);
    if (!entry || !entry.url) continue;
    const sc = scoreCandidate(entry.meta, keywords, rawQuery);
    if (sc >= 3 && (!best || sc > best.sc)) {
      best = { sc, entry };
    }
  }
  if (!best) return null;
  const { url, source, credit, link } = best.entry;
  return { url, source, credit, link };
}

function setCached(key, val) {
  if (CACHE.size >= CACHE_MAX) {
    const first = CACHE.keys().next().value;
    if (first) CACHE.delete(first);
  }
  CACHE.set(key, { at: Date.now(), val });
}

function getCached(key) {
  const e = CACHE.get(key);
  if (!e) return null;
  if (Date.now() - e.at > CACHE_TTL_MS) { CACHE.delete(key); return null; }
  return e.val;
}

async function fetchWithTimeout(url, headers, ms = 7000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { headers, signal: ctrl.signal });
    const text = await r.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch (_) {}
    return { ok: r.ok, status: r.status, json };
  } catch (e) {
    return { ok: false, status: 0, json: null };
  } finally {
    clearTimeout(t);
  }
}

async function searchUnsplash(q, keywords, key) {
  const query = `${q} plated food`.trim();
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=landscape&content_filter=high&per_page=6`;
  const r = await fetchWithTimeout(url, { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' });
  if (!r.ok || !r.json || !Array.isArray(r.json.results) || !r.json.results.length) return null;
  return pickBest(r.json.results, keywords, q, p => {
    const rawUrl = p && p.urls && (p.urls.regular || p.urls.small);
    if (!rawUrl) return null;
    const imgUrl = rawUrl.includes('w=') ? rawUrl : `${rawUrl}${rawUrl.includes('?') ? '&' : '?'}w=800&q=80&auto=format&fit=crop`;
    const meta = [p.alt_description, p.description, p.slug, ...(Array.isArray(p.tags) ? p.tags.map(t => t && t.title) : [])].filter(Boolean).join(' ');
    return {
      url: imgUrl,
      source: 'Unsplash',
      credit: (p.user && p.user.name) || 'Unsplash',
      link: (p.links && p.links.html) || 'https://unsplash.com',
      meta
    };
  });
}

async function searchPexels(q, keywords, key) {
  const query = `${q} plated food`.trim();
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&size=medium&per_page=6`;
  const r = await fetchWithTimeout(url, { Authorization: key });
  if (!r.ok || !r.json || !Array.isArray(r.json.photos) || !r.json.photos.length) return null;
  return pickBest(r.json.photos, keywords, q, p => {
    const imgUrl = p && p.src && (p.src.landscape || p.src.large || p.src.medium);
    if (!imgUrl) return null;
    return {
      url: imgUrl,
      source: 'Pexels',
      credit: p.photographer || 'Pexels',
      link: p.url || 'https://www.pexels.com',
      meta: [p.alt, p.url].filter(Boolean).join(' ')
    };
  });
}

async function searchPixabay(q, keywords, key) {
  const url = `https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&category=food&image_type=photo&orientation=horizontal&safesearch=true&per_page=8`;
  const r = await fetchWithTimeout(url, {});
  if (!r.ok || !r.json || !Array.isArray(r.json.hits) || !r.json.hits.length) return null;
  return pickBest(r.json.hits, keywords, q, p => {
    const imgUrl = p && (p.webformatURL || p.largeImageURL);
    if (!imgUrl) return null;
    return {
      url: imgUrl,
      source: 'Pixabay',
      credit: p.user || 'Pixabay',
      link: p.pageURL || 'https://pixabay.com',
      meta: [p.tags, p.pageURL].filter(Boolean).join(' ')
    };
  });
}

async function runSearch(q, keys) {
  const keywords = keywordsOf(q);
  const { unsplashKey, pexelsKey, pixabayKey } = keys;
  const providers = [];
  // Priorité Unsplash (meilleure cohérence culinaire), puis Pexels, puis Pixabay en secours massif
  if (unsplashKey) providers.push(() => searchUnsplash(q, keywords, unsplashKey));
  if (pexelsKey) providers.push(() => searchPexels(q, keywords, pexelsKey));
  if (pixabayKey) providers.push(() => searchPixabay(q, keywords, pixabayKey));

  for (const run of providers) {
    const res = await run();
    if (res) return res;
  }
  return null;
}

async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=604800, stale-while-revalidate=2592000');
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });

  const keys = {
    pexelsKey: (process.env.PEXELS_API_KEY || '').trim(),
    unsplashKey: (process.env.UNSPLASH_ACCESS_KEY || '').trim(),
    pixabayKey: (process.env.PIXABAY_API_KEY || '').trim()
  };
  const q = cleanQuery((req.query && req.query.q) || '');

  if (!q || q.length < 2) return res.status(400).json({ url: null, reason: 'empty_query' });
  if (!keys.pexelsKey && !keys.unsplashKey && !keys.pixabayKey) {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=1800');
    return res.status(200).json({ url: null, configured: false });
  }

  const key = q.toLowerCase();
  const hit = getCached(key);
  if (hit !== null) return res.status(200).json({ ...(hit || { url: null }), configured: true, cached: true });

  // 1. Recherche principale (nettoyée à 3 mots max si trop longue)
  const words = q.split(/\s+/);
  const shortQ = words.slice(0, 3).join(' ');
  let result = await runSearch(shortQ, keys);

  // 2. Si aucun résultat pertinent, essai simplifié sur les 2 mots-clés les plus concrets
  if (!result) {
    const kws = keywordsOf(q);
    if (kws.length >= 1) {
      const simpleQ = kws.slice(0, 2).join(' ');
      if (simpleQ && simpleQ.toLowerCase() !== shortQ.toLowerCase()) {
        result = await runSearch(simpleQ, keys);
      }
    }
  }

  if (result) {
    setCached(key, result);
    return res.status(200).json({ ...result, configured: true });
  }
  // Mieux vaut renvoyer null (repli sur la photo locale vérifiée) qu'une photo hors-sujet !
  setCached(key, { url: null });
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  return res.status(200).json({ url: null, configured: true });
}

handler._internal = { cleanQuery, keywordsOf, scoreCandidate, pickBest, searchPexels, searchUnsplash, searchPixabay };
module.exports = handler;
