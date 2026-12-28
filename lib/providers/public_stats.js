'use strict';
/* Fournisseur Niveau 4 : Statistiques publiques officielles gratuites (sans scraping, licences ouvertes).
   - Algérie (DZ, DZD) : UN World Food Programme / HDX — Algeria Food Prices (CC BY-IGO, https://data.humdata.org/dataset/wfp-food-prices-for-algeria)
   - Canada (CA, CAD) : Statistique Canada — Table 18-10-0245-01 (WDS REST API, Licence ouverte de Statistique Canada)
   - États-Unis (US, USD) : U.S. Bureau of Labor Statistics — Average Retail Food Prices APU00007 (Domaine public US, clé BLS_API_KEY optionnelle)
   - Royaume-Uni (GB, GBP) : Office for National Statistics — Consumer Price Inflation MM23 (Open Government Licence v3.0)
   - Irlande (IE, EUR) : Central Statistics Office — National Average Prices CPM12 (JSON-stat 2.0, CC-BY 4.0) */

const MEM_CACHE = new Map();
const MEM_TTL_MS = 12 * 3600 * 1000;
const LB_G = 453.59237;
const GAL_ML = 3785.41178;
const PINT_UK_ML = 568.26125;

const round2 = x => Math.round(x * 100) / 100;

function getCache(k) {
  const e = MEM_CACHE.get(k);
  if (!e || Date.now() - e.at > MEM_TTL_MS) return null;
  return e.data;
}
function setCache(k, data) {
  if (MEM_CACHE.size > 30) MEM_CACHE.clear();
  MEM_CACHE.set(k, { at: Date.now(), data });
}

/* Conversion d'un prix statistique de référence (val pour refQty de refUnit) vers le paquet du catalogue. */
function computePackAndUnit(val, spec, ing) {
  if (!(val > 0) || !ing) return null;
  // spec: { u: 'g' | 'ml' | 'pc' | 'pack', q: number }
  let unitP = null, unitBase = 'kg', packPrice = null;
  if (spec.u === 'pack') {
    packPrice = val * (spec.factor || 1);
    if (ing.unit === 'g') { unitP = packPrice / (ing.pack / 1000); unitBase = 'kg'; }
    else if (ing.unit === 'ml') { unitP = packPrice / (ing.pack / 1000); unitBase = 'L'; }
    else { unitP = packPrice / Math.max(1, ing.pack); unitBase = 'pc'; }
  } else if (spec.u === 'g' || spec.u === 'ml') {
    const perThousand = val / (spec.q / 1000); // prix par kg ou par L
    unitBase = ing.unit === 'ml' || spec.u === 'ml' ? 'L' : 'kg';
    unitP = perThousand;
    if (ing.unit === 'g' || ing.unit === 'ml') {
      packPrice = perThousand * (ing.pack / 1000);
    } else {
      const approxG = spec.packG || 350;
      packPrice = perThousand * (approxG / 1000) * Math.max(1, ing.pack);
    }
  } else if (spec.u === 'pc') {
    const perPc = val / Math.max(1, spec.q);
    unitBase = 'pc';
    unitP = perPc;
    if (ing.unit === 'pc') packPrice = perPc * ing.pack;
    else {
      const itemG = spec.itemG || 150;
      unitBase = 'kg';
      unitP = perPc / (itemG / 1000);
      packPrice = unitP * (ing.pack / 1000);
    }
  }
  if (!(packPrice > 0.05)) return null;
  return { p: round2(packPrice), unitP: round2(unitP || packPrice), unitBase };
}

/* ============================================================================
   1. CANADA — Statistique Canada WDS Table 18-10-0245-01 (CAD)
   ============================================================================ */
const STATCAN_SNAP_2026_10 = {
  1:23.17,2:31.88,3:26.11,4:16.96,5:9.39,6:10.03,7:8.58,8:14.03,9:13.28,10:6.73,11:4.29,12:1.66,
  13:3.17,14:5.53,16:4.78,17:5.66,18:6.92,19:3.95,20:4.78,21:4.37,22:4.38,24:1.89,25:5.97,26:1.08,
  27:6.44,29:1.93,31:5.26,32:2.38,33:3.25,34:5.57,36:2.68,37:1.66,38:2.40,39:2.41,40:6.75,41:29.27,
  42:8.12,43:6.56,45:0.85,46:4.99,47:3.85,48:3.51,49:3.35,50:3.28,51:4.47,52:3.87,53:3.66,54:4.18,
  55:3.70,56:3.62,57:3.42,68:5.71,71:2.19,73:1.76,74:3.60,78:26.80,79:7.71,81:4.70,82:4.44,84:4.46,
  85:3.09,86:4.47,88:2.13,89:5.09,90:3.48,92:3.55,93:5.84,94:9.54,98:1.59,101:3.51,102:2.90,103:3.83,
  105:3.62,107:5.64,109:5.10
};

