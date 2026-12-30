'use strict';
/* Serveur IA international de Caddie.
   Gère le mode Semaine (3 paliers de budget : éco / équilibré / gourmet) et le mode Fête (Entrée + Plat + Dessert)
   dans 7 langues (FR, EN, DE, ES, NL, AR, IT) et 12 pays (FR, BE, CH, CA, GB, US, IE, DE, ES, NL, MA, IT).
   Revérifie strictement chaque recette renvoyée par l'IA ; l'IA n'invente jamais aucun prix et les prix restent calculés indépendamment. */
const crypto = require('crypto');
const { INGREDIENTS } = require('../lib/catalogue.js');
const { LANGUAGES, getCountry, getLang, getStore, countryName } = require('../lib/countries.js');
const { getIngredientName } = require('../i18n/ingredients.js');
const { dictOf, fmtUnitNoun } = require('../i18n/ui.js');

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = (process.env.GEMINI_FALLBACK_MODEL || '').trim();
const GROQ_MODEL = (process.env.GROQ_MODEL || 'llama-3.3-70b-versatile').trim();
const XAI_MODEL = (process.env.XAI_MODEL || 'grok-3-mini').trim();

function getFallbackProvider() {
  const groqEnv = (process.env.GROQ_API_KEY || '').trim();
  const grokEnv = (process.env.GROK_API_KEY || '').trim();
  const xaiEnv = (process.env.XAI_API_KEY || '').trim();
  if (groqEnv) return { kind: 'groq', key: groqEnv, model: GROQ_MODEL, url: 'https://api.groq.com/openai/v1/chat/completions' };
  if (grokEnv.startsWith('gsk_')) return { kind: 'groq', key: grokEnv, model: GROQ_MODEL, url: 'https://api.groq.com/openai/v1/chat/completions' };
  const xaiKey = xaiEnv || grokEnv;
  if (xaiKey) return { kind: 'xai', key: xaiKey, model: XAI_MODEL, url: 'https://api.x.ai/v1/chat/completions' };
  return null;
}

const REQUEST_TIMEOUT_MS = 38000;
const GEMINI_TIMEOUT_WITH_FALLBACK_MS = 22000;
const TOTAL_BUDGET_MS = 56000;
const FALLBACK_RESERVE_MS = 16000;
const MIN_ATTEMPT_MS = 6000;
const RETRY_DELAYS_MS = [1200, 2800];
const IDS = Object.keys(INGREDIENTS);

const WARM_CACHE = new Map();
const CACHE_TTL_MS = 15 * 60 * 1000;
const CACHE_MAX = 90;

const EQUIP_LABELS = {
  plaques: 'stovetop / hob (plaques de cuisson)',
  four: 'oven (four)',
  micro: 'microwave (micro-ondes)',
  airfryer: 'air fryer',
  cocotte: 'pressure cooker (cocotte-minute)',
  robot: 'multi-cooker (robot cuiseur)',
  mijoteuse: 'slow cooker (mijoteuse)',
  cuiseurriz: 'rice cooker (cuiseur à riz)',
  mixeur: 'blender / immersion blender (mixeur)'
};
const EQUIP_IDS = Object.keys(EQUIP_LABELS);
const DEFAULT_EQUIP = ['plaques', 'four', 'micro'];
const MAX_RECIPES = 28;
const COURSES = ['entree', 'plat', 'dessert'];

const CURRENCY_SCALE = { EUR: 1, GBP: 0.88, USD: 1.15, CAD: 1.55, CHF: 1.35, MAD: 10.5, DZD: 135 };

const TASTE_LABELS = {
  rapide: 'quick (25 min max)', eco: 'low cost / budget-friendly', leger: 'light & fresh', confort: 'comfort food', cremeux: 'creamy',
  epice: 'spicy / well-spiced', four: 'oven bakes & gratins', pates: 'pasta', riz: 'rice', pdt: 'potatoes', oeufs: 'eggs',
  poulet: 'chicken', boeuf: 'beef', poisson: 'fish & seafood', vegetarien: 'vegetarian', legumineuses: 'legumes & beans',
  francais: 'French cuisine', italien: 'Italian cuisine', mexicain: 'Tex-Mex cuisine', curry: 'curry',
  mediterraneen: 'Mediterranean cuisine', festif: 'festive & refined',
  tradition: 'classic traditional festive dinner', gastro: 'chic fine-dining gourmet menu', original: 'modern & creative festive menu',
  simple: 'stress-free make-ahead festive meal', volaille: 'festive poultry (duck, roast poultry)',
  vianderouge: 'prime red meat (beef, veal, lamb)', mer: 'seafood (scallops, salmon, prawns, noble fish)',
  foiegras: 'fine starters & foie gras', champignons_marrons: 'wild mushrooms & chestnuts',
  fromage: 'melting cheeses', chocolat: 'intense chocolate dessert',
  fruits: 'fruit dessert (pears, berries, citrus)', epices_noel: 'speculoos, honey or warm spiced dessert'
};
const AVOID_LABELS = {
  viande: 'NO meat at all', porc: 'NO pork (no bacon, lardons, ham, pork sausages)', boeuf: 'NO beef', poulet: 'NO chicken or poultry',
  poisson: 'NO fish or seafood', lactose: 'NO dairy, milk, cheese, cream, or butter', gluten: 'NO gluten (no wheat pasta, couscous, flour tortillas, puff pastry, bread)',
  oeuf: 'NO eggs', alcool: 'NO alcohol (no white wine, red wine, or cider)', foiegras: 'NO foie gras',
  crustaces: 'NO shellfish or crustaceans (no oysters, scallops, shrimp, prawns, crab, mussels, squid)',
  noix: 'NO tree nuts or peanuts (no walnuts, hazelnuts, almonds, pistachios, pine nuts, cashews, peanut butter)',
  champignons: 'NO mushrooms', oignons: 'NO onions, shallots, scallions, or garlic', poivrons: 'NO bell peppers',
  tomate: 'NO tomatoes, tomato sauce, or tomato paste', legumineuses: 'NO legumes (no lentils, chickpeas, beans, hummus)',
  coco: 'NO coconut milk or coconut', epice: 'NO spicy food'
};
const AI_TAGS = ['cremeux', 'leger', 'confort', 'italien', 'francais', 'mexicain', 'curry', 'mediterraneen', 'oeufs', 'legumineuses', 'four', 'epice', 'festif', 'tradition', 'gastro', 'original', 'simple', 'volaille', 'vianderouge', 'mer', 'foiegras', 'champignons_marrons', 'fromage', 'chocolat', 'fruits', 'epices_noel'];

