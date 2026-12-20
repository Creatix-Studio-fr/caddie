'use strict';
/* Prix réels depuis Open Prices (Open Food Facts) : https://prices.openfoodfacts.org
   Données sous licence ODbL : la source doit être citée dans le site (c'est fait dans la liste de courses).
   Principe : pour chaque ingrédient du catalogue, on retrouve des relevés de prix récents (par catégorie de produit),
   on les ramène au prix du paquet du catalogue, puis on garde la médiane la plus proche de l'enseigne et du lieu choisis.
   Un ingrédient sans assez de relevés n'a pas de prix ici : le site garde alors son prix estimé. */

const API = 'https://prices.openfoodfacts.org/api/v1/prices';

/* Enseignes : jeton envoyé à l'API (filtre « contient », sensible à la casse) et motif pour reconnaître le magasin dans la réponse. */
const CHAINS = {
  leclerc: { name: 'E.Leclerc', token: 'Leclerc', re: /leclerc/, k: 1 },
  intermarche: { name: 'Intermarché', token: 'Intermarché', re: /intermarch/, k: 1.04 },
  auchan: { name: 'Auchan', token: 'Auchan', re: /auchan/, k: 1.06 },
  carrefour: { name: 'Carrefour', token: 'Carrefour', re: /carrefour/, k: 1.08 },
  systemeu: { name: 'Système U', token: 'Super U', re: /\b(super u|hyper u|u express|systeme u|marche u)\b/, k: 1.07 },
  lidl: { name: 'Lidl', token: 'Lidl', re: /lidl/, k: 0.94 },
  aldi: { name: 'Aldi', token: 'Aldi', re: /aldi/, k: 0.93 }
};
const AVG_K = Object.values(CHAINS).reduce((a, c) => a + c.k, 0) / Object.keys(CHAINS).length;

/* Catégories Open Food Facts de chaque ingrédient. g = groupes de tags essayés dans l'ordre (du plus précis au plus large).
   mode : 'kg' (prix ramené au kilo ou au litre, défaut), 'can' (prix d'une boîte, taille dans qty), 'count' (prix à la pièce, ex. œufs).
   cat : existe aussi en relevés « sans code-barres » (fruits et légumes en vrac). pack_g : poids du paquet du catalogue quand il est vendu à la pièce.
   item_g : poids d'une pièce, pour convertir un prix « à la pièce » en prix au kilo. */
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
  lait: {"g": [["en:uht-milks"], ["en:milks"]], "prio": true},
  creme: {"g": [["en:creme-fraiche"], ["en:fresh-creams"]], "prio": true},
  beurre: {"g": [["en:butters"], ["en:unsalted-butters"]], "prio": true},
  gruyere: {"g": [["en:grated-cheeses"], ["en:grated-emmental"], ["en:gruyere"]], "prio": true},
  parmesan: {"g": [["en:parmesan"], ["en:parmigiano-reggiano"]], "prio": true},
  mozza: {"g": [["en:mozzarella"]], "mode": "can", "qty": [100, 250], "prio": true},
  chevre: {"g": [["en:goat-cheeses"], ["fr:buches-de-chevre"]], "prio": true},
  brie: {"g": [["en:bries"], ["en:brie"]]},
  feta: {"g": [["en:feta"], ["en:fetas"]], "prio": true},
  patefeuil: {"g": [["en:puff-pastries"], ["fr:pates-feuilletees"]], "mode": "can", "qty": [200, 350], "prio": true},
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
  pommes: {"g": [["en:apples"]], "cat": true},
  bananes: {"g": [["en:bananas"]], "cat": true},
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
  bacon: {"g": [["en:bacon"]]},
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
  emmental: {"g": [["en:grated-emmental"]]},
  burrata: {"g": [["en:burrata"]], "mode": "can", "qty": [100, 250]},
  ricotta: {"g": [["en:ricotta"]]},
  mascarpone: {"g": [["en:mascarpone"]]},
  roquefort: {"g": [["en:roquefort"]]},
  bleu: {"g": [["fr:bleu-d-auvergne"], ["en:blue-cheeses"]]},
  camembert: {"g": [["en:camembert"]]},
  reblochon: {"g": [["en:reblochon"]]},
  raclette: {"g": [["en:raclette"]]},
  cantal: {"g": [["en:cantal"]]},
  cheddar: {"g": [["en:cheddar"]]},
  halloumi: {"g": [["en:halloumi"]]},
  pecorino: {"g": [["en:pecorino"]]},
  fromagefrais: {"g": [["en:cream-cheeses"]]},
  ailfinesherbes: {"g": [["fr:fromages-ail-et-fines-herbes"]]},
  fromageblanc: {"g": [["en:fromages-blancs"]]},
  yaourt: {"g": [["en:plain-yogurts"]]},
  yaourtgrec: {"g": [["en:greek-style-yogurts"]]},
  skyr: {"g": [["en:skyr"]]},
  cremeliquide: {"g": [["en:liquid-creams"]]},
  cremesoja: {"g": [["en:soy-creams"]]},
  laitavoine: {"g": [["en:oat-milks"]]},
  laitamande: {"g": [["en:almond-milks"]]},
  beurresale: {"g": [["en:salted-butters"]]},
  patebrisee: {"g": [["en:shortcrust-pastries"]], "mode": "can", "qty": [200, 350]},
  patesablee: {"g": [["fr:pates-sablees"]], "mode": "can", "qty": [200, 350]},
  patepizza: {"g": [["en:pizza-doughs"]], "mode": "can", "qty": [230, 450]},
  bricks: {"g": [["fr:feuilles-de-brick"]], "mode": "count"},
  blinis: {"g": [["en:blinis"]], "mode": "count"},
  tofu: {"g": [["en:tofu"]]},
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
  painmie: {"g": [["en:sliced-breads"]], "mode": "count"},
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