const STATCAN_UNITS = {
  1:{u:'g',q:1000}, 2:{u:'g',q:1000}, 3:{u:'g',q:1000}, 41:{u:'g',q:1000}, 4:{u:'g',q:1000},
  5:{u:'g',q:1000}, 6:{u:'g',q:1000}, 42:{u:'g',q:1000}, 7:{u:'g',q:1000}, 8:{u:'g',q:1000},
  9:{u:'g',q:1000}, 43:{u:'g',q:1000}, 10:{u:'g',q:500}, 11:{u:'g',q:400}, 78:{u:'g',q:1000},
  79:{u:'g',q:300}, 12:{u:'pack',factor:1}, 13:{u:'ml',q:1000}, 81:{u:'ml',q:1890}, 82:{u:'ml',q:1890},
  16:{u:'ml',q:1000}, 17:{u:'g',q:454}, 18:{u:'g',q:500}, 19:{u:'g',q:500}, 20:{u:'pc',q:12},
  21:{u:'g',q:1000}, 22:{u:'g',q:1000}, 24:{u:'g',q:1000}, 25:{u:'g',q:1000}, 26:{u:'pc',q:1},
  45:{u:'pc',q:1}, 27:{u:'g',q:1000}, 84:{u:'g',q:454}, 29:{u:'pc',q:1}, 46:{u:'g',q:1000},
  47:{u:'g',q:1000}, 31:{u:'g',q:1000}, 32:{u:'g',q:1000}, 33:{u:'g',q:1360}, 34:{u:'g',q:1000},
  36:{u:'pc',q:1}, 37:{u:'pc',q:1}, 38:{u:'g',q:227}, 48:{u:'pc',q:1}, 49:{u:'pc',q:1},
  39:{u:'pc',q:1}, 40:{u:'g',q:1000,packG:600}, 85:{u:'g',q:1000,packG:350}, 86:{u:'g',q:142},
  50:{u:'g',q:750}, 51:{u:'g',q:750}, 52:{u:'g',q:500}, 54:{u:'g',q:750}, 55:{u:'g',q:750},
  88:{u:'g',q:300}, 89:{u:'g',q:600}, 56:{u:'pack',factor:1}, 90:{u:'pack',factor:1},
  92:{u:'g',q:300}, 57:{u:'g',q:500}, 93:{u:'g',q:900}, 94:{u:'g',q:2000}, 68:{u:'g',q:1000},
  71:{u:'pack',factor:0.75}, 73:{u:'pack',factor:1}, 98:{u:'pack',factor:1}, 74:{u:'g',q:900},
  101:{u:'g',q:900}, 102:{u:'g',q:350}, 103:{u:'g',q:227}, 105:{u:'g',q:650}, 107:{u:'g',q:200},
  109:{u:'g',q:400}
};

const STATCAN_ING_MAP = {
  boeufmijoter:1, entrecote:2, bavette:3, rumsteck:3, rotiboeuf:41, steak:4,
  filetmignon:5, rotiporc:5, coteporc:6, echineporc:42, viandehacheeporc:42,
  pouletentier:7, poulet:8, aiguillettes:8, dinde:8, pouletfume:8, cuisses:9, pilons:43,
  bacon:10, lardons:10, poitrinefumee:10, jambon:5,
  saucisses:11, chipolatas:11, saucissefumee:11, merguez:11,
  saumon:78, truite:78, saumonfume:78, crevettes:79, crevettessurg:79, gambas:79, thon:12,
  lait:13, cremesoja:81, laitavoine:82, laitamande:82, creme:16, cremeliquide:16,
  beurre:17, beurresale:17, cheddar:18, gruyere:18, emmental:18, comte:18, mozza:18, fromagefrais:18,
  yaourt:19, yaourtgrec:19, fromageblanc:19, skyr:19, oeufs:20,
  pommes:21, orange:22, clementine:22, bananes:24, poires:25, citron:26, citronvert:45,
  raisin:27, fraises:84, framboises:84, myrtilles:84, avocat:29,
  pdt:46, pdtgrenaille:46, patatedouce:47, tomates:31, tomcerise:31,
  chou:32, chourouge:32, chouchinois:32, carottes:33, oignons:34, oignonrouge:34, echalote:34,
  celeribranche:36, concombre:37, champis:38, pleurotes:38, iceberg:48, salade:49,
  brocoli:39, choufleur:39, poivrons:40, poivronrouge:40, poivronjaune:40,
  butternut:85, potimarron:85, courgettes:85, aubergine:85,
  epinardsfrais:86, roquette:86, mache:86,
  frites:50, pommesnoisettes:50, hverts:51, hvertsfrais:51, brocolisurg:52, choufleursurg:52,
  poeleeleg:54, ratatouillesurg:54, petitspois:55, edamame:55, feves:55, epinards:88, fruitsrouges:89,
  painmie:56, baguette:56, painburger:56, painpita:90, tortilla:90, naan:90,
  speculoos:92, boudoirs:92, pates:57, tagliatelles:57, lasagnes:57, gnocchis:57,
  rizcomplet:93, riz:94, rizbasmati:94, rizarborio:94, semoule:57, polenta:57, floconsavoine:94,
  beurrecacahuete:68, tomconc:71, concentretom:71, poischiches:73, harirouges:73, hariblancs:73, flageolets:73,
  mais:98, lentilles:74, lentcorail:74, lentbeluga:74, poiscasses:101,
  tofu:102, tofufume:102, tempeh:102, houmous:103, passata:105,
  amandes:107, noix:107, noisettes:107, cajou:107, sesame:109, graines_courge:109
};

