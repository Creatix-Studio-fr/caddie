'use strict';
/* Configuration publique légère (Umami Cloud analytics 100 % gratuit, sans cookies).
   Configure simplement UMAMI_WEBSITE_ID dans les variables d'environnement Vercel. */
module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400');
  const umamiId = (process.env.UMAMI_WEBSITE_ID || '').trim();
  const umamiSrc = (process.env.UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js').trim();
  return res.status(200).json({ umamiId, umamiSrc });
};