const MIN_OBS = 3;          // relevés minimum pour un prix « zone » ou « France »
const RECENT_DAYS = 120;    // on préfère les relevés des 4 derniers mois
const SEARCH_DAYS = 365;    // on ne remonte pas plus loin que 1 an
const MAX_QUERIES = 6;      // appels maximum par ingrédient

const plain = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const num = v => (typeof v === 'number' && Number.isFinite(v)) ? v : (v != null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null);
const round2 = x => Math.round(x * 100) / 100;
const median = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const dayStr = ms => new Date(ms).toISOString().slice(0, 10);

/* Poids ou volume d'un produit en g/ml (null si inconnu). */
function grams(product) {
  if (!product) return null;
  const q = num(product.product_quantity);
  if (!q || q <= 0) return null;
  const u = plain(product.product_quantity_unit || 'g');
  const f = { g: 1, ml: 1, kg: 1000, l: 1000, cl: 10, dl: 100, mg: 0.001 }[u];
  return f ? q * f : q;
}

/* Nombre de pièces d'après le texte de quantité (« 12 œufs », « x6 »). */
function countOf(product) {
  const m = String((product && product.quantity) || '').match(/(?:^|\bx\s*)(\d{1,2})(?!\d|\s*(?:g|kg|ml|cl|l)\b)/i);
  const n = m ? Number(m[1]) : null;
  return n && n >= 2 && n <= 30 ? n : null;
}

/* Un relevé Open Prices -> une observation comparable (null si inutilisable). */
function extract(it, m, packG) {
  if (!it || it.currency !== 'EUR') return null;
  const loc = it.location || {};
  if (loc.type === 'ONLINE') return null;
  const cc = String(loc.osm_address_country_code || '').toUpperCase();
  if (cc && cc !== 'FR') return null;
  const paid = num(it.price), regular = num(it.price_without_discount);
  const price = it.price_is_discounted && regular > 0 ? regular : paid; // prix habituel, pas la promo du jour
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
  if (!(v > 0.05)) return null;
  const labels = [...(it.labels_tags || []), ...((product && product.labels_tags) || [])];
  return {
    v, id: it.id, date: String(it.date || '').slice(0, 10), org: labels.includes('en:organic'),
    code: it.product_code || (product && product.code) || null,
    shop: loc.osm_name || loc.osm_brand || '', brand: plain(`${loc.osm_name || ''} ${loc.osm_brand || ''}`),
    city: loc.osm_address_city || ''
  };
}

/* Valeur robuste : médiane après avoir écarté les relevés aberrants. */
function robust(list) {
  const vals = list.map(o => o.v), m = median(vals);
  const keep = list.filter(o => o.v >= m * 0.5 && o.v <= m * 2);
  const use = keep.length >= 2 ? keep : list;
  return { v: median(use.map(o => o.v)), used: use };
}

/* Choisit le meilleur niveau de précision disponible pour un ingrédient. */
function choose(obs, chain, packFactor, refPrice, now) {
  const today = now || Date.now();
  const clean = list => { const nb = list.filter(o => !o.org); return nb.length >= 2 ? nb : list; }; // on évite le bio sauf s'il n'y a que ça
  const recent = list => { const r = list.filter(o => o.date && today - Date.parse(o.date) <= RECENT_DAYS * 864e5); return r.length >= 2 ? r : list; };
  const tiers = [
    ['magasin_local', o => o.chain && o.near, 2, 1],
    ['magasin', o => o.chain, MIN_OBS, 1],
    ['zone', o => o.near, MIN_OBS, chain.k / AVG_K],
    ['france', () => true, MIN_OBS, chain.k / AVG_K]
  ];
  for (const [src, test, min, adj] of tiers) {
    const pool = recent(clean(obs.filter(test)));
    if (pool.length < min) continue;
    const { v, used } = robust(pool);
    const p = round2(v * packFactor * adj);
    if (refPrice && (p < refPrice * 0.35 || p > refPrice * 3)) return { rejected: { src, p } };
    const latest = [...used].sort((a, b) => b.date.localeCompare(a.date))[0];
    const shops = {};
    used.forEach(o => { if (o.shop) shops[o.shop] = (shops[o.shop] || 0) + 1; });
    const shop = Object.keys(shops).sort((a, b) => shops[b] - shops[a])[0] || '';
    return { p, src, n: used.length, d: latest.date, st: src.startsWith('magasin') ? shop : '', code: latest.code, pid: latest.id };
  }
  return null;
}

