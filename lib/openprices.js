'use strict';
/* Prix réels internationaux depuis Open Prices (Open Food Facts) : https://prices.openfoodfacts.org
   Données sous licence ODbL : la source est citée dans l'interface.
   Isolation stricte par pays (location__osm_address_country_code) ET par devise (currency) :
   deux pays partageant l'euro (FR, BE, DE, ES, IT, NL, IE) ne mélangent JAMAIS leurs prix.
   Architecture hybride :
   1. Balayage rapide multi-pages des relevés récents du pays (couvre les 294 ingrédients d'un coup en ~1,5 s).
   2. Requêtes ciblées par catégorie / enseigne (location__osm_name__like) / zone géographique (lat, lon, radius_km). */

const { getCountry, getStore } = require('./countries.js');

const API = 'https://prices.openfoodfacts.org/api/v1/prices';

/* Legacy CHAINS export kept for backward-compatibility tests */
const CHAINS = Object.fromEntries(
  getCountry('FR').stores.filter(s => !s.isOther).map(s => [s.id, { name: s.n, token: s.token, re: new RegExp(s.reSource, 'i'), k: s.k }])
);
const AVG_K = Object.values(CHAINS).reduce((a, c) => a + c.k, 0) / Object.keys(CHAINS).length;

const MAP = {
  pates: {"g": [["en:dry-pastas"], ["en:pastas"]], "prio": true},
  riz: {"g": [["en:long-grain-rices"], ["en:rices"]], "prio": true},
  pdt: {"g": [["en:potatoes"]], "cat": true, "prio": true},
  lentilles: {"g": [["en:green-lentils"], ["en:lentils"]], "prio": true},
  lentcorail: {"g": [["en:red-lentils"], ["en:lentils"]], "prio": true},
  semoule: {"g": [["en:semolinas"], ["fr:semoule-de-ble"], ["en:couscous"]], "prio": true},
  polenta: {"g": [["en:polenta"], ["en:cornmeal"]]},
  poischiches: {"g": [["en:canned-chickpeas"], ["en:chickpeas"]], "mode": "can", "qty": [200, 1000], "prio": true},
  harirouges: {"g": [["en:canned-red-kidney-beans"], ["en:red-kidney-beans"], ["en:red-beans"]], "mode": "can", "qty": [200, 1000], "prio": true},
  hariblancs: {"g": [["en:canned-white-beans"], ["en:white-beans"]], "mode": "can", "qty": [200, 1000]},
  mais: {"g": [["en:canned-sweet-corn"], ["en:sweet-corn"]], "mode": "can", "qty": [150, 1000], "prio": true},
  tomconc: {"g": [["en:chopped-tomatoes"], ["en:canned-chopped-tomatoes"], ["en:crushed-tomatoes"]], "mode": "can", "qty": [200, 1000], "prio": true},
  passata: {"g": [["en:tomato-passata"], ["en:tomato-sauces"]], "prio": true},
  laitcoco: {"g": [["en:coconut-milks"]], "prio": true},
  pesto: {"g": [["en:pesto-sauces"], ["en:pestos"]], "prio": true},
  curry: {"g": [["en:curry-powders"], ["en:curry"]], "prio": true},
  thon: {"g": [["en:canned-tunas"], ["en:tunas"]], "mode": "can", "qty": [100, 400], "prio": true},
  sardines: {"g": [["en:canned-sardines"], ["en:sardines"]], "mode": "can", "qty": [90, 250]},
  tortilla: {"g": [["en:wheat-tortillas"], ["en:tortillas"]], "pack_g": 340, "prio": true},
  noix: {"g": [["en:walnuts"], ["en:shelled-walnuts"]]},
  chataignes: {"g": [["en:chestnuts"], ["fr:marrons-cuits"]], "prio": true},
  chocolat: {"g": [["en:dark-chocolates"], ["en:baking-chocolates"]], "prio": true},
  painepices: {"g": [["en:gingerbreads"], ["fr:pains-d-epices"]]},
  miel: {"g": [["en:honeys"]]},
  vinblanc: {"g": [["en:white-wines"]]},
  poulet: {"g": [["en:chicken-breasts"], ["en:chicken-breast-fillets"]], "prio": true},
  cuisses: {"g": [["en:chicken-legs"], ["en:chicken-thighs"]], "prio": true},
  steak: {"g": [["en:ground-beef"], ["en:minced-beef"], ["fr:steaks-haches"]], "prio": true},
  bavette: {"g": [["en:beef-steaks"], ["en:beef"]], "prio": true},
  magret: {"g": [["fr:magrets-de-canard"], ["en:duck-breasts"]], "prio": true},
  saucisses: {"g": [["fr:saucisses-de-toulouse"], ["en:toulouse-sausages"], ["en:sausages"]], "prio": true},
  lardons: {"g": [["fr:lardons"], ["en:bacon-bits"], ["en:lardons"]], "prio": true},
  jambon: {"g": [["fr:jambons-blancs"], ["en:white-hams"], ["en:cooked-hams"]], "prio": true},
  saumon: {"g": [["en:salmon-fillets"], ["en:salmons"]], "prio": true},
  saumonfume: {"g": [["en:smoked-salmons"]], "prio": true},
  crevettes: {"g": [["en:shrimps"], ["en:prawns"]], "prio": true},
  stjacques: {"g": [["en:scallops"], ["fr:noix-de-saint-jacques"]], "prio": true},
  cabillaud: {"g": [["en:cod-fillets"], ["en:cods"]], "prio": true},
  epinards: {"g": [["en:frozen-spinach"], ["en:spinach"]], "prio": true},
  hverts: {"g": [["en:frozen-green-beans"], ["en:green-beans"]], "prio": true},
  oeufs: {"g": [["en:eggs"], ["en:chicken-eggs"]], "mode": "count", "prio": true},
  lait: {"g": [["en:uht-milks"], ["en:milks"], ["en:fresh-milks"]], "prio": true},
  creme: {"g": [["en:creme-fraiche"], ["en:fresh-creams"], ["en:creams"]], "prio": true},
  beurre: {"g": [["en:butters"], ["en:unsalted-butters"]], "prio": true},
  gruyere: {"g": [["en:grated-cheeses"], ["en:grated-emmental"], ["en:gruyere"]], "prio": true},
  parmesan: {"g": [["en:parmesan"], ["en:parmigiano-reggiano"]], "prio": true},
  mozza: {"g": [["en:mozzarella"]], "mode": "can", "qty": [100, 280], "prio": true},
  chevre: {"g": [["en:goat-cheeses"], ["fr:buches-de-chevre"]], "prio": true},
  brie: {"g": [["en:bries"], ["en:brie"]]},
  feta: {"g": [["en:feta"], ["en:fetas"]], "prio": true},
  patefeuil: {"g": [["en:puff-pastries"], ["fr:pates-feuilletees"]], "mode": "can", "qty": [200, 380], "prio": true},
  oignons: {"g": [["en:onions"]], "cat": true, "prio": true},
  ail: {"g": [["en:garlic"], ["en:garlics"]], "cat": true, "pack_g": 50, "item_g": 50, "prio": true},
  carottes: {"g": [["en:carrots"]], "cat": true, "prio": true},
  chou: {"g": [["en:white-cabbages"], ["en:cabbages"]], "cat": true, "pack_g": 900, "item_g": 900},
  patatedouce: {"g": [["en:sweet-potatoes"]], "cat": true, "prio": true},
  avocat: {"g": [["en:avocados"]], "cat": true, "pack_g": 400, "item_g": 200, "prio": true},
  poires: {"g": [["en:pears"]], "cat": true, "prio": true},
  courgettes: {"g": [["en:zucchini"], ["en:courgettes"], ["en:zucchinis"]], "cat": true, "prio": true},
  tomates: {"g": [["en:tomatoes"]], "cat": true, "prio": true},
  poivrons: {"g": [["en:bell-peppers"], ["en:peppers"]], "cat": true, "pack_g": 600, "item_g": 200, "prio": true},
  champis: {"g": [["en:button-mushrooms"], ["en:mushrooms"]], "cat": true, "prio": true},
  brocoli: {"g": [["en:broccoli"], ["en:broccolis"]], "cat": true, "pack_g": 450, "item_g": 450, "prio": true},
  salade: {"g": [["en:lettuces"], ["en:salads"]], "cat": true, "pack_g": 300, "item_g": 300, "prio": true},
  poireaux: {"g": [["en:leeks"]], "cat": true, "prio": true},
  aubergine: {"g": [["en:eggplants"], ["en:aubergines"]], "cat": true, "pack_g": 350, "item_g": 350},
  choufleur: {"g": [["en:cauliflowers"]], "cat": true, "pack_g": 900, "item_g": 900},
  chourouge: {"g": [["en:red-cabbages"]], "cat": true, "pack_g": 900, "item_g": 900},
  chouchinois: {"g": [["en:chinese-cabbages"]], "cat": true, "pack_g": 800, "item_g": 800},
  choubruxelles: {"g": [["en:brussels-sprouts"]], "cat": true},
  endives: {"g": [["en:endives"], ["en:chicories"]], "cat": true},
  celeribranche: {"g": [["en:celery"]], "cat": true, "pack_g": 500, "item_g": 500},
  celerirave: {"g": [["en:celeriac"]], "cat": true, "pack_g": 800, "item_g": 800},
  fenouil: {"g": [["en:fennel"]], "cat": true, "pack_g": 300, "item_g": 300},
  navet: {"g": [["en:turnips"]], "cat": true},
  panais: {"g": [["en:parsnips"]], "cat": true},
  topinambour: {"g": [["en:jerusalem-artichokes"]], "cat": true},
  potimarron: {"g": [["fr:potimarrons"], ["en:pumpkins"]], "cat": true},
  butternut: {"g": [["en:butternut-squashes"]], "cat": true},
  concombre: {"g": [["en:cucumbers"]], "cat": true, "pack_g": 350, "item_g": 350},
  radis: {"g": [["en:radishes"]], "cat": true, "pack_g": 250, "item_g": 250},
  betterave: {"g": [["en:cooked-beetroots"], ["en:beetroots"]]},
  oignonrouge: {"g": [["en:red-onions"]], "cat": true},
  echalote: {"g": [["en:shallots"]], "cat": true},
  cebette: {"g": [["en:spring-onions"]], "cat": true, "pack_g": 150, "item_g": 150},
  tomcerise: {"g": [["en:cherry-tomatoes"]], "cat": true},
  poivronrouge: {"g": [["en:red-bell-peppers"]], "cat": true, "pack_g": 200, "item_g": 200},
  poivronjaune: {"g": [["en:yellow-bell-peppers"]], "cat": true, "pack_g": 200, "item_g": 200},
  epinardsfrais: {"g": [["en:fresh-spinach"], ["en:spinach"]]},
  roquette: {"g": [["en:arugula"], ["fr:roquette"]]},
  mache: {"g": [["en:lamb-s-lettuce"], ["fr:mache"]]},
  iceberg: {"g": [["en:iceberg-lettuces"]], "cat": true, "pack_g": 450, "item_g": 450},
  hvertsfrais: {"g": [["en:fresh-green-beans"]], "cat": true},
  asperges: {"g": [["en:green-asparagus"]], "cat": true},
  pleurotes: {"g": [["en:oyster-mushrooms"]], "cat": true},
  shiitake: {"g": [["en:shiitake"]], "cat": true},
  blettes: {"g": [["en:chard"]], "cat": true},
  pdtgrenaille: {"g": [["fr:pommes-de-terre-grenaille"], ["en:potatoes"]], "cat": true},
  citron: {"g": [["en:lemons"]], "cat": true, "pack_g": 240, "item_g": 120},
  citronvert: {"g": [["en:limes"]], "cat": true, "pack_g": 160, "item_g": 80},
  orange: {"g": [["en:oranges"]], "cat": true},
  pommes: {"g": [["en:apples"]], "cat": true, "prio": true},
  bananes: {"g": [["en:bananas"]], "cat": true, "prio": true},
  mangue: {"g": [["en:mangoes"]], "cat": true, "pack_g": 400, "item_g": 400},
  ananas: {"g": [["en:pineapples"]], "cat": true, "pack_g": 1200, "item_g": 1200},
  fraises: {"g": [["en:strawberries"]], "cat": true},
  framboises: {"g": [["en:raspberries"]], "cat": true},
  myrtilles: {"g": [["en:blueberries"]], "cat": true},
  raisin: {"g": [["en:grapes"]], "cat": true},
  figues: {"g": [["en:figs"]], "cat": true, "pack_g": 220, "item_g": 55},
  clementine: {"g": [["en:clementines"]], "cat": true},
  kiwi: {"g": [["en:kiwis"]], "cat": true, "pack_g": 360, "item_g": 90},
  grenade: {"g": [["en:pomegranates"]], "cat": true, "pack_g": 300, "item_g": 300},
  persil: {"g": [["en:parsley"]], "cat": true, "pack_g": 40, "item_g": 40},
  coriandre: {"g": [["en:coriander"]], "cat": true, "pack_g": 35, "item_g": 35},
  basilic: {"g": [["en:basil"]], "cat": true, "pack_g": 35, "item_g": 35},
  ciboulette: {"g": [["en:chives"]], "cat": true, "pack_g": 30, "item_g": 30},
  menthe: {"g": [["en:mint"]], "cat": true, "pack_g": 35, "item_g": 35},
  thym: {"g": [["en:thyme"]], "cat": true, "pack_g": 25, "item_g": 25},
  romarin: {"g": [["en:rosemary"]], "cat": true, "pack_g": 25, "item_g": 25},
  gingembre: {"g": [["en:ginger"]], "cat": true},
  pimentfrais: {"g": [["en:chili-peppers"]], "cat": true, "pack_g": 40, "item_g": 20},
  radisnoir: {"g": [["en:black-radishes"]], "cat": true, "pack_g": 400, "item_g": 400},
  poussesoja: {"g": [["en:bean-sprouts"]]},
  dinde: {"g": [["en:turkey-breasts"], ["en:turkey-cutlets"]]},
  aiguillettes: {"g": [["en:chicken-tenders"], ["en:chicken-breasts"]]},
  pilons: {"g": [["en:chicken-drumsticks"]]},
  pouletentier: {"g": [["en:whole-chickens"]]},
  cuissecanard: {"g": [["fr:cuisses-de-canard-confites"], ["en:duck-confit"]]},
  pintade: {"g": [["en:guinea-fowl"]]},
  chapondinde: {"g": [["en:turkey-roasts"]]},
  boeufmijoter: {"g": [["en:stewing-beef"], ["en:beef"]]},
  entrecote: {"g": [["fr:entrecotes"], ["en:rib-eye-steaks"]]},
  rumsteck: {"g": [["en:rump-steaks"]]},
  rotiboeuf: {"g": [["en:roast-beef"]]},
  escalopeveau: {"g": [["en:veal-cutlets"]]},
  blanquette: {"g": [["en:veal"]]},
  paupiette: {"g": [["fr:paupiettes-de-veau"]], "mode": "can", "qty": [250, 450]},
  coteagneau: {"g": [["en:lamb-chops"]]},
  sourisagneau: {"g": [["en:lamb-shanks"]]},
  merguez: {"g": [["fr:merguez"]]},
  filetmignon: {"g": [["fr:filets-mignons-de-porc"], ["en:pork-tenderloins"]]},
  coteporc: {"g": [["en:pork-chops"]]},
  echineporc: {"g": [["en:pork-shoulders"]]},
  rotiporc: {"g": [["en:pork-roasts"]]},
  poitrinefumee: {"g": [["en:smoked-bacon"]]},
  bacon: {"g": [["en:bacon"]], "prio": true},
  jamboncru: {"g": [["en:dry-cured-hams"], ["fr:jambons-crus"]]},
  chorizo: {"g": [["en:chorizo"]]},
  chipolatas: {"g": [["fr:chipolatas"]]},
  saucissefumee: {"g": [["fr:saucisses-de-morteau"], ["en:smoked-sausages"]]},
  boudinblanc: {"g": [["fr:boudins-blancs"]]},
  boudinnoir: {"g": [["fr:boudins-noirs"]]},
  pancetta: {"g": [["en:pancetta"]]},
  foiegras: {"g": [["fr:blocs-de-foie-gras"], ["en:foie-gras"]]},
  truite: {"g": [["en:trout-fillets"]]},
  truitefumee: {"g": [["en:smoked-trouts"]]},
  dorade: {"g": [["en:sea-bream"]]},
  bar: {"g": [["en:sea-bass"]]},
  lieunoir: {"g": [["en:pollock"]]},
  maquereaufrais: {"g": [["en:mackerels"]]},
  thonfrais: {"g": [["en:fresh-tuna"]]},
  moules: {"g": [["en:mussels"]]},
  calamars: {"g": [["en:squids"]]},
  gambas: {"g": [["en:king-prawns"], ["en:prawns"]]},
  crabe: {"g": [["en:canned-crab"]], "mode": "can", "qty": [100, 250]},
  surimi: {"g": [["en:surimi"]]},
  oeufstruite: {"g": [["fr:oeufs-de-truite"]]},
  huitres: {"g": [["en:oysters"]], "mode": "count"},
  rillettes: {"g": [["fr:rillettes"]]},
  viandehacheeporc: {"g": [["fr:chair-a-saucisse"]]},
  pouletfume: {"g": [["en:sliced-chicken-breast"]]},
  comte: {"g": [["en:comte"]]},
  emmental: {"g": [["en:grated-emmental"], ["en:emmental"]]},
  burrata: {"g": [["en:burrata"]], "mode": "can", "qty": [100, 250]},
  ricotta: {"g": [["en:ricotta"]]},
  mascarpone: {"g": [["en:mascarpone"]]},
  roquefort: {"g": [["en:roquefort"]]},
  bleu: {"g": [["fr:bleu-d-auvergne"], ["en:blue-cheeses"]]},
  camembert: {"g": [["en:camembert"]]},
  reblochon: {"g": [["en:reblochon"]]},
  raclette: {"g": [["en:raclette"]]},
  cantal: {"g": [["en:cantal"]]},
  cheddar: {"g": [["en:cheddar"]], "prio": true},
  halloumi: {"g": [["en:halloumi"]]},
  pecorino: {"g": [["en:pecorino"]]},
  fromagefrais: {"g": [["en:cream-cheeses"]]},
  ailfinesherbes: {"g": [["fr:fromages-ail-et-fines-herbes"]]},
  fromageblanc: {"g": [["en:fromages-blancs"]]},
  yaourt: {"g": [["en:plain-yogurts"], ["en:yogurts"]], "prio": true},
  yaourtgrec: {"g": [["en:greek-style-yogurts"]]},
  skyr: {"g": [["en:skyr"]]},
  cremeliquide: {"g": [["en:liquid-creams"]]},
  cremesoja: {"g": [["en:soy-creams"]]},
  laitavoine: {"g": [["en:oat-milks"]]},
  laitamande: {"g": [["en:almond-milks"]]},
  beurresale: {"g": [["en:salted-butters"]]},
  patebrisee: {"g": [["en:shortcrust-pastries"]], "mode": "can", "qty": [200, 380]},
  patesablee: {"g": [["fr:pates-sablees"]], "mode": "can", "qty": [200, 380]},
  patepizza: {"g": [["en:pizza-doughs"]], "mode": "can", "qty": [230, 480]},
  bricks: {"g": [["fr:feuilles-de-brick"]], "mode": "count"},
  blinis: {"g": [["en:blinis"]], "mode": "count"},
  tofu: {"g": [["en:tofu"]], "prio": true},
  tofufume: {"g": [["en:smoked-tofu"]]},
  tempeh: {"g": [["en:tempeh"]]},
  gorgonzola: {"g": [["en:gorgonzola"]]},
  saintnectaire: {"g": [["fr:saint-nectaire"]]},
  cremeanglaise: {"g": [["fr:cremes-anglaises"]]},
  tagliatelles: {"g": [["en:tagliatelle"]]},
  gnocchis: {"g": [["en:gnocchi"]]},
  lasagnes: {"g": [["en:lasagna-sheets"]]},
  nouillesriz: {"g": [["en:rice-noodles"]]},
  udon: {"g": [["en:udon-noodles"]]},
  ramen: {"g": [["en:chinese-noodles"]]},
  rizbasmati: {"g": [["en:basmati-rices"]]},
  rizarborio: {"g": [["en:arborio-rices"], ["en:risotto-rices"]]},
  rizcomplet: {"g": [["en:brown-rices"]]},
  quinoa: {"g": [["en:quinoa"]]},
  boulgour: {"g": [["en:bulgur"]]},
  ble: {"g": [["en:wheat-berries"], ["fr:ble-tendre"]]},
  floconsavoine: {"g": [["en:rolled-oats"]]},
  painmie: {"g": [["en:sliced-breads"]], "mode": "count", "prio": true},
  painburger: {"g": [["en:burger-buns"]], "mode": "count"},
  baguette: {"g": [["en:baguettes"]], "pack_g": 250, "item_g": 250},
  painpita: {"g": [["en:pita-breads"]], "mode": "count"},
  naan: {"g": [["en:naans"]], "mode": "count"},
  chapelure: {"g": [["en:breadcrumbs"]]},
  lentbeluga: {"g": [["en:black-lentils"]]},
  flageolets: {"g": [["fr:flageolets"]], "mode": "can", "qty": [200, 1000]},
  poiscasses: {"g": [["en:split-peas"]]},
  houmous: {"g": [["en:hummus"]]},
  olivesnoires: {"g": [["en:black-olives"]]},
  olivesvertes: {"g": [["en:green-olives"]]},
  capres: {"g": [["en:capers"]]},
  cornichons: {"g": [["en:gherkins"]]},
  tomsechees: {"g": [["en:sun-dried-tomatoes"]]},
  concentretom: {"g": [["en:tomato-pastes"]]},
  pestorosso: {"g": [["en:red-pesto"]]},
  tapenade: {"g": [["en:tapenades"]]},
  artichauts: {"g": [["en:artichoke-hearts"]], "mode": "can", "qty": [200, 500]},
  cepessecs: {"g": [["en:dried-porcini"]]},
  maquereauxboite: {"g": [["en:canned-mackerels"]], "mode": "can", "qty": [100, 250]},
  anchois: {"g": [["en:anchovies"]]},
  saucesoja: {"g": [["en:soy-sauces"]]},
  teriyaki: {"g": [["en:teriyaki-sauces"]]},
  nuocmam: {"g": [["en:fish-sauces"]]},
  sriracha: {"g": [["en:sriracha"]]},
  harissa: {"g": [["en:harissa"]]},
  curryrouge: {"g": [["en:red-curry-pastes"]]},
  curryvert: {"g": [["en:green-curry-pastes"]]},
  miso: {"g": [["en:miso"]]},
  tahini: {"g": [["en:tahini"]]},
  beurrecacahuete: {"g": [["en:peanut-butters"]]},
  balsamique: {"g": [["en:balsamic-vinegars"]]},
  moutardeanc: {"g": [["en:wholegrain-mustards"]]},
  cremecoco: {"g": [["en:coconut-creams"]]},
  vinrouge: {"g": [["en:red-wines"]]},
  cidre: {"g": [["en:ciders"]]},
  amandes: {"g": [["en:sliced-almonds"], ["en:almonds"]]},
  noisettes: {"g": [["en:hazelnuts"]]},
  pistaches: {"g": [["en:pistachios"]]},
  pignons: {"g": [["en:pine-nuts"]]},
  cajou: {"g": [["en:cashew-nuts"]]},
  sesame: {"g": [["en:sesame-seeds"]]},
  graines_courge: {"g": [["en:pumpkin-seeds"]]},
  raisinssecs: {"g": [["en:raisins"]]},
  cranberries: {"g": [["en:dried-cranberries"]]},
  cocorapee: {"g": [["en:grated-coconut"]]},
  chocolatlait: {"g": [["en:milk-chocolates"]]},
  chocolatblanc: {"g": [["en:white-chocolates"]]},
  cacao: {"g": [["en:cocoa-powders"]]},
  compote: {"g": [["en:applesauces"]]},
  confitoignon: {"g": [["fr:confits-d-oignons"]]},
  confitfigue: {"g": [["fr:confits-de-figues"]]},
  crememarrons: {"g": [["fr:cremes-de-marrons"]]},
  sirop_erable: {"g": [["en:maple-syrups"]]},
  speculoos: {"g": [["en:speculoos"]]},
  boudoirs: {"g": [["en:ladyfingers"]]},
  petitspois: {"g": [["en:frozen-peas"], ["en:green-peas"]], "prio": true},
  brocolisurg: {"g": [["en:frozen-broccoli"]]},
  choufleursurg: {"g": [["en:frozen-cauliflower"]]},
  poeleeleg: {"g": [["en:frozen-vegetables"]]},
  edamame: {"g": [["en:edamame"]]},
  feves: {"g": [["en:broad-beans"]]},
  champiforest: {"g": [["fr:melanges-forestiers"], ["en:frozen-mushrooms"]], "prio": true},
  pommesnoisettes: {"g": [["fr:pommes-noisettes"]]},
  frites: {"g": [["en:frozen-french-fries"]]},
  fruitsrouges: {"g": [["en:frozen-red-fruits"], ["en:frozen-berries"]]},
  manguesurg: {"g": [["en:frozen-mangoes"]]},
  colinsurg: {"g": [["en:frozen-hake"], ["en:pollock"]]},
  crevettessurg: {"g": [["en:frozen-shrimps"]]},
  ratatouillesurg: {"g": [["en:ratatouille"]]},
  pdtpersillade: {"g": [["fr:pommes-de-terre-sarladaises"]]},
  calamarssurg: {"g": [["en:frozen-squids"]]}
};

