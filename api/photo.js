'use strict';
/* Recherche de photos culinaires HD via Unsplash API (50 req/h gratuit),
   Pixabay API (100 req/min = 6 000/h gratuit, inscription ouverte) et Pexels API (si clé existante).
   Variables d'environnement Vercel (une ou plusieurs pour cumuler les quotas) :
   - UNSPLASH_ACCESS_KEY
   - PIXABAY_API_KEY
   - PEXELS_API_KEY
   Cache CDN Vercel 7 jours + cache mémoire pour préserver les quotas gratuits. */

const CACHE = new Map();
const CACHE_MAX = 300;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

function cleanQuery(raw) {
  return String(raw || '')
    .replace(/<[^>]*>/g, '')
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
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

async function searchPexels(q, key) {
  const query = `${q} food dish`.trim();
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&size=medium&per_page=5`;
  const r = await fetchWithTimeout(url, { Authorization: key });
  if (!r.ok || !r.json || !Array.isArray(r.json.photos) || !r.json.photos.length) return null;
  const p = r.json.photos.find(x => x && x.src && (x.src.landscape || x.src.large)) || r.json.photos[0];
  const imgUrl = p && p.src && (p.src.landscape || p.src.large || p.src.medium);
  if (!imgUrl) return null;
  return {
    url: imgUrl,
    source: 'Pexels',
    credit: p.photographer || 'Pexels',
    link: p.url || 'https://www.pexels.com'
  };
}

async function searchUnsplash(q, key) {
  const query = `${q} food dish`.trim();
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=landscape&content_filter=high&per_page=5`;
  const r = await fetchWithTimeout(url, { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' });
  if (!r.ok || !r.json || !Array.isArray(r.json.results) || !r.json.results.length) return null;
  const p = r.json.results.find(x => x && x.urls && (x.urls.regular || x.urls.small)) || r.json.results[0];
  const rawUrl = p && p.urls && (p.urls.regular || p.urls.small);
  if (!rawUrl) return null;
  const imgUrl = rawUrl.includes('w=') ? rawUrl : `${rawUrl}${rawUrl.includes('?') ? '&' : '?'}w=800&q=80&auto=format&fit=crop`;
  return {
    url: imgUrl,
    source: 'Unsplash',
    credit: (p.user && p.user.name) || 'Unsplash',
    link: (p.links && p.links.html) || 'https://unsplash.com'
  };
}

async function searchPixabay(q, key) {
  const url = `https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&category=food&image_type=photo&orientation=horizontal&safesearch=true&per_page=5`;
  const r = await fetchWithTimeout(url, {});
  if (!r.ok || !r.json || !Array.isArray(r.json.hits) || !r.json.hits.length) return null;
  const p = r.json.hits.find(x => x && (x.webformatURL || x.largeImageURL)) || r.json.hits[0];
  const imgUrl = p && (p.webformatURL || p.largeImageURL);
  if (!imgUrl) return null;
  return {
    url: imgUrl,
    source: 'Pixabay',
    credit: p.user || 'Pixabay',
    link: p.pageURL || 'https://pixabay.com'
  };
}

async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=604800, stale-while-revalidate=2592000');
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });

  const pexelsKey = (process.env.PEXELS_API_KEY || '').trim();
  const unsplashKey = (process.env.UNSPLASH_ACCESS_KEY || '').trim();
  const pixabayKey = (process.env.PIXABAY_API_KEY || '').trim();
  const q = cleanQuery((req.query && req.query.q) || '');

  if (!q || q.length < 2) return res.status(400).json({ url: null, reason: 'empty_query' });
  if (!pexelsKey && !unsplashKey && !pixabayKey) {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=1800');
    return res.status(200).json({ url: null, configured: false });
  }

  const key = q.toLowerCase();
  const hit = getCached(key);
  if (hit) return res.status(200).json({ ...hit, configured: true, cached: true });

  // Ordre intelligent : Unsplash (qualité éditoriale top) + Pexels + Pixabay (100 req/min gratuit en secours massif)
  const providers = [];
  if (unsplashKey) providers.push(() => searchUnsplash(q, unsplashKey));
  if (pexelsKey) providers.push(() => searchPexels(q, pexelsKey));
  if (pixabayKey) providers.push(() => searchPixabay(q, pixabayKey));

  // Si plusieurs providers actifs, répartition légère pour ne pas épuiser un seul quota
  const hash = [...key].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 0);
  if (providers.length > 1 && (hash % 3 === 0)) providers.push(providers.shift());

  let result = null;
  for (const run of providers) {
    result = await run();
    if (result) break;
  }

  if (result) {
    setCached(key, result);
    return res.status(200).json({ ...result, configured: true });
  }
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  return res.status(200).json({ url: null, configured: true });
}

handler._internal = { cleanQuery, searchPexels, searchUnsplash, searchPixabay };
module.exports = handler;