const has = (r, ids) => r.ids.some(i => ids.includes(i));
const AVOID_IDS = {
  alcool: ['vinblanc', 'vinrouge', 'cidre'],
  foiegras: ['foiegras'],
  crustaces: ['crevettes', 'crevettessurg', 'gambas', 'stjacques', 'huitres', 'moules', 'calamars', 'calamarssurg', 'crabe'],
  noix: ['noix', 'noisettes', 'amandes', 'pistaches', 'pignons', 'cajou', 'beurrecacahuete'],
  champignons: ['champis', 'pleurotes', 'shiitake', 'cepessecs', 'champiforest'],
  oignons: ['oignons', 'oignonrouge', 'echalote', 'cebette', 'ail', 'confitoignon', 'ailfinesherbes', 'pdtpersillade'],
  poivrons: ['poivrons', 'poivronrouge', 'poivronjaune', 'ratatouillesurg'],
  tomate: ['tomates', 'tomcerise', 'passata', 'tomconc', 'tomsechees', 'concentretom', 'pestorosso', 'ratatouillesurg'],
  legumineuses: ['lentilles', 'lentcorail', 'lentbeluga', 'poischiches', 'harirouges', 'hariblancs', 'flageolets', 'poiscasses', 'houmous', 'edamame', 'feves'],
  coco: ['laitcoco', 'cremecoco', 'cocorapee']
};
const AVOID_TEST = {
  viande: r => r.d === 'viande', poisson: r => r.d === 'poisson', porc: r => r.c.includes('porc'),
  boeuf: r => r.g.includes('boeuf'), poulet: r => r.g.includes('poulet'),
  lactose: r => r.c.includes('lactose'), gluten: r => r.c.includes('gluten'), oeuf: r => r.c.includes('oeuf'),
  alcool: r => has(r, AVOID_IDS.alcool),
  foiegras: r => has(r, AVOID_IDS.foiegras),
  crustaces: r => has(r, AVOID_IDS.crustaces),
  noix: r => has(r, AVOID_IDS.noix),
  champignons: r => has(r, AVOID_IDS.champignons), oignons: r => has(r, AVOID_IDS.oignons), poivrons: r => has(r, AVOID_IDS.poivrons),
  tomate: r => has(r, AVOID_IDS.tomate),
  legumineuses: r => has(r, AVOID_IDS.legumineuses),
  coco: r => has(r, AVOID_IDS.coco), epice: r => r.g.includes('epice')
};
const BASE_PATES = ['pates', 'tagliatelles', 'lasagnes'];
const BASE_RIZ = ['riz', 'rizbasmati', 'rizarborio', 'rizcomplet'];
const BASE_PDT = ['pdt', 'pdtgrenaille', 'pommesnoisettes', 'frites', 'pdtpersillade'];
const NOEL_CASUAL_SKIP = new Set(['surimi', 'merguez', 'painburger', 'frites', 'ramen', 'chipolatas', 'rillettes', 'maquereauxboite', 'sardines', 'cornichons', 'painmie', 'beurrecacahuete']);
const SEMAINE_NOEL_ONLY = new Set(['foiegras', 'huitres', 'oeufstruite', 'chapondinde', 'pintade', 'sourisagneau', 'boudinblanc', 'painepices', 'crememarrons', 'confitoignon', 'confitfigue', 'blinis', 'cremeanglaise', 'chocolatblanc']);
/* Strictly banned in Weekly Mode (savory lunch/dinner meals only — never desserts or sweet breakfasts) */
const WEEKLY_DESSERT_IDS = new Set([
  'chocolat', 'chocolatlait', 'chocolatblanc', 'cacao',
  'speculoos', 'boudoirs', 'patesablee', 'painepices',
  'cremeanglaise', 'crememarrons', 'compote',
  'fruitsrouges', 'fraises', 'framboises', 'myrtilles',
  'bananes', 'poires', 'kiwi', 'floconsavoine', 'sirop_erable', 'mascarpone'
]);

/* Country-specific uncommon specialty items to deprioritize unless locally priced */
const COUNTRY_RARE = {
  US: new Set(['pintade', 'boudinblanc', 'boudinnoir', 'paupiette', 'saucissefumee', 'rillettes', 'flageolets', 'saintnectaire', 'cantal', 'reblochon', 'pdtpersillade', 'oeufstruite']),
  CA: new Set(['pintade', 'boudinblanc', 'boudinnoir', 'paupiette', 'saucissefumee', 'flageolets', 'saintnectaire', 'cantal']),
  GB: new Set(['pintade', 'boudinblanc', 'paupiette', 'saucissefumee', 'rillettes', 'flageolets', 'saintnectaire', 'cantal', 'pdtpersillade']),
  IE: new Set(['pintade', 'boudinblanc', 'paupiette', 'saucissefumee', 'rillettes', 'flageolets', 'saintnectaire', 'cantal', 'pdtpersillade']),
  MA: new Set(['lardons', 'jambon', 'jamboncru', 'bacon', 'poitrinefumee', 'filetmignon', 'coteporc', 'echineporc', 'rotiporc', 'saucisses', 'chipolatas', 'saucissefumee', 'boudinblanc', 'boudinnoir', 'pancetta', 'rillettes', 'viandehacheeporc', 'chorizo', 'vinblanc', 'vinrouge', 'cidre', 'foiegras', 'reblochon', 'saintnectaire', 'cantal']),
  DZ: new Set(['lardons', 'jambon', 'jamboncru', 'bacon', 'poitrinefumee', 'filetmignon', 'coteporc', 'echineporc', 'rotiporc', 'saucisses', 'chipolatas', 'saucissefumee', 'boudinblanc', 'boudinnoir', 'pancetta', 'rillettes', 'viandehacheeporc', 'chorizo', 'vinblanc', 'vinrouge', 'cidre', 'foiegras', 'huitres', 'oeufstruite', 'pintade', 'reblochon', 'saintnectaire', 'cantal'])
};

function ingForbidden(id, avoid) {
  const g = INGREDIENTS[id];
  if (!g) return true;
  for (const a of avoid) {
    if (a === 'viande' && g.d === 'viande') return true;
    if (a === 'poisson' && g.d === 'poisson') return true;
    if ((a === 'porc' || a === 'lactose' || a === 'gluten' || a === 'oeuf') && g.c.includes(a)) return true;
    if ((a === 'boeuf' || a === 'poulet' || a === 'epice') && g.t.includes(a)) return true;
    if (AVOID_IDS[a] && AVOID_IDS[a].includes(id)) return true;
  }
  return false;
}

const NOEL_LUXURY_ONLY = new Set(['foiegras', 'huitres', 'sourisagneau', 'rotiboeuf']);
const NOEL_ECO_SKIP = new Set(['foiegras', 'huitres', 'stjacques', 'sourisagneau', 'chapondinde', 'pintade', 'magret', 'gambas', 'entrecote', 'rotiboeuf', 'cepessecs', 'oeufstruite']);

