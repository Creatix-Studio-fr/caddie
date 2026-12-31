(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CADDIE_RECIPE_SIG = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /* Ingrédients aromatiques secondaires exclus de l'empreinte principale du plat
     (sauf si la recette ne contient qu'eux) afin de comparer l'identité culinaire réelle. */
  const MINOR_AROMATICS = new Set([
    'ail', 'oignons', 'oignonrouge', 'echalote', 'cebette',
    'persil', 'coriandre', 'basilic', 'ciboulette', 'menthe', 'thym', 'romarin',
    'citron', 'citronvert', 'gingembre', 'pimentfrais',
    'beurre', 'beurresale', 'vinblanc', 'vinrouge'
  ]);

  /* Familles protéiques / signatures dominantes : deux familles distinctes ne peuvent JAMAIS matcher. */
  const PRIMARY_FAMILIES = [
    ['poulet_volaille', ['poulet', 'cuisses', 'aiguillettes', 'pilons', 'pouletentier', 'dinde', 'chapondinde', 'pintade', 'pouletfume']],
    ['canard', ['magret', 'cuissecanard']],
    ['foiegras', ['foiegras']],
    ['boeuf', ['steak', 'bavette', 'boeufmijoter', 'entrecote', 'rumsteck', 'rotiboeuf']],
    ['veau', ['escalopeveau', 'blanquette', 'paupiette']],
    ['agneau_saucisse', ['coteagneau', 'sourisagneau', 'merguez', 'saucisses', 'chipolatas', 'saucissefumee', 'boudinblanc', 'boudinnoir']],
    ['porc_charcut', ['filetmignon', 'coteporc', 'echineporc', 'rotiporc', 'lardons', 'jambon', 'jamboncru', 'poitrinefumee', 'bacon', 'chorizo', 'pancetta', 'rillettes', 'viandehacheeporc']],
    ['saumon_truite', ['saumon', 'saumonfume', 'truite', 'truitefumee', 'oeufstruite']],
    ['stjacques', ['stjacques']],
    ['crevettes', ['crevettes', 'crevettessurg', 'gambas']],
    ['fruits_mer', ['huitres', 'moules', 'calamars', 'calamarssurg', 'crabe']],
    ['thon_sardine', ['thon', 'thonfrais', 'sardines', 'maquereaufrais', 'maquereauxboite', 'anchois', 'surimi']],
    ['poisson_blanc', ['cabillaud', 'colinsurg', 'dorade', 'bar', 'lieunoir']],
    ['tofu_soja', ['tofu', 'tofufume', 'tempeh', 'edamame']],
    ['legumineuses', ['lentilles', 'lentcorail', 'lentbeluga', 'poischiches', 'harirouges', 'hariblancs', 'flageolets', 'poiscasses', 'houmous']],
    ['chocolat', ['chocolat', 'chocolatlait', 'chocolatblanc', 'cacao']],
    ['oeufs_fromage', ['oeufs', 'halloumi', 'burrata', 'reblochon', 'raclette', 'chevre', 'brie', 'camembert', 'feta', 'mozza', 'ricotta', 'mascarpone']]
  ];

  function detectPrimaryFamily(ingIds) {
    const set = new Set(ingIds);
    for (const [family, list] of PRIMARY_FAMILIES) {
      if (list.some(id => set.has(id))) return family;
    }
    return 'vegetal';
  }

  function detectBaseBucket(recipe, ingIds) {
    const set = new Set(ingIds);
    if (set.has('pates') || set.has('tagliatelles') || set.has('lasagnes') || set.has('gnocchis') || set.has('udon') || set.has('ramen') || set.has('nouillesriz')) return 'pates';
    if (set.has('riz') || set.has('rizbasmati') || set.has('rizarborio') || set.has('rizcomplet')) return 'riz';
    if (set.has('semoule') || set.has('boulgour') || set.has('quinoa') || set.has('ble') || set.has('polenta')) return 'grains';
    if (set.has('pdt') || set.has('pdtgrenaille') || set.has('patatedouce') || set.has('pommesnoisettes') || set.has('frites') || set.has('pdtpersillade')) return 'pdt';
    if (set.has('patefeuil') || set.has('patebrisee') || set.has('patesablee') || set.has('patepizza') || set.has('tortilla') || set.has('bricks')) return 'pate_tarte';
    if (recipe && ['pates', 'riz', 'pdt'].includes(recipe.b)) return recipe.b;
    return 'autre';
  }

  function normalizeIngMap(recipe) {
    if (!recipe) return {};
    if (recipe.i && typeof recipe.i === 'object' && !Array.isArray(recipe.i)) return recipe.i;
    if (Array.isArray(recipe.ing)) {
      const out = {};
      recipe.ing.forEach(pair => {
        if (Array.isArray(pair) && pair[0] && pair[0].id) out[pair[0].id] = Number(pair[1]) || 1;
      });
      return out;
    }
    return {};
  }

  /* Synonymes culinaires proches normalisés uniquement pour le calcul de coreIds */
  const CANONICAL_EQUIV = {
    rizbasmati: 'riz',
    rizcomplet: 'riz',
    aiguillettes: 'poulet',
    cremecoco: 'laitcoco',
    passata: 'tomconc',
    pdtgrenaille: 'pdt',
    crevettessurg: 'crevettes',
    colinsurg: 'cabillaud',
    emmental: 'gruyere'
  };

  function canonicalizeCore(ids) {
    return [...new Set((ids || []).map(id => CANONICAL_EQUIV[id] || id))].sort();
  }

  /* Calcule une signature culinaire stable et indépendante de la langue d'affichage. */
  function computeRecipeSignature(recipe) {
    if (!recipe || typeof recipe !== 'object') return null;
    const ingMap = normalizeIngMap(recipe);
    const entries = Object.entries(ingMap)
      .filter(([k, v]) => typeof k === 'string' && /^[a-z0-9_]+$/i.test(k) && Number(v) > 0)
      .sort((a, b) => (Number(b[1]) - Number(a[1])) || a[0].localeCompare(b[0]));

    const allIds = entries.map(([k]) => k.toLowerCase());
    if (!allIds.length) return null;

    let coreIds = allIds.filter(id => !MINOR_AROMATICS.has(id));
    if (!coreIds.length) coreIds = allIds.slice(0, 5);
    const sortedCore = canonicalizeCore(coreIds);

    const courseBucket = ['entree', 'plat', 'dessert'].includes(recipe.course) ? recipe.course : 'semaine';
    const diet = ['viande', 'poisson', 'vegetarien'].includes(recipe.d) ? recipe.d : 'vegetarien';
    const base = detectBaseBucket(recipe, allIds);
    const primaryFamily = detectPrimaryFamily(allIds);
    const isBuiltin = !recipe.ai && typeof recipe.id === 'string' && /^[a-z0-9-]+$/i.test(recipe.id) && recipe.id.length <= 40;
    const builtinId = isBuiltin ? recipe.id : '';

    const culinaryKey = `ck:${courseBucket}:${diet}:${base}:${primaryFamily}:${sortedCore.join('+')}`;
    const sig = builtinId ? `builtin:${builtinId}` : culinaryKey;

    return {
      sig,
      builtinId,
      culinaryKey,
      courseBucket,
      diet,
      base,
      primaryFamily,
      coreIds: sortedCore,
      allIds: [...new Set(allIds)].sort()
    };
  }

  function jaccardOverlap(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || !a.length || !b.length) return 0;
    const setA = new Set(a);
    const setB = new Set(b);
    let inter = 0;
    for (const x of setA) if (setB.has(x)) inter++;
    const union = setA.size + setB.size - inter;
    return union > 0 ? inter / union : 0;
  }

  /* Retourne uniquement les photos communautaires approuvées correspondant de façon fiable à la recette.
     Une photo de poulet coco & riz (base=riz, primaryFamily=poulet_volaille, core=[curry,laitcoco,poulet,riz])
     ne pourra JAMAIS illustrer des pâtes, un poisson, un dessert ou un autre plat de poulet sans coco/riz. */
  function matchCommunityPhotos(recipe, approvedPhotos) {
    if (!recipe || !Array.isArray(approvedPhotos) || !approvedPhotos.length) return [];
    const rs = computeRecipeSignature(recipe);
    if (!rs) return [];

    const matches = [];
    for (const p of approvedPhotos) {
      if (!p || p.status !== 'approved' || !p.imageUrl) continue;

      // 1. Correspondance exacte sur identifiant canonique de recette intégrée (indépendant de la langue)
      if (rs.builtinId && p.builtinId && rs.builtinId === p.builtinId) {
        matches.push({ photo: p, score: p.isPrimary ? 100 : 95 });
        continue;
      }

      // 2. Correspondance culinaire stricte (pour recettes générées dynamiquement par IA dans n'importe quelle langue)
      const pCourse = p.courseBucket || 'semaine';
      const sameCourseGroup = (rs.courseBucket === pCourse) ||
        ((rs.courseBucket === 'semaine' || rs.courseBucket === 'plat') && (pCourse === 'semaine' || pCourse === 'plat'));
      if (!sameCourseGroup) continue;
      if (p.diet !== rs.diet) continue;
      if (p.base !== rs.base) continue;
      if (p.primaryFamily !== rs.primaryFamily) continue;

      if (p.culinaryKey && p.culinaryKey === rs.culinaryKey) {
        matches.push({ photo: p, score: p.isPrimary ? 92 : 88 });
        continue;
      }

      const jac = jaccardOverlap(rs.coreIds, p.coreIds || []);
      // Si la recette contient du lait de coco, du curry, du chocolat ou du fromage dominant, exiger sa présence des deux côtés
      const mustMatchTokens = ['laitcoco', 'cremecoco', 'curry', 'curryvert', 'curryrouge', 'pesto', 'pestorosso', 'tomconc', 'passata', 'chocolat'];
      let tokenMismatch = false;
      const rSet = new Set(rs.coreIds);
      const pSet = new Set(p.coreIds || []);
      for (const tok of mustMatchTokens) {
        if (rSet.has(tok) !== pSet.has(tok)) {
          // Tolérer laitcoco <-> cremecoco ou tomconc <-> passata
          if ((tok === 'laitcoco' || tok === 'cremecoco') && (rSet.has('laitcoco') || rSet.has('cremecoco')) && (pSet.has('laitcoco') || pSet.has('cremecoco'))) continue;
          if ((tok === 'tomconc' || tok === 'passata') && (rSet.has('tomconc') || rSet.has('passata')) && (pSet.has('tomconc') || pSet.has('passata'))) continue;
          tokenMismatch = true;
          break;
        }
      }
      if (tokenMismatch) continue;

      if (jac >= 0.75) {
        matches.push({ photo: p, score: (p.isPrimary ? 82 : 76) + jac * 10 });
      }
    }

    matches.sort((a, b) => (b.score - a.score) || String(b.photo.approvedAt || '').localeCompare(String(a.photo.approvedAt || '')));
    return matches.map(m => m.photo);
  }

  /* Extrait un titre court lisible pour chaque étape numérotée de cuisine (fidèle à la maquette Fiche Recette). */
  const STEP_FALLBACK_TITLES = {
    fr: ['Préparer les ingrédients', 'Lancer la cuisson', 'Assembler et servir', 'Finaliser le dressage'],
    en: ['Prep the ingredients', 'Start cooking', 'Combine and simmer', 'Plate and serve'],
    de: ['Zutaten vorbereiten', 'Anbraten & Garen', 'Abschmecken & Vollenden', 'Anrichten & Servieren'],
    es: ['Preparar los ingredientes', 'Cocinar la base', 'Integrar y cocinar', 'Emplatar y servir'],
    nl: ['Ingrediënten voorbereiden', 'Bakken en garen', 'Samenvoegen', 'Serveren'],
    ar: ['تحضير المكونات', 'بدء الطهي', 'مزج المكونات والتتبيل', 'التقديم'],
    it: ['Preparare gli ingredienti', 'Avviare la cottura', 'Unire e insaporire', 'Impiattare e servire']
  };

  function splitStepHeading(rawStep, index, lang) {
    const clean = String(rawStep || '').trim();
    if (!clean) return { title: '', body: '' };
    // Si l'étape commence déjà par "Titre : détail" court
    const colonMatch = clean.match(/^([^:.!?]{4,38})\s*:\s+(.{12,})$/);
    if (colonMatch) {
      return { title: colonMatch[1].trim(), body: colonMatch[2].trim() };
    }
    // Sinon extraire la première proposition courte (jusqu'à la première virgule ou point si <= 42 car.)
    const firstSentence = clean.split(/[.!?]/)[0].trim();
    const firstClause = firstSentence.split(/[,;]/)[0].trim();
    if (firstClause.length >= 6 && firstClause.length <= 40 && clean.length > firstClause.length + 12) {
      return { title: firstClause, body: clean };
    }
    const list = STEP_FALLBACK_TITLES[lang] || STEP_FALLBACK_TITLES.fr;
    const fb = list[Math.min(index, list.length - 1)] || list[list.length - 1];
    return { title: fb, body: clean };
  }

  return {
    MINOR_AROMATICS,
    computeRecipeSignature,
    matchCommunityPhotos,
    jaccardOverlap,
    splitStepHeading
  };
});