/* Reverse index tag -> ingredient IDs for instant bulk sweep matching across all 294 items! */
const TAG_TO_IDS = new Map();
Object.entries(MAP).forEach(([id, m]) => {
  (m.g || []).forEach(grp => {
    grp.forEach(tag => {
      if (!TAG_TO_IDS.has(tag)) TAG_TO_IDS.set(tag, []);
      const list = TAG_TO_IDS.get(tag);
      if (!list.includes(id)) list.push(id);
    });
  });
});

const RECENT_DAYS = 150;
const SEARCH_DAYS = 450;
const MAX_QUERIES = 4;

/* Plausibility bounds per normalized unit (per kg/L/can/piece) by currency to reject data-entry typos (e.g. 0.01 or 9999) */
const CURRENCY_SCALE = { EUR: 1, GBP: 0.88, USD: 1.15, CAD: 1.55, CHF: 1.35, MAD: 10.5, DZD: 135 };

const plain = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const num = v => (typeof v === 'number' && Number.isFinite(v)) ? v : (v != null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null);
const round2 = x => Math.round(x * 100) / 100;
const median = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const dayStr = ms => new Date(ms).toISOString().slice(0, 10);

function grams(product) {
  if (!product) return null;
  const q = num(product.product_quantity);
  if (!q || q <= 0) return null;
  const u = plain(product.product_quantity_unit || 'g');
  const f = { g: 1, ml: 1, kg: 1000, l: 1000, cl: 10, dl: 100, mg: 0.001, oz: 28.3495, lb: 453.592, 'fl oz': 29.5735 }[u];
  return f ? q * f : q;
}