function caGeoIdFromLatLon(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return { id: 11, name: 'Canada' };
  if (lon < -119.5) return { id: 10, name: 'BC' };
  if (lon < -110.0) return { id: 9, name: 'AB' };
  if (lon < -101.5) return { id: 8, name: 'SK' };
  if (lon < -95.0) return { id: 7, name: 'MB' };
  if (lon < -74.3 && lat < 50.5) return { id: 6, name: 'ON' };
  if (lon < -64.0 && lon >= -79.6) return { id: 5, name: 'QC' };
  if (lon >= -64.0 && lon < -59.5) return { id: 3, name: 'NS/NB' };
  return { id: 11, name: 'Canada' };
}

async function fetchStatCan(lat, lon, fetchImpl, timeoutMs) {
  const geo = caGeoIdFromLatLon(lat, lon);
  const ckey = `statcan:${geo.id}`;
  const cached = getCache(ckey);
  if (cached) return cached;

  const pids = [...new Set(Object.values(STATCAN_ING_MAP))];
  const payload = pids.map(pid => ({
    productId: 18100245,
    coordinate: `${geo.id}.${pid}.0.0.0.0.0.0.0.0`,
    latestN: 1
  }));
  const values = {};
  let refDate = '2026-10';
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs || 6500);
    const res = await fetchImpl('https://www150.statcan.gc.ca/t1/wds/rest/getDataFromCubePidCoordAndLatestNPeriods', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal
    });
    clearTimeout(t);
    if (res.ok) {
      const arr = await res.json();
      if (Array.isArray(arr)) {
        arr.forEach(it => {
          if (it && it.status === 'SUCCESS' && it.object) {
            const pid = Number(String(it.object.coordinate || '').split('.')[1]);
            const dp = (it.object.vectorDataPoint || [])[0];
            if (pid && dp && Number(dp.value) > 0) {
              values[pid] = Number(dp.value);
              if (dp.refPer) refDate = String(dp.refPer).slice(0, 10);
            }
          }
        });
      }
    }
  } catch (_) {}

  // Fill any missing provincial coordinate with national verified StatCan 18-10-0245-01 snapshot
  pids.forEach(pid => {
    if (!values[pid] && STATCAN_SNAP_2026_10[pid]) values[pid] = STATCAN_SNAP_2026_10[pid];
  });
  const out = { values, refDate, label: `Statistique Canada (18-10-0245 · ${geo.name})`, url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810024501' };
  setCache(ckey, out);
  return out;
}

/* ============================================================================
   2. ÉTATS-UNIS — U.S. Bureau of Labor Statistics (BLS APU00007, USD)
   ============================================================================ */
const BLS_SNAP_2026_11 = {
  APU0000701111:0.525, APU0000701312:1.115, APU0000701322:1.398, APU0000702111:1.875,
  APU0000702212:2.814, APU0000702421:5.480, APU0000703112:6.761, APU0000703213:9.514,
  APU0000703432:8.787, APU0000703511:9.997, APU0000703613:13.934, APU0000704111:6.359,
  APU0000704212:4.630, APU0000704312:5.124, APU0000706111:2.014, APU0000706212:1.698,
  APU0000708111:2.301, APU0000709112:4.187, APU0000710212:5.783, APU0000711211:0.645,
  APU0000711311:1.723, APU0000711412:2.138, APU0000711415:3.526, APU0000712112:0.957,
  APU0000712211:1.962, APU0000712311:2.532, APU0000714221:1.172, APU0000714233:1.615,
  APU0000720311:13.993
};

const BLS_UNITS = {
  APU0000701111:{u:'g',q:LB_G}, APU0000701312:{u:'g',q:LB_G}, APU0000701322:{u:'g',q:LB_G},
  APU0000702111:{u:'g',q:LB_G,packG:500}, APU0000702212:{u:'g',q:LB_G,packG:500},
  APU0000702421:{u:'g',q:LB_G}, APU0000703112:{u:'g',q:LB_G}, APU0000703213:{u:'g',q:LB_G},
  APU0000703432:{u:'g',q:LB_G}, APU0000703511:{u:'g',q:LB_G}, APU0000703613:{u:'g',q:LB_G},
  APU0000704111:{u:'g',q:LB_G}, APU0000704212:{u:'g',q:LB_G}, APU0000704312:{u:'g',q:LB_G},
  APU0000706111:{u:'g',q:LB_G}, APU0000706212:{u:'g',q:LB_G},
  APU0000708111:{u:'pc',q:12}, APU0000709112:{u:'ml',q:GAL_ML}, APU0000710212:{u:'g',q:LB_G},
  APU0000711211:{u:'g',q:LB_G}, APU0000711311:{u:'g',q:LB_G}, APU0000711412:{u:'g',q:LB_G,packG:240},
  APU0000711415:{u:'g',q:340.2}, APU0000712112:{u:'g',q:LB_G}, APU0000712211:{u:'g',q:LB_G,packG:450},
  APU0000712311:{u:'g',q:LB_G}, APU0000714221:{u:'g',q:LB_G,packG:340}, APU0000714233:{u:'g',q:LB_G,packG:400},
  APU0000720311:{u:'ml',q:1000}
};

