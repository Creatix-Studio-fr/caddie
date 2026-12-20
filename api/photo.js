'use strict';
/* Recherche de photos culinaires HD via Pexels API (200 req/h, 20 000/mois gratuits)
   et Unsplash API (50 req/h gratuits) en complément / secours automatique.
   Variables d'environnement Vercel (au moins une, ou les deux pour cumuler les quotas) :
   - PEXELS_API_KEY
   - UNSPLASH_ACCESS_KEY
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

async function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=604800, stale-while-revalidate=2592000');
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });

  const pexelsKey = (process.env.PEXELS_API_KEY || '').trim();
  const unsplashKey = (process.env.UNSPLASH_ACCESS_KEY || '').trim();
  const q = cleanQuery((req.query && req.query.q) || '');

  if (!q || q.length < 2) return res.status(400).json({ url: null, reason: 'empty_query' });
  if (!pexelsKey && !unsplashKey) {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=1800');
    return res.status(200).json({ url: null, configured: false });
  }

  const key = q.toLowerCase();
  const hit = getCached(key);
  if (hit) return res.status(200).json({ ...hit, configured: true, cached: true });

  // Si les deux clés sont configurées : Pexels en priorité (200 req/h) + bascule auto sur Unsplash (50 req/h) si besoin.
  // Une requête sur 5 peut aussi utiliser Unsplash en premier pour répartir naturellement la charge entre les 2 quotas gratuits.
  const hash = [...key].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 0);
  const preferUnsplash = !!unsplashKey && (!pexelsKey || (hash % 5 === 0));

  let result = null;
  if (preferUnsplash) {
    result = await searchUnsplash(q, unsplashKey);
    if (!result && pexelsKey) result = await searchPexels(q, pexelsKey);
  } else {
    if (pexelsKey) result = await searchPexels(q, pexelsKey);
    if (!result && unsplashKey) result = await searchUnsplash(q, unsplashKey);
  }

  if (result) {
    setCached(key, result);
    return res.status(200).json({ ...result, configured: true });
  }
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  return res.status(200).json({ url: null, configured: true });
}

handler._internal = { cleanQuery, searchPexels, searchUnsplash };
module.exports = handler;