function countOf(product) {
  const m = String((product && product.quantity) || '').match(/(?:^|\bx\s*)(\d{1,2})(?!\d|\s*(?:g|kg|ml|cl|l|oz|lb)\b)/i);
  const n = m ? Number(m[1]) : null;
  return n && n >= 2 && n <= 36 ? n : null;
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371, toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/* Extraction stricte : vérifie la devise ET le code pays exact (zéro mélange entre pays EUR !). */
function extract(it, m, packG, expectedCountry = 'FR', expectedCurrency = 'EUR') {
  if (!it || it.currency !== expectedCurrency) return null;
  const loc = it.location || {};
  if (loc.type === 'ONLINE') return null;
  const cc = String(loc.osm_address_country_code || '').toUpperCase();
  if (expectedCountry && cc !== expectedCountry) return null;

  const paid = num(it.price), regular = num(it.price_without_discount);
  const price = it.price_is_discounted && regular > 0 ? regular : paid;
  if (!(price > 0)) return null;

  const product = it.product || null, isCat = it.type === 'CATEGORY' || !product;
  const per = it.price_per === 'KILOGRAM' ? 'KILOGRAM' : 'UNIT';
  const mode = m.mode || 'kg';
  let v = null;
  if (mode === 'can') {
    const g = grams(product);
    if (isCat || !g || g < m.qty[0] || g > m.qty[1] || per !== 'UNIT') return null;
    v = price;
  } else if (mode === 'count') {
    const n = !isCat && per === 'UNIT' ? countOf(product) : null;
    if (!n) return null;
    v = price / n;
  } else if (per === 'KILOGRAM') {
    v = price;
  } else if (isCat) {
    v = m.item_g ? price / (m.item_g / 1000) : null;
  } else {
    const g = grams(product);
    v = g ? price / (g / 1000) : null;
  }

  const sc = CURRENCY_SCALE[expectedCurrency] || 1;
  if (!(v > 0.04 * sc && v < 180 * sc)) return null;

  const labels = [...(it.labels_tags || []), ...((product && product.labels_tags) || [])];
  const oLat = num(loc.osm_lat), oLon = num(loc.osm_lon);
  return {
    v,
    id: it.id,
    date: String(it.date || '').slice(0, 10),
    org: labels.includes('en:organic'),
    code: it.product_code || (product && product.code) || null,
    shop: loc.osm_name || loc.osm_brand || '',
    brand: plain(`${loc.osm_name || ''} ${loc.osm_brand || ''}`),
    city: loc.osm_address_city || '',
    lat: oLat,
    lon: oLon
  };
}

function robust(list) {
  const vals = list.map(o => o.v), m = median(vals);
  const keep = list.filter(o => o.v >= m * 0.45 && o.v <= m * 2.2);
  const use = keep.length >= 2 ? keep : list;
  return { v: median(use.map(o => o.v)), used: use };
}

function choose(obs, chain, packFactor, refPrice, now, avgK = AVG_K, minCountryObs = 2, ingUnit = 'g') {
  const today = now || Date.now();
  const clean = list => { const nb = list.filter(o => !o.org); return nb.length >= 2 ? nb : list; };
  const recent = list => { const r = list.filter(o => o.date && today - Date.parse(o.date) <= RECENT_DAYS * 864e5); return r.length >= 2 ? r : list; };
  const hasChain = Boolean(chain && chain.re);
  const ratio = (chain && chain.k && avgK) ? (chain.k / avgK) : 1;

  // Strict 3 Open-Prices tiers matching Section 6 (1: magasin_local, 2: magasin_pays / magasin, 3: pays)
  const tiers = [
    ...(hasChain ? [
      ['magasin_local', 1, o => o.chain && o.near, 1, 1],
      ['magasin_pays', 2, o => o.chain, 2, 1]
    ] : []),
    ['pays', 3, o => o.near, Math.min(2, minCountryObs), ratio],
    ['pays', 3, () => true, minCountryObs, ratio]
  ];

  for (const [src, tierNum, test, min, adj] of tiers) {
    const pool = recent(clean(obs.filter(test)));
    if (pool.length < min) continue;
    const { v, used } = robust(pool);
    const p = round2(v * packFactor * adj);
    if (refPrice && (p < refPrice * 0.30 || p > refPrice * 3.4)) return { rejected: { src, p } };
    const latest = [...used].sort((a, b) => b.date.localeCompare(a.date))[0];
    const shops = {};
    used.forEach(o => { if (o.shop) shops[o.shop] = (shops[o.shop] || 0) + 1; });
    const shop = Object.keys(shops).sort((a, b) => shops[b] - shops[a])[0] || '';
    const unitBase = ingUnit === 'ml' ? 'L' : ingUnit === 'pc' ? 'pc' : 'kg';
    return {
      p,
      unitP: round2(v * adj),
      unitBase,
      kind: 'live',
      tier: tierNum,
      src,
      n: used.length,
      d: latest.date,
      st: shop,
      code: latest.code,
      pid: latest.id,
      provider: 'Open Prices (Open Food Facts · ODbL)'
    };
  }
  return null;
}

async function opFetch(params, o) {
  if (o.rateLimited) return { items: [], total: 0, pages: 0 };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), o.timeoutMs);
  try {
    const res = await o.fetchImpl(`${API}?${new URLSearchParams(params).toString()}`, {
      headers: { Accept: 'application/json', 'User-Agent': o.ua }, signal: ctrl.signal
    });
    if (res.status === 429) {
      o.rateLimited = true;
      throw new Error('http 429');
    }
    if (!res.ok) throw new Error('http ' + res.status);
    const data = await res.json();
    return {
      items: Array.isArray(data && data.items) ? data.items : [],
      total: Number(data && data.total) || 0,
      pages: Number(data && data.pages) || 1
    };
  } finally { clearTimeout(timer); }
}