const BLS_ING_MAP = {
  riz:'APU0000701312', rizbasmati:'APU0000701312', rizarborio:'APU0000701312', rizcomplet:'APU0000701312',
  pates:'APU0000701322', tagliatelles:'APU0000701322', lasagnes:'APU0000701322', gnocchis:'APU0000701322',
  semoule:'APU0000701322', polenta:'APU0000701111', floconsavoine:'APU0000701312',
  painmie:'APU0000702111', baguette:'APU0000702111', painburger:'APU0000702111', tortilla:'APU0000702111', painpita:'APU0000702212',
  speculoos:'APU0000702421', boudoirs:'APU0000702421',
  steak:'APU0000703112', boeufmijoter:'APU0000703432', rotiboeuf:'APU0000703213',
  bavette:'APU0000703511', rumsteck:'APU0000703511', entrecote:'APU0000703613',
  bacon:'APU0000704111', lardons:'APU0000704111', poitrinefumee:'APU0000704111',
  coteporc:'APU0000704212', filetmignon:'APU0000704212', echineporc:'APU0000704212', rotiporc:'APU0000704212',
  jambon:'APU0000704312', saucisses:'APU0000704212', chipolatas:'APU0000704212',
  pouletentier:'APU0000706111', cuisses:'APU0000706212', pilons:'APU0000706212',
  oeufs:'APU0000708111', lait:'APU0000709112',
  cheddar:'APU0000710212', gruyere:'APU0000710212', emmental:'APU0000710212', mozza:'APU0000710212',
  bananes:'APU0000711211', orange:'APU0000711311', clementine:'APU0000711311',
  citron:'APU0000711412', citronvert:'APU0000711412', fraises:'APU0000711415', fruitsrouges:'APU0000711415',
  pdt:'APU0000712112', pdtgrenaille:'APU0000712112', frites:'APU0000712112',
  iceberg:'APU0000712211', salade:'APU0000712211', tomates:'APU0000712311', tomcerise:'APU0000712311',
  mais:'APU0000714221', lentilles:'APU0000714233', lentcorail:'APU0000714233',
  harirouges:'APU0000714233', hariblancs:'APU0000714233', poischiches:'APU0000714233',
  vinblanc:'APU0000720311', vinrouge:'APU0000720311'
};

async function fetchBLS(fetchImpl, timeoutMs) {
  const ckey = 'bls:us';
  const cached = getCache(ckey);
  if (cached) return cached;

  const values = { ...BLS_SNAP_2026_11 };
  let refDate = '2026-11';
  const key = (process.env.BLS_API_KEY || '').trim();
  const series = Object.keys(BLS_SNAP_2026_11).slice(0, key ? 45 : 25);
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs || 5500);
    const yr = new Date().getFullYear();
    const body = { seriesid: series, startyear: String(yr - 1), endyear: String(yr) };
    if (key) body.registrationkey = key;
    const res = await fetchImpl('https://api.bls.gov/publicAPI/v2/timeseries/data/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal
    });
    clearTimeout(t);
    if (res.ok) {
      const d = await res.json();
      const list = (d && d.Results && d.Results.series) || [];
      list.forEach(s => {
        const top = (s.data || []).find(x => Number(x.value) > 0);
        if (top) {
          values[s.seriesID] = Number(top.value);
          if (top.year && top.period) refDate = `${top.year}-${String(top.period).replace('M', '')}`;
        }
      });
    }
  } catch (_) {}

  const out = { values, refDate, label: 'U.S. Bureau of Labor Statistics (CPI Average Price)', url: 'https://www.bls.gov/charts/consumer-price-index/consumer-price-index-average-price-data.htm' };
  setCache(ckey, out);
  return out;
}

/* ============================================================================
   3. ROYAUME-UNI — UK ONS Consumer Price Inflation MM23 (GBP)
   ============================================================================ */
const ONS_SNAP_PENCE = {
  KW9B:243, GK8E:233, DOHT:91, CZNA:92, CZNB:90, ZPTX:1954, CZNT:65, CZNG:125,
  CZMU:439, CZND:106, CZNE:79, DOIF:845, CZMV:102, VKYY:93, N3HS:1988, VKYU:134,
  CZOQ:663, CZNJ:301, CZNC:350, CZNW:863, CZMY:214, CZNH:84, CZOH:140, CZOR:260,
  CZOM:378, CZOX:865, CZMX:239, CZMW:42, CZPI:843, CZOC:83, CZPF:1889, CZOL:2059
};

const ONS_UNITS = {
  KW9B:{u:'g',q:250}, GK8E:{u:'g',q:1000,packG:450}, DOHT:{u:'pc',q:1}, CZNA:{u:'pc',q:1},
  CZNB:{u:'pc',q:1}, ZPTX:{u:'g',q:1000}, CZNT:{u:'ml',q:PINT_UK_ML}, CZNG:{u:'pc',q:1},
  CZMU:{u:'g',q:1000}, CZND:{u:'g',q:1000}, CZNE:{u:'g',q:1000}, DOIF:{u:'g',q:1000},
  CZMV:{u:'g',q:1000}, VKYY:{u:'g',q:1000}, N3HS:{u:'g',q:1000}, VKYU:{u:'pack',factor:1},
  CZOQ:{u:'g',q:1000}, CZNJ:{u:'g',q:1000}, CZNC:{u:'g',q:1000}, CZNW:{u:'g',q:1000},
  CZMY:{u:'g',q:1000}, CZNH:{u:'g',q:1000,packG:900}, CZOH:{u:'pack',factor:1},
  CZOR:{u:'g',q:113}, CZOM:{u:'g',q:1000}, CZOX:{u:'g',q:1000}, CZMX:{u:'g',q:1000},
  CZMW:{u:'pc',q:1,itemG:180}, CZPI:{u:'g',q:1000}, CZOC:{u:'g',q:1500}, CZPF:{u:'g',q:1000},
  CZOL:{u:'g',q:1000}
};

