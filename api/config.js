'use strict';
/* Configuration publique légère + géolocalisation IP instantanée sans clé API (en-têtes Edge Vercel / Cloudflare).
   Cache-Control: private, no-store pour ne jamais partager le pays IP d'un visiteur via le cache CDN. */
module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  const h = (req && req.headers) || {};
  const umamiId = (process.env.UMAMI_WEBSITE_ID || '').trim();
  const umamiSrc = (process.env.UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js').trim();
  const rawCountry = String(h['x-vercel-ip-country'] || h['cf-ipcountry'] || h['x-country-code'] || '').trim().toUpperCase();
  const ipCountry = /^[A-Z]{2}$/.test(rawCountry) && rawCountry !== 'XX' && rawCountry !== 'T1' ? rawCountry : '';
  let ipCity = '';
  const rawCity = String(h['x-vercel-ip-city'] || '').trim();
  if (rawCity) {
    try { ipCity = decodeURIComponent(rawCity).slice(0, 60); }
    catch (_) { ipCity = rawCity.slice(0, 60); }
  }
  return res.status(200).json({ umamiId, umamiSrc, ipCountry, ipCity });
};
