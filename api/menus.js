'use strict';
/* Serveur IA de Caddie.
   Le site envoie les préférences ici ; ce fichier interroge Gemini avec la clé secrète (jamais visible du navigateur),
   revérifie tout ce que l'IA répond, puis renvoie des recettes au format du site.
   Les prix ne passent jamais par l'IA : le site les calcule lui-même.
   Optimisations gratuites intégrées :
   - Format structuré Gemini v1beta correct (responseMimeType + responseJsonSchema) -> évite un aller-retour 400 inutile.
   - Cache mémoire d'instance (15 min) sur profils normalisés (sauf « Tout recomposer ») -> absorbe les pics gratuits.
   - Secours gratuit optionnel via Groq (GROQ_API_KEY) en cas de 429/503 Gemini -> triple la capacité gratuite quotidienne. */
const crypto = require('crypto');
const { INGREDIENTS } = require('../lib/catalogue.js');

/* gemini-3.5-flash-lite : gratuit avec une limite quotidienne bien plus haute que gemini-3.8-flash. */
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
/* Secours facultatif Gemini : à définir dans Vercel uniquement après avoir vérifié son accès et son coût. */
const FALLBACK_MODEL = (process.env.GEMINI_FALLBACK_MODEL || '').trim();
/* Secours gratuit optionnel Groq (30 RPM / 1 000 RPD gratuits) : activé uniquement si GROQ_API_KEY est défini. */
const GROQ_KEY = (process.env.GROQ_API_KEY || '').trim();
const GROQ_MODEL = (process.env.GROQ_MODEL || 'llama-3.3-70b-versatile').trim();

const REQUEST_TIMEOUT_MS = 38000;
const TOTAL_BUDGET_MS = 56000;
const MIN_ATTEMPT_MS = 6000;
const RETRY_DELAYS_MS = [1200, 2800];
const IDS = Object.keys(INGREDIENTS);

/* Cache léger d'instance (15 min, max 60 profils) pour éviter de consommer le quota sur des profils identiques. */
const WARM_CACHE = new Map();
const CACHE_TTL_MS = 15 * 60 * 1000;
const CACHE_MAX = 60;

/* Matériel de cuisine : mêmes identifiants que le site. */
const EQUIP_LABELS = {
  plaques: 'plaques de cuisson', four: 'four', micro: 'micro-ondes', airfryer: 'air fryer', cocotte: 'cocotte-minute',
  robot: 'robot cuiseur (type Cookeo ou Monsieur Cuisine)', mijoteuse: 'mijoteuse', cuiseurriz: 'cuiseur à riz', mixeur: 'mixeur ou blender'
};
const EQUIP_IDS = Object.keys(EQUIP_LABELS);
const DEFAULT_EQUIP = ['plaques', 'four', 'micro'];
const MAX_RECIPES = 28; // 2 × 14 repas

const STORES = ['leclerc', 'intermarche', 'auchan', 'carrefour', 'systemeu', 'lidl', 'aldi'];
const STORE_K = { leclerc: 1, intermarche: 1.04, auchan: 1.06, carrefour: 1.08, systemeu: 1.07, lidl: 0.94, aldi: 0.93 };
const TASTE_LABELS = {
  rapide: 'rapide (25 min max)', eco: 'petit prix', leger: 'léger', confort: 'réconfortant', cremeux: 'crémeux',
  epice: 'épicé', four: 'gratins et plats au four', pates: 'pâtes', riz: 'riz', pdt: 'pommes de terre', oeufs: 'œufs',
  poulet: 'poulet', boeuf: 'bœuf', poisson: 'poisson', vegetarien: 'végétarien', legumineuses: 'légumineuses',
  francais: 'cuisine française', italien: 'cuisine italienne', mexicain: 'cuisine tex-mex', curry: 'curry',
  mediterraneen: 'cuisine méditerranéenne'
};
const AVOID_LABELS = {
  viande: 'aucune viande', porc: 'pas de porc (ni lardons, jambon, saucisses)', boeuf: 'pas de bœuf', poulet: 'pas de poulet',
  poisson: 'aucun poisson', lactose: 'pas de produits laitiers', gluten: 'pas de gluten (ni pâtes, semoule, tortillas)',
  oeuf: 'pas d’œufs', champignons: 'pas de champignons', oignons: 'ni oignons ni ail', poivrons: 'pas de poivrons',
  tomate: 'pas de tomate (ni coulis, ni tomates concassées)', legumineuses: 'pas de légumineuses (lentilles, pois chiches, haricots rouges)',
  coco: 'pas de lait de coco', epice: 'pas de plats épicés'
};
const AI_TAGS = ['cremeux', 'leger', 'confort', 'italien', 'francais', 'mexicain', 'curry', 'mediterraneen', 'oeufs', 'legumineuses', 'four', 'epice'];