const ONS_ING_MAP = {
  beurre:'KW9B', beurresale:'KW9B', brocoli:'GK8E', brocolisurg:'GK8E', avocat:'DOHT',
  iceberg:'CZNA', salade:'CZNA', concombre:'CZNB', saumon:'ZPTX', truite:'ZPTX',
  lait:'CZNT', choufleur:'CZNG', choufleursurg:'CZNG', raisin:'CZMU',
  oignons:'CZND', oignonrouge:'CZND', echalote:'CZND', carottes:'CZNE',
  bacon:'DOIF', lardons:'DOIF', poitrinefumee:'DOIF', bananes:'CZMV',
  pdt:'VKYY', pdtgrenaille:'VKYY', coteagneau:'N3HS', sourisagneau:'N3HS',
  painmie:'CZOH', baguette:'CZOH', painpita:'VKYU',
  saucisses:'CZOQ', chipolatas:'CZOQ', saucissefumee:'CZOQ',
  tomates:'CZNJ', tomcerise:'CZNJ', champis:'CZNC', pleurotes:'CZNC',
  cheddar:'CZNW', gruyere:'CZNW', emmental:'CZNW', comte:'CZNW',
  pommes:'CZMY', poires:'CZMX', orange:'CZMW', clementine:'CZMW',
  chou:'CZNH', chourouge:'CZNH', jambon:'CZOR', pouletentier:'CZOM', cuisses:'CZOM', pilons:'CZOM',
  coteporc:'CZOX', filetmignon:'CZOX', echineporc:'CZOX', rotiporc:'CZOX',
  steak:'CZPI', boeufmijoter:'CZPI', rumsteck:'CZPF', bavette:'CZPF', entrecote:'CZPF',
  cabillaud:'CZOL', colinsurg:'CZOL', lieunoir:'CZOL'
};

async function fetchONS(fetchImpl, timeoutMs) {
  const ckey = 'ons:gb';
  const cached = getCache(ckey);
  if (cached) return cached;

  const pence = { ...ONS_SNAP_PENCE };
  let refDate = '2025-01';
  // Probe a small subset live to refresh date if newer ONS month is published
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs || 4000);
    const res = await fetchImpl('https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/cznw/mm23/data', {
      headers: { Accept: 'application/json', 'User-Agent': 'Caddie/3.0 (https://caddie.creatix-studio.fr)' },
      signal: ctrl.signal
    });
    clearTimeout(t);
    if (res.ok) {
      const d = await res.json();
      const months = (d.months || []).filter(m => Number(m.value) > 0);
      const last = months[months.length - 1];
      if (last) {
        pence.CZNW = Number(last.value);
        refDate = `${last.year}-${String(last.month || '01').slice(0, 3)}`;
      }
    }
  } catch (_) {}

  const values = {};
  Object.entries(pence).forEach(([k, v]) => { values[k] = v / 100; }); // pence -> GBP
  const out = { values, refDate, label: 'UK Office for National Statistics (MM23 · OGL v3)', url: 'https://www.ons.gov.uk/economy/inflationandpriceindices/datasets/consumerpriceindicescpiandretailpricesindexrpiitemindicesandpricequotes' };
  setCache(ckey, out);
  return out;
}

/* ============================================================================
   4. IRLANDE — Central Statistics Office PxStat CPM12 (EUR)
   ============================================================================ */
const CSO_SNAP_2026_11 = {
  '10040':1.689, '10050':1.867, '10190':1.571, '10280':22.18, '10290':28.038, '10300':16.666,
  '10310':13.999, '10320':9.404, '10330':9.136, '10340':19.007, '10350':26.135, '10370':6.053,
  '10410':6.836, '10420':19.78, '10440':10.609, '10450':7.197, '10530':27.495, '10540':24.102,
  '10570':15.21, '10590':36.831, '10630':2.374, '10680':10.722, '10730':2.467, '10750':4.295,
  '10840':5.562, '10850':2.026, '10910':3.722, '10920':1.734, '10940':3.487, '10950':1.462,
  '10960':4.372, '11040':1.179, '11090':3.783, '11740':2.789
};