async function buildPrices(opts) {
  const countryCfg = getCountry(opts.country || 'FR');
  const countryCode = countryCfg.code;
  const currency = countryCfg.currency;
  const storeCfg = getStore(countryCode, opts.store);
  const chain = {
    id: storeCfg.id,
    name: storeCfg.n,
    token: storeCfg.token || '',
    re: storeCfg.reSource ? new RegExp(storeCfg.reSource, 'i') : null,
    k: storeCfg.k || 1
  };
  const realStores = countryCfg.stores.filter(s => !s.isOther);
  const countryAvgK = realStores.length ? realStores.reduce((a, s) => a + s.k, 0) / realStores.length : 1;

  const fetchImpl = opts.fetchImpl || fetch;
  const now = opts.now || Date.now();
  const radiusKm = opts.radiusKm || 40;
  const hasGeo = Number.isFinite(opts.lat) && Number.isFinite(opts.lon);

  const ctx = {
    countryCode,
    currency,
    chain,
    countryAvgK,
    fetchImpl,
    timeoutMs: opts.timeoutMs || 7500,
    deadline: Date.now() + (opts.budgetMs || 44000),
    now,
    ua: opts.ua || 'CaddieIntl/3.0 (https://caddie.creatix-studio.fr ; ODbL attribution)',
    base: {
      currency,
      location__osm_address_country_code: countryCode,
      order_by: '-date',
      size: '100',
      date__gte: dayStr(now - SEARCH_DAYS * 864e5),
      duplicate_of__isnull: 'true'
    },
    geo: hasGeo ? { lat: String(opts.lat), lon: String(opts.lon), radius_km: String(radiusKm) } : null
  };

  const obsByIng = {};
  const seenByIng = {};
  Object.keys(opts.catalogue).forEach(id => { obsByIng[id] = []; seenByIng[id] = new Set(); });

  function ingestRawItem(it, forcedNear, targetId) {
    const matchedIds = targetId ? [targetId] : (() => {
      const tags = [
        ...(it.category_tag ? [it.category_tag] : []),
        ...((it.product && it.product.categories_tags) || [])
      ];
      const set = new Set();
      tags.forEach(t => {
        const list = TAG_TO_IDS.get(t);
        if (list) list.forEach(id => set.add(id));
      });
      return [...set];
    })();

    for (const id of matchedIds) {
      const ing = opts.catalogue[id], m = MAP[id];
      if (!ing || !m || seenByIng[id].has(it.id)) continue;
      const packG = m.pack_g || ing.pack;
      const o = extract(it, m, packG, countryCode, currency);
      if (!o) continue;
      seenByIng[id].add(o.id);
      const near = forcedNear || (hasGeo && o.lat != null && o.lon != null && haversineKm(opts.lat, opts.lon, o.lat, o.lon) <= radiusKm);
      o.near = Boolean(near);
      o.chain = Boolean(chain.re && chain.re.test(o.brand));
      obsByIng[id].push(o);
    }
  }

  // PHASE 1: Fast Country + Chain + Produce Category Bulk Sweep (~4-16 requests total, covers all 294 ingredients at once!)
  let countryTotal = 0;
  let totalQueries = 0;
  try {
    totalQueries++;
    const p1 = await opFetch({ ...ctx.base, page: '1' }, ctx);
    countryTotal = p1.total;
    p1.items.forEach(it => ingestRawItem(it, false, null));

    if (countryTotal > 0 && !ctx.rateLimited) {
      const maxSweepPages = Math.min(p1.pages || 1, countryTotal <= 1600 ? 15 : 7);
      const sweepTasks = [];
      for (let pg = 2; pg <= maxSweepPages; pg++) {
        sweepTasks.push(() => {
          totalQueries++;
          return opFetch({ ...ctx.base, page: String(pg) }, ctx)
            .then(r => r.items.forEach(it => ingestRawItem(it, false, null)))
            .catch(() => {});
        });
      }
      if (chain.token && countryTotal > 600) {
        const chainPages = countryTotal > 5000 ? 3 : 2;
        for (let pg = 1; pg <= chainPages; pg++) {
          sweepTasks.push(() => {
            totalQueries++;
            return opFetch({ ...ctx.base, location__osm_name__like: chain.token, page: String(pg) }, ctx)
              .then(r => r.items.forEach(it => ingestRawItem(it, false, null)))
              .catch(() => {});
          });
        }
      }
      if (countryTotal > 1200) {
        for (let pg = 1; pg <= 2; pg++) {
          sweepTasks.push(() => {
            totalQueries++;
            return opFetch({ ...ctx.base, type: 'CATEGORY', page: String(pg) }, ctx)
              .then(r => r.items.forEach(it => ingestRawItem(it, false, null)))
              .catch(() => {});
          });
        }
      }
      let sIdx = 0;
      const sweepWorker = async () => {
        while (sIdx < sweepTasks.length && !ctx.rateLimited && Date.now() < ctx.deadline) {
          await sweepTasks[sIdx++]();
        }
      };
      await Promise.all(Array.from({ length: 4 }, sweepWorker));
    }
  } catch (_) {}

  // Require >=2 observations in very dense countries (>10k records), >=1 verified local observation in smaller countries (<10k)
  const minCountryObs = countryTotal > 10000 ? 2 : 1;

  // PHASE 2: Batched multi-tag overlap queries for missing ingredients in large datasets (>1,500 records) — max 10 requests!
  const debug = { totalQueries };
  if (countryTotal > 1500 && !ctx.rateLimited && Date.now() < ctx.deadline - 2500) {
    const allIds = Object.keys(opts.catalogue).filter(id => MAP[id]);
    const missingIds = [
      ...allIds.filter(id => MAP[id].prio && obsByIng[id].length < minCountryObs),
      ...allIds.filter(id => !MAP[id].prio && obsByIng[id].length === 0)
    ];
    const tagList = [];
    const seenTags = new Set();
    for (const id of missingIds) {
      const m = MAP[id];
      for (const grp of (m.g || [])) {
        for (const tg of grp) {
          if (!seenTags.has(tg)) {
            seenTags.add(tg);
            tagList.push(tg);
          }
        }
        break; // primary group per missing ingredient keeps batches ultra-dense
      }
    }

    const batches = [];
    for (let i = 0; i < tagList.length && batches.length < 10; i += 12) {
      batches.push(tagList.slice(i, i + 12));
    }

    let bIdx = 0;
    const batchWorker = async () => {
      while (bIdx < batches.length && !ctx.rateLimited && Date.now() < ctx.deadline) {
        const batch = batches[bIdx++];
        const tagsParam = { product__categories_tags__overlap: batch.join(','), size: '100' };
        totalQueries++;
        try {
          const r = await opFetch({ ...ctx.base, ...tagsParam }, ctx);
          r.items.forEach(it => ingestRawItem(it, false, null));
        } catch (_) {}
        if (chain.token && countryTotal > 25000 && bIdx <= 4 && !ctx.rateLimited) {
          totalQueries++;
          try {
            const r = await opFetch({ ...ctx.base, ...tagsParam, location__osm_name__like: chain.token }, ctx);
            r.items.forEach(it => ingestRawItem(it, false, null));
          } catch (_) {}
        }
      }
    };
    await Promise.all(Array.from({ length: 3 }, batchWorker));
    debug.totalQueries = totalQueries;
    debug.batches = batches.length;
  }

  const items = {};
  Object.keys(opts.catalogue).forEach(id => {
    const ing = opts.catalogue[id], m = MAP[id];
    if (!ing || !m || !obsByIng[id].length) return;
    const packG = m.pack_g || ing.pack;
    const packFactor = (m.mode === 'can') ? 1 : (m.mode === 'count') ? ing.pack : packG / 1000;
    const refPrice = countryCfg.hasLocalBaseline ? (ing.price * chain.k) : null;
    const chosen = choose(obsByIng[id], chain, packFactor, refPrice, now, countryAvgK, minCountryObs, ing.unit);
    if (chosen && !chosen.rejected) {
      items[id] = chosen;
    }
  });

  const bySrc = {};
  Object.values(items).forEach(x => { bySrc[x.src] = (bySrc[x.src] || 0) + 1; });

  return {
    country: countryCode,
    currency,
    store: storeCfg.id,
    storeName: storeCfg.n,
    geo: hasGeo,
    countryTotalRecords: countryTotal,
    generated: new Date(now).toISOString(),
    items,
    stats: { live: Object.keys(items).length, total: Object.keys(opts.catalogue).length, bySrc },
    source: 'Open Prices (Open Food Facts), licence ODbL',
    debug
  };
}

module.exports = { buildPrices, extract, choose, robust, CHAINS, MAP, AVG_K };
