'use strict';
/* Serveur IA de Caddie.
   Gère le mode Semaine (3 paliers de budget : éco / équilibré / gourmet) et le mode Fête (Entrée + Plat + Dessert).
   Revérifie strictement chaque recette renvoyée par l'IA ; les prix restent calculés côté client. */
const crypto = require('crypto');
const { INGREDIENTS } = require('../lib/catalogue.js');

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
const CACHE_MAX = 60;

const EQUIP_LABELS = {
  plaques: 'plaques de cuisson', four: 'four', micro: 'micro-ondes', airfryer: 'air fryer', cocotte: 'cocotte-minute',
  robot: 'robot cuiseur (type Cookeo ou Monsieur Cuisine)', mijoteuse: 'mijoteuse', cuiseurriz: 'cuiseur à riz', mixeur: 'mixeur ou blender'
};
const EQUIP_IDS = Object.keys(EQUIP_LABELS);
const DEFAULT_EQUIP = ['plaques', 'four', 'micro'];
const MAX_RECIPES = 28;
const COURSES = ['entree', 'plat', 'dessert'];

const STORES = ['leclerc', 'intermarche', 'auchan', 'carrefour', 'systemeu', 'lidl', 'aldi'];
const STORE_K = { leclerc: 1, intermarche: 1.04, auchan: 1.06, carrefour: 1.08, systemeu: 1.07, lidl: 0.94, aldi: 0.93 };
const TASTE_LABELS = {
  rapide: 'rapide (25 min max)', eco: 'petit prix', leger: 'léger', confort: 'réconfortant', cremeux: 'crémeux',
  epice: 'épicé', four: 'gratins et plats au four', pates: 'pâtes', riz: 'riz', pdt: 'pommes de terre', oeufs: 'œufs',
  poulet: 'poulet', boeuf: 'bœuf', poisson: 'poisson', vegetarien: 'végétarien', legumineuses: 'légumineuses',
  francais: 'cuisine française', italien: 'cuisine italienne', mexicain: 'cuisine tex-mex', curry: 'curry',
  mediterraneen: 'cuisine méditerranéenne', festif: 'festif et raffiné',
  tradition: 'repas de fête classique français', gastro: 'dîner gastronomique et chic', original: 'menu de fête moderne et original',
  simple: 'repas de fête facile et sans stress', volaille: 'volaille festive (canard, pintade, volaille rôtie)',
  vianderouge: 'viande noble (bœuf, veau, agneau)', mer: 'produits de la mer (Saint-Jacques, saumon, gambas, poisson noble)',
  foiegras: 'foie gras et entrées fines', champignons_marrons: 'champignons forestiers et marrons',
  fromage: 'fromages fondants (brie, chèvre, comté)', chocolat: 'dessert au chocolat intense',
  fruits: 'dessert aux fruits (poires, fruits rouges, agrumes)', epices_noel: 'dessert aux spéculoos, miel ou pain d’épices'
};
const AVOID_LABELS = {
  viande: 'aucune viande', porc: 'pas de porc (ni lardons, jambon, saucisses)', boeuf: 'pas de bœuf', poulet: 'pas de poulet ni volaille',
  poisson: 'aucun poisson ni fruits de mer', lactose: 'pas de produits laitiers ni beurre', gluten: 'pas de gluten (ni pâtes, semoule, tortillas, pâte feuilletée, pain d’épices)',
  oeuf: 'pas d’œufs', alcool: 'pas d’alcool (ni vin blanc, ni vin rouge, ni cidre)', foiegras: 'pas de foie gras',
  crustaces: 'pas de fruits de mer ni crustacés (ni huîtres, Saint-Jacques, crevettes, gambas, crabe, moules, calamars)',
  noix: 'pas de fruits à coque (ni noix, noisettes, amandes, pistaches, pignons, cajou)',
  champignons: 'pas de champignons', oignons: 'ni oignons ni ail', poivrons: 'pas de poivrons',
  tomate: 'pas de tomate (ni coulis, ni tomates concassées)', legumineuses: 'pas de légumineuses (lentilles, pois chiches, haricots)',
  coco: 'pas de lait de coco', epice: 'pas de plats épicés'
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
  const perGuest = p.budget / Math.max(1, p.people);
  const base = IDS.filter(id => !ingForbidden(id, p.avoid));
  const filtered = base.filter(id => {
    const g = INGREDIENTS[id];
    if (dealsSet && dealsSet.has(id)) return true;
    if (isNoel) {
      if (NOEL_CASUAL_SKIP.has(id)) return false;
      if (perGuest < 10) return !NOEL_ECO_SKIP.has(id);
      if (perGuest < 15) return !NOEL_LUXURY_ONLY.has(id);
      return true;
    }
    if (tier === 'eco') return (g.tier === 'eco' || g.tier === 'std') && !SEMAINE_NOEL_ONLY.has(id);
    if (tier === 'equilibre') return !SEMAINE_NOEL_ONLY.has(id);
    return !['foiegras', 'huitres', 'oeufstruite', 'chapondinde', 'painepices'].includes(id);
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
  return list.length > 8;
}

function cleanPrefs(p) {
  p = p && typeof p === 'object' ? p : {};
  const num = (v, min, max, def) => { v = Number(v); return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def; };
  const cleanTxt = (v, max) => String(v || '').replace(/<[^>]*>/g, '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  const mode = isFeteMode(p.mode) ? 'fete' : 'semaine';
  return {
    mode,
    people: Math.round(num(p.people, 1, 12, mode === 'fete' ? 4 : 2)),
    meals: mode === 'fete' ? 3 : Math.round(num(p.meals, 1, 14, 6)),
    budget: num(p.budget, 1, 1500, mode === 'fete' ? 75 : 40),
    store: STORES.includes(p.store) ? p.store : 'leclerc',
    tastes: (Array.isArray(p.tastes) ? p.tastes : []).filter(x => TASTE_LABELS[x]).slice(0, 12),
    avoid: (Array.isArray(p.avoid) ? p.avoid : []).filter(x => AVOID_TEST[x]).slice(0, 15),
    equip: Array.isArray(p.equip) ? [...new Set(p.equip.filter(x => EQUIP_IDS.includes(x)))] : DEFAULT_EQUIP,
    note: cleanTxt(p.note, 280),
    feedback: cleanTxt(p.feedback, 280),
    avoidNames: (Array.isArray(p.avoidNames) ? p.avoidNames : []).map(x => cleanTxt(x, 80)).filter(Boolean).slice(0, 16),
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

function budgetTierOf(p) {
  if (isFeteMode(p.mode)) {
    const perGuest = p.budget / Math.max(1, p.people);
    return perGuest < 10 ? 'eco' : perGuest <= 22 ? 'equilibre' : 'gourmet';
  }
  const perMeal = p.budget / Math.max(1, p.meals * p.people);
  return perMeal <= 2.2 ? 'eco' : perMeal <= 4.5 ? 'equilibre' : 'gourmet';
}

function cacheKeyOf(p) {
  const fete = isFeteMode(p.mode);
  const unit = fete ? (p.budget / Math.max(1, p.people)) : (p.budget / Math.max(1, p.meals * p.people));
  const step = fete ? 2 : 0.5;
  const bucket = Math.round(unit / step) * step;
  return JSON.stringify({
    md: fete ? 'fete' : 'semaine',
    s: p.store,
    m: p.meals,
    pm: Math.min(40, Math.max(0.5, bucket)),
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
  const tier = budgetTierOf(p);
  p.want = isNoel ? 9 : Math.min(MAX_RECIPES, p.meals * 2);
  const perMeal = Math.round((p.budget / (p.meals * p.people)) * 100) / 100;
  const perGuest = Math.round((p.budget / p.people) * 100) / 100;

  const ratio = id => p.prices[id] / (INGREDIENTS[id].price * STORE_K[p.store]);
  const live = Object.keys(p.prices).filter(id => !ingForbidden(id, p.avoid));
  const deals = live.filter(id => ratio(id) <= 0.88).sort((a, b) => ratio(a) - ratio(b)).slice(0, 8);
  const dear = live.filter(id => ratio(id) >= 1.2).sort((a, b) => ratio(b) - ratio(a)).slice(0, 6);
  const allowedIds = allowedIngredientIds(p, tier, new Set(deals));

  const catalogue = allowedIds.map(id => {
    const g = INGREDIENTS[id];
    const unit = g.unit === 'pc' ? `pc(${g.noun})` : g.unit;
    const price = p.prices[id] != null ? p.prices[id] : Math.round(g.price * STORE_K[p.store] * 100) / 100;
    return `${id}|${g.name}|${unit}|${g.pack}=${price}€`;
  }).join('\n');

  const minGuest = Math.round(perGuest * (tier === 'eco' ? 0.65 : tier === 'gourmet' ? 0.80 : 0.72) * 10) / 10;
  const maxGuest = Math.round(perGuest * 0.96 * 10) / 10;

  const tierGuidance = tier === 'eco'
    ? (isNoel
      ? `- MODE FÊTE MALINE (petit budget) : propose un menu de fête chaleureux et bluffant avec des ingrédients abordables (pâte feuilletée, champignons, chèvre, volaille, légumes rôtis, poires, pommes, spéculoos, chocolat noir). Vise entre ${minGuest} € et ${maxGuest} € PAR PERSONNE (Entrée + Plat + Dessert) en mutualisant les mêmes ingrédients.`
      : '- MODE PETIT BUDGET / ANTI-INFLATION : réutilise au maximum les mêmes ingrédients de base d’une recette à l’autre (oignons, carottes, poireaux, chou, courges, pâtes, gnocchis, riz, boulgour, lentilles, œufs, tofu, pommes de terre) pour minimiser le nombre de paquets à acheter et éviter tout dépassement.')
    : tier === 'gourmet'
      ? (isNoel
        ? `- MODE GRAND DÎNER DE FÊTE GASTRONOMIQUE (budget généreux) : la personne souhaite un vrai repas de fête raffiné qui exploite son budget ! Vise entre ${minGuest} € et ${maxGuest} € PAR PERSONNE (Entrée + Plat + Dessert) avec les produits nobles du catalogue (foie gras, Saint-Jacques, saumon fumé, gambas, magret de canard, pintade, souris d’agneau, bœuf noble, cèpes, champignons forestiers, confit de figues, mascarpone, chocolat, fruits rouges) et de belles garnitures + sauces maison.`
        : `- MODE GOURMET / BUDGET LARGE : la personne a un budget confortable et veut se faire plaisir avec des plats sophistiqués ! NE fais PAS des plats trop bon marché : vise 80 % à 95 % de ${perMeal} €/repas/pers. avec les produits raffinés du catalogue (magret, entrecôte, rumsteck, veau, agneau, filet mignon, dorade, bar, saumon, gambas, Saint-Jacques, burrata, comté, reblochon, halloumi, asperges, pleurotes, shiitake, risotto arborio, noisettes, pignons, vins, herbes fraîches) et des sauces maison.`)
      : (isNoel
        ? `- MODE MENU FESTIF ÉQUILIBRÉ : compose un vrai repas de fête gourmand et généreux (soirée entre amis, anniversaire, dîner chic ou réveillon) ! Vise entre ${minGuest} € et ${maxGuest} € PAR PERSONNE (Entrée + Plat + Dessert) — surtout PAS un menu trop basique ! Accorde produits festifs (Saint-Jacques, saumon fumé, foie gras, magret, pintade, filet mignon, dorade, burrata, champignons forestiers, mascarpone, chocolat, fruits) et garnitures soignées.`
        : `- MODE ÉQUILIBRÉ : vise un coût moyen entre 75 % et 95 % de ${perMeal} €/repas/pers., varié (cuisine française, italienne, asiatique, méditerranéenne, végétarienne…) sans dépasser.`);

  const system = [
    isNoel
      ? 'Tu es un chef français qui compose des menus de fête (Entrée, Plat, Dessert — pour soirée entre amis, dîner festif, anniversaire ou réveillon) gourmands, faisables à la maison et calés sur le budget. N’ajoute pas « de Noël » dans les noms des plats sauf demande explicite.'
      : 'Tu es un cuisinier français qui compose des menus simples ou gourmets selon le budget, variés et bien calculés.',
    'Règles strictes :',
    '- Tu utilises UNIQUEMENT les ingrédients de la liste fournie, avec leur identifiant exact.',
    '- RÈGLE CRITIQUE DES QUANTITÉS : chaque qty est STRICTEMENT POUR 1 SEULE PERSONNE (1 portion individuelle), JAMAIS pour toute la tablée ! Exemples pour 1 personne : viande/poisson en plat = 150 à 180 g ; Saint-Jacques/saumon/crevettes en entrée = 70 à 100 g ; foie gras = 50 g ; légumes/accompagnement = 150 à 220 g ; chocolat = 35 à 55 g ; mascarpone/crème = 35 à 65 g/ml ; beurre = 15 à 30 g ; œufs = 0.5 ou 1. Ne dépasse JAMAIS 250 g pour un seul ingrédient.',
    '- STRUCTURE OBLIGATOIRE D’UN VRAI PLAT COMPLET (Semaine ET Plat de fête) : un plat principal NE DOIT JAMAIS être uniquement une viande ou un poisson + une sauce ! Chaque plat principal DOIT impérativement contenir : (1) l’élément principal (viande, poisson, œufs, fromage, tofu ou légumineuses) + (2) AU MOINS UN accompagnement consistant (féculent et/ou légume : pommes de terre, patate douce, riz, pâtes, gnocchis, polenta, quinoa, marrons, poêlée de légumes, haricots verts, poireaux, carottes, fenouil, champignons, gratin…) + (3) une sauce ou touche aromatique. Exemple interdit : « Bavette sauce au vin blanc et échalotes » seule. Exemple attendu : « Bavette poêlée sauce aux échalotes, écrasé de patate douce et haricots verts ».',
    isNoel
      ? '- Chaque recette de fête est complète, équilibrée et cohérente : 4 à 7 ingrédients (Entrée = base + garniture/croquant ; Plat = protéine + accompagnement consistant + sauce ; Dessert = vrai dessert gourmand équilibré). Jamais de sel, poivre, huile, sucre, farine ni épices de base : ils sont déjà dans le placard (mais tu peux utiliser beurre, miel, vinblanc, chocolat, herbes fraîches, etc. qui sont dans la liste).'
      : '- Chaque recette a 4 à 7 ingrédients formant un vrai repas complet (jamais juste une viande + une sauce sans accompagnement). Jamais de sel, poivre, huile, sucre, farine ni épices de base : ils sont déjà dans le placard (mais tu peux utiliser beurre, miel, vinblanc, chocolat, etc. qui sont dans la liste).',
    isNoel
      ? `- Tu génères EXACTEMENT 9 recettes : 3 entrées ("course":"entree"), 3 plats principaux de fête ("course":"plat") et 3 desserts festifs ("course":"dessert"), TOUTES avec des quantités POUR 1 SEULE PERSONNE. Repères de coût pour 1 personne : Entrée ~${Math.round(perGuest * 0.25 * 10) / 10} €, Plat ~${Math.round(perGuest * 0.50 * 10) / 10} €, Dessert ~${Math.round(perGuest * 0.20 * 10) / 10} €. Réutilise les bases communes (beurre, crème, échalotes, vin blanc, herbes) entre les services.`
      : '- Recettes réalisables en 15 à 60 minutes, avec un nom de plat clair en français. Les recettes sont toutes différentes, avec au plus deux plats ayant la même base (pâtes, riz ou pommes de terre).',
    '- Tu n’utilises QUE le matériel de cuisine disponible indiqué par la personne, jamais un autre appareil.',
    '- Chaque recette a 5 à 7 étapes détaillées et pédagogiques (1 à 2 phrases claires par étape, 15 à 45 mots) : précise les découpes, la puissance du feu ou la température du four (°C), les durées exactes, les repères visuels de cuisson (doré, fondant, nappé) et l’assaisonnement. Cite les ingrédients par leur nom, sans identifiant.',
    '- Ajoute un champ « tip » (1 phrase concrète, 25 mots max : astuce de chef, préparation à l’avance ou idée de dressage) et un champ « photoQuery » : EXACTEMENT 2 à 3 mots simples en ANGLAIS décrivant UNIQUEMENT l’élément principal du plat fini (ex. "baked salmon", "roast duck breast", "seared scallops", "chocolate lava cake", "poached pear", "mushroom risotto", "foie gras toast", "veal stew" — JAMAIS plus de 3 mots).',
    '- « prep » = minutes de préparation, « cook » = minutes de cuisson. « equipment » liste uniquement les identifiants du matériel utilisé.',
    '- Tu respectes strictement les aliments à éviter et les éventuelles consignes libres de la personne (tout en restant dans le catalogue fourni et le matériel disponible).',
    tierGuidance,
    live.length ? '- Les prix des paquets sont des prix réels relevés récemment pour l’enseigne choisie : fie-toi à eux.' : '- Les prix des paquets sont des estimations.',
    isNoel
      ? '- Tu réponds uniquement par un JSON {"recipes":[{"name":"...","course":"entree|plat|dessert","prep":15,"cook":20,"equipment":["four"],"tags":["festif"],"tip":"...","photoQuery":"...","ingredients":[{"id":"...","qty":80}],"steps":["..."]}]}, sans aucun texte autour.'
      : '- Tu réponds uniquement par un JSON {"recipes":[{"name":"...","prep":10,"cook":20,"equipment":["plaques"],"tags":["..."],"tip":"...","photoQuery":"...","ingredients":[{"id":"...","qty":100}],"steps":["..."]}]}, sans aucun texte autour.',
    `- Tags possibles : ${AI_TAGS.join(', ')}.`
  ].join('\n');

  const user = [
    isNoel
      ? 'Compose un choix de menu de fête (quantités STRICTEMENT POUR 1 SEULE PERSONNE par recette) : EXACTEMENT 3 entrées (course="entree"), 3 plats de fête (course="plat") et 3 desserts festifs (course="dessert"), soit 9 recettes différentes au total.'
      : `Compose exactement ${p.want} recettes différentes (le double des ${p.meals} repas demandés), avec les quantités POUR 1 SEULE PERSONNE.`,
    `Matériel disponible : ${p.equip.length ? p.equip.map(e => `${e} (${EQUIP_LABELS[e]})`).join(', ') : 'aucun appareil de cuisson, uniquement des préparations froides'}.`,
    isNoel
      ? `Objectif de coût par personne (Entrée + Plat + Dessert réunis) : entre ${minGuest} € et ${maxGuest} € par convive (niveau ${tier}).`
      : `Objectif de coût : environ ${perMeal} € par personne et par repas (niveau ${tier}).`,
    p.tastes.length ? `Envies : ${p.tastes.map(t => TASTE_LABELS[t]).join(', ')}.` : 'Envies : aucune préférence, varie les plaisirs.',
    p.avoid.length ? `À éviter absolument : ${p.avoid.map(a => AVOID_LABELS[a]).join(' ; ')}.` : 'À éviter : rien.',
    p.note ? `Note libre / consigne particulière de la personne : ${p.note}.` : '',
    p.feedback ? `RETOUR SUR LA PROPOSITION PRÉCÉDENTE (la personne a demandé à recomposer — corrige impérativement cela) : ${p.feedback}.` : '',
    p.avoidNames.length ? `Recettes déjà proposées à NE PAS répéter : ${p.avoidNames.join(' ; ')}.` : '',
    deals.length ? `Bons plans du moment : ${deals.map(id => INGREDIENTS[id].name + ' (' + id + ')').join(', ')}.` : '',
    dear.length ? `Plus chers que d'habitude : ${dear.map(id => INGREDIENTS[id].name + ' (' + id + ')').join(', ')}.` : '',
    '',
    'Ingrédients autorisés (id|nom|unité|paquet=prix) :',
    catalogue
  ].join('\n');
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
const STARCH_SIDES = new Set(['pates', 'tagliatelles', 'gnocchis', 'lasagnes', 'nouillesriz', 'udon', 'ramen', 'riz', 'rizbasmati', 'rizarborio', 'rizcomplet', 'quinoa', 'boulgour', 'ble', 'semoule', 'polenta', 'floconsavoine', 'lentilles', 'lentcorail', 'lentbeluga', 'poischiches', 'harirouges', 'hariblancs', 'flageolets', 'poiscasses', 'mais', 'chataignes', 'tortilla', 'painburger', 'painpita', 'naan', 'painmie', 'baguette', 'patefeuil', 'patebrisee', 'patepizza', 'bricks', 'blinis', 'artichauts', 'cepessecs']);

function isSubstantialSide(id) {
  const g = INGREDIENTS[id];
  if (!g) return false;
  if (STARCH_SIDES.has(id)) return true;
  if (g.rayon === 'legumes' && !AROMATICS_ONLY.has(id)) return true;
  if (g.rayon === 'surgeles' && g.d !== 'poisson' && !['fruitsrouges', 'manguesurg'].includes(id)) return true;
  return false;
}

function cleanStepIds(text, ids) {
  let out = text;
  for (const id of ids) {
    const label = INGREDIENTS[id].name.toLowerCase();
    const firstWord = label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[\s'-]+/)[0];
    if (id.length >= 6 && id !== firstWord && out.includes(id)) {
      out = out.replace(new RegExp(`\\b${id}\\b`, 'g'), label);
    }
  }
  return out;
}

function convert(raw, prefs) {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim().slice(0, 80);
  if (name.length < 3 || !Array.isArray(raw.ingredients)) return null;
  const course = isFeteMode(prefs.mode) ? (COURSES.includes(raw.course) ? raw.course : null) : null;
  if (isFeteMode(prefs.mode) && !course) return null;
  const i = {};
  for (const it of raw.ingredients) {
    const g = it && INGREDIENTS[it.id];
    let qty = Number(it && it.qty);
    if (!g || !Number.isFinite(qty) || qty <= 0) return null;
    const max = g.unit === 'pc' ? (g.pack >= 10 ? 12 : 4) : 450;
    if (qty > max) return null;
    // Garde-fou portions réalistes en mode Noël (évite les 50 g de bavette en plat principal !)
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
  // Un plat principal (Semaine ou Plat de fête) doit impérativement avoir au moins un accompagnement (légume ou féculent), jamais juste viande + sauce !
  if ((!isFeteMode(prefs.mode) || course === 'plat') && !ids.some(isSubstantialSide)) return null;
  const clean = x => String(x || '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim();
  const steps = (Array.isArray(raw.steps) ? raw.steps : []).map(x => cleanStepIds(clean(x), ids).slice(0, 420)).filter(x => x.length >= 5).slice(0, 9);
  if (steps.length < 2) return null;
  const tip = clean(raw.tip || '').slice(0, 240);
  const pq = clean(raw.photoQuery || '').replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 70);
  const equipment = [...new Set((Array.isArray(raw.equipment) ? raw.equipment : []).map(String))];
  if (equipment.some(e => !EQUIP_IDS.includes(e) || !prefs.equip.includes(e))) return null;
  const hasPC = raw.prep != null || raw.cook != null;
  const prep = Math.min(60, Math.max(0, Math.round(Number(raw.prep) || 0)));
  const cook = Math.min(150, Math.max(0, Math.round(Number(raw.cook) || 0)));
  const total = Math.min(180, Math.max(10, hasPC ? prep + cook : Math.round(Number(raw.minutes) || 30)));
  const prepOut = hasPC ? Math.min(prep, total) : Math.min(10, total);
  const metas = ids.map(id => INGREDIENTS[id]);
  const r = {
    n: name, t: total, p: prepOut, s: steps, eq: equipment,
    d: metas.some(m => m.d === 'viande') ? 'viande' : metas.some(m => m.d === 'poisson') ? 'poisson' : 'vegetarien',
    b: ids.some(x => BASE_PATES.includes(x)) ? 'pates' : ids.some(x => BASE_RIZ.includes(x)) ? 'riz' : ids.some(x => BASE_PDT.includes(x)) ? 'pdt' : 'autre',
    c: [...new Set(metas.flatMap(m => m.c))],
    g: [...new Set([...metas.flatMap(m => m.t), ...(Array.isArray(raw.tags) ? raw.tags : []).filter(x => AI_TAGS.includes(x))])],
    i, ids
  };
  if (tip.length >= 6) r.tip = tip;
  if (pq.length >= 3) r.pq = pq;
  if (course) { r.course = course; r.noel = true; }
  if (prefs.avoid.some(a => AVOID_TEST[a](r))) return null;
  const id = 'ia-' + crypto.createHash('sha1').update((course || '') + name + JSON.stringify(i)).digest('hex').slice(0, 10);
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
  prefs.prices = cleanPrices(body && body.prices, prefs.store);
  const wantsFresh = !!(body && body.fresh) || !!prefs.feedback || !!prefs.avoidNames.length;
  const ckey = cacheKeyOf(prefs);

  if (!wantsFresh) {
    const cached = getCached(ckey);
    if (cached && cached.recipes.length) {
      return res.status(200).json({ recipes: cached.recipes, model: cached.model, tier: budgetTierOf(prefs), cached: true });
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

    // Secours automatique Groq / Grok si Gemini échoue OU renvoie trop peu de recettes valides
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
    return res.status(200).json({ recipes, model: usedModel, tier });
  } catch (e) {
    console.error('Erreur IA inattendue', JSON.stringify({ name: e && e.name, message: String(e && e.message || 'Erreur inconnue').slice(0, 500) }));
    return res.status(502).json({ error: 'ia_indisponible' });
  }
}
handler._internal = { allowedIngredientIds, buildPrompt, buildSchema, convert, parseRecipes, isSufficientRecipes, getFallbackProvider, AVOID_TEST, IDS, cleanPrefs };
module.exports = handler;