const CSO_UNITS = {
  '10040':{u:'pack',factor:1}, '10050':{u:'pack',factor:1}, '10190':{u:'g',q:500},
  '10280':{u:'g',q:1000}, '10290':{u:'g',q:1000}, '10300':{u:'g',q:1000}, '10310':{u:'g',q:1000},
  '10320':{u:'g',q:1000}, '10330':{u:'g',q:1000}, '10340':{u:'g',q:1000}, '10350':{u:'g',q:1000},
  '10370':{u:'g',q:1600}, '10410':{u:'g',q:1000}, '10420':{u:'g',q:1000}, '10440':{u:'g',q:1000},
  '10450':{u:'g',q:1000}, '10530':{u:'g',q:1000}, '10540':{u:'g',q:1000}, '10570':{u:'g',q:1000},
  '10590':{u:'g',q:1000}, '10630':{u:'ml',q:2000}, '10680':{u:'g',q:1000}, '10730':{u:'pc',q:6},
  '10750':{u:'g',q:LB_G}, '10840':{u:'g',q:1000}, '10850':{u:'g',q:1000}, '10910':{u:'g',q:1000},
  '10920':{u:'g',q:1000}, '10940':{u:'g',q:1000,packG:450}, '10950':{u:'g',q:1000},
  '10960':{u:'g',q:1000}, '11040':{u:'pack',factor:1}, '11090':{u:'g',q:2500}, '11740':{u:'ml',q:500}
};

const CSO_ING_MAP = {
  painmie:'10040', baguette:'10040', painpita:'10050',
  pates:'10190', tagliatelles:'10190', lasagnes:'10190', gnocchis:'10190',
  rumsteck:'10280', bavette:'10280', entrecote:'10290', rotiboeuf:'10300',
  boeufmijoter:'10310', steak:'10310',
  coteporc:'10320', filetmignon:'10330', echineporc:'10330', rotiporc:'10410',
  sourisagneau:'10340', coteagneau:'10350',
  pouletentier:'10370', cuisses:'10370', pilons:'10370',
  jambon:'10420', bacon:'10440', lardons:'10440', poitrinefumee:'10440',
  saucisses:'10450', chipolatas:'10450',
  cabillaud:'10530', saumon:'10540', truite:'10540', colinsurg:'10570', lieunoir:'10570', saumonfume:'10590',
  lait:'10630', cheddar:'10680', gruyere:'10680', emmental:'10680', comte:'10680',
  oeufs:'10730', beurre:'10750', beurresale:'10750',
  raisin:'10840', bananes:'10850', tomates:'10910', tomcerise:'10910',
  oignons:'10920', oignonrouge:'10920', echalote:'10920',
  brocoli:'10940', brocolisurg:'10940', carottes:'10950', champis:'10960',
  tomconc:'11040', passata:'11040', pdt:'11090', pdtgrenaille:'11090', cidre:'11740'
};

async function fetchCSO(fetchImpl, timeoutMs) {
  const ckey = 'cso:ie';
  const cached = getCache(ckey);
  if (cached) return cached;

  const values = { ...CSO_SNAP_2026_11 };
  let refDate = '2026-11';
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs || 5500);
    const res = await fetchImpl('https://ws.cso.ie/public/api.restful/PxStat.Data.Cube_API.ReadDataset/CPM12/JSON-stat/2.0/en', {
      headers: { Accept: 'application/json' },
      signal: ctrl.signal
    });
    clearTimeout(t);
    if (res.ok) {
      const d = await res.json();
      const dims = Object.keys(d.dimension || {});
      const tIdx = d.dimension[dims[1]].category.index;
      const pIdx = d.dimension[dims[2]].category.index;
      const lastT = tIdx.length - 1;
      const ym = String(tIdx[lastT] || '');
      if (ym.length === 6) refDate = `${ym.slice(0, 4)}-${ym.slice(4, 6)}`;
      pIdx.forEach((code, pi) => {
        const val = d.value[lastT * pIdx.length + pi];
        if (Number(val) > 0) values[code] = Number(val);
      });
    }
  } catch (_) {}

  const out = { values, refDate, label: 'CSO Ireland (CPM12 National Average Prices · CC-BY 4.0)', url: 'https://data.cso.ie/table/CPM12' };
  setCache(ckey, out);
  return out;
}

/* ============================================================================
   5. ALGÉRIE — UN World Food Programme / HDX Algeria Food Prices (DZD, CC BY-IGO)
   ============================================================================ */
const WFP_DZ_CSV_URL = 'https://data.humdata.org/dataset/6ca04cee-665a-4037-b04e-b94a8b2cdef9/resource/ede2e94c-5550-45c8-aac1-5267d65b04c7/download/wfp_food_prices_dza.csv';

// Médianes vérifiées des relevés officiels WFP Algérie 2025-2026 (en DZD, utilisées en secours hors-ligne/timeout)
const WFP_DZ_SNAP_2026_11 = {
  'Bread|Unit': 12.5,
  'Wheat flour|KG': 120,
  'Semolina|KG': 150,
  'Pasta|500 G': 90,
  'Rice|KG': 350,
  'Potatoes|KG': 150,
  'Onions|KG': 135,
  'Carrots|KG': 155,
  'Tomatoes|KG': 175,
  'Apples|KG': 600,
  'Bananas|KG': 700,
  'Lentils|800 G': 400,
  'Beans (white)|800 G': 450,
  'Peanut|KG': 600,
  'Almonds|KG': 3250,
  'Milk|L': 150,
  'Yogurt|90 G': 25,
  'Cheese|220 G': 255,
  'Eggs|30 pcs': 525,
  'Meat (chicken)|KG': 550,
  'Meat (lamb)|KG': 2900,
  'Fish (fresh)|KG': 1100,
  'Fish (sardine, canned)|125 G': 150,
  'Fish (tuna, canned)|65 G': 100
};