const isFeteMode = m => m === 'fete' || m === 'noel';

function allowedIngredientIds(p, tier, dealsSet) {
  const isNoel = isFeteMode(p.mode);
  const countryCfg = getCountry(p.country);
  const bCfg = countryCfg.budget;
  const perGuest = p.budget / Math.max(1, p.people);
  const rareSet = COUNTRY_RARE[countryCfg.code] || null;
  const base = IDS.filter(id => !ingForbidden(id, p.avoid) && (isNoel || !WEEKLY_DESSERT_IDS.has(id)));
  const filtered = base.filter(id => {
    const g = INGREDIENTS[id];
    if (!isNoel && WEEKLY_DESSERT_IDS.has(id)) return false;
    if (rareSet && rareSet.has(id) && p.prices[id] == null) {
      // In Morocco and Algeria, strictly skip pork & cooking alcohol by default unless user explicitly asks in note
      if (countryCfg.code === 'MA' || countryCfg.code === 'DZ') return false;
      return false;
    }
    if (dealsSet && dealsSet.has(id)) return true;
    if (isNoel) {
      if (NOEL_CASUAL_SKIP.has(id)) return false;
      if (perGuest < bCfg.ecoGuest) return !NOEL_ECO_SKIP.has(id);
      if (perGuest < bCfg.ecoGuest * 1.5) return !NOEL_LUXURY_ONLY.has(id);
      return true;
    }
    if (tier === 'eco') return (g.tier === 'eco' || g.tier === 'std') && !SEMAINE_NOEL_ONLY.has(id);
    if (tier === 'equilibre') return !SEMAINE_NOEL_ONLY.has(id);
    return !['foiegras', 'huitres', 'oeufstruite', 'chapondinde', 'painepices', 'blinis'].includes(id);
  });
  return filtered.length >= 35 ? filtered : base;
}

const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) hits.clear();
  return list.length > 10;
}

function cleanPrefs(p) {
  p = p && typeof p === 'object' ? p : {};
  const num = (v, min, max, def) => { v = Number(v); return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def; };
  const cleanTxt = (v, max) => String(v || '').replace(/<[^>]*>/g, '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  const mode = isFeteMode(p.mode) ? 'fete' : 'semaine';
  const countryCfg = getCountry(p.country || 'FR');
  const langCfg = getLang(p.lang || countryCfg.defaultLang || 'fr');
  const storeCfg = getStore(countryCfg.code, p.store);
  const maxBudget = countryCfg.currency === 'DZD' ? 250000 : countryCfg.currency === 'MAD' ? 15000 : 3000;
  const defBudget = mode === 'fete' ? countryCfg.budget.feteDefault : countryCfg.budget.weekDefault;
  const avoid = (Array.isArray(p.avoid) ? p.avoid : []).filter(x => AVOID_TEST[x]).slice(0, 15);
  return {
    mode,
    country: countryCfg.code,
    currency: countryCfg.currency,
    lang: langCfg.code,
    people: Math.round(num(p.people, 1, 12, mode === 'fete' ? 4 : 2)),
    meals: mode === 'fete' ? 3 : Math.round(num(p.meals, 1, 14, 6)),
    budget: num(p.budget, 1, maxBudget, defBudget),
    store: storeCfg.id,
    tastes: (Array.isArray(p.tastes) ? p.tastes : []).filter(x => TASTE_LABELS[x]).slice(0, 12),
    avoid,
    equip: Array.isArray(p.equip) ? [...new Set(p.equip.filter(x => EQUIP_IDS.includes(x)))] : DEFAULT_EQUIP,
    note: cleanTxt(p.note, 280),
    feedback: cleanTxt(p.feedback, 280),
    avoidNames: (Array.isArray(p.avoidNames) ? p.avoidNames : []).map(x => cleanTxt(x, 80)).filter(Boolean).slice(0, 16),
    prices: {}
  };
}

function cleanPrices(raw, countryCode, storeId) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  const countryCfg = getCountry(countryCode);
  const storeCfg = getStore(countryCfg.code, storeId);
  const sc = CURRENCY_SCALE[countryCfg.currency] || 1;
  IDS.forEach(id => {
    const v = Number(raw[id]);
    if (!Number.isFinite(v) || v <= 0) return;
    if (countryCfg.hasLocalBaseline) {
      const ref = INGREDIENTS[id].price * (storeCfg.k || 1);
      if (v >= ref * 0.28 && v <= ref * 3.5) out[id] = Math.round(v * 100) / 100;
    } else {
      const approxRef = INGREDIENTS[id].price * sc;
      if (v >= Math.min(0.15 * sc, approxRef * 0.15) && v <= Math.max(120 * sc, approxRef * 5.5)) {
        out[id] = Math.round(v * 100) / 100;
      }
    }
  });
  return out;
}

function budgetTierOf(p) {
  const b = getCountry(p.country).budget;
  if (isFeteMode(p.mode)) {
    const perGuest = p.budget / Math.max(1, p.people);
    return perGuest < b.ecoGuest ? 'eco' : perGuest <= b.eqGuest ? 'equilibre' : 'gourmet';
  }
  const perMeal = p.budget / Math.max(1, p.meals * p.people);
  return perMeal <= b.ecoMeal ? 'eco' : perMeal <= b.eqMeal ? 'equilibre' : 'gourmet';
}

