/* ============================================================================
   Caddie V4 Experience Layer
   - Barre de navigation horizontale Desktop & Tab-bar fixe Mobile (safe-area)
   - Accueil refondu avec Carrousel à cartes superposées (tactile, clavier, accessible)
   - Parcours Semaine & Fête modernisés (100 % des paramètres & fonctions conservés)
   - Fiches Recettes pleine page fidèles aux maquettes Desktop (3 zones) & Mobile (11 blocs)
   - Favoris locaux sans compte
   - Photos communautaires : compression WebP sans EXIF, consentement, retrait sans compte,
     galerie publique « Vos photos » et interface de modération protégée.
   ============================================================================ */
(function () {
  'use strict';

  const RSIG = window.CADDIE_RECIPE_SIG;
  const FAV_KEY = 'caddie-favs-v1';
  const MY_SUBS_KEY = 'caddie-my-photos-v1';
  const SAVED_MENUS_KEY = 'caddie-saved-menus-v1';

  /* ---------- Icônes vectorielles modernes & cohérentes ---------- */
  const V4_ICON = {
    home: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/></svg>',
    party: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20L10.2 6.8a1 1 0 0 1 1.6-.3l5.7 5.7a1 1 0 0 1-.3 1.6L4 20z"/><path d="M14.5 4.5l1.5-1.5M18.5 8.5l2-.5M17 5l.5-2"/><circle cx="19.5" cy="13.5" r="1" fill="currentColor"/><circle cx="11.5" cy="3.5" r="1" fill="currentColor"/></svg>',
    photo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 15.5l-4.6-4.4a1.2 1.2 0 0 0-1.7 0L6.5 19.5"/></svg>',
    camera: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.3-1.8a1.2 1.2 0 0 1 1-.5h2.4a1.2 1.2 0 0 1 1 .5L15.5 6h2A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9z"/><circle cx="12" cy="12.8" r="3.4"/></svg>',
    upload: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4m0 0l-4.5 4.5M12 4l4.5 4.5"/><path d="M4 17.5v1A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-1"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 4.5c-7.5 0-13 4.2-13.8 11.7-.1 1.1.7 2.2 1.8 2.1 7.5-.8 12-6.3 12-13.8z"/><path d="M5.5 18.5c2.5-3.2 6-6.2 10.5-8.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4.5 13.5h6.5L10 22l9.5-11.5h-6.5L13 2z"/></svg>',
    store: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9.5L5.2 4.5h13.6l1.7 5"/><path d="M3.5 9.5a2.8 2.8 0 0 0 5.6 0 2.8 2.8 0 0 0 5.8 0 2.8 2.8 0 0 0 5.6 0"/><path d="M5.5 12v7.5h13V12"/><path d="M10 19.5v-4.5h4v4.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7 5 18 12 7 19 7 5"/></svg>',
    fork: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18M16.5 3c1.7 2 2 5.5 2 8h-3v10"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>',
    user: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    coins: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.66 3.13 3 7 3s7-1.34 7-3V7"/><path d="M5 12v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    checkSm: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    checkLg: '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.8 4.8L19.2 7.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>'
  };

  /* ---------- État V4 (Navigation, Carrousel, Fiche Recette, Favoris & Communauté) ---------- */
  let carouselIdx = 0;
  let carouselPaused = false;
  let carouselTimer = null;

  let activeRecipeId = '';
  let recipeReturnStep = 'menu';
  let recipeReturnScroll = 0;
  let recipeOriginNav = '';
  let recipeSubTab = 'recette';
  let recipePhotoIdx = 0;

  let galleryFilter = 'all';
  let communityPhotos = [];
  const PHOTO_UPLOAD_MAINTENANCE = true;
  let communityConfigured = false;

  let uploadState = {
    recipeId: '',
    previewUrl: '',
    base64: '',
    consent: false,
    sending: false,
    sent: false,
    removalToken: '',
    submissionId: '',
    errorMsg: ''
  };

  let adminState = {
    token: '',
    tab: 'pending',
    items: [],
    loading: false,
    err: ''
  };
  try { adminState.token = sessionStorage.getItem('caddie-adm-tok') || ''; } catch (_) {}

  /* Favoris locaux sans compte */
  let favIds = new Set();
  try {
    const rawFavs = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(rawFavs)) rawFavs.forEach(x => { if (typeof x === 'string') favIds.add(x); });
  } catch (_) {}
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...favIds].slice(-120))); } catch (_) {}
  }
  function isFav(id) { return favIds.has(id); }
  function toggleFav(id) {
    if (!id) return;
    haptic(8);
    if (favIds.has(id)) {
      favIds.delete(id);
      saveFavs();
      flash(T('favRemovedToast'));
    } else {
      favIds.add(id);
      saveFavs();
      flash(T('favAddedToast'));
    }
  }

  /* Historique local des envois photo de l'appareil (pour retrait 1 clic sans compte) */
  function getMySubmissions() {
    try {
      const arr = JSON.parse(localStorage.getItem(MY_SUBS_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function addMySubmission(entry) {
    try {
      const arr = getMySubmissions().filter(x => x && x.id !== entry.id);
      arr.unshift(entry);
      localStorage.setItem(MY_SUBS_KEY, JSON.stringify(arr.slice(0, 30)));
    } catch (_) {}
  }
  function removeMySubmission(idOrTok) {
    try {
      const arr = getMySubmissions().filter(x => x && x.id !== idOrTok && x.removalToken !== idOrTok);
      localStorage.setItem(MY_SUBS_KEY, JSON.stringify(arr));
    } catch (_) {}
  }

  /* Sauvegarde séparée du menu Semaine et du menu Fête isolée par PAYS (évite de restaurer un budget EUR en DZD !) */
  let savedMenus = {};
  try {
    const sm = JSON.parse(localStorage.getItem(SAVED_MENUS_KEY) || '{}');
    if (sm && typeof sm === 'object') savedMenus = sm;
  } catch (_) {}

  function modeSnapKey(mode) {
    return `${C().code}:${mode || (isNoel() ? 'fete' : 'semaine')}`;
  }

  function snapshotCurrentModeMenu() {
    const k = modeSnapKey();
    if (Array.isArray(S.sel) && S.sel.length > 0) {
      savedMenus[k] = {
        sel: S.sel.slice(),
        pool: (S.pool || []).slice(),
        sig: S.sig || '',
        checked: Object.assign({}, S.checked || {}),
        people: S.prefs.people,
        meals: S.prefs.meals,
        budget: S.prefs.budget,
        tastes: (S.prefs.tastes || []).slice()
      };
      try { localStorage.setItem(SAVED_MENUS_KEY, JSON.stringify(savedMenus)); } catch (_) {}
    }
  }

  function restoreModeMenu(targetMode) {
    const snap = savedMenus[modeSnapKey(targetMode)];
    if (snap && Array.isArray(snap.sel) && snap.sel.some(id => REC_BY[id])) {
      S.sel = snap.sel.filter(id => REC_BY[id]);
      S.pool = (snap.pool || []).filter(id => REC_BY[id]);
      S.checked = Object.assign({}, snap.checked || {});
      if (snap.people) S.prefs.people = snap.people;
      if (snap.meals) S.prefs.meals = snap.meals;
      if (snap.budget) S.prefs.budget = snap.budget;
      if (Array.isArray(snap.tastes)) S.prefs.tastes = snap.tastes.slice();
      S.sig = sigNow();
      save();
      return true;
    }
    return false;
  }

  /* ---------- Chargement asynchrone des photos communautaires approuvées ---------- */
  let communityLoaded = false;
  function loadCommunityPhotos(force) {
    if (location.protocol === 'file:') return Promise.resolve([]);
    if (communityLoaded && !force) return Promise.resolve(communityPhotos);
    return fetch('/api/community', { cache: 'no-cache' })
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        communityLoaded = true;
        communityConfigured = Boolean(d && d.configured);
        if (d && Array.isArray(d.photos)) {
          communityPhotos = d.photos;
          // Enregistrer les snapshots de recettes IA approuvées pour qu'un clic dans la galerie ouvre la vraie recette !
          communityPhotos.forEach(p => {
            if (p.recipeSnapshot && p.recipeSnapshot.id && !REC_BY[p.recipeSnapshot.id]) {
              registerRecipe(p.recipeSnapshot);
            }
          });
          if (['intro', 'menu', 'recipe', 'photos'].includes(S.step) && !busy) {
            refresh();
          }
        }
        return communityPhotos;
      })
      .catch(() => []);
  }

  /* Retourne la meilleure photo pour une recette (photo communautaire approuvée prioritaire, sinon illustration) */
  function bestVisualForRecipe(r) {
    const matched = RSIG ? RSIG.matchCommunityPhotos(r, communityPhotos) : [];
    if (matched.length > 0) {
      return {
        src: matched[0].imageUrl,
        isCommunity: true,
        allowApi: false,
        allCommunity: matched
      };
    }
    const info = dishPhotoInfo(r);
    return {
      src: info.src,
      isCommunity: false,
      allowApi: true,
      allCommunity: []
    };
  }

  function visualImgAttrs(r, allowApiOverride) {
    const vis = bestVisualForRecipe(r);
    const useApi = (allowApiOverride !== false) && vis.allowApi && r;
    const escSrc = String(vis.src || '').replace(/"/g, '&quot;');
    return {
      attr: `src="${escSrc}" decoding="async"${useApi ? ` data-pq="${photoQueryOf(r).replace(/"/g, '')}"` : ''}`,
      isCommunity: vis.isCommunity,
      allCommunity: vis.allCommunity
    };
  }

  function getRecipeGalleryItems(r) {
    const items = [];
    const matched = RSIG ? RSIG.matchCommunityPhotos(r, communityPhotos) : [];
    matched.forEach(p => {
      items.push({ src: p.imageUrl, isCommunity: true, id: p.id });
    });
    const info = dishPhotoInfo(r);
    const k = photoQueryOf(r).toLowerCase();
    const apiHit = PHOTO_MEM && PHOTO_MEM[k] && PHOTO_MEM[k].url ? PHOTO_MEM[k].url : null;
    items.push({ src: apiHit || info.src, isCommunity: false, allowApi: !apiHit });
    return items;
  }

  /* ---------- Navigation Principale (Desktop Top Bar + Mobile Bottom Bar) ---------- */
  function activeNavTab() {
    if (S.step === 'intro') return 'accueil';
    if (S.step === 'photos') return 'photos';
    if (S.step === 'recipe' && recipeOriginNav) return recipeOriginNav;
    return isNoel() ? 'fete' : 'semaine';
  }

  function renderAppNav() {
    const cur = activeNavTab();
    const cnav = document.getElementById('cnav');
    const bnav = document.getElementById('bnav');
    const dark = isDark();

    if (cnav) {
      cnav.innerHTML = `<div class="cnav-inner">
        <button type="button" class="cnav-logo" data-act="navtab" data-val="accueil" aria-label="Caddie — ${T('navHome')}">
          ${ICON.cart}<span>caddie</span>
        </button>
        <div class="cnav-links" role="navigation" aria-label="Menu principal">
          <button type="button" class="cnav-tab" data-act="navtab" data-val="accueil" ${cur === 'accueil' ? 'aria-current="page"' : ''}>${T('navHome')}</button>
          <button type="button" class="cnav-tab" data-act="navtab" data-val="semaine" ${cur === 'semaine' ? 'aria-current="page"' : ''}>${T('navWeek')}</button>
          <button type="button" class="cnav-tab" data-act="navtab" data-val="fete" ${cur === 'fete' ? 'aria-current="page"' : ''}>${T('navFete')}</button>
          <button type="button" class="cnav-tab" data-act="navtab" data-val="photos" ${cur === 'photos' ? 'aria-current="page"' : ''}>${T('navPhotos')}</button>
        </div>
        <div class="cnav-right">
          ${globeBtnHtml()}
          <button type="button" class="iconbtn" data-act="theme" aria-label="${dark ? T('themeLight') : T('themeDark')}">${dark ? ICON.sun : ICON.moon}</button>
        </div>
      </div>`;
    }

    if (bnav) {
      const items = [
        ['accueil', V4_ICON.home, T('navHome')],
        ['semaine', V4_ICON.calendar, T('navWeek')],
        ['fete', V4_ICON.party, T('navFete')],
        ['photos', V4_ICON.photo, T('navPhotos')]
      ];
      bnav.innerHTML = items.map(([val, ico, lab]) =>
        `<button type="button" class="bnav-btn" data-act="navtab" data-val="${val}" ${cur === val ? 'aria-current="page"' : ''}>
          <span class="bnav-ico">${ico}</span>
          <span>${lab}</span>
        </button>`
      ).join('');
    }
  }

  function navigateToTab(tab) {
    if (busy) return;
    haptic(8);
    stopCarouselTimer();
    snapshotCurrentModeMenu();
    recipeOriginNav = '';

    if (tab === 'accueil') {
      editing = false;
      if (S.step === 'intro') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      return go('intro', -1);
    }

    if (tab === 'photos') {
      editing = false;
      loadCommunityPhotos(false);
      if (S.step === 'photos') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      return go('photos', 1);
    }

    const targetMode = tab === 'fete' ? 'fete' : 'semaine';
    const currentMode = isNoel() ? 'fete' : 'semaine';

    if (currentMode !== targetMode) {
      const bCfg = C().budget;
      S.prefs.mode = targetMode;
      S.prefs.tastes = [];
      if (targetMode === 'fete') {
        if (S.prefs.people <= 2) S.prefs.people = 4;
        if (!S.prefs.budgetManual || S.prefs.budget === bCfg.weekDefault) S.prefs.budget = bCfg.feteDefault;
        S.prefs.meals = 3;
      } else {
        S.prefs.meals = 6;
        if (!S.prefs.budgetManual || S.prefs.budget === bCfg.feteDefault) S.prefs.budget = bCfg.weekDefault;
      }
      if (!restoreModeMenu(targetMode)) {
        S.sel = [];
        S.pool = [];
        S.sig = '';
        S.checked = {};
      }
      save();
    }

    editing = false;
    ensurePrices();
    if (S.sel && S.sel.length > 0) {
      if (S.step === 'menu' && currentMode === targetMode) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      return go('menu', 1);
    }
    return go('people', 1);
  }

  /* ---------- Carrousel d'accueil à cartes superposées ---------- */
  function buildCarouselSlides() {
    const cc = C().code;
    const d = D();
    const weekIds = introExampleIds(cc, false);
    const feteIds = introExampleIds(cc, true);

    // 3 cartes exactement (3 indicateurs • • • comme sur les maquettes officielles Desktop 1 & Mobile 4)
    const sample7 = activePool().filter(r => !r.noel && !excluded(r)).slice(0, 7);
    const heroBowl = REC_BY.gnocchisburrata || REC_BY.pestopates || REC_BY[weekIds[0]] || sample7[0];
    let weekEstTxt = '';
    if (sample7.length >= 4) {
      const b7 = basket(sample7.map(r => r.id), 2);
      if (b7.pricedCount > 0) {
        weekEstTxt = T('carMealsEst', { n: sample7.length, price: E(b7.knownSubtotal) });
      }
    }
    if (!weekEstTxt) {
      weekEstTxt = T('carMealsEst', { n: 7, price: E(C().budget.weekDefault) });
    }
    const v0 = bestVisualForRecipe(heroBowl);
    const slides = [{
      kind: 'weekly_pack',
      recipeId: heroBowl ? heroBowl.id : '',
      pillTitle: T('carWeekTitle'),
      pillSub: weekEstTxt,
      mobileTitle: heroBowl ? recTitle(heroBowl) : T('carWeekTitle'),
      mobileSub: weekEstTxt,
      imgSrc: v0.isCommunity ? v0.src : (DISH_BASE + 'gnocchi_lasagna.webp'),
      isCommunity: v0.isCommunity
    }];

    const pickRecipes = [
      REC_BY.currypoulet || REC_BY[weekIds[0]],
      REC_BY['noel-stjacques'] || REC_BY[feteIds[0]]
    ].filter(Boolean);

    const seen = new Set([slides[0].recipeId]);
    pickRecipes.forEach(r => {
      if (!r || seen.has(r.id)) return;
      seen.add(r.id);
      const ps = recipePriceStats(r);
      const vis = bestVisualForRecipe(r);
      const metaStr = ps.pricedCount > 0
        ? T('carDishMeta', { price: E(ps.knownCost), min: r.t })
        : T('carDishMetaTime', { min: r.t, kind: r.course ? d.course[r.course] : d.kind[r.d] });
      slides.push({
        kind: 'recipe',
        recipeId: r.id,
        pillTitle: recTitle(r),
        pillSub: metaStr,
        mobileTitle: recTitle(r),
        mobileSub: metaStr,
        imgSrc: vis.src,
        isCommunity: vis.isCommunity
      });
    });

    return slides;
  }

  function updateCarouselDOM() {
    const stage = document.getElementById('cstackStage');
    if (!stage) return;
    const cards = [...stage.querySelectorAll('.cstack-card')];
    const total = cards.length;
    if (!total) return;
    carouselIdx = ((carouselIdx % total) + total) % total;

    cards.forEach((card, i) => {
      const rel = ((i - carouselIdx) % total + total) % total;
      const pos = rel === 0 ? '0' : rel === 1 ? '1' : rel === 2 ? '2' : 'hidden';
      card.setAttribute('data-pos', pos);
      card.setAttribute('aria-hidden', pos === '0' ? 'false' : 'true');
    });

    document.querySelectorAll('.cstack-dot').forEach((dot, i) => {
      dot.setAttribute('aria-selected', String(i === carouselIdx));
    });
  }

  function stepCarousel(delta) {
    const stage = document.getElementById('cstackStage');
    if (!stage) return;
    const total = stage.querySelectorAll('.cstack-card').length;
    if (!total) return;
    carouselIdx = ((carouselIdx + delta) % total + total) % total;
    updateCarouselDOM();
  }

  function stopCarouselTimer() {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  function startCarouselTimer() {
    stopCarouselTimer();
    if (reduced || carouselPaused || S.step !== 'intro') return;
    carouselTimer = setInterval(() => {
      if (S.step !== 'intro' || document.hidden || carouselPaused) return;
      stepCarousel(1);
    }, 5600);
  }

  function bindCarouselSwipe() {
    const stage = document.getElementById('cstackStage');
    if (!stage || stage._swipeBound) return;
    stage._swipeBound = true;
    let sx = 0, sy = 0, tracking = false;
    stage.addEventListener('touchstart', e => {
      if (!e.touches || !e.touches[0]) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      tracking = true;
      stopCarouselTimer();
    }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (!tracking || !e.changedTouches || !e.changedTouches[0]) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        haptic(6);
        const dir = isRTL() ? (dx > 0 ? 1 : -1) : (dx < 0 ? 1 : -1);
        stepCarousel(dir);
      }
      startCarouselTimer();
    }, { passive: true });

    const box = stage.closest('.hero-carousel');
    if (box) {
      box.addEventListener('mouseenter', stopCarouselTimer);
      box.addEventListener('mouseleave', startCarouselTimer);
    }
  }

  /* ---------- Vue 1 : ACCUEIL REFONDU (Maquette Desktop 1 & Maquette Mobile 4) ---------- */
  VIEWS.intro = function () {
    const slides = buildCarouselSlides();
    if (carouselIdx >= slides.length) carouselIdx = 0;
    const curMode = isNoel() ? 'fete' : 'semaine';

    const slidesHtml = slides.map((sl, i) => {
      const rel = ((i - carouselIdx) % slides.length + slides.length) % slides.length;
      const pos = rel === 0 ? '0' : rel === 1 ? '1' : rel === 2 ? '2' : 'hidden';
      const escAlt = String(sl.mobileTitle || sl.pillTitle).replace(/"/g, '&quot;');
      return `<article class="cstack-card" data-pos="${pos}" data-act="carcard" data-idx="${i}" data-id="${sl.recipeId}" aria-hidden="${pos === '0' ? 'false' : 'true'}">
        <img src="${sl.imgSrc}" alt="${escAlt}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        <div class="cstack-pill">
          <span class="cstack-pill-ico">${V4_ICON.fork}</span>
          <div class="cstack-pill-txt">
            <b>${sl.pillTitle}</b>
            <span>${sl.pillSub}</span>
          </div>
        </div>
        <div class="cstack-foot">
          <div class="cstack-mobile-cap">
            <b>${sl.mobileTitle}</b>
            <span>${sl.mobileSub}</span>
          </div>
          ${sl.isCommunity ? `<span class="cstack-comm-badge">${V4_ICON.photo.replace('width="22" height="22"', 'width="13" height="13"')} ${T('communityBadge')}</span>` : ''}
        </div>
      </article>`;
    }).join('');

    return `<section class="home-v4">
      <div class="hero-grid">
        <div class="hero-copy">
          <h1 class="hero-h1">${T('heroTitlePre')}<br>${T('heroTitlePre2')}<span class="mint-txt">${T('heroTitleMint')}</span>${T('heroTitlePost')}</h1>
          <p class="hero-p">${T('heroDesc')}</p>
        </div>

        <div class="hero-carousel" aria-roledescription="carousel" aria-label="${T('carWeekTitle')}">
          <div class="cstack-box">
            <button type="button" class="cstack-arr prev" data-act="carprev" aria-label="${T('carPrevAria')}">${V4_ICON.chevL}</button>
            <div class="cstack-stage" id="cstackStage">${slidesHtml}</div>
            <button type="button" class="cstack-arr next" data-act="carnext" aria-label="${T('carNextAria')}">${V4_ICON.chevR}</button>
          </div>
          <div class="cstack-controls" role="tablist">
            ${slides.map((_, i) => `<button type="button" role="tab" class="cstack-dot" data-act="cardot" data-idx="${i}" aria-label="Slide ${i + 1}" aria-selected="${i === carouselIdx}"></button>`).join('')}
          </div>
        </div>

        <div class="hero-actions">
          <button type="button" class="btn-v4-mint" data-act="next">
            <span>${T('ctaStartHero')}</span>${ICON.arrow}
          </button>
          <button type="button" class="btn-v4-outline" data-act="quickdemo">
            ${V4_ICON.play}<span>${T('ctaExampleHero')}</span>
          </button>
        </div>

        <div class="hero-perks">
          <div class="hperk">
            <span class="hperk-ico">${V4_ICON.leaf}</span>
            <div class="hperk-txt"><b>${T('ben1Top')}</b><span>${T('ben1Sub')}</span></div>
          </div>
          <div class="hperk">
            <span class="hperk-ico">${V4_ICON.bolt}</span>
            <div class="hperk-txt"><b>${T('ben2Top')}</b><span>${T('ben2Sub')}</span></div>
          </div>
          <div class="hperk">
            <span class="hperk-ico">${V4_ICON.store}</span>
            <div class="hperk-txt"><b>${T('ben3Top')}</b><span>${T('ben3Sub')}</span></div>
          </div>
        </div>
      </div>

      <div class="home-modes" role="group" aria-label="${T('chooseMode')}">
        <button type="button" class="hmode-card ${curMode === 'semaine' ? 'is-active' : ''}" data-act="pickmode" data-val="semaine">
          <span class="hmode-ico">${V4_ICON.calendar}</span>
          <span class="hmode-body">
            <b>${T('modeCardWeekTitle')}</b>
            <span>${T('modeCardWeekDesc')}</span>
          </span>
          <span class="hmode-go">${ICON.arrow}</span>
        </button>
        <button type="button" class="hmode-card ${curMode === 'fete' ? 'is-active' : ''}" data-act="pickmode" data-val="fete">
          <span class="hmode-ico">${V4_ICON.party}</span>
          <span class="hmode-body">
            <b>${T('modeCardFeteTitle')}</b>
            <span>${T('modeCardFeteDesc')}</span>
          </span>
          <span class="hmode-go">${ICON.arrow}</span>
        </button>
      </div>
      <p class="home-trust-foot">${T('badgeFreeShort')} · ${T('badgeNoAccShort')} · ${ctryName()} (${curShort()})</p>
    </section>`;
  };

  /* ---------- Vue 2 : MENU GÉNÉRÉ (SEMAINE & FÊTE — GRANDES CARTES VISUELLES RESPONSIVES) ---------- */
  function renderVisualMenuCard(r, opts) {
    if (!r) return '';
    const d = D();
    const on = Boolean(opts && opts.on);
    const noel = Boolean(opts && opts.noel);
    const idx = (opts && Number.isFinite(opts.idx)) ? opts.idx : 0;
    const topBadge = (opts && opts.topBadge) || '';
    const isCourseBadge = Boolean(opts && opts.isCourseBadge);
    const canSwap = Boolean(opts && opts.canSwap);
    const rTitle = recTitle(r);
    const escTitle = rTitle.replace(/"/g, '&quot;');
    const ps = recipePriceStats(r);
    const vis = visualImgAttrs(r, on);
    const fav = isFav(r.id);

    const priceMain = ps.pricedCount > 0
      ? `~ ${ps.complete ? E(ps.knownCost) : '≥ ' + E(ps.knownCost)}`
      : T('priceBadgeNa');
    const priceSub = ps.pricedCount > 0 ? T('perPers') : '';

    return `<article class="mcard-v4 ${noel ? 'is-fete' : ''} ${on ? '' : 'is-spare'} ${fresh === r.id ? 'fresh' : ''}" data-act="open" data-id="${r.id}" style="--i:${idx}">
      ${hidePhotos ? '' : `<div class="mcard-photo">
        <img ${vis.attr} alt="${escTitle}" loading="lazy">
        <div class="mcard-top-left">
          ${topBadge ? `<span class="${isCourseBadge ? 'fcourse-badge mcard-course-pill' : 'mcard-day-pill'}">${topBadge}</span>` : ''}
        </div>
        <div class="mcard-top-acts">
          <button type="button" class="mcard-actbtn ${fav ? 'is-fav' : ''}" data-act="favcard" data-id="${r.id}" aria-pressed="${fav}" title="${T('favBtn')}" aria-label="${T('favBtn')}">${fav ? V4_ICON.heartFill : V4_ICON.heart}</button>
          ${on && canSwap ? `<button type="button" class="mcard-actbtn" data-act="swap" data-id="${r.id}" title="${T('swapBtn')}" aria-label="${T('swapBtn')}">${ICON.refresh.replace('width="18" height="18"', 'width="15" height="15"')}</button>` : ''}
          ${on && !noel ? `<button type="button" class="mcard-actbtn is-danger" data-act="remove" data-id="${r.id}" title="${T('removeBtn')}" aria-label="${T('removeBtn')} ${escTitle}">×</button>` : ''}
        </div>
        <span class="mcard-prov ${vis.isCommunity ? 'is-comm' : ''}">
          ${vis.isCommunity ? V4_ICON.checkSm.replace('width="15" height="15"', 'width="11" height="11"') : ''}
          <span>${vis.isCommunity ? T('communityBadge') : T('illustrationBadge')}</span>
        </span>
      </div>`}
      <div class="mcard-body">
        <div class="mcard-meta">
          ${hidePhotos && topBadge ? `<span class="${isCourseBadge ? 'course-pill' : 'mcard-day-inline'}">${topBadge}</span>` : ''}
          <span class="kind k-${r.d}">${d.kind[r.d]}</span>
          ${r.ai ? `<span class="tag">${ICON.sparkle} ${T('aiTag')}</span>` : ''}
          ${r.tier === 'gourmet' && !noel ? `<span class="tag gold">${T('gourmetTag')}</span>` : ''}
          <span class="mcard-time">${ICON.clock}<span>${r.t} ${T('minShort')}</span></span>
        </div>
        <h3 class="mcard-title">${rTitle}</h3>
        <p class="mcard-ings">${r.ing.slice(0, 4).map(([g]) => ingName(g).toLowerCase()).join(', ')}</p>
        ${hidePhotos && on ? `<div class="mcard-noimg-acts">
          ${canSwap ? `<button type="button" class="chipbtn" data-act="swap" data-id="${r.id}">${T('swapBtn')}</button>` : ''}
          ${!noel ? `<button type="button" class="chipbtn danger" data-act="remove" data-id="${r.id}" aria-label="${T('removeBtn')} ${escTitle}">${T('removeBtn')}</button>` : ''}
        </div>` : ''}
        <div class="mcard-foot">
          <div class="mcard-price">
            <b>${priceMain}</b>${priceSub ? `<small> ${priceSub}</small>` : ''}
          </div>
          ${on
            ? `<span class="mcard-cta"><span>${T('openRecipeShort')}</span>${ICON.arrow.replace('width="20" height="20"', 'width="15" height="15"')}</span>`
            : `<button type="button" class="chipbtn solid" data-act="add" data-id="${r.id}">${T('addBtn')}</button>`}
        </div>
      </div>
    </article>`;
  }

  VIEWS.menu = function () {
    const p = S.prefs, noel = isNoel(), d = D(), cand = activePool().filter(r => !excluded(r));
    if (!cand.length) {
      return step(T('noMatchTitle'), T('noMatchSub'), '', `<button class="btn primary big" data-act="fix">${T('noMatchBtn')}</button>`);
    }
    const b = basket(S.sel, p.people), n = S.sel.length;
    const perKnown = (n && b.pricedCount > 0) ? (noel ? b.knownSubtotal / p.people : b.knownSubtotal / (n * p.people)) : null;
    const perTxt = perKnown === null ? '–' : (b.complete ? E(perKnown) : '≥ ' + E(perKnown));
    const t = toneOf();
    const pool = S.pool || [], spare = cand.filter(r => !S.sel.includes(r.id));
    const reserve = spare.filter(r => pool.includes(r.id)), others = spare.filter(r => !pool.includes(r.id));
    const days = d.dayNamesShort || ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.'];

    const headerHtml = `<div class="plan-head">
      <div class="plan-head-left">
        <span class="plan-head-ico">${noel ? V4_ICON.party : V4_ICON.calendar}</span>
        <div>
          <h1 class="q" style="margin-bottom:4px;font-size:clamp(24px,3.8vw,36px)">${noel ? T('modeCardFeteTitle') : T('modeCardWeekTitle')}</h1>
          <p>${noel ? T('menuSubFete', { p: p.people, guestsWord: peopleWord(p.people, true), badge: t.badge }) : T('menuSubWeek', { n, p: p.people, peopleWord: peopleWord(p.people, false), badge: t.badge })}</p>
        </div>
      </div>
      <div class="plan-head-actions">
        <button type="button" class="chipbtn" data-act="customize">${T('editCriteriaBtn')}</button>
        <button type="button" class="chipbtn" data-act="gorecap">${T('edit')} (${p.people} ${T('persShort')} · ${E(p.budget)})</button>
        <button type="button" class="chipbtn" data-act="regen">${ICON.refresh.replace('width="18" height="18"', 'width="15" height="15"')}<span>${T('regenBtn')}</span></button>
      </div>
    </div>`;

    const noelCardBanner = noel && n
      ? `<div class="noel-banner"><div><b>${T('feteBannerTitle')}</b><small>${T('feteBannerSub')}</small></div><button type="button" class="btn gold" data-act="noelcard">${ICON.card}${T('feteBannerBtn')}</button></div>`
      : '';

    let mainMealsHtml = '';
    if (noel) {
      const ordered = COURSES_ORDER.map(c => S.sel.map(id => REC_BY[id]).find(r => r && r.course === c)).filter(Boolean);
      const list = ordered.length ? ordered : S.sel.map(id => REC_BY[id]).filter(Boolean);
      mainMealsHtml = `<div class="mgrid-v4 is-fete-grid">${list.map((r, idx) =>
        renderVisualMenuCard(r, {
          on: true,
          noel: true,
          idx,
          topBadge: r.course ? d.course[r.course] : '',
          isCourseBadge: true,
          canSwap: spare.length > 0
        })
      ).join('')}</div>`;
    } else {
      mainMealsHtml = `<div class="mgrid-v4">${S.sel.map((id, idx) => {
        const r = REC_BY[id];
        if (!r) return '';
        const dayLab = idx < 7 ? days[idx] : T('mealNumShort', { n: idx + 1 });
        return renderVisualMenuCard(r, {
          on: true,
          noel: false,
          idx,
          topBadge: dayLab,
          isCourseBadge: false,
          canSwap: spare.length > 0
        });
      }).join('')}</div>`;
    }

    const spareGrid = list => `<div class="mgrid-v4 is-spare-grid" style="margin-top:12px">${list.map((r, idx) =>
      renderVisualMenuCard(r, {
        on: false,
        noel,
        idx,
        topBadge: r.course ? d.course[r.course] : '',
        isCourseBadge: Boolean(r.course),
        canSwap: false
      })
    ).join('')}</div>`;

    return `<section class="step wide" style="min-height:auto">
      ${headerHtml}
      <div class="body">
        ${renderBasketCard(b, p, noel, noel ? T('perGuestCap') : T('perMealCap'), perTxt)}
        ${noelCardBanner}
        ${mainMealsHtml}
        ${n ? '' : `<p class="muted" style="margin-bottom:14px">${T('emptyMenu')}</p>`}
        ${spare.length ? `<button type="button" class="btn ghost addbtn" data-act="more" aria-expanded="${drawerOpen}" aria-controls="drawer"><span class="pl">+</span> <span id="morelabel">${drawerOpen ? T('moreHide') : T('moreShow')}</span></button>
        <div class="drawer ${drawerOpen ? 'open' : ''}" id="drawer" ${drawerOpen ? '' : 'inert'}><div class="inner">${reserve.length ? `<span class="lab sep">${T('reserveLab')}</span>${spareGrid(reserve)}` : ''}${others.length ? `<span class="lab sep">${reserve.length ? T('otherRecLab') : T('availRecLab')}</span>${spareGrid(others)}` : ''}</div></div>` : ''}
      </div>
      <div class="bar">
        <button type="button" class="btn ghost compact btn-regen-bar" data-act="regen" title="${T('regenBtn')}" aria-label="${T('regenBtn')}">${ICON.refresh}<span>${T('regenBtn')}</span></button>
        <button type="button" class="btn-v4-mint" style="flex:1;height:52px;font-size:16px" data-act="next" ${!n ? 'disabled' : ''}>
          ${ICON.cart.replace('<svg', '<svg width="19" height="19"')}
          <span>${T('generateListCta')}</span>
          ${ICON.arrow}
        </button>
      </div>
    </section>`;
  };

  /* ---------- Vue 2b : ONGLET « TES RECETTES » MODERNISÉ (Cohérent avec Fiches Recettes V4) ---------- */
  const origCoursesView = VIEWS.courses;
  VIEWS.courses = function () {
    if (coursesTab !== 'recettes' || !S.sel.length) {
      return origCoursesView.call(VIEWS);
    }
    const p = S.prefs, noel = isNoel(), d = D();
    const b = basket(S.sel, p.people), total = b.lines.length;
    const pplW = peopleWord(p.people, noel);
    const days = d.dayNamesShort || ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.'];
    const tabs = `<div class="tabs" role="tablist" data-idx="1"><span class="thumb" aria-hidden="true"></span><button role="tab" aria-selected="false" data-act="tab" data-val="liste">${T('tabList', { n: total })}</button><button role="tab" aria-selected="true" data-act="tab" data-val="recettes">${T('tabRecipes', { n: S.sel.length })}</button></div>`;

    const orderedList = noel
      ? (COURSES_ORDER.map(c => S.sel.map(id => REC_BY[id]).find(r => r && r.course === c)).filter(Boolean))
      : S.sel.map(id => REC_BY[id]).filter(Boolean);
    const recipesList = orderedList.length ? orderedList : S.sel.map(id => REC_BY[id]).filter(Boolean);

    const cardsHtml = recipesList.map((r, idx) => {
      const rTitle = recTitle(r);
      const escTitle = rTitle.replace(/"/g, '&quot;');
      const vis = visualImgAttrs(r, true);
      const steps = recSteps(r) || [];
      const tip = recTip(r);
      const eq = eqLabels(r);
      const has = (r.c || []).map(x => d.contains[x]).filter(Boolean);
      const fav = isFav(r.id);
      const dayOrCourse = noel
        ? (r.course ? d.course[r.course] : '')
        : (idx < 7 ? days[idx] : T('mealNumShort', { n: idx + 1 }));
      const totalRecipeCost = fmtRecipeCostPill(r, p.people);

      const stepsTimelineHtml = steps.length
        ? `<ol class="rsteps-timeline trec-steps">${steps.map((raw, sIdx) => {
            const sp = RSIG ? RSIG.splitStepHeading(raw, sIdx, L()) : { title: `${sIdx + 1}`, body: raw };
            return `<li class="rstep-row">
              <span class="rstep-num">${sIdx + 1}</span>
              <div class="rstep-content">
                <b>${sp.title}</b>
                <p>${sp.body}</p>
              </div>
            </li>`;
          }).join('')}</ol>`
        : `<p class="rd-note">${T('stepsMissing')}</p>`;

      const ingsCardHtml = `<ul class="rd-ings rings-card trec-ings">${r.ing.map(([g, q]) => {
        const pi = priceInfo(g);
        const linePrice = pi && pi.p > 0 ? E((q * p.people / g.pack) * pi.p) : '—';
        return `<li>
          <div>
            <b style="font-weight:600">${ingName(g)}</b>
            <small class="muted" style="display:block;font-size:12px">${qtyDetail(q, g)} ${T('perPers')}</small>
          </div>
          <span class="qty">
            <b>${qtyDetail(q * p.people, g)}</b>
            <small>${linePrice}</small>
          </span>
        </li>`;
      }).join('')}</ul>`;

      return `<article class="trec-card" style="--i:${idx}">
        <div class="trec-hero ${hidePhotos ? 'no-photo' : ''}">
          ${hidePhotos ? '' : `<div class="trec-photo" data-act="open" data-id="${r.id}">
            <img ${vis.attr} alt="${escTitle}" loading="lazy">
            ${dayOrCourse ? `<span class="${noel ? 'fcourse-badge mcard-course-pill' : 'mcard-day-pill'}">${dayOrCourse}</span>` : ''}
            <span class="mcard-prov ${vis.isCommunity ? 'is-comm' : ''}">
              ${vis.isCommunity ? V4_ICON.checkSm.replace('width="15" height="15"', 'width="11" height="11"') : ''}
              <span>${vis.isCommunity ? T('communityBadge') : T('illustrationBadge')}</span>
            </span>
          </div>`}
          <div class="trec-main">
            <div class="trec-badges">
              ${hidePhotos && dayOrCourse ? `<span class="${noel ? 'course-pill' : 'mcard-day-inline'}">${dayOrCourse}</span>` : ''}
              <span class="rcat-pill k-${r.d}">${d.kind[r.d]}</span>
              ${r.ai ? `<span class="tag">${ICON.sparkle} ${T('aiTag')}</span>` : ''}
            </div>
            <h3 class="trec-title"><button type="button" class="rlink" data-act="open" data-id="${r.id}">${rTitle}</button></h3>
            <div class="trec-facts">
              <span class="rfact-item">${V4_ICON.user}<span>${p.people} ${T('persShort')}</span></span>
              <span class="rfact-item">${ICON.clock.replace('width="14" height="14"', 'width="15" height="15"')}<span>${r.t} ${T('minShort')}</span></span>
              <span class="rfact-item">${V4_ICON.coins}<span>${totalRecipeCost}</span></span>
            </div>
            <p class="trec-ings-preview">${r.ing.map(([g]) => ingName(g)).join(' · ')}</p>
            <div class="trec-actions">
              <button type="button" class="chipbtn solid" data-act="open" data-id="${r.id}">
                <span>${T('recSheetBtn')}</span>${ICON.arrow.replace('width="20" height="20"', 'width="15" height="15"')}
              </button>
              <button type="button" class="chipbtn" data-act="openupload" data-id="${r.id}" title="${T('addPhotoCta')}">
                ${V4_ICON.camera.replace('width="21" height="21"', 'width="15" height="15"')}<span>${T('addPhotoCta')}</span>
              </button>
              <button type="button" class="mcard-inline-fav ${fav ? 'is-fav' : ''}" data-act="favcard" data-id="${r.id}" aria-pressed="${fav}" title="${T('favBtn')}" aria-label="${T('favBtn')}">${fav ? V4_ICON.heartFill : V4_ICON.heart}</button>
            </div>
          </div>
        </div>
        <details class="rdet trec-det">
          <summary>
            <div class="trec-sum-txt">
              <b>${T('ingsTitle')} & ${T('tabRecipeSingle')}</b>
              <span class="sm">${T('ingsCountPill', { n: r.ing.length })} · ${T('stepsCountPill', { n: steps.length })}</span>
            </div>
            <span class="chev">${CHEV}</span>
          </summary>
          <div class="rd trec-expand-body">
            <div class="trec-split">
              <div class="trec-col-ings">
                <h4>${T('ingsTitle')} <span class="muted" style="font-weight:500;font-size:13.5px">${T('forPeopleSub', { n: p.people, word: pplW })}</span></h4>
                ${ingsCardHtml}
                <p class="rd-note" style="margin-top:8px">${T('pantryNote')}</p>
              </div>
              <div class="trec-col-steps">
                <h4>${T('stepsSecTitle')}</h4>
                ${stepsTimelineHtml}
                ${tip ? `<div class="rd-tip" style="margin-top:16px"><b>${T('chefTipTitle')}</b>${tip}</div>` : ''}
                ${eq.length ? `<div style="margin-top:14px"><span class="lab" style="margin-bottom:6px">${T('equipSecTitle')}</span><div class="rd-eq">${eq.map(x => `<span>${x}</span>`).join('')}</div></div>` : ''}
                ${has.length ? `<p class="rd-note" style="margin-top:8px">${T('containsNote', { list: has.join(', ') })}</p>` : ''}
              </div>
            </div>
          </div>
        </details>
      </article>`;
    }).join('');

    return step(
      noel ? T('recTabTitleFete') : T('recTabTitleWeek'),
      T('recTabSub', { n: S.sel.length, p: p.people, word: pplW }),
      `${tabs}
       <div class="tools trec-toolbar">
         <span class="muted">${T('qtyFor', { n: p.people, word: pplW })}</span>
         <div class="btns">
           ${hidePhotos ? `<button type="button" class="chipbtn" data-act="togglephotos">${T('photoShow')}</button>` : ''}
           <button type="button" class="chipbtn" data-act="toggleall">${T('expandAll')}</button>
         </div>
       </div>
       <div class="trec-list">${cardsHtml}</div>
       ${fallbackText ? `<textarea class="copybox" id="copybox" rows="8" readonly>${fallbackText}</textarea>` : ''}`,
      `<button class="btn primary big" data-act="copyrec">${ICON.copy}${T('copyBtn')}</button><button class="btn ghost compact" data-act="sharerec">${ICON.share}<span>${T('shareBtn')}</span></button><button class="btn ghost icon-only" data-act="restart" aria-label="${T('restartAria')}" title="${T('restartAria')}">${ICON.refresh}</button>`,
      'mid trec-step'
    );
  };

  /* ---------- Vue 3 : FICHE RECETTE PLEINE PAGE (Maquette Desktop 2 & Maquettes Mobile 4-5) ---------- */
  function buildShortRecipeDesc(r) {
    const topIngs = (r.ing || []).slice(0, 3).map(([g]) => ingName(g).toLowerCase()).filter(Boolean).join(', ');
    if (r.noel || r.course) return T('recipeShortDescFete', { ings: topIngs || recTitle(r) });
    return T('recipeShortDescWeek', { ings: topIngs || recTitle(r) });
  }

  function renderContribBoxHtml(recipeId, isMobileBottom) {
    return `<aside class="contrib-card ${isMobileBottom ? 'contrib-mobile-bottom' : 'contrib-desktop-right'}">
      <div class="contrib-head">
        <span class="contrib-ico">${V4_ICON.camera}</span>
        <b>${isMobileBottom ? T('cookedQuestionTitle') : T('addYourPhotoTitle')}</b>
      </div>
      <p class="contrib-p">${isMobileBottom ? T('cookedQuestionSub') : T('addYourPhotoSub')}</p>
      <button type="button" class="btn-v4-mint" data-act="openupload" data-id="${recipeId}">
        ${V4_ICON.upload}<span>${T('addPhotoCta')}</span>
      </button>
      <ul class="contrib-checks">
        <li>${V4_ICON.checkSm}<span>${T('photoPerks1')}</span></li>
        <li>${V4_ICON.checkSm}<span>${T('photoPerks2')}</span></li>
        <li>${V4_ICON.checkSm}<span>${T('photoPerks3')}</span></li>
      </ul>
    </aside>`;
  }

  VIEWS.recipe = function () {
    const r = REC_BY[activeRecipeId];
    if (!r) return VIEWS.intro();
    const d = D(), people = S.prefs.people, noel = Boolean(r.noel || r.course);
    const title = recTitle(r), steps = recSteps(r) || [], tip = recTip(r);
    const gallery = getRecipeGalleryItems(r);
    if (recipePhotoIdx >= gallery.length) recipePhotoIdx = 0;
    const curImg = gallery[recipePhotoIdx] || gallery[0];
    const ps = recipePriceStats(r);
    const pricePerPers = ps.pricedCount > 0
      ? `~ ${ps.complete ? E(ps.knownCost) : '≥ ' + E(ps.knownCost)} ${T('perPers')}`
      : T('priceBadgeNa');
    const inMenu = S.sel.includes(r.id);
    const fav = isFav(r.id);
    const eq = eqLabels(r);
    const has = (r.c || []).map(x => d.contains[x]).filter(Boolean);
    const pplWord = peopleWord(people, noel);

    const thumbsHtml = gallery.slice(0, 3).map((item, idx) =>
      `<button type="button" class="rthumb ${idx === recipePhotoIdx ? 'is-active' : ''}" data-act="rphoto" data-idx="${idx}" aria-label="Photo ${idx + 1}">
        <img src="${String(item.src).replace(/"/g, '&quot;')}" alt="" loading="lazy">
      </button>`
    ).join('') + `<button type="button" class="rthumb-cam" data-act="openupload" data-id="${r.id}" title="${T('addPhotoCta')}" aria-label="${T('addPhotoCta')}">${V4_ICON.camera}</button>`;

    const stepsHtml = steps.length
      ? `<ol class="rsteps-timeline">${steps.map((raw, idx) => {
          const sp = RSIG ? RSIG.splitStepHeading(raw, idx, L()) : { title: `${idx + 1}`, body: raw };
          return `<li class="rstep-row">
            <span class="rstep-num">${idx + 1}</span>
            <div class="rstep-content">
              <b>${sp.title}</b>
              <p>${sp.body}</p>
            </div>
          </li>`;
        }).join('')}</ol>
        ${tip ? `<div class="rd-tip" style="margin-top:22px"><b>${T('chefTipTitle')}</b>${tip}</div>` : ''}
        ${eq.length ? `<div style="margin-top:18px"><span class="lab" style="margin-bottom:8px">${T('equipSecTitle')}</span><div class="rd-eq">${eq.map(x => `<span>${x}</span>`).join('')}</div></div>` : ''}`
      : `<p class="rd-note">${T('stepsMissing')}</p>`;

    const ingsHtml = `<div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
        <span class="muted" style="font-size:14.5px">${T('qtyFor', { n: people, word: pplWord })}</span>
        <div class="btns">
          <button type="button" class="chipbtn" data-act="sheetppl" data-val="-1" ${people <= 1 ? 'disabled' : ''}>− 1</button>
          <button type="button" class="chipbtn" data-act="sheetppl" data-val="1" ${people >= 12 ? 'disabled' : ''}>+ 1</button>
        </div>
      </div>
      <ul class="rd-ings rings-card">${r.ing.map(([g, q]) => {
        const pi = priceInfo(g);
        const linePrice = pi && pi.p > 0 ? E((q * people / g.pack) * pi.p) : '—';
        return `<li>
          <div>
            <b style="font-weight:600">${ingName(g)}</b>
            <small class="muted" style="display:block;font-size:12.5px">${qtyDetail(q, g)} ${T('perPers')}</small>
          </div>
          <span class="qty">
            <b>${qtyDetail(q * people, g)}</b>
            <small>${linePrice}</small>
          </span>
        </li>`;
      }).join('')}</ul>
      <p class="rd-note" style="margin-top:10px">${T('pantryNote')}</p>
      ${has.length ? `<p class="rd-note" style="margin-top:6px">${T('containsNote', { list: has.join(', ') })}</p>` : ''}
    </div>`;

    return `<section class="rsheet">
      <button type="button" class="rsheet-back" data-act="closerecipeview">
        ${ICON.back}<span>${T('backToRecipes')}</span>
      </button>

      <div class="rsheet-top">
        <div class="rsheet-media">
          <div class="rsheet-hero-photo">
            <img src="${String(curImg.src).replace(/"/g, '&quot;')}" ${curImg.allowApi ? `data-pq="${photoQueryOf(r).replace(/"/g, '')}"` : ''} alt="${title.replace(/"/g, '&quot;')}" decoding="async">
            ${gallery.length > 1 ? `<span class="rsheet-photo-idx">${recipePhotoIdx + 1} / ${gallery.length}</span>` : ''}
            <span class="rsheet-photo-tag ${curImg.isCommunity ? 'is-community' : ''}">
              ${V4_ICON.photo.replace('width="22" height="22"', 'width="14" height="14"')}
              <span>${curImg.isCommunity ? T('communityBadge') : T('illustrationBadge')}</span>
            </span>
          </div>
          <div class="rsheet-thumbs">${thumbsHtml}</div>
        </div>

        <div class="rsheet-main">
          <div class="rcat-badges">
            ${r.course ? `<span class="rcat-pill k-course">${d.course[r.course]}</span>` : ''}
            <span class="rcat-pill k-${r.d}">${d.kind[r.d]}</span>
          </div>
          <h1 class="rsheet-title">${title}</h1>
          <div class="rsheet-facts-row">
            <span class="rfact-item">${V4_ICON.user}<span>${people} ${T('persShort')}</span></span>
            <span class="rfact-item">${ICON.clock.replace('width="14" height="14"', 'width="16" height="16"')}<span>${r.t} ${T('minShort')}</span></span>
            <span class="rfact-item">${V4_ICON.coins}<span>${pricePerPers}</span></span>
          </div>
          <p class="rsheet-desc">${buildShortRecipeDesc(r)}</p>
          <div class="rsheet-actions">
            ${inMenu
              ? `<button type="button" class="btn-v4-mint" data-act="gotolist">${ICON.cart.replace('<svg', '<svg width="18" height="18"')}<span>${T('viewMyListBtn')}</span></button>`
              : `<button type="button" class="btn-v4-mint" data-act="addfromsheet" data-id="${r.id}">${ICON.cart.replace('<svg', '<svg width="18" height="18"')}<span>${T('addToMyListBtn')}</span></button>`}
            <button type="button" class="btn-fav" data-act="togglefav" data-id="${r.id}" aria-pressed="${fav}">
              ${fav ? V4_ICON.heartFill : V4_ICON.heart}<span>${fav ? T('favSavedBtn') : T('favBtn')}</span>
            </button>
          </div>
        </div>

        ${renderContribBoxHtml(r.id, false)}
      </div>

      <div class="rsheet-lower">
        <div class="rtabs-bar" role="tablist">
          <button type="button" role="tab" class="rtab-btn" data-act="rsheettab" data-val="recette" aria-selected="${recipeSubTab === 'recette'}">${T('tabRecipeSingle')}</button>
          <button type="button" role="tab" class="rtab-btn" data-act="rsheettab" data-val="ingredients" aria-selected="${recipeSubTab === 'ingredients'}">${T('tabIngsSingle')}</button>
        </div>
        ${recipeSubTab === 'recette' ? stepsHtml : ingsHtml}
        ${renderContribBoxHtml(r.id, true)}
      </div>
    </section>`;
  };

  window.openRecipe = function (id) {
    const r = REC_BY[id];
    if (!r) return;
    haptic(8);
    if ($('#rmodal') && $('#rmodal').open) closeRecipe();
    track('recipe_opened', { id: r.id, ai: !!r.ai, course: r.course || 'semaine' });
    if (S.step !== 'recipe') {
      recipeReturnStep = S.step;
      recipeReturnScroll = window.scrollY;
      recipeOriginNav = activeNavTab();
    }
    activeRecipeId = r.id;
    recipeSubTab = 'recette';
    recipePhotoIdx = 0;
    S.step = 'recipe';
    renderScreen(1);
    hydratePhotos($('#screen'));
  };

  /* ---------- Vue 4 : ONGLET « VOS PHOTOS » (GALERIE COMMUNAUTAIRE — Maquette 3 & Maquettes 4-5) ---------- */
  VIEWS.photos = function () {
    const d = D();
    const approved = communityPhotos.filter(p => p && p.status === 'approved' && p.imageUrl);
    const hasFavs = favIds.size > 0;

    let filtered = approved;
    if (galleryFilter === 'viande') filtered = approved.filter(p => p.diet === 'viande' && p.courseBucket !== 'dessert');
    else if (galleryFilter === 'poisson') filtered = approved.filter(p => p.diet === 'poisson' && p.courseBucket !== 'dessert');
    else if (galleryFilter === 'vegetarien') filtered = approved.filter(p => p.diet === 'vegetarien' && p.courseBucket !== 'dessert');
    else if (galleryFilter === 'dessert') filtered = approved.filter(p => p.courseBucket === 'dessert' || p.courseBucket === 'entree' || p.courseBucket === 'plat');

    let gridHtml = '';
    if (galleryFilter === 'favs') {
      const favRecipes = [...favIds].map(id => REC_BY[id]).filter(Boolean);
      gridHtml = favRecipes.length
        ? `<div class="gal-grid">${favRecipes.map(r => {
            const vis = bestVisualForRecipe(r);
            const rTitle = recTitle(r);
            return `<button type="button" class="gphoto-card" data-act="open" data-id="${r.id}">
              <img src="${String(vis.src).replace(/"/g, '&quot;')}" alt="${rTitle.replace(/"/g, '&quot;')}" loading="lazy">
              <div class="gphoto-overlay">
                <b>${rTitle}</b>
                <span>${vis.isCommunity ? T('communityBadge') : d.kind[r.d]}</span>
              </div>
            </button>`;
          }).join('')}</div>`
        : `<div class="gal-empty">
            <span class="gal-empty-ico">${V4_ICON.heart}</span>
            <h2>${T('favBtn')}</h2>
            <p>${T('photosEmptyDesc')}</p>
          </div>`;
    } else if (filtered.length > 0) {
      gridHtml = `<div class="gal-grid">${filtered.map(p => {
        const snap = p.recipeSnapshot || {};
        const recId = p.builtinId || snap.id || '';
        const rec = recId && REC_BY[recId] ? REC_BY[recId] : null;
        const dispTitle = rec ? recTitle(rec) : (snap.n || snap.frName || 'Caddie');
        const catLab = p.courseBucket === 'dessert' ? d.course.dessert : (d.kind[p.diet] || '');
        return `<button type="button" class="gphoto-card" data-act="opengalphoto" data-id="${recId}" data-pid="${p.id}">
          <img src="${String(p.imageUrl).replace(/"/g, '&quot;')}" alt="${String(dispTitle).replace(/"/g, '&quot;')}" loading="lazy">
          <div class="gphoto-overlay">
            <b>${dispTitle}</b>
            <span>${V4_ICON.checkSm.replace('width="15" height="15"', 'width="12" height="12"')} ${catLab ? catLab + ' · ' : ''}${T('communityBadge')}</span>
          </div>
        </button>`;
      }).join('')}</div>`;
    } else {
      const hasActiveMenu = Array.isArray(S.sel) && S.sel.length > 0;
      const isMaint = PHOTO_UPLOAD_MAINTENANCE || !communityConfigured;
      gridHtml = `<div class="gal-empty ${isMaint ? 'is-maint' : ''}">
        <span class="gal-empty-ico ${isMaint ? 'is-maint-ico' : ''}">${isMaint ? V4_ICON.info : V4_ICON.camera}</span>
        ${isMaint ? `<span class="maint-pill">${T('photoMaintBadge')}</span>` : ''}
        <h2>${isMaint ? T('photoMaintTitle') : T('photosEmptyTitle')}</h2>
        <p>${isMaint ? T('photoMaintDesc') : T('photosEmptyDesc')}</p>
        <div class="btns" style="justify-content:center;margin-top:4px">
          ${hasActiveMenu
            ? `<button type="button" class="btn-v4-mint" data-act="gomenu">${T('photosOpenMenuCta')}${ICON.arrow}</button>`
            : `<button type="button" class="btn-v4-mint" data-act="navtab" data-val="semaine">${T('photosCreateMenuCta')}${ICON.arrow}</button>`}
        </div>
      </div>`;
    }

    const showMaintBanner = (PHOTO_UPLOAD_MAINTENANCE || !communityConfigured) && filtered.length > 0 && galleryFilter !== 'favs';

    return `<section class="gallery-v4">
      <div class="gal-hero">
        <div>
          <div class="gal-title-row">
            <span class="gal-hero-ico">${V4_ICON.photo}</span>
            <h1>${T('photosTitlePre')}<span class="mint-txt">${T('photosTitleMint')}</span></h1>
          </div>
          <p>${T('photosDesc')}</p>
          <div class="gal-perks">
            <div class="hperk"><span class="hperk-ico">${V4_ICON.photo}</span><div class="hperk-txt"><b>${T('galPerk1Top')}</b><span>${T('galPerk1Sub')}</span></div></div>
            <div class="hperk"><span class="hperk-ico">${V4_ICON.bolt}</span><div class="hperk-txt"><b>${T('galPerk2Top')}</b><span>${T('galPerk2Sub')}</span></div></div>
            <div class="hperk"><span class="hperk-ico">${ICON.refresh}</span><div class="hperk-txt"><b>${T('galPerk3Top')}</b><span>${T('galPerk3Sub')}</span></div></div>
          </div>
        </div>
        <div class="gal-how-card">
          <div class="gal-how-head">${V4_ICON.info}<span>${T('photosHowTitle')}</span></div>
          <p>${T('photosHowText')}</p>
        </div>
      </div>

      ${showMaintBanner ? `<div class="maint-banner">${V4_ICON.info}<div><b>${T('photoMaintTitle')}</b><span>${T('photoMaintDesc')}</span></div></div>` : ''}

      <div class="gal-toolbar">
        <div class="gal-filters" role="group">
          <button type="button" class="gfil-pill" data-act="galfilter" data-val="all" aria-pressed="${galleryFilter === 'all'}">${T('photosFilterAll')}</button>
          <button type="button" class="gfil-pill" data-act="galfilter" data-val="viande" aria-pressed="${galleryFilter === 'viande'}">${d.kind.viande}</button>
          <button type="button" class="gfil-pill" data-act="galfilter" data-val="poisson" aria-pressed="${galleryFilter === 'poisson'}">${d.kind.poisson}</button>
          <button type="button" class="gfil-pill" data-act="galfilter" data-val="vegetarien" aria-pressed="${galleryFilter === 'vegetarien'}">${d.kind.vegetarien}</button>
          <button type="button" class="gfil-pill" data-act="galfilter" data-val="dessert" aria-pressed="${galleryFilter === 'dessert'}">${T('photosFilterDessert')}</button>
          ${hasFavs ? `<button type="button" class="gfil-pill" data-act="galfilter" data-val="favs" aria-pressed="${galleryFilter === 'favs'}">♥ ${T('photosFilterFavs')} (${favIds.size})</button>` : ''}
        </div>
      </div>

      ${gridHtml}

      <div class="gal-foot-links">
        <button type="button" class="link-subtle" data-act="openwithdraw">${T('photosWithdrawLink')}</button>
      </div>
    </section>`;
  };

  /* ---------- Parcours Contribution Photo (Compression WebP & Suppression EXIF Client + Serveur) ---------- */
  function compressAndStripExifClient(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\/(jpeg|jpg|png|webp|heic|heif)/i.test(file.type || '')) {
        return reject(new Error('invalid_file'));
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const srcW = img.naturalWidth || img.width;
        const srcH = img.naturalHeight || img.height;
        if (srcW < 220 || srcH < 220) return reject(new Error('too_small'));

        const maxDim = 1280;
        const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
        const dstW = Math.max(220, Math.round(srcW * scale));
        const dstH = Math.max(220, Math.round(srcH * scale));

        const cv = document.createElement('canvas');
        cv.width = dstW;
        cv.height = dstH;
        const ctx = cv.getContext('2d');
        ctx.drawImage(img, 0, 0, dstW, dstH);

        // Ré-encodage Canvas -> supprime 100 % des métadonnées EXIF / GPS côté client
        let dataUrl = cv.toDataURL('image/webp', 0.84);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = cv.toDataURL('image/jpeg', 0.85);
        }
        resolve(dataUrl);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('decode_failed'));
      };
      img.src = url;
    });
  }

  function renderUploadModal() {
    const m = $('#rmodal');
    if (!m) return;
    const r = REC_BY[uploadState.recipeId];
    if (!r) return;
    const rTitle = recTitle(r);

    if (PHOTO_UPLOAD_MAINTENANCE || !communityConfigured) {
      m.innerHTML = `<div class="rm-top" id="rmdrag"><span class="rm-handle" aria-hidden="true"></span><button class="rm-x" data-act="closemodal" aria-label="${T('close')}">×</button></div>
        <div class="rm-body" tabindex="-1">
          <div class="up-sent-state">
            <span class="gal-empty-ico is-maint-ico">${V4_ICON.info}</span>
            <span class="maint-pill">${T('photoMaintBadge')}</span>
            <h2 style="font-size:clamp(22px,4.8vw,28px)">${T('photoMaintTitle')}</h2>
            <p class="muted" style="max-width:46ch;line-height:1.55">${T('photoMaintDesc')}</p>
            <div class="up-rec-pill" style="width:100%;justify-content:center">
              ${V4_ICON.fork}
              <div><b>${rTitle}</b></div>
            </div>
          </div>
        </div>
        <div class="rm-foot">
          <button type="button" class="btn-v4-mint" style="width:100%" data-act="closemodal">${T('close')}</button>
        </div>`;
      bindSheetSwipe(m);
      return;
    }

    if (uploadState.sent) {
      m.innerHTML = `<div class="rm-top" id="rmdrag"><span class="rm-handle" aria-hidden="true"></span><button class="rm-x" data-act="closemodal" aria-label="${T('close')}">×</button></div>
        <div class="rm-body" tabindex="-1">
          <div class="up-sent-state">
            <span class="up-sent-circle">${V4_ICON.checkLg}</span>
            <h2 style="font-size:clamp(24px,5vw,30px)">${T('uploadSentTitle')}</h2>
            <p class="muted" style="max-width:44ch;line-height:1.5">${T('uploadSentSub')}</p>
            ${uploadState.removalToken ? `<div class="up-code-box">
              <small class="muted" style="font-weight:700">${T('uploadWithdrawLabel')}</small>
              <div class="up-code-val">${uploadState.removalToken}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <small class="muted" style="font-size:11.5px">${T('uploadWithdrawHint')}</small>
                <button type="button" class="chipbtn" data-act="copywithdrawcode">${T('uploadCopyCodeBtn')}</button>
              </div>
            </div>` : ''}
          </div>
        </div>
        <div class="rm-foot">
          <button type="button" class="btn-v4-mint" style="width:100%" data-act="closemodal">${T('uploadContinueBtn')}</button>
        </div>`;
      bindSheetSwipe(m);
      return;
    }

    m.innerHTML = `<div class="rm-top" id="rmdrag"><span class="rm-handle" aria-hidden="true"></span><button class="rm-x" data-act="closemodal" aria-label="${T('close')}">×</button></div>
      <div class="rm-body" tabindex="-1">
        <div class="up-flow">
          <div>
            <h2 style="font-size:clamp(22px,4.8vw,28px)">${T('uploadModalTitle')}</h2>
          </div>
          <div class="up-rec-pill">
            ${V4_ICON.fork}
            <div><span class="muted">${T('uploadForRecipe')}</span> <b>${rTitle}</b></div>
          </div>

          <input type="file" id="upFileGallery" accept="image/jpeg,image/png,image/webp" hidden>
          <input type="file" id="upFileCamera" accept="image/*" capture="environment" hidden>
          <input type="text" id="upHpField" name="website_hp" autocomplete="off" tabindex="-1" style="position:absolute;left:-9999px;opacity:0" aria-hidden="true">

          <div class="up-dropzone ${uploadState.previewUrl ? 'has-preview' : ''}">
            ${uploadState.previewUrl
              ? `<img class="up-preview-img" src="${uploadState.previewUrl}" alt="${rTitle.replace(/"/g, '&quot;')}">
                 <div class="up-pick-btns">
                   <button type="button" class="chipbtn" data-act="pickphoto" data-val="gallery">${T('uploadChangeBtn')}</button>
                   <button type="button" class="chipbtn" data-act="pickphoto" data-val="camera">${V4_ICON.camera.replace('width="21" height="21"', 'width="15" height="15"')} ${T('uploadCameraBtn')}</button>
                 </div>`
              : `<span class="gal-empty-ico">${V4_ICON.photo}</span>
                 <b style="font-size:16px">${T('uploadDropTitle')}</b>
                 <div class="up-pick-btns">
                   <button type="button" class="btn-v4-mint" style="height:44px;padding:0 22px" data-act="pickphoto" data-val="gallery">${T('uploadChooseBtn')}</button>
                   <button type="button" class="chipbtn" data-act="pickphoto" data-val="camera">${V4_ICON.camera.replace('width="21" height="21"', 'width="15" height="15"')} ${T('uploadCameraBtn')}</button>
                 </div>`}
          </div>

          <div class="up-info-box">
            <b>${T('uploadInfoTitle')}</b>
            <ul class="up-info-list">
              <li>${V4_ICON.checkSm}<span>${T('uploadInfo1')}</span></li>
              <li>${V4_ICON.checkSm}<span>${T('uploadInfo2')}</span></li>
              <li>${V4_ICON.checkSm}<span>${T('uploadInfo3')}</span></li>
            </ul>
          </div>

          <label class="up-consent-row">
            <input type="checkbox" id="upConsentChk" ${uploadState.consent ? 'checked' : ''}>
            <span>${T('uploadConsentCheck')}</span>
          </label>

          ${uploadState.errorMsg ? `<p class="bad" style="font-size:14px">${uploadState.errorMsg}</p>` : ''}
        </div>
      </div>
      <div class="rm-foot">
        <button type="button" class="btn" data-act="closemodal">${T('close')}</button>
        <button type="button" class="btn-v4-mint" style="flex:1" data-act="submitphoto" ${uploadState.sending ? 'disabled' : ''}>
          ${V4_ICON.upload}<span>${uploadState.sending ? T('uploadSendingBtn') : T('uploadSubmitBtn')}</span>
        </button>
      </div>`;

    const bindPicker = (inpId) => {
      const inp = document.getElementById(inpId);
      if (!inp) return;
      inp.onchange = async () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        try {
          const cleanDataUrl = await compressAndStripExifClient(f);
          uploadState.previewUrl = cleanDataUrl;
          uploadState.base64 = cleanDataUrl;
          uploadState.errorMsg = '';
          renderUploadModal();
        } catch (_) {
          uploadState.errorMsg = T('uploadErrFile');
          renderUploadModal();
        }
      };
    };
    bindPicker('upFileGallery');
    bindPicker('upFileCamera');

    const chk = document.getElementById('upConsentChk');
    if (chk) chk.onchange = () => { uploadState.consent = chk.checked; uploadState.errorMsg = ''; };
    bindSheetSwipe(m);
  }

  function openUploadModal(recipeId) {
    const r = REC_BY[recipeId];
    if (!r) return;
    haptic(9);
    uploadState = {
      recipeId: r.id,
      previewUrl: '',
      base64: '',
      consent: false,
      sending: false,
      sent: false,
      removalToken: '',
      submissionId: '',
      errorMsg: ''
    };
    const m = $('#rmodal');
    renderUploadModal();
    openModalDialog(m);
  }

  async function submitCommunityPhoto() {
    const r = REC_BY[uploadState.recipeId];
    if (!r || uploadState.sending) return;
    if (!uploadState.base64) {
      uploadState.errorMsg = T('uploadErrFile');
      renderUploadModal();
      return;
    }
    if (!uploadState.consent) {
      uploadState.errorMsg = T('uploadErrConsent');
      renderUploadModal();
      return;
    }

    uploadState.sending = true;
    uploadState.errorMsg = '';
    renderUploadModal();

    const hpEl = document.getElementById('upHpField');
    const payload = {
      action: 'submit',
      consentAccepted: true,
      culinaryOnlyAccepted: true,
      website_hp: hpEl ? hpEl.value : '',
      imageBase64: uploadState.base64,
      recipe: {
        id: r.id,
        ai: Boolean(r.ai),
        n: recTitle(r),
        frName: r.frName || r.n,
        t: r.t,
        p: r.p || 10,
        d: r.d,
        b: r.b,
        course: r.course || '',
        i: r.i,
        s: recSteps(r),
        tip: recTip(r)
      }
    };

    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || !data.ok) {
        const errCode = data && data.error;
        uploadState.sending = false;
        uploadState.errorMsg = errCode === 'storage_not_configured' ? T('uploadErrNotConfigured') : T('uploadErrServer');
        renderUploadModal();
        return;
      }
      uploadState.sending = false;
      uploadState.sent = true;
      uploadState.removalToken = data.removalToken || '';
      uploadState.submissionId = data.id || '';
      if (data.removalToken) {
        addMySubmission({
          id: data.id,
          recipeTitle: recTitle(r),
          removalToken: data.removalToken,
          date: new Date().toISOString().slice(0, 10)
        });
      }
      track('community_photo_submitted', { recipe_id: r.id, ai: !!r.ai });
      renderUploadModal();
    } catch (_) {
      uploadState.sending = false;
      uploadState.errorMsg = T('uploadErrServer');
      renderUploadModal();
    }
  }

  /* ---------- Retrait sans compte d'une photo envoyée ---------- */
  function openWithdrawModal() {
    haptic(8);
    const recent = getMySubmissions();
    const m = $('#rmodal');
    m.innerHTML = `<div class="rm-top" id="rmdrag"><span class="rm-handle" aria-hidden="true"></span><button class="rm-x" data-act="closemodal" aria-label="${T('close')}">×</button></div>
      <div class="rm-body" tabindex="-1">
        <div class="loc-modal">
          <div>
            <h2>${T('withdrawTitle')}</h2>
            <p class="muted" style="font-size:14.5px;margin-top:4px">${T('withdrawSub')}</p>
          </div>
          <div class="geo-row" style="margin-top:0">
            <input id="withdrawTokInp" type="text" placeholder="${T('withdrawInputPh')}" style="font-family:monospace;font-size:14px">
          </div>
          ${recent.length ? `<div class="loc-sec">
            <span class="lab">${T('withdrawRecentLab')}</span>
            <div class="mp-list">
              ${recent.map(it => `<div class="mp-item" style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                <div><b>${String(it.recipeTitle || 'Recette').replace(/</g, '&lt;')}</b><small class="muted" style="display:block">${it.date || ''}</small></div>
                <button type="button" class="chipbtn danger" data-act="withdrawrecent" data-id="${it.id}" data-val="${it.removalToken}">${V4_ICON.trash} ${T('withdrawConfirmBtn')}</button>
              </div>`).join('')}
            </div>
          </div>` : ''}
        </div>
      </div>
      <div class="rm-foot">
        <button type="button" class="btn" data-act="closemodal">${T('close')}</button>
        <button type="button" class="btn primary" data-act="withdrawsubmit">${T('withdrawConfirmBtn')}</button>
      </div>`;
    openModalDialog(m);
    bindSheetSwipe(m);
  }

  async function executeWithdraw(token, id) {
    const cleanTok = String(token || '').trim();
    if (!cleanTok) return;
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'withdraw', removalToken: cleanTok, id: id || '' })
      });
      const d = await res.json().catch(() => null);
      if (res.ok && d && d.ok) {
        removeMySubmission(cleanTok);
        closeRecipe();
        flash(T('withdrawSuccessToast'));
        loadCommunityPhotos(true);
      } else {
        flash(T('withdrawNotFound'));
      }
    } catch (_) {
      flash(T('uploadErrServer'));
    }
  }

  /* ---------- Interface de Modération Administrateur Protégée ---------- */
  async function fetchAdminItems() {
    if (!adminState.token) return;
    adminState.loading = true;
    adminState.err = '';
    renderAdminModal();
    try {
      const r = await fetch(`/api/community?action=admin_list&status=${encodeURIComponent(adminState.tab)}`, {
        headers: { Authorization: `Bearer ${adminState.token}` }
      });
      const d = await r.json().catch(() => null);
      if (!r.ok || !d || !d.ok) {
        adminState.err = T('adminAuthErr');
        adminState.items = [];
      } else {
        try { sessionStorage.setItem('caddie-adm-tok', adminState.token); } catch (_) {}
        adminState.items = d.items || [];
        // Charger les images privées en Blob authentifié pour éviter d'exposer le token dans une URL publique
        setTimeout(() => hydrateAdminImages(), 40);
      }
    } catch (_) {
      adminState.err = T('uploadErrServer');
    }
    adminState.loading = false;
    renderAdminModal();
  }

  function hydrateAdminImages() {
    const m = $('#rmodal');
    if (!m || !adminState.token) return;
    m.querySelectorAll('img[data-adm-id]').forEach(img => {
      if (img._loaded) return;
      img._loaded = true;
      const id = img.getAttribute('data-adm-id');
      fetch(`/api/community?action=admin_image&id=${encodeURIComponent(id)}`, {
        headers: { Authorization: `Bearer ${adminState.token}` }
      }).then(r => r.ok ? r.blob() : null).then(blob => {
        if (blob) img.src = URL.createObjectURL(blob);
      }).catch(() => {});
    });
  }

  function renderAdminModal() {
    const m = $('#rmodal');
    if (!m) return;
    m.innerHTML = `<div class="rm-top" id="rmdrag"><span class="rm-handle" aria-hidden="true"></span><button class="rm-x" data-act="closemodal" aria-label="${T('close')}">×</button></div>
      <div class="rm-body" tabindex="-1">
        <div class="loc-modal">
          <h2>${T('adminModalTitle')}</h2>
          <div class="geo-row" style="margin-top:0">
            <input id="admTokInp" type="password" value="${adminState.token.replace(/"/g, '&quot;')}" placeholder="${T('adminTokenPh')}">
            <button type="button" class="chipbtn solid" data-act="admlogin">${T('adminLoginBtn')}</button>
          </div>
          ${adminState.err ? `<p class="bad">${adminState.err}</p>` : ''}
          ${adminState.token ? `<div class="gal-filters">
            <button type="button" class="gfil-pill" data-act="admtab" data-val="pending" aria-pressed="${adminState.tab === 'pending'}">${T('adminTabPending')}</button>
            <button type="button" class="gfil-pill" data-act="admtab" data-val="approved" aria-pressed="${adminState.tab === 'approved'}">${T('adminTabApproved')}</button>
            <button type="button" class="gfil-pill" data-act="admtab" data-val="rejected" aria-pressed="${adminState.tab === 'rejected'}">${T('adminTabRejected')}</button>
          </div>
          <div class="adm-list">
            ${adminState.items.length ? adminState.items.map(it => {
              const snap = it.recipe_snapshot || {};
              const ings = Object.keys(snap.i || {}).join(', ');
              return `<div class="adm-card">
                <img data-adm-id="${it.id}" alt="">
                <div class="adm-meta">
                  <b>${String(snap.n || snap.frName || it.recipe_sig).replace(/</g, '&lt;')} ${it.is_primary ? '★' : ''}</b>
                  <small>Signature : ${it.recipe_sig}</small>
                  <small>Ingrédients : ${ings}</small>
                  <small>${it.width || '?'}×${it.height || '?'} · ${(it.created_at || '').slice(0, 16).replace('T', ' ')}</small>
                  <div class="adm-btns">
                    ${it.status !== 'approved' ? `<button type="button" class="chipbtn solid" data-act="admmod" data-id="${it.id}" data-val="approve">${T('adminApproveBtn')}</button>` : ''}
                    ${it.status === 'approved' && !it.is_primary ? `<button type="button" class="chipbtn" data-act="admmod" data-id="${it.id}" data-val="set_primary">${T('adminPrimaryBtn')}</button>` : ''}
                    ${it.status === 'pending' ? `<button type="button" class="chipbtn danger" data-act="admmod" data-id="${it.id}" data-val="reject">${T('adminRejectBtn')}</button>` : ''}
                    ${it.status === 'approved' ? `<button type="button" class="chipbtn danger" data-act="admmod" data-id="${it.id}" data-val="unpublish">${T('adminUnpublishBtn')}</button>` : ''}
                  </div>
                </div>
              </div>`;
            }).join('') : `<p class="muted">${adminState.loading ? '…' : T('adminEmpty')}</p>`}
          </div>` : ''}
        </div>
      </div>
      <div class="rm-foot">
        <button type="button" class="btn" data-act="closemodal">${T('close')}</button>
      </div>`;
    hydrateAdminImages();
    bindSheetSwipe(m);
  }

  function openAdminModal() {
    haptic(8);
    openModalDialog($('#rmodal'));
    renderAdminModal();
    if (adminState.token) fetchAdminItems();
  }

  async function moderateItem(id, decision) {
    if (!adminState.token || !id) return;
    await fetch('/api/community', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminState.token}`
      },
      body: JSON.stringify({ action: 'moderate', id, decision })
    });
    await fetchAdminItems();
    loadCommunityPhotos(true);
  }

  /* ---------- Synchronisation Barre de progression & Navigation après chaque rendu ---------- */
  const QUIZ_STEPS = new Set(['people', 'meals', 'budget', 'store', 'tastes', 'avoid', 'equip', 'note', 'recap']);

  window.renderTopBar = function () {
    const seq = seqNow();
    const top = document.getElementById('top');
    if (top) {
      top.innerHTML = `<button class="iconbtn" data-act="back" aria-label="${T('back')}">${ICON.back}</button>
        <div class="seg" role="progressbar" aria-label="${T('progress')}" aria-valuemin="1" aria-valuemax="${seq.length}">${seq.map(() => '<i></i>').join('')}</div>
        <span class="cnt" id="cnt"></span>`;
    }
    renderAppNav();
  };

  const origUpdateTop = window.updateTop;
  window.updateTop = function () {
    renderAppNav();
    const top = document.getElementById('top');
    if (!top) return;
    if (!QUIZ_STEPS.has(S.step)) {
      top.hidden = true;
      return;
    }
    origUpdateTop();
  };

  const origLeaveCard = window.leaveCard;
  window.leaveCard = function (id, cb) {
    haptic(10);
    const c = document.querySelector(`.mcard-v4[data-id="${id}"], .fcourse-card[data-id="${id}"], .rcard[data-id="${id}"]`);
    if (c && !reduced) {
      c.classList.add('out');
      setTimeout(cb, 220);
    } else if (typeof origLeaveCard === 'function') {
      origLeaveCard(id, cb);
    } else {
      cb();
    }
  };

  const origAfterRender = window.afterRender;
  window.afterRender = function (isRefresh) {
    document.body.dataset.step = S.step || '';
    document.body.dataset.quiz = QUIZ_STEPS.has(S.step) ? '1' : '0';
    origAfterRender(isRefresh);
    renderAppNav();
    if (S.step === 'courses' && coursesTab === 'recettes') {
      hydratePhotos($('#screen'));
    }
    // Couper les paillettes festives sur Accueil et Vos photos pour préserver la sobriété visuelle
    const snowEl = document.getElementById('snow');
    if (snowEl && (S.step === 'intro' || S.step === 'photos')) {
      snowEl.classList.remove('on');
    }
    if (S.step === 'intro') {
      bindCarouselSwipe();
      startCarouselTimer();
    } else {
      stopCarouselTimer();
    }
    if (S.step === 'menu') {
      snapshotCurrentModeMenu();
    }
  };

  window.addEventListener('scroll', () => {
    const cnav = document.getElementById('cnav');
    if (cnav) cnav.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  /* ---------- Délégation des nouveaux événements V4 (capturée proprement avant le switch legacy) ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const act = el.dataset.act;
    const val = el.dataset.val;
    const id = el.dataset.id;

    switch (act) {
      case 'navtab':
        e.stopImmediatePropagation();
        navigateToTab(val);
        return;

      case 'pickmode':
        e.stopImmediatePropagation();
        setMode(val);
        navigateToTab(val === 'fete' ? 'fete' : 'semaine');
        return;

      case 'carprev':
        e.stopImmediatePropagation();
        haptic(6);
        stopCarouselTimer();
        stepCarousel(-1);
        startCarouselTimer();
        return;

      case 'carnext':
        e.stopImmediatePropagation();
        haptic(6);
        stopCarouselTimer();
        stepCarousel(1);
        startCarouselTimer();
        return;

      case 'cardot':
        e.stopImmediatePropagation();
        haptic(6);
        carouselIdx = Number(el.dataset.idx) || 0;
        updateCarouselDOM();
        return;

      case 'carpause':
        e.stopImmediatePropagation();
        carouselPaused = !carouselPaused;
        if (carouselPaused) stopCarouselTimer(); else startCarouselTimer();
        el.textContent = carouselPaused ? '▶' : '❚❚';
        el.setAttribute('aria-label', carouselPaused ? T('carPlayAria') : T('carPauseAria'));
        return;

      case 'carcard': {
        e.stopImmediatePropagation();
        const clickedIdx = Number(el.dataset.idx) || 0;
        if (clickedIdx !== carouselIdx) {
          haptic(6);
          carouselIdx = clickedIdx;
          updateCarouselDOM();
          return;
        }
        if (id && REC_BY[id]) openRecipe(id);
        return;
      }

      case 'gorecap':
        e.stopImmediatePropagation();
        haptic(7);
        editing = false;
        go('recap', -1);
        return;

      case 'gomenu':
        e.stopImmediatePropagation();
        haptic(7);
        go('menu', 1);
        return;

      case 'closerecipeview': {
        e.stopImmediatePropagation();
        haptic(6);
        const dest = VIEWS[recipeReturnStep] ? recipeReturnStep : (S.sel.length ? 'menu' : 'intro');
        const y = recipeReturnScroll || 0;
        recipeOriginNav = '';
        S.step = dest;
        renderScreen(-1);
        setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' }), 10);
        return;
      }

      case 'rphoto':
        e.stopImmediatePropagation();
        haptic(5);
        recipePhotoIdx = Number(el.dataset.idx) || 0;
        refresh();
        return;

      case 'rsheettab':
        e.stopImmediatePropagation();
        haptic(6);
        recipeSubTab = val === 'ingredients' ? 'ingredients' : 'recette';
        refresh();
        return;

      case 'sheetppl': {
        e.stopImmediatePropagation();
        haptic(6);
        const nextP = Math.min(12, Math.max(1, S.prefs.people + Number(val)));
        if (nextP !== S.prefs.people) {
          S.prefs.people = nextP;
          save();
          refresh();
        }
        return;
      }

      case 'togglefav':
      case 'favcard':
        e.stopImmediatePropagation();
        e.preventDefault();
        toggleFav(id);
        refresh();
        return;

      case 'gotolist':
        e.stopImmediatePropagation();
        haptic(8);
        recipeOriginNav = '';
        coursesTab = 'liste';
        go('courses', 1);
        return;

      case 'addfromsheet': {
        e.stopImmediatePropagation();
        haptic(10);
        const rAdd = REC_BY[id];
        if (rAdd) {
          if (isNoel() && rAdd.course) {
            const idx = S.sel.findIndex(x => REC_BY[x] && REC_BY[x].course === rAdd.course);
            if (idx > -1) S.sel[idx] = id; else S.sel.push(id);
          } else if (!S.sel.includes(id)) {
            S.sel.push(id);
          }
          save();
          snapshotCurrentModeMenu();
          flash(T('toastAdded'));
          refresh();
        }
        return;
      }

      case 'openupload':
        e.stopImmediatePropagation();
        e.preventDefault();
        openUploadModal(id || activeRecipeId);
        return;

      case 'pickphoto': {
        e.stopImmediatePropagation();
        const inp = document.getElementById(val === 'camera' ? 'upFileCamera' : 'upFileGallery');
        if (inp) inp.click();
        return;
      }

      case 'submitphoto':
        e.stopImmediatePropagation();
        submitCommunityPhoto();
        return;

      case 'copywithdrawcode':
        e.stopImmediatePropagation();
        if (uploadState.removalToken) {
          copyText(uploadState.removalToken, T('uploadCodeCopied'), '');
        }
        return;

      case 'galfilter':
        e.stopImmediatePropagation();
        haptic(6);
        galleryFilter = val || 'all';
        refresh();
        return;

      case 'opengalphoto': {
        e.stopImmediatePropagation();
        if (id && REC_BY[id]) {
          openRecipe(id);
        }
        return;
      }

      case 'openwithdraw':
        e.stopImmediatePropagation();
        openWithdrawModal();
        return;

      case 'withdrawrecent':
        e.stopImmediatePropagation();
        executeWithdraw(val, id);
        return;

      case 'withdrawsubmit': {
        e.stopImmediatePropagation();
        const inp = document.getElementById('withdrawTokInp');
        if (inp && inp.value.trim()) executeWithdraw(inp.value.trim(), '');
        return;
      }

      case 'openadmin':
        e.stopImmediatePropagation();
        openAdminModal();
        return;

      case 'admlogin': {
        e.stopImmediatePropagation();
        const inp = document.getElementById('admTokInp');
        adminState.token = inp ? inp.value.trim() : '';
        fetchAdminItems();
        return;
      }

      case 'admtab':
        e.stopImmediatePropagation();
        adminState.tab = val || 'pending';
        fetchAdminItems();
        return;

      case 'admmod':
        e.stopImmediatePropagation();
        moderateItem(id, val);
        return;
    }
  }, true);

  /* ---------- Initialisation V4 au chargement ---------- */
  if (typeof hidePhotos !== 'undefined' && hidePhotos) {
    hidePhotos = false;
    try { localStorage.removeItem('caddie-photos-hide'); } catch (_) {}
  }
  if (typeof bootCaddieApp === 'function') {
    bootCaddieApp();
  } else {
    renderAppNav();
    refresh();
  }
  try {
    const sp = new URLSearchParams(location.search);
    if (sp.get('admin') === '1') {
      setTimeout(() => openAdminModal(), 250);
    }
  } catch (_) {}
  setTimeout(() => loadCommunityPhotos(false), 120);
})();