const WFP_DZ_UNITS = {
  'Bread|Unit': { u: 'pc', q: 1 },
  'Wheat flour|KG': { u: 'g', q: 1000 },
  'Semolina|KG': { u: 'g', q: 1000 },
  'Pasta|500 G': { u: 'g', q: 500 },
  'Rice|KG': { u: 'g', q: 1000 },
  'Potatoes|KG': { u: 'g', q: 1000 },
  'Onions|KG': { u: 'g', q: 1000, packG: 200 },
  'Carrots|KG': { u: 'g', q: 1000 },
  'Tomatoes|KG': { u: 'g', q: 1000, packG: 400 },
  'Apples|KG': { u: 'g', q: 1000 },
  'Bananas|KG': { u: 'g', q: 1000 },
  'Lentils|800 G': { u: 'g', q: 800 },
  'Beans (white)|800 G': { u: 'g', q: 800, packG: 400 },
  'Peanut|KG': { u: 'g', q: 1000 },
  'Almonds|KG': { u: 'g', q: 1000 },
  'Milk|L': { u: 'ml', q: 1000 },
  'Yogurt|90 G': { u: 'g', q: 90 },
  'Cheese|220 G': { u: 'g', q: 220, packG: 125 },
  'Eggs|30 pcs': { u: 'pc', q: 30 },
  'Meat (chicken)|KG': { u: 'g', q: 1000 },
  'Meat (lamb)|KG': { u: 'g', q: 1000 },
  'Fish (fresh)|KG': { u: 'g', q: 1000 },
  'Fish (sardine, canned)|125 G': { u: 'pack', factor: 1 },
  'Fish (tuna, canned)|65 G': { u: 'pack', factor: 1.6 }
};

const WFP_DZ_ING_MAP = {
  baguette: 'Bread|Unit', painburger: 'Bread|Unit', painpita: 'Bread|Unit', naan: 'Bread|Unit',
  ble: 'Wheat flour|KG', boulgour: 'Wheat flour|KG', chapelure: 'Wheat flour|KG',
  semoule: 'Semolina|KG', polenta: 'Semolina|KG',
  pates: 'Pasta|500 G', tagliatelles: 'Pasta|500 G', lasagnes: 'Pasta|500 G', gnocchis: 'Pasta|500 G',
  ramen: 'Pasta|500 G', nouillesriz: 'Pasta|500 G', udon: 'Pasta|500 G',
  riz: 'Rice|KG', rizbasmati: 'Rice|KG', rizcomplet: 'Rice|KG', rizarborio: 'Rice|KG', floconsavoine: 'Rice|KG',
  pdt: 'Potatoes|KG', pdtgrenaille: 'Potatoes|KG', frites: 'Potatoes|KG', pommesnoisettes: 'Potatoes|KG',
  oignons: 'Onions|KG', oignonrouge: 'Onions|KG', echalote: 'Onions|KG', cebette: 'Onions|KG',
  carottes: 'Carrots|KG', navet: 'Carrots|KG',
  tomates: 'Tomatoes|KG', tomcerise: 'Tomatoes|KG', passata: 'Tomatoes|KG', tomconc: 'Tomatoes|KG',
  pommes: 'Apples|KG', poires: 'Apples|KG', compote: 'Apples|KG',
  bananes: 'Bananas|KG',
  lentilles: 'Lentils|800 G', lentcorail: 'Lentils|800 G', lentbeluga: 'Lentils|800 G', poiscasses: 'Lentils|800 G',
  hariblancs: 'Beans (white)|800 G', harirouges: 'Beans (white)|800 G', poischiches: 'Beans (white)|800 G',
  flageolets: 'Beans (white)|800 G', feves: 'Beans (white)|800 G',
  beurrecacahuete: 'Peanut|KG', sesame: 'Peanut|KG', graines_courge: 'Peanut|KG',
  amandes: 'Almonds|KG', noix: 'Almonds|KG', noisettes: 'Almonds|KG', cajou: 'Almonds|KG',
  lait: 'Milk|L',
  yaourt: 'Yogurt|90 G', yaourtgrec: 'Yogurt|90 G', fromageblanc: 'Yogurt|90 G', skyr: 'Yogurt|90 G',
  gruyere: 'Cheese|220 G', emmental: 'Cheese|220 G', cheddar: 'Cheese|220 G', fromagefrais: 'Cheese|220 G',
  ailfinesherbes: 'Cheese|220 G', feta: 'Cheese|220 G', mozza: 'Cheese|220 G', camembert: 'Cheese|220 G', ricotta: 'Cheese|220 G',
  oeufs: 'Eggs|30 pcs',
  pouletentier: 'Meat (chicken)|KG', cuisses: 'Meat (chicken)|KG', pilons: 'Meat (chicken)|KG',
  poulet: 'Meat (chicken)|KG', aiguillettes: 'Meat (chicken)|KG', dinde: 'Meat (chicken)|KG', chapondinde: 'Meat (chicken)|KG',
  coteagneau: 'Meat (lamb)|KG', sourisagneau: 'Meat (lamb)|KG', merguez: 'Meat (lamb)|KG',
  dorade: 'Fish (fresh)|KG', bar: 'Fish (fresh)|KG', maquereaufrais: 'Fish (fresh)|KG',
  cabillaud: 'Fish (fresh)|KG', colinsurg: 'Fish (fresh)|KG', lieunoir: 'Fish (fresh)|KG',
  truite: 'Fish (fresh)|KG', thonfrais: 'Fish (fresh)|KG', calamars: 'Fish (fresh)|KG', calamarssurg: 'Fish (fresh)|KG',
  sardines: 'Fish (sardine, canned)|125 G', maquereauxboite: 'Fish (sardine, canned)|125 G',
  thon: 'Fish (tuna, canned)|65 G'
};