function cacheKeyOf(p) {
  const fete = isFeteMode(p.mode);
  const sc = CURRENCY_SCALE[p.currency] || 1;
  const unit = fete ? (p.budget / Math.max(1, p.people)) : (p.budget / Math.max(1, p.meals * p.people));
  const step = (fete ? 2 : 0.5) * sc;
  const bucket = Math.round((unit / step)) * step;
  return JSON.stringify({
    md: fete ? 'fete' : 'semaine',
    c: p.country,
    cur: p.currency,
    l: p.lang,
    s: p.store,
    m: p.meals,
    pm: Math.round(bucket * 100) / 100,
    t: [...p.tastes].sort(),
    a: [...p.avoid].sort(),
    e: [...p.equip].sort(),
    n: p.note || ''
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
  const isNoel = isFeteMode(p.mode);
  const countryCfg = getCountry(p.country);
  const storeCfg = getStore(p.country, p.store);
  const langCfg = LANGUAGES[p.lang] || LANGUAGES.fr;
  const cur = countryCfg.currency;
  const cName = countryName(p.country, 'en');
  const tier = budgetTierOf(p);
  p.want = isNoel ? 9 : Math.min(MAX_RECIPES, p.meals * 2);
  const perMeal = Math.round((p.budget / (p.meals * p.people)) * 100) / 100;
  const perGuest = Math.round((p.budget / p.people) * 100) / 100;

  const sc = CURRENCY_SCALE[cur] || 1;
  const ratio = id => p.prices[id] / (INGREDIENTS[id].price * sc * (storeCfg.k || 1));
  const live = Object.keys(p.prices).filter(id => !ingForbidden(id, p.avoid) && (isNoel || !WEEKLY_DESSERT_IDS.has(id)));
  const deals = live.filter(id => ratio(id) <= 0.85).sort((a, b) => ratio(a) - ratio(b)).slice(0, 8);
  const dear = live.filter(id => ratio(id) >= 1.28).sort((a, b) => ratio(b) - ratio(a)).slice(0, 6);
  const allowedIds = allowedIngredientIds(p, tier, new Set(deals));

  // Put locally priced ingredients first so the AI strongly prefers verified local prices!
  const sortedIds = [...allowedIds].sort((a, b) => {
    const pa = p.prices[a] != null ? 0 : 1;
    const pb = p.prices[b] != null ? 0 : 1;
    return pa - pb;
  });

  const locName = id => getIngredientName(id, p.lang, INGREDIENTS[id].name);

  const catalogue = sortedIds.map(id => {
    const g = INGREDIENTS[id];
    const nounLoc = g.noun ? fmtUnitNoun(p.lang, g.noun, 1) : '';
    const unit = g.unit === 'pc' ? `pc(${nounLoc || g.noun})` : g.unit;
    let priceStr;
    if (p.prices[id] != null) {
      priceStr = `${p.prices[id]} ${cur}`;
    } else if (countryCfg.hasLocalBaseline) {
      priceStr = `${Math.round(g.price * (storeCfg.k || 1) * 100) / 100} ${cur} (est)`;
    } else {
      priceStr = 'unpriced';
    }
    return `${id}|${locName(id)}|${unit}|${g.pack}=${priceStr}`;
  }).join('\n');

  const minGuest = Math.round(perGuest * (tier === 'eco' ? 0.65 : tier === 'gourmet' ? 0.80 : 0.72) * 10) / 10;
  const maxGuest = Math.round(perGuest * 0.96 * 10) / 10;

  const tierGuidance = tier === 'eco'
    ? (isNoel
      ? `- SMART FESTIVE BUDGET: compose a warm, crowd-pleasing 3-course festive menu sharing affordable versatile ingredients across courses, aiming for ${minGuest}–${maxGuest} ${cur} PER GUEST (Starter + Main + Dessert).`
      : `- TIGHT BUDGET / ANTI-INFLATION: reuse the exact same base packs across multiple recipes (onions, carrots, cabbage, squash, pasta, rice, lentils, eggs, potatoes, tofu) to minimize purchased packs and avoid exceeding ${perMeal} ${cur}/meal/person.`)
    : tier === 'gourmet'
      ? (isNoel
        ? `- GRAND GOURMET FESTIVE DINNER: the user has a generous budget! Aim for ${minGuest}–${maxGuest} ${cur} PER GUEST (Starter + Main + Dessert) using elevated festive proteins, seafood, cheeses, homemade sauces, and refined sides.`
        : `- GOURMET / GENEROUS BUDGET: do NOT make ultra-cheap basic dishes! Aim for 80%–95% of ${perMeal} ${cur}/meal/person with refined proteins, fish/seafood, quality cheeses, fresh herbs, and homemade sauces.`)
      : (isNoel
        ? `- BALANCED FESTIVE MENU: compose a generous, celebratory 3-course dinner (dinner party, birthday, celebration) aiming for ${minGuest}–${maxGuest} ${cur} PER GUEST.`
        : `- BALANCED WEEKLY MENU: aim for 75%–95% of ${perMeal} ${cur}/meal/person with varied, appetizing home cooking.`);

  const pricedRule = !countryCfg.hasLocalBaseline && live.length >= 20
    ? `- VERIFIED LOCAL PRICES PRIORITY: ${live.length} ingredients in the list have a real verified local price in ${cur} (shown at the top of the list), while others are marked "unpriced". Strongly prioritize ingredients that have a verified ${cur} price (aim for at least 85%–100% priced ingredients in every recipe) so the user's basket total is accurate. NEVER invent or output prices.`
    : '- NEVER output or invent any prices: prices are calculated independently on the client from verified local data.';

  const allowedTags = isNoel
    ? AI_TAGS
    : AI_TAGS.filter(t => !['chocolat', 'fruits', 'epices_noel', 'foiegras'].includes(t));

  const system = [
    isNoel
      ? `You are an expert home-dining chef creating festive 3-course menus (Starter, Main Course, Dessert) tailored to shoppers in ${cName} (${storeCfg.n}, currency: ${cur}). Do not add "Christmas" / "de Noël" to dish titles unless explicitly requested.`
      : `You are an expert home cook creating varied, budget-smart SAVORY weekly lunch and dinner main-course meals tailored to shoppers in ${cName} (${storeCfg.n}, currency: ${cur}).`,
    `MANDATORY OUTPUT LANGUAGE: Write ALL recipe "name", "steps", and "tip" fields 100% in natural, idiomatic ${langCfg.aiName} (ISO code: "${p.lang}"). Never mix another language into "name", "steps", or "tip". (Exception: "photoQuery" MUST always be 2–3 simple English words).`,
    `LOCAL CULINARY CONTEXT (${cName}): ${countryCfg.culinaryHint}`,
    'Strict rules:',
    '- Use ONLY ingredients from the provided list, with their exact "id".',
    isNoel
      ? '- CRITICAL QUANTITY RULE: every "qty" is STRICTLY FOR 1 SINGLE PERSON (1 individual serving), NEVER for the whole table! Examples for 1 person: main meat/fish = 150–180 g; starter scallops/salmon/shrimp = 70–100 g; vegetables/side = 150–220 g; chocolate = 35–55 g; cream/mascarpone = 35–65 g/ml; butter = 15–30 g; eggs = 0.5 or 1. NEVER exceed 250 g for a single ingredient.'
      : '- STRICTLY SAVORY MAIN MEALS ONLY (NO DESSERTS, NO SWEET DISHES): NEVER generate desserts, cakes, sweet tarts, crumbles, cookies, mousses, tiramisu, sweet crepes, pancakes, French toast, rice pudding, porridge, fruit salads, or sweet breakfasts! Every single recipe MUST be a savory lunch or dinner main course.\n- CRITICAL QUANTITY RULE: every "qty" is STRICTLY FOR 1 SINGLE PERSON (1 individual serving), NEVER for the whole table! Examples for 1 person: meat/fish = 130–180 g; dry pasta/rice/grains = 75–100 g; potatoes/vegetables = 180–250 g; cream = 35–55 ml; cheese = 25–50 g; butter = 10–20 g; eggs = 1 or 2. NEVER exceed 250 g for a single ingredient.',
    '- COMPLETE MAIN DISH STRUCTURE (both Weekly meals AND Festive "plat"): a main dish MUST NEVER be just a meat/fish + a sauce! Every main dish MUST include: (1) a main savory protein/element (meat, fish, eggs, savory cheese, tofu, or legumes) + (2) AT LEAST ONE substantial savory side (starch and/or vegetable: potatoes, sweet potato, rice, pasta, gnocchi, polenta, quinoa, couscous, green beans, leeks, carrots, zucchini, broccoli, fennel, mushrooms, gratin…) + (3) a sauce or aromatic finish.',
    '- Each recipe uses 4 to 7 ingredients. Assume basic pantry staples (salt, pepper, cooking oil, sugar, flour, basic dried spices) are already at home — never list them as ingredients.',
    isNoel
      ? `- Generate EXACTLY 9 recipes: 3 starters ("course":"entree"), 3 festive main courses ("course":"plat"), and 3 festive desserts ("course":"dessert"), ALL with quantities FOR 1 SINGLE PERSON. Target per-person split: Starter ~${Math.round(perGuest * 0.25 * 10) / 10} ${cur}, Main ~${Math.round(perGuest * 0.50 * 10) / 10} ${cur}, Dessert ~${Math.round(perGuest * 0.20 * 10) / 10} ${cur}.`
      : `- Recipes doable in 15 to 60 minutes, all distinct savory main meals, with at most two dishes sharing the same starch base (pasta, rice, or potatoes).`,
    '- Use ONLY the kitchen equipment available to the user.',
    `- Each recipe has 5 to 7 clear, detailed cooking steps in ${langCfg.aiName} (1–2 sentences per step, 15–45 words): specify cuts, heat level or oven temperature, exact minutes, visual doneness cues, and seasoning. Refer to ingredients by their ${langCfg.aiName} name, NEVER by internal id.`,
    isNoel
      ? `- Include "tip" (1 concise chef tip in ${langCfg.aiName}, max 25 words) and "photoQuery": EXACTLY 2 to 3 simple ENGLISH words describing ONLY the finished dish (e.g. "baked salmon", "roast duck breast", "seared scallops", "chocolate lava cake", "mushroom risotto").`
      : `- Include "tip" (1 concise chef tip in ${langCfg.aiName}, max 25 words) and "photoQuery": EXACTLY 2 to 3 simple ENGLISH words describing ONLY the finished savory dish (e.g. "baked salmon rice", "roast chicken potatoes", "lentil coconut curry", "mushroom pasta", "beef vegetable stew").`,
    '- "prep" = prep minutes, "cook" = cook minutes. "equipment" lists only the used equipment IDs.',
    '- Strictly respect all excluded foods and any user free-text note.',
    tierGuidance,
    pricedRule,
    isNoel
      ? '- Respond ONLY with valid JSON: {"recipes":[{"name":"...","course":"entree|plat|dessert","prep":15,"cook":20,"equipment":["four"],"tags":["festif"],"tip":"...","photoQuery":"...","ingredients":[{"id":"...","qty":80}],"steps":["..."]}]}'
      : '- Respond ONLY with valid JSON: {"recipes":[{"name":"...","prep":10,"cook":20,"equipment":["plaques"],"tags":["..."],"tip":"...","photoQuery":"...","ingredients":[{"id":"...","qty":100}],"steps":["..."]}]}',
    `- Allowed tags: ${allowedTags.join(', ')}.`
  ].join('\n');

  const user = [
    `Output language: ${langCfg.aiName} (${p.lang}). Country: ${cName} (${p.country}), Store: ${storeCfg.n}, Currency: ${cur}.`,
    isNoel
      ? 'Compose a 3-course festive menu selection (quantities STRICTLY FOR 1 SINGLE PERSON): EXACTLY 3 starters (course="entree"), 3 mains (course="plat"), and 3 desserts (course="dessert") = 9 distinct recipes.'
      : `Compose exactly ${p.want} distinct SAVORY lunch/dinner main-course recipes (ZERO desserts, ZERO sweet dishes — twice the ${p.meals} requested meals), with quantities FOR 1 SINGLE PERSON.`,
    `Available kitchen equipment: ${p.equip.length ? p.equip.map(e => `${e} (${EQUIP_LABELS[e]})`).join(', ') : 'no cooking appliance, cold no-cook dishes only'}.`,
    isNoel
      ? `Target cost per guest (Starter + Main + Dessert combined): between ${minGuest} ${cur} and ${maxGuest} ${cur} per guest (tier: ${tier}).`
      : `Target cost: around ${perMeal} ${cur} per person per meal (tier: ${tier}).`,
    p.tastes.length ? `Cravings / preferences: ${p.tastes.map(t => TASTE_LABELS[t]).join(', ')}.` : 'Cravings: open to variety.',
    p.avoid.length ? `STRICTLY EXCLUDE: ${p.avoid.map(a => AVOID_LABELS[a]).join(' ; ')}.` : 'Exclusions: none.',
    p.note ? `User free-text note: ${p.note}.` : '',
    p.feedback ? `USER FEEDBACK ON PREVIOUS PROPOSAL (must address this): ${p.feedback}.` : '',
    p.avoidNames.length ? `Previously shown dishes — DO NOT repeat: ${p.avoidNames.join(' ; ')}.` : '',
    deals.length ? `Current local good-value items: ${deals.map(id => `${locName(id)} (${id})`).join(', ')}.` : '',
    dear.length ? `Currently pricier items: ${dear.map(id => `${locName(id)} (${id})`).join(', ')}.` : '',
    '',
    `Allowed ingredients (id|localized_name|unit|pack_size=local_pack_price_in_${cur}) :`,
    catalogue
  ].filter(Boolean).join('\n');
  return { system, user, tier };
}

function buildSchema(isNoel) {
  const props = {
    name: { type: 'string' },
    prep: { type: 'integer' },
    cook: { type: 'integer' },
    equipment: { type: 'array', items: { type: 'string', enum: EQUIP_IDS } },
    steps: { type: 'array', items: { type: 'string' } },
    tip: { type: 'string' },
    photoQuery: { type: 'string' },
    tags: { type: 'array', items: { type: 'string' } },
    ingredients: {
      type: 'array',
      items: { type: 'object', properties: { id: { type: 'string' }, qty: { type: 'number' } }, required: ['id', 'qty'] }
    }
  };
  const req = ['name', 'prep', 'cook', 'equipment', 'ingredients', 'steps'];
  if (isNoel) {
    props.course = { type: 'string', enum: COURSES };
    req.push('course');
  }
  return {
    type: 'object',
    properties: { recipes: { type: 'array', items: { type: 'object', properties: props, required: req } } },
    required: ['recipes']
  };
}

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
      status: response.status, ok: response.ok, data,
      raw: raw.slice(0, 4000), retryAfter: response.headers.get('retry-after')
    };
  } finally { clearTimeout(timer); }
}