const has = (r, ids) => r.ids.some(i => ids.includes(i));
const AVOID_TEST = {
  viande: r => r.d === 'viande', poisson: r => r.d === 'poisson', porc: r => r.c.includes('porc'),
  boeuf: r => r.g.includes('boeuf'), poulet: r => r.g.includes('poulet'),
  lactose: r => r.c.includes('lactose'), gluten: r => r.c.includes('gluten'), oeuf: r => r.c.includes('oeuf'),
  champignons: r => has(r, ['champis']), oignons: r => has(r, ['oignons', 'ail']), poivrons: r => has(r, ['poivrons']),
  tomate: r => has(r, ['tomates', 'passata', 'tomconc']), legumineuses: r => has(r, ['lentilles', 'poischiches', 'harirouges']),
  coco: r => has(r, ['laitcoco']), epice: r => r.g.includes('epice')
};

/* Limiteur simple par instance : freine les rafales sans base de données. */
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) hits.clear();
  return list.length > 8;
}

function cleanPrefs(p) {
  p = p && typeof p === 'object' ? p : {};
  const num = (v, min, max, def) => { v = Number(v); return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def; };
  return {
    people: Math.round(num(p.people, 1, 12, 2)),
    meals: Math.round(num(p.meals, 1, 14, 6)),
    budget: num(p.budget, 1, 1000, 40),
    store: STORES.includes(p.store) ? p.store : 'leclerc',
    tastes: (Array.isArray(p.tastes) ? p.tastes : []).filter(x => TASTE_LABELS[x]).slice(0, 12),
    avoid: (Array.isArray(p.avoid) ? p.avoid : []).filter(x => AVOID_TEST[x]).slice(0, 15),
    equip: Array.isArray(p.equip) ? [...new Set(p.equip.filter(x => EQUIP_IDS.includes(x)))] : DEFAULT_EQUIP,
    prices: {}
  };
}

function cleanPrices(raw, store) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  IDS.forEach(id => {
    const v = Number(raw[id]);
    const ref = INGREDIENTS[id].price * STORE_K[store];
    if (Number.isFinite(v) && v >= ref * 0.35 && v <= ref * 3) out[id] = Math.round(v * 100) / 100;
  });
  return out;
}

function cacheKeyOf(p) {
  const perMealBucket = Math.round((p.budget / Math.max(1, p.meals * p.people)) * 2) / 2;
  return JSON.stringify({
    s: p.store,
    m: p.meals,
    pm: Math.min(8, Math.max(0.5, perMealBucket)),
    t: [...p.tastes].sort(),
    a: [...p.avoid].sort(),
    e: [...p.equip].sort()
  });
}

function getCached(key) {
  const entry = WARM_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() - entry.at > CACHE_TTL_MS) { WARM_CACHE.delete(key); return null; }
  return entry;
}

function setCached(key, recipes, model) {
  if (WARM_CACHE.size >= CACHE_MAX) {
    const oldest = WARM_CACHE.keys().next().value;
    if (oldest) WARM_CACHE.delete(oldest);
  }
  WARM_CACHE.set(key, { at: Date.now(), recipes, model });
}