async function opFetch(params, o) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), o.timeoutMs);
  try {
    const res = await o.fetchImpl(`${API}?${new URLSearchParams(params).toString()}`, {
      headers: { Accept: 'application/json', 'User-Agent': o.ua }, signal: ctrl.signal
    });
    if (!res.ok) throw new Error('http ' + res.status);
    const data = await res.json();
    return Array.isArray(data && data.items) ? data.items : [];
  } finally { clearTimeout(timer); }
}

async function priceOne(id, ing, ctx) {
  const m = MAP[id], dbg = { queries: 0, errors: 0, obs: 0, groups: 0 };
  if (!m) return { dbg };
  const packG = m.pack_g || ing.pack;
  const packFactor = (m.mode === 'can') ? 1 : (m.mode === 'count') ? ing.pack : packG / 1000;
  const obs = [], seen = new Set();
  const run = async (params, near) => {
    if (dbg.queries >= MAX_QUERIES || Date.now() > ctx.deadline) return;
    dbg.queries++;
    let items;
    try { items = await opFetch({ ...ctx.base, ...params }, ctx); } catch (e) { dbg.errors++; return; }
    items.forEach(it => {
      const o = extract(it, m, packG);
      if (!o || seen.has(o.id)) return;
      seen.add(o.id); o.near = near; o.chain = ctx.chain.re.test(o.brand); obs.push(o);
    });
  };
  for (const group of m.g) {
    dbg.groups++;
    const tags = { product__categories_tags__overlap: group.join(',') };
    await run(tags, false);
    if (ctx.geo) await run({ ...tags, ...ctx.geo }, true);
    if (m.cat && group === m.g[0]) {
      await run({ type: 'CATEGORY', category_tag: group[0] }, false);
      if (ctx.geo) await run({ type: 'CATEGORY', category_tag: group[0], ...ctx.geo }, true);
    }
    if (obs.filter(o => o.chain).length < MIN_OBS) await run({ ...tags, location__osm_name__contains: ctx.chain.token }, false);
    if (obs.length >= MIN_OBS) break;
  }
  dbg.obs = obs.length;
  const refPrice = ing.price * ctx.chain.k;
  const res = choose(obs, ctx.chain, packFactor, refPrice, ctx.now);
  if (res && res.rejected) { dbg.rejected = res.rejected; return { dbg }; }
  return { res, dbg };
}

/* Point d'entrée : prix réels pour tous les ingrédients du catalogue. */
async function buildPrices(opts) {
  const chain = CHAINS[opts.store] || CHAINS.leclerc;
  const fetchImpl = opts.fetchImpl || fetch;
  const now = opts.now || Date.now();
  const ctx = {
    chain, fetchImpl, timeoutMs: opts.timeoutMs || 8000, deadline: Date.now() + (opts.budgetMs || 50000), now,
    ua: opts.ua || 'CaddieIA/2.0 (site de courses ; lecture seule)',
    base: { currency: 'EUR', order_by: '-date', size: '80', date__gte: dayStr(now - SEARCH_DAYS * 864e5), duplicate_of__isnull: 'true' },
    geo: opts.lat != null && opts.lon != null ? { lat: String(opts.lat), lon: String(opts.lon), radius_km: String(opts.radiusKm || 40) } : null
  };
  const allIds = Object.keys(opts.catalogue).filter(id => MAP[id]);
  const ids = [...allIds.filter(id => MAP[id].prio), ...allIds.filter(id => !MAP[id].prio)].slice(0, opts.maxItems || 72);
  const items = {}, debug = {};
  let next = 0;
  const worker = async () => {
    while (next < ids.length && Date.now() < ctx.deadline) {
      const id = ids[next++];
      const { res, dbg } = await priceOne(id, opts.catalogue[id], ctx);
      if (res) items[id] = res;
      debug[id] = { ...dbg, found: res ? { src: res.src, p: res.p, n: res.n } : null };
    }
  };
  await Promise.all(Array.from({ length: opts.concurrency || 6 }, worker));
  const bySrc = {};
  Object.values(items).forEach(x => { bySrc[x.src] = (bySrc[x.src] || 0) + 1; });
  return {
    store: opts.store in CHAINS ? opts.store : 'leclerc', storeName: chain.name, geo: !!ctx.geo,
    generated: new Date(now).toISOString(), items,
    stats: { live: Object.keys(items).length, total: Object.keys(opts.catalogue).length, bySrc },
    source: 'Open Prices (Open Food Facts), licence ODbL', debug
  };
}

module.exports = { buildPrices, extract, choose, robust, CHAINS, MAP, AVG_K };