async function callOpenAICompat(provider, system, user, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || 18000);
  try {
    const body = {
      model: provider.model,
      temperature: 0.72,
      max_tokens: 7500,
      response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
    };
    const response = await fetch(provider.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.key}` },
      body: JSON.stringify(body),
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
    model, status: status || null, providerStatus: providerError.status || null,
    message: String(providerError.message || raw || errorName || 'Erreur inconnue').slice(0, 1200),
    attempt, errorName: errorName || null
  }));
}

async function generateWithModel(model, withSchema, jsonOnly, base, deadline, reqTimeoutMs) {
  let payload = withSchema;
  let last = null;
  const maxReq = reqTimeoutMs || REQUEST_TIMEOUT_MS;
  const slot = () => Math.min(maxReq, deadline - Date.now() - 1500);
  for (let attempt = 0; attempt < 3; attempt++) {
    const ms = slot();
    if (ms < MIN_ATTEMPT_MS) break;
    try {
      let result = await callGemini(model, payload, ms);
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

const GARNISH_PROTEINS = new Set(['lardons', 'poitrinefumee', 'bacon', 'jamboncru', 'jambon', 'pancetta', 'chorizo', 'anchois', 'oeufstruite', 'foiegras', 'saumonfume', 'truitefumee', 'surimi', 'rillettes', 'nuocmam']);
const AROMATICS_ONLY = new Set(['oignons', 'oignonrouge', 'echalote', 'cebette', 'ail', 'citron', 'citronvert', 'persil', 'coriandre', 'basilic', 'ciboulette', 'menthe', 'thym', 'romarin', 'gingembre', 'pimentfrais']);
const SWEET_FRUITS = new Set([
  'pommes', 'poires', 'bananes', 'orange', 'clementine', 'fraises', 'framboises',
  'myrtilles', 'raisin', 'figues', 'kiwi', 'grenade', 'mangue', 'ananas',
  'fruitsrouges', 'manguesurg', 'compote', 'raisinssecs', 'cranberries', 'cocorapee'
]);
const STARCH_SIDES = new Set(['pates', 'tagliatelles', 'gnocchis', 'lasagnes', 'nouillesriz', 'udon', 'ramen', 'riz', 'rizbasmati', 'rizarborio', 'rizcomplet', 'quinoa', 'boulgour', 'ble', 'semoule', 'polenta', 'lentilles', 'lentcorail', 'lentbeluga', 'poischiches', 'harirouges', 'hariblancs', 'flageolets', 'poiscasses', 'mais', 'chataignes', 'tortilla', 'painburger', 'painpita', 'naan', 'painmie', 'baguette', 'patefeuil', 'patebrisee', 'patepizza', 'bricks', 'artichauts', 'cepessecs']);
const SAVORY_CHEESES = new Set(['gruyere', 'parmesan', 'mozza', 'chevre', 'brie', 'feta', 'comte', 'emmental', 'burrata', 'roquefort', 'bleu', 'camembert', 'reblochon', 'raclette', 'cantal', 'cheddar', 'halloumi', 'pecorino', 'gorgonzola', 'saintnectaire', 'ailfinesherbes']);
const SAVORY_CORE_EXTRA = new Set(['pates', 'tagliatelles', 'gnocchis', 'lasagnes', 'nouillesriz', 'udon', 'ramen', 'rizarborio', 'quinoa', 'boulgour', 'ble', 'polenta', 'lentilles', 'lentcorail', 'lentbeluga', 'poischiches', 'harirouges', 'hariblancs', 'flageolets', 'poiscasses', 'mais', 'chataignes', 'tortilla', 'painburger', 'painpita', 'naan', 'patepizza', 'bricks', 'tofu', 'tofufume', 'tempeh', 'houmous', 'tomconc', 'passata', 'concentretom', 'tomsechees', 'pesto', 'pestorosso', 'tapenade', 'olivesnoires', 'olivesvertes', 'capres', 'cornichons', 'artichauts', 'cepessecs', 'saucesoja', 'teriyaki', 'nuocmam', 'sriracha', 'harissa', 'curry', 'curryrouge', 'curryvert', 'miso', 'tahini', 'moutardeanc', 'balsamique', 'confitoignon']);
const DESSERT_NAME_RE = /\b(dessert|tiramisu|brownies?|cookies?|muffins?|cupcakes?|cheesecakes?|carrot\s*cake|lava\s*cake|yule\s*log|panna\s*cotta|creme\s*brulee|crema\s*catalana|natillas|pavlova|meringues?|macarons?|profiteroles?|eclairs?|clafoutis|far\s*breton|kouign\s*amann|galette\s*des\s*rois|frangipane|strudel|apfelstrudel|apfelkuchen|kaiserschmarrn|cannoli|crostata|tarte\s*tatin|fondant\s*au\s*chocolat|moelleux\s*au\s*chocolat|mousse\s*au\s*chocolat|chocolate\s*(cake|lava|mousse|tart|pie|fondant)|gateaux?\s*(au\s*(chocolat|yaourt|citron|fromage\s*blanc|miel)|aux\s*(pommes|poires|fruits|carottes|noix|amandes|fraises|framboises)|de\s*(riz|semoule))|riz\s*au\s*lait|rice\s*pudding|milchreis|arroz\s*con\s*leche|rijstepap|semoule\s*au\s*lait|pain\s*perdu|brioche\s*perdue|french\s*toast|arme\s*ritter|torrijas|wentelteefjes|porridge|granola|oatmeal|bircher|smoothies?|milkshakes?|salade\s*de\s*fruits|fruit\s*salad|obstsalat|macedonia|fruitsalade|(apple|pear|fruit|berry|pumpkin|sweet\s*potato)\s*(pie|tart|crumble|crisp|cake|cobbler)|crumble\s*(aux?|de)\s*(pommes?|poires?|fruits?|rouges?|framboises?|myrtilles?|fraises?)|chaussons?\s*aux\s*pommes|tarte\s*aux\s*(pommes|poires|fraises|framboises|myrtilles|fruits|citron|noix|amandes|figues|prunes|abricots)|tarte\s*(au\s*(chocolat|citron|sucre|fromage\s*blanc)|bourdaloue|normande|sucree)|tarta\s*de\s*(manzana|pera|queso|chocolate|frutas)|appeltaart|torta\s*(di\s*mele|al\s*cioccolato|dolce)|pancakes?|sweet\s*crepes?|crepes?\s*(sucrees?|suzette|chocolat|confiture|miel|pommes?)|gaufres?\s*sucrees?|poffertjes|churros?|donuts?|beignets?\s*(sucres?|aux\s*pommes)|baklava|makrout|makroud|basbousa|qalb\s*el\s*louz|kalb\s*el\s*louz|baghrir|zlabia|zalabia|chebakia|sfenj|tamina|griwech|kunafa|knafeh|mahalabia|umm\s*ali|pudding|custard|sorbet|ice\s*cream|gelato|flan\s*(patissier|vanille|coco|caramel|sucre)|compote|verrines?\s*(sucrees?|poires?|fruits?|chocolat|speculoos))\b|تيراميسو|حلوى|تحلية|بسبوسة|بقلاوة|مقروط|قلب\s*اللوز|بغرير|زلابية|شباكية|سفنج|طمينة|كنافة|مهلبية|أم\s*علي|قطايف|أرز\s*بالحليب|سلطة\s*فواكه|كيك|كعكة|كرومبل|بان\s*كيك/i;

function isSubstantialSide(id) {
  const g = INGREDIENTS[id];
  if (!g || SWEET_FRUITS.has(id)) return false;
  if (STARCH_SIDES.has(id)) return true;
  if (g.rayon === 'legumes' && !AROMATICS_ONLY.has(id)) return true;
  if (g.rayon === 'surgeles' && g.d !== 'poisson') return true;
  return false;
}

function hasSavoryMealAnchor(ids) {
  return ids.some(id => {
    const g = INGREDIENTS[id];
    if (!g) return false;
    if (g.d === 'viande' || g.d === 'poisson') return true;
    if (g.rayon === 'legumes' && !SWEET_FRUITS.has(id) && !AROMATICS_ONLY.has(id)) return true;
    if (g.rayon === 'surgeles' && g.d !== 'poisson' && !SWEET_FRUITS.has(id)) return true;
    if (SAVORY_CHEESES.has(id) || SAVORY_CORE_EXTRA.has(id)) return true;
    return false;
  });
}

function isDessertOrSweetDish(name, pq, tags, ids, rawCourse) {
  if (rawCourse === 'dessert') return true;
  if (ids.some(id => WEEKLY_DESSERT_IDS.has(id))) return true;
  if (!hasSavoryMealAnchor(ids)) return true;
  if (Array.isArray(tags) && tags.some(t => t === 'chocolat' || t === 'epices_noel')) return true;
  const norm = `${name || ''} ${pq || ''}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return DESSERT_NAME_RE.test(norm) || DESSERT_NAME_RE.test(`${name || ''} ${pq || ''}`);
}