function buildPrompt(p) {
  p.want = Math.min(MAX_RECIPES, p.meals * 2);
  const perMeal = Math.round((p.budget / (p.meals * p.people)) * 100) / 100;
  /* Format compact (~20% de tokens en moins) tout en restant sans ambiguïté. */
  const catalogue = IDS.map(id => {
    const g = INGREDIENTS[id];
    const unit = g.unit === 'pc' ? `pc (${g.noun})` : g.unit;
    const price = p.prices[id] != null ? p.prices[id] : Math.round(g.price * STORE_K[p.store] * 100) / 100;
    return `${id}|${g.name}|${unit}|paquet ${g.pack}=${price}€`;
  }).join('\n');
  const ratio = id => p.prices[id] / (INGREDIENTS[id].price * STORE_K[p.store]);
  const live = Object.keys(p.prices);
  const deals = live.filter(id => ratio(id) <= 0.88).sort((a, b) => ratio(a) - ratio(b)).slice(0, 8);
  const dear = live.filter(id => ratio(id) >= 1.2).sort((a, b) => ratio(b) - ratio(a)).slice(0, 6);
  const system = [
    'Tu es un cuisinier français qui compose des menus simples, variés et économiques.',
    'Règles strictes :',
    '- Tu utilises UNIQUEMENT les ingrédients de la liste fournie, avec leur identifiant exact.',
    '- Les quantités sont PAR PERSONNE : en g ou ml pour les ingrédients en g ou ml, en nombre de pièces sinon (0,5 est possible).',
    '- Chaque recette a 3 à 7 ingrédients. Jamais de sel, poivre, huile, beurre, sucre, farine ni épices de base : ils sont déjà dans le placard.',
    '- Recettes réalisables en 15 à 60 minutes, avec un nom de plat clair en français.',
    '- Tu n’utilises QUE le matériel de cuisine disponible indiqué par la personne, jamais un autre appareil. Varie les modes de cuisson en profitant des appareils disponibles.',
    '- Chaque recette a 3 à 6 étapes courtes (une phrase, 25 mots maximum), claires pour un débutant, avec températures et durées de cuisson. Elles citent les ingrédients par leur nom, sans identifiant.',
    '- « prep » est le temps de préparation en minutes, « cook » le temps de cuisson en minutes. « equipment » liste les identifiants du matériel réellement utilisé.',
    '- Les recettes sont toutes différentes, avec au plus deux plats ayant la même base (pâtes, riz ou pommes de terre).',
    '- Tu respectes strictement les aliments à éviter.',
    '- Tu vises un coût moyen par personne et par repas proche de l’objectif, sans le dépasser, en t’aidant des prix des paquets.',
    live.length ? '- Les prix des paquets sont des prix réels relevés récemment pour l’enseigne choisie : fie-toi à eux. Privilégie les bons plans indiqués et évite autant que possible les ingrédients devenus chers.' : '- Les prix des paquets sont des estimations.',
    '- Tu réponds uniquement par un objet JSON de la forme {"recipes":[{"name":"...","prep":10,"cook":20,"equipment":["plaques"],"tags":["..."],"ingredients":[{"id":"...","qty":100}],"steps":["..."]}]}, sans aucun texte autour.',
    `- Tags possibles : ${AI_TAGS.join(', ')}.`
  ].join('\n');
  const user = [
    `Compose exactement ${p.want} recettes différentes (le double des ${p.meals} repas demandés, pour que la personne puisse en changer certaines), pour ${p.people} personne(s).`,
    `Matériel disponible : ${p.equip.length ? p.equip.map(e => `${e} (${EQUIP_LABELS[e]})`).join(', ') : 'aucun appareil de cuisson, uniquement des préparations froides'}.`,
    `Objectif de coût : environ ${perMeal} € par personne et par repas.`,
    p.tastes.length ? `Envies : ${p.tastes.map(t => TASTE_LABELS[t]).join(', ')}.` : 'Envies : aucune préférence, varie les plats.',
    p.avoid.length ? `À éviter absolument : ${p.avoid.map(a => AVOID_LABELS[a]).join(' ; ')}.` : 'À éviter : rien.',
    deals.length ? `Bons plans du moment (moins chers que d'habitude) : ${deals.map(id => INGREDIENTS[id].name + ' (' + id + ')').join(', ')}.` : '',
    dear.length ? `Plus chers que d'habitude : ${dear.map(id => INGREDIENTS[id].name + ' (' + id + ')').join(', ')}.` : '',
    '',
    'Ingrédients autorisés (id|nom|unité|paquet=prix) :',
    catalogue
  ].join('\n');
  return { system, user };
}