function parseSimpleCsvLine(line) {
  const out = [];
  let cur = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') { inQ = !inQ; continue; }
    if (ch === ',' && !inQ) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}

async function fetchWFPAlgeria(fetchImpl, timeoutMs) {
  const ckey = 'wfp:dz';
  const cached = getCache(ckey);
  if (cached) return cached;

  const values = { ...WFP_DZ_SNAP_2026_11 };
  let refDate = '2026-11';
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs || 5500);
    const res = await fetchImpl(WFP_DZ_CSV_URL, {
      headers: { Accept: 'text/csv,*/*', 'User-Agent': 'CaddieIntl/3.0 (https://caddie.creatix-studio.fr)' },
      signal: ctrl.signal
    });
    clearTimeout(t);
    if (res.ok) {
      const txt = await res.text();
      const lines = txt.trim().split(/\r?\n/);
      if (lines.length > 2) {
        const header = parseSimpleCsvLine(lines[0]);
        const idxDate = header.indexOf('date');
        const idxComm = header.indexOf('commodity');
        const idxUnit = header.indexOf('unit');
        const idxCur = header.indexOf('currency');
        const idxPrice = header.indexOf('price');
        const buckets = new Map();
        let maxDate = '';
        for (let i = 1; i < lines.length; i++) {
          const cols = parseSimpleCsvLine(lines[i]);
          const dt = cols[idxDate] || '';
          if (!dt || dt.startsWith('#') || dt < '2024-07-01') continue;
          if (cols[idxCur] !== 'DZD') continue;
          const p = Number(cols[idxPrice]);
          if (!(p > 0)) continue;
          const k = `${cols[idxComm]}|${cols[idxUnit]}`;
          if (!WFP_DZ_UNITS[k]) continue;
          if (!buckets.has(k)) buckets.set(k, []);
          buckets.get(k).push(p);
          if (dt > maxDate) maxDate = dt;
        }
        for (const [k, arr] of buckets.entries()) {
          const sorted = arr.sort((a, b) => a - b);
          values[k] = sorted[Math.floor(sorted.length / 2)];
        }
        if (maxDate) refDate = maxDate.slice(0, 7);
      }
    }
  } catch (_) {}

  const out = {
    values,
    refDate,
    label: 'UN World Food Programme / HDX (Algérie · CC BY-IGO)',
    url: 'https://data.humdata.org/dataset/wfp-food-prices-for-algeria'
  };
  setCache(ckey, out);
  return out;
}

/* ============================================================================
   Point d'entrée unifié Niveau 4 (Prix moyens statistiques publics)
   ============================================================================ */
async function getPublicStatPrices({ country, lat, lon, catalogue, chainRatio = 1, fetchImpl = fetch, timeoutMs = 5500 }) {
  const cc = String(country || '').toUpperCase();
  let dataset = null, ingMap = null, unitMap = null;

  if (cc === 'DZ') {
    dataset = await fetchWFPAlgeria(fetchImpl, timeoutMs);
    ingMap = WFP_DZ_ING_MAP; unitMap = WFP_DZ_UNITS;
  } else if (cc === 'CA') {
    dataset = await fetchStatCan(lat, lon, fetchImpl, timeoutMs);
    ingMap = STATCAN_ING_MAP; unitMap = STATCAN_UNITS;
  } else if (cc === 'US') {
    dataset = await fetchBLS(fetchImpl, timeoutMs);
    ingMap = BLS_ING_MAP; unitMap = BLS_UNITS;
  } else if (cc === 'GB') {
    dataset = await fetchONS(fetchImpl, timeoutMs);
    ingMap = ONS_ING_MAP; unitMap = ONS_UNITS;
  } else if (cc === 'IE') {
    dataset = await fetchCSO(fetchImpl, timeoutMs);
    ingMap = CSO_ING_MAP; unitMap = CSO_UNITS;
  } else {
    return { items: {}, source: null };
  }

  const items = {};
  const adj = Math.max(0.85, Math.min(1.15, Number(chainRatio) || 1));
  Object.entries(ingMap).forEach(([id, code]) => {
    const ing = catalogue[id];
    const val = dataset.values[code];
    const spec = unitMap[code];
    if (!ing || !(val > 0) || !spec) return;
    const norm = computePackAndUnit(val * adj, spec, ing);
    if (!norm) return;
    items[id] = {
      p: norm.p,
      unitP: norm.unitP,
      unitBase: norm.unitBase,
      kind: 'avg',
      tier: 4,
      src: 'stat_publique',
      n: 1,
      d: dataset.refDate,
      st: '',
      provider: dataset.label,
      url: dataset.url
    };
  });

  return { items, source: dataset.label, url: dataset.url, refDate: dataset.refDate };
}

module.exports = { getPublicStatPrices, computePackAndUnit };