function cleanStepIds(text, ids, lang) {
  let out = text;
  for (const id of ids) {
    const label = getIngredientName(id, lang, INGREDIENTS[id].name).toLowerCase();
    const firstWord = label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[\s'-]+/)[0];
    if (id.length >= 6 && id !== firstWord && out.includes(id)) {
      out = out.replace(new RegExp(`\\b${id}\\b`, 'g'), label);
    }
  }
  return out;
}

function convert(raw, prefs) {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim().slice(0, 90);
  if (name.length < 2 || !Array.isArray(raw.ingredients)) return null;
  const course = isFeteMode(prefs.mode) ? (COURSES.includes(raw.course) ? raw.course : null) : null;
  if (isFeteMode(prefs.mode) && !course) return null;
  const i = {};
  for (const it of raw.ingredients) {
    const g = it && INGREDIENTS[it.id];
    let qty = Number(it && it.qty);
    if (!g || !Number.isFinite(qty) || qty <= 0) return null;
    const max = g.unit === 'pc' ? (g.pack >= 10 ? 12 : 4) : 450;
    if (qty > max) return null;
    if (course === 'plat' && (g.d === 'viande' || g.d === 'poisson') && g.unit === 'g' && !GARNISH_PROTEINS.has(it.id) && qty < 130) {
      qty = 150;
    } else if (course === 'entree' && it.id === 'foiegras' && qty < 45) {
      qty = 50;
    } else if (course === 'entree' && ['stjacques', 'saumonfume', 'truitefumee', 'crevettes', 'gambas'].includes(it.id) && qty < 60) {
      qty = 75;
    }
    i[it.id] = Math.round(qty * 100) / 100;
  }
  const ids = Object.keys(i);
  if (ids.length < 2 || ids.length > 8) return null;
  if ((!isFeteMode(prefs.mode) || course === 'plat') && !ids.some(isSubstantialSide)) return null;
  const clean = x => String(x || '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim();
  const steps = (Array.isArray(raw.steps) ? raw.steps : []).map(x => cleanStepIds(clean(x), ids, prefs.lang).slice(0, 460)).filter(x => x.length >= 4).slice(0, 9);
  if (steps.length < 2) return null;
  const tip = clean(raw.tip || '').slice(0, 260);
  const pq = clean(raw.photoQuery || '').replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 70);
  if ((!isFeteMode(prefs.mode) || course === 'plat' || course === 'entree') && isDessertOrSweetDish(name, pq, raw.tags, ids, isFeteMode(prefs.mode) ? course : raw.course)) {
    return null;
  }
  const equipment = [...new Set((Array.isArray(raw.equipment) ? raw.equipment : []).map(String))];
  if (equipment.some(e => !EQUIP_IDS.includes(e) || !prefs.equip.includes(e))) return null;
  const hasPC = raw.prep != null || raw.cook != null;
  const prep = Math.min(60, Math.max(0, Math.round(Number(raw.prep) || 0)));
  const cook = Math.min(150, Math.max(0, Math.round(Number(raw.cook) || 0)));
  const total = Math.min(180, Math.max(10, hasPC ? prep + cook : Math.round(Number(raw.minutes) || 30)));
  const prepOut = hasPC ? Math.min(prep, total) : Math.min(10, total);
  const metas = ids.map(id => INGREDIENTS[id]);
  const r = {
    n: name, t: total, p: prepOut, s: steps, eq: equipment, lang: prefs.lang,
    d: metas.some(m => m.d === 'viande') ? 'viande' : metas.some(m => m.d === 'poisson') ? 'poisson' : 'vegetarien',
    b: ids.some(x => BASE_PATES.includes(x)) ? 'pates' : ids.some(x => BASE_RIZ.includes(x)) ? 'riz' : ids.some(x => BASE_PDT.includes(x)) ? 'pdt' : 'autre',
    c: [...new Set(metas.flatMap(m => m.c))],
    g: [...new Set([...metas.flatMap(m => m.t), ...(Array.isArray(raw.tags) ? raw.tags : []).filter(x => AI_TAGS.includes(x))])],
    i, ids
  };
  if (tip.length >= 5) r.tip = tip;
  if (pq.length >= 3) r.pq = pq;
  if (course) { r.course = course; r.noel = true; }
  if (prefs.avoid.some(a => AVOID_TEST[a](r))) return null;
  const id = 'ia-' + crypto.createHash('sha1').update((prefs.lang || 'fr') + (course || '') + name + JSON.stringify(i)).digest('hex').slice(0, 10);
  delete r.ids;
  return { id, ...r };
}

function parseRecipes(text, prefs) {
  const parsed = extractJson(text);
  const list = parsed && Array.isArray(parsed.recipes) ? parsed.recipes : [];
  const seen = new Set();
  return list.map(x => convert(x, prefs)).filter(x => x && !seen.has(x.id) && seen.add(x.id)).slice(0, prefs.want);
}

function isSufficientRecipes(recipes, prefs) {
  if (!Array.isArray(recipes) || !recipes.length) return false;
  if (isFeteMode(prefs.mode)) {
    const courses = new Set(recipes.map(r => r.course));
    return courses.has('entree') && courses.has('plat') && courses.has('dessert');
  }
  const minNeeded = Math.min(prefs.meals || 1, 3);
  return recipes.length >= minNeeded;
}

async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const fallbackProvider = getFallbackProvider();
  if (!process.env.GEMINI_API_KEY && !fallbackProvider) return res.status(500).json({ error: 'cle_manquante' });
  const ip = String((req.headers && (req.headers['x-forwarded-for'] || '')) || '').split(',')[0].trim() || 'inconnue';
  if (tooMany(ip)) return res.status(429).json({ error: 'trop_de_demandes' });

  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { return res.status(400).json({ error: 'json' }); }
  const prefs = cleanPrefs(body && body.prefs);
  prefs.prices = cleanPrices(body && body.prices, prefs.country, prefs.store);
  const wantsFresh = !!(body && body.fresh) || !!prefs.feedback || !!prefs.avoidNames.length;
  const ckey = cacheKeyOf(prefs);

  if (!wantsFresh) {
    const cached = getCached(ckey);
    if (cached && cached.recipes.length) {
      return res.status(200).json({ recipes: cached.recipes, model: cached.model, tier: budgetTierOf(prefs), lang: prefs.lang, country: prefs.country, cached: true });
    }
  }

  const { system, user, tier } = buildPrompt(prefs);
  const deadline = Date.now() + TOTAL_BUDGET_MS;
  const geminiDeadline = fallbackProvider ? (deadline - FALLBACK_RESERVE_MS) : deadline;
  const geminiReqTimeout = fallbackProvider ? GEMINI_TIMEOUT_WITH_FALLBACK_MS : REQUEST_TIMEOUT_MS;
  const schema = buildSchema(isFeteMode(prefs.mode));

  const base = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: user }] }],
    generationConfig: { temperature: 0.9, maxOutputTokens: 16000 }
  };
  const jsonOnly = { ...base, generationConfig: { ...base.generationConfig, responseMimeType: 'application/json' } };
  const withSchema = { ...base, generationConfig: { ...base.generationConfig, responseMimeType: 'application/json', responseJsonSchema: schema } };

  try {
    let recipes = [];
    let usedModel = MODEL;
    let status = 502;
    let data = {};
    let geminiText = '';

    if (process.env.GEMINI_API_KEY) {
      let outcome = await generateWithModel(MODEL, withSchema, jsonOnly, base, geminiDeadline, geminiReqTimeout);
      let r = outcome.result;
      usedModel = outcome.model;

      if ((!r || !r.ok) && FALLBACK_MODEL && FALLBACK_MODEL !== MODEL && [0, 500, 503].includes(r && r.status) && (geminiDeadline - Date.now()) >= MIN_ATTEMPT_MS) {
        console.warn('Gemini primary unavailable; trying configured fallback model', JSON.stringify({ primary: MODEL, fallback: FALLBACK_MODEL, status: r && r.status }));
        outcome = await generateWithModel(FALLBACK_MODEL, withSchema, jsonOnly, base, geminiDeadline, geminiReqTimeout);
        r = outcome.result;
        usedModel = outcome.model;
      }

      if (r && r.ok) {
        data = r.data || {};
        geminiText = ((((data.candidates || [])[0] || {}).content || {}).parts || []).map(p => p.text || '').join('');
        recipes = parseRecipes(geminiText, prefs);
      } else {
        status = r && r.status;
      }
    }

    if (!isSufficientRecipes(recipes, prefs) && fallbackProvider && (deadline - Date.now()) >= MIN_ATTEMPT_MS) {
      console.warn('Switching to fallback AI provider', JSON.stringify({
        provider: fallbackProvider.kind, model: fallbackProvider.model,
        geminiStatus: status, geminiUsable: recipes.length
      }));
      const fb = await callOpenAICompat(fallbackProvider, system, user, Math.min(20000, deadline - Date.now() - 1200));
      if (fb.ok) {
        const fbRecipes = parseRecipes(fb.text, prefs);
        if (isSufficientRecipes(fbRecipes, prefs)) {
          recipes = fbRecipes;
          usedModel = `${fallbackProvider.kind}:${fallbackProvider.model}`;
        } else {
          console.warn('Fallback AI recipes below quality gate; preferring curated local recipes', JSON.stringify({
            provider: fallbackProvider.kind, usable: fbRecipes.length, mode: prefs.mode
          }));
          if (!recipes.length) status = 502;
        }
      } else {
        console.error('Fallback AI request failed', JSON.stringify({ provider: fallbackProvider.kind, status: fb.status, raw: fb.raw }));
      }
    }

    if (!isSufficientRecipes(recipes, prefs)) {
      if (geminiText) {
        const candidate = (data.candidates || [])[0] || {};
        console.error('AI returned insufficient usable recipes', JSON.stringify({
          model: usedModel, usable: recipes.length, finishReason: candidate.finishReason || null,
          blockReason: data.promptFeedback && data.promptFeedback.blockReason || null, responseTextLength: geminiText.length
        }));
      }
      if (status === 429) return res.status(429).json({ error: 'quota' });
      return res.status(502).json({ error: status === 503 ? 'service_indisponible' : 'ia_indisponible' });
    }
    setCached(ckey, recipes, usedModel);
    return res.status(200).json({ recipes, model: usedModel, tier, lang: prefs.lang, country: prefs.country });
  } catch (e) {
    console.error('Erreur IA inattendue', JSON.stringify({ name: e && e.name, message: String(e && e.message || 'Erreur inconnue').slice(0, 500) }));
    return res.status(502).json({ error: 'ia_indisponible' });
  }
}
handler._internal = { allowedIngredientIds, buildPrompt, buildSchema, convert, parseRecipes, isSufficientRecipes, isDessertOrSweetDish, hasSavoryMealAnchor, isSubstantialSide, WEEKLY_DESSERT_IDS, getFallbackProvider, AVOID_TEST, IDS, cleanPrefs, cleanPrices, budgetTierOf, cacheKeyOf };
module.exports = handler;