const SCHEMA = {
  type: 'object',
  properties: {
    recipes: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          prep: { type: 'integer' },
          cook: { type: 'integer' },
          equipment: { type: 'array', items: { type: 'string', enum: EQUIP_IDS } },
          steps: { type: 'array', items: { type: 'string' } },
          tags: { type: 'array', items: { type: 'string' } },
          ingredients: {
            type: 'array',
            items: { type: 'object', properties: { id: { type: 'string', enum: IDS }, qty: { type: 'number' } }, required: ['id', 'qty'] }
          }
        },
        required: ['name', 'prep', 'cook', 'equipment', 'ingredients', 'steps']
      }
    }
  },
  required: ['recipes']
};

async function callGemini(model, body, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify(body),
      signal: ctrl.signal
    });
    const raw = await response.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (_) {}
    return {
      status: response.status,
      ok: response.ok,
      data,
      raw: raw.slice(0, 4000),
      retryAfter: response.headers.get('retry-after')
    };
  } finally { clearTimeout(timer); }
}

/* Secours gratuit optionnel via Groq (API compatible OpenAI, JSON mode natif). */
async function callGroq(system, user, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || 20000);
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${GROQ_KEY}` },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.85,
        max_tokens: 7500,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
      }),
      signal: ctrl.signal
    });
    const raw = await response.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (_) {}
    const text = ((((data && data.choices) || [])[0] || {}).message || {}).content || '';
    return { status: response.status, ok: response.ok && !!text, text, raw: raw.slice(0, 1200) };
  } catch (e) {
    return { status: 0, ok: false, text: '', raw: String(e && e.message || e) };
  } finally { clearTimeout(timer); }
}

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

function retryDelay(result, retryIndex) {
  const header = result && result.retryAfter;
  if (header) {
    const seconds = Number(header);
    if (Number.isFinite(seconds)) return Math.min(5000, Math.max(0, seconds * 1000));
    const date = Date.parse(header);
    if (Number.isFinite(date)) return Math.min(5000, Math.max(0, date - Date.now()));
  }
  return RETRY_DELAYS_MS[retryIndex] || 2800;
}

function logGeminiFailure(model, status, data, raw, attempt, errorName) {
  const providerError = data && data.error ? data.error : {};
  console.error('Gemini request failed', JSON.stringify({
    model,
    status: status || null,
    providerStatus: providerError.status || null,
    message: String(providerError.message || raw || errorName || 'Erreur inconnue').slice(0, 1200),
    attempt,
    errorName: errorName || null
  }));
}

async function generateWithModel(model, withSchema, jsonOnly, base, deadline) {
  let payload = withSchema;
  let last = null;
  const slot = () => Math.min(REQUEST_TIMEOUT_MS, deadline - Date.now() - 1500);
  for (let attempt = 0; attempt < 3; attempt++) {
    const ms = slot();
    if (ms < MIN_ATTEMPT_MS) break;
    try {
      let result = await callGemini(model, payload, ms);
      /* Repli propre si le schéma strict est refusé (400) : d'abord JSON simple, puis texte brut. */
      if (result.status === 400 && payload === withSchema && slot() >= MIN_ATTEMPT_MS) {
        logGeminiFailure(model, result.status, result.data, result.raw, attempt + 1);
        payload = jsonOnly;
        result = await callGemini(model, payload, slot());
      }
      if (result.status === 400 && payload === jsonOnly && slot() >= MIN_ATTEMPT_MS) {
        logGeminiFailure(model, result.status, result.data, result.raw, attempt + 1);
        payload = base;
        result = await callGemini(model, payload, slot());
      }
      if (result.ok) return { result, model };
      last = result;
      if (result.status === 429 || (result.status !== 500 && result.status !== 503)) {
        logGeminiFailure(model, result.status, result.data, result.raw, attempt + 1);
        return { result, model };
      }
      logGeminiFailure(model, result.status, result.data, result.raw, attempt + 1);
      if (attempt < 2) await wait(retryDelay(result, attempt));
    } catch (error) {
      last = { status: 0, ok: false, data: null, raw: '', errorName: error && error.name };
      logGeminiFailure(model, 0, null, '', attempt + 1, error && error.name);
      if (attempt < 2) await wait(RETRY_DELAYS_MS[attempt]);
    }
  }
  return { result: last || { status: 503, ok: false, data: null, raw: '' }, model };
}

function extractJson(text) {
  const t = String(text || '').replace(/```json|```/gi, '').trim();
  try { return JSON.parse(t); } catch (e) {}
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a > -1 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) {} }
  return null;
}

function convert(raw, prefs) {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim().slice(0, 80);
  if (name.length < 3 || !Array.isArray(raw.ingredients)) return null;
  const i = {};
  for (const it of raw.ingredients) {
    const g = it && INGREDIENTS[it.id];
    const qty = Number(it && it.qty);
    if (!g || !Number.isFinite(qty) || qty <= 0) return null;
    const max = g.unit === 'pc' ? 4 : 400;
    if (qty > max) return null;
    i[it.id] = Math.round(qty * 100) / 100;
  }
  const ids = Object.keys(i);
  if (ids.length < 2 || ids.length > 8) return null;
  const clean = x => String(x || '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim();
  const steps = (Array.isArray(raw.steps) ? raw.steps : []).map(x => clean(x).slice(0, 280)).filter(x => x.length >= 5).slice(0, 8);
  if (steps.length < 2) return null;
  const equipment = [...new Set((Array.isArray(raw.equipment) ? raw.equipment : []).map(String))];
  if (equipment.some(e => !EQUIP_IDS.includes(e) || !prefs.equip.includes(e))) return null;
  const hasPC = raw.prep != null || raw.cook != null;
  const prep = Math.min(60, Math.max(0, Math.round(Number(raw.prep) || 0)));
  const cook = Math.min(150, Math.max(0, Math.round(Number(raw.cook) || 0)));
  const total = Math.min(180, Math.max(10, hasPC ? prep + cook : Math.round(Number(raw.minutes) || 30)));
  const prepOut = hasPC ? Math.min(prep, total) : Math.min(10, total);
  const metas = ids.map(id => INGREDIENTS[id]);
  const r = {
    n: name,
    t: total,
    p: prepOut,
    s: steps,
    eq: equipment,
    d: metas.some(m => m.d === 'viande') ? 'viande' : metas.some(m => m.d === 'poisson') ? 'poisson' : 'vegetarien',
    b: ids.includes('pates') ? 'pates' : ids.includes('riz') ? 'riz' : ids.includes('pdt') ? 'pdt' : 'autre',
    c: [...new Set(metas.flatMap(m => m.c))],
    g: [...new Set([...metas.flatMap(m => m.t), ...(Array.isArray(raw.tags) ? raw.tags : []).filter(x => AI_TAGS.includes(x))])],
    i, ids
  };
  if (prefs.avoid.some(a => AVOID_TEST[a](r))) return null;
  const id = 'ia-' + crypto.createHash('sha1').update(name + JSON.stringify(i)).digest('hex').slice(0, 10);
  delete r.ids;
  return { id, ...r };
}

function parseRecipes(text, prefs) {
  const parsed = extractJson(text);
  const list = parsed && Array.isArray(parsed.recipes) ? parsed.recipes : [];
  const seen = new Set();
  return list.map(x => convert(x, prefs)).filter(x => x && !seen.has(x.id) && seen.add(x.id)).slice(0, prefs.want);
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.GEMINI_API_KEY && !GROQ_KEY) return res.status(500).json({ error: 'cle_manquante' });
  const ip = String((req.headers && (req.headers['x-forwarded-for'] || '')) || '').split(',')[0].trim() || 'inconnue';
  if (tooMany(ip)) return res.status(429).json({ error: 'trop_de_demandes' });

  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { return res.status(400).json({ error: 'json' }); }
  const prefs = cleanPrefs(body && body.prefs);
  prefs.prices = cleanPrices(body && body.prices, prefs.store);
  const wantsFresh = !!(body && body.fresh);
  const ckey = cacheKeyOf(prefs);

  if (!wantsFresh) {
    const cached = getCached(ckey);
    if (cached && cached.recipes.length) {
      return res.status(200).json({ recipes: cached.recipes, model: cached.model, cached: true });
    }
  }

  const { system, user } = buildPrompt(prefs);
  const deadline = Date.now() + TOTAL_BUDGET_MS;

  const base = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: user }] }],
    generationConfig: { temperature: 0.9, maxOutputTokens: 16000 }
  };
  const jsonOnly = {
    ...base,
    generationConfig: { ...base.generationConfig, responseMimeType: 'application/json' }
  };
  const withSchema = {
    ...base,
    generationConfig: { ...base.generationConfig, responseMimeType: 'application/json', responseJsonSchema: SCHEMA }
  };

  try {
    let text = '';
    let usedModel = MODEL;
    let status = 502;
    let data = {};

    if (process.env.GEMINI_API_KEY) {
      let outcome = await generateWithModel(MODEL, withSchema, jsonOnly, base, deadline);
      let r = outcome.result;
      usedModel = outcome.model;

      if ((!r || !r.ok) && FALLBACK_MODEL && FALLBACK_MODEL !== MODEL && [0, 500, 503].includes(r && r.status)) {
        console.warn('Gemini primary unavailable; trying configured fallback model', JSON.stringify({ primary: MODEL, fallback: FALLBACK_MODEL, status: r && r.status }));
        outcome = await generateWithModel(FALLBACK_MODEL, withSchema, jsonOnly, base, deadline);
        r = outcome.result;
        usedModel = outcome.model;
      }

      if (r && r.ok) {
        data = r.data || {};
        text = ((((data.candidates || [])[0] || {}).content || {}).parts || []).map(p => p.text || '').join('');
      } else {
        status = r && r.status;
      }
    }

    /* Repli gratuit sur Groq si configuré et si Gemini a échoué (ex. quota 429 ou surcharge 503). */
    if (!text && GROQ_KEY && (deadline - Date.now()) >= MIN_ATTEMPT_MS) {
      const gr = await callGroq(system, user, Math.min(24000, deadline - Date.now() - 1500));
      if (gr.ok) {
        text = gr.text;
        usedModel = 'groq:' + GROQ_MODEL;
      } else {
        console.error('Groq fallback failed', JSON.stringify({ status: gr.status, raw: gr.raw }));
      }
    }

    if (!text) {
      if (status === 429) return res.status(429).json({ error: 'quota' });
      return res.status(502).json({ error: status === 503 ? 'service_indisponible' : 'ia_indisponible' });
    }

    const recipes = parseRecipes(text, prefs);
    if (!recipes.length) {
      const candidate = (data.candidates || [])[0] || {};
      console.error('AI returned no usable recipes', JSON.stringify({
        model: usedModel,
        finishReason: candidate.finishReason || null,
        blockReason: data.promptFeedback && data.promptFeedback.blockReason || null,
        responseTextLength: text.length
      }));
      return res.status(502).json({ error: 'reponse_inutilisable' });
    }
    setCached(ckey, recipes, usedModel);
    return res.status(200).json({ recipes, model: usedModel });
  } catch (e) {
    console.error('Erreur IA inattendue', JSON.stringify({ name: e && e.name, message: String(e && e.message || 'Erreur inconnue').slice(0, 500) }));
    return res.status(502).json({ error: 'ia_indisponible' });
  }
};
