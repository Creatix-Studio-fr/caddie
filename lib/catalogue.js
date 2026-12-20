/* Catalogue des ingrédients connus du site (294 ingrédients : éco, quotidien, gourmet et fêtes de Noël).
   Synchronisé avec la liste RAW de index.html et MAP de lib/openprices.js.
   d = viande/poisson, c = allergènes, t = étiquettes, tier = 'eco' | 'std' | 'gourmet' | 'noel'. */
'use strict';
module.exports={INGREDIENTS:{
 "pates": {
  "name": "Pâtes",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 0.95,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "riz": {
  "name": "Riz long",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 1000,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "pdt": {
  "name": "Pommes de terre",
  "rayon": "legumes",
  "unit": "g",
  "pack": 2500,
  "price": 3.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "lentilles": {
  "name": "Lentilles vertes",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "lentcorail": {
  "name": "Lentilles corail",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.85,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "semoule": {
  "name": "Semoule",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.25,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "polenta": {
  "name": "Polenta",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.35,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "poischiches": {
  "name": "Pois chiches",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 0.95,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "harirouges": {
  "name": "Haricots rouges",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 0.9,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "hariblancs": {
  "name": "Haricots blancs",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 0.95,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "mais": {
  "name": "Maïs",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 0.85,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "tomconc": {
  "name": "Tomates concassées",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 0.85,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "passata": {
  "name": "Coulis de tomate",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.0,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "laitcoco": {
  "name": "Lait de coco",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 400,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "pesto": {
  "name": "Pesto",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 190,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "curry": {
  "name": "Curry en poudre",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 40,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "thon": {
  "name": "Thon au naturel",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.6,
  "noun": "boîte",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "sardines": {
  "name": "Sardines à l’huile",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.35,
  "noun": "boîte",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "tortilla": {
  "name": "Tortillas de blé",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 8,
  "price": 1.95,
  "noun": "tortilla",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "std"
 },
 "noix": {
  "name": "Cerneaux de noix",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 3.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "chataignes": {
  "name": "Marrons cuits",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 2.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "chocolat": {
  "name": "Chocolat noir pâtissier",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 2.35,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "painepices": {
  "name": "Pain d’épices",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 300,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "noel"
 },
 "miel": {
  "name": "Miel liquide",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 250,
  "price": 3.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "vinblanc": {
  "name": "Vin blanc de cuisine",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 750,
  "price": 3.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "poulet": {
  "name": "Filets de poulet",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 4.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "poulet"
  ],
  "tier": "std"
 },
 "cuisses": {
  "name": "Cuisses de poulet",
  "rayon": "viande",
  "unit": "g",
  "pack": 1000,
  "price": 5.5,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "poulet"
  ],
  "tier": "eco"
 },
 "steak": {
  "name": "Steak haché",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 5.2,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf"
  ],
  "tier": "std"
 },
 "bavette": {
  "name": "Bavette de bœuf",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 7.5,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf"
  ],
  "tier": "gourmet"
 },
 "magret": {
  "name": "Magret de canard",
  "rayon": "viande",
  "unit": "g",
  "pack": 350,
  "price": 8.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "saucisses": {
  "name": "Saucisses de Toulouse",
  "rayon": "viande",
  "unit": "g",
  "pack": 400,
  "price": 3.6,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "lardons": {
  "name": "Lardons fumés",
  "rayon": "viande",
  "unit": "g",
  "pack": 200,
  "price": 1.99,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "eco"
 },
 "jambon": {
  "name": "Jambon blanc",
  "rayon": "viande",
  "unit": "g",
  "pack": 160,
  "price": 2.4,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "saumon": {
  "name": "Pavés de saumon",
  "rayon": "viande",
  "unit": "g",
  "pack": 250,
  "price": 4.9,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "saumonfume": {
  "name": "Saumon fumé",
  "rayon": "viande",
  "unit": "g",
  "pack": 140,
  "price": 5.2,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "crevettes": {
  "name": "Crevettes décortiquées",
  "rayon": "viande",
  "unit": "g",
  "pack": 200,
  "price": 4.6,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "stjacques": {
  "name": "Noix de Saint-Jacques",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 250,
  "price": 9.5,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "cabillaud": {
  "name": "Filets de cabillaud",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 400,
  "price": 4.5,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "epinards": {
  "name": "Épinards surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 750,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "hverts": {
  "name": "Haricots verts surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 1000,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "oeufs": {
  "name": "Œufs",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 12,
  "price": 3.1,
  "noun": "œuf",
  "d": null,
  "c": [
   "oeuf"
  ],
  "t": [
   "oeufs"
  ],
  "tier": "eco"
 },
 "lait": {
  "name": "Lait",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 1000,
  "price": 1.15,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "eco"
 },
 "creme": {
  "name": "Crème fraîche",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 200,
  "price": 1.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "beurre": {
  "name": "Beurre doux",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 250,
  "price": 2.45,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "gruyere": {
  "name": "Gruyère râpé",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "parmesan": {
  "name": "Parmesan râpé",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 2.9,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "mozza": {
  "name": "Mozzarella",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.35,
  "noun": "boule",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "chevre": {
  "name": "Bûche de chèvre",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 180,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "brie": {
  "name": "Brie",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "noel"
 },
 "feta": {
  "name": "Feta",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "patefeuil": {
  "name": "Pâte feuilletée",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.35,
  "noun": "rouleau",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "noel"
 },
 "oignons": {
  "name": "Oignons",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 1.7,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "ail": {
  "name": "Ail",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 10,
  "price": 0.45,
  "noun": "gousse",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "carottes": {
  "name": "Carottes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 1.3,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "chou": {
  "name": "Chou blanc",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.5,
  "noun": "chou",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "patatedouce": {
  "name": "Patate douce",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "avocat": {
  "name": "Avocat",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 2,
  "price": 2.9,
  "noun": "avocat",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "poires": {
  "name": "Poires",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "courgettes": {
  "name": "Courgettes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 1.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "tomates": {
  "name": "Tomates",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 1.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "poivrons": {
  "name": "Poivrons",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 3,
  "price": 2.6,
  "noun": "poivron",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "champis": {
  "name": "Champignons de Paris",
  "rayon": "legumes",
  "unit": "g",
  "pack": 250,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "brocoli": {
  "name": "Brocoli",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.6,
  "noun": "brocoli",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "salade": {
  "name": "Salade verte",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.1,
  "noun": "salade",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "poireaux": {
  "name": "Poireaux",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "aubergine": {
  "name": "Aubergine",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.35,
  "noun": "aubergine",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "choufleur": {
  "name": "Chou-fleur",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 2.3,
  "noun": "chou-fleur",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "chourouge": {
  "name": "Chou rouge",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.8,
  "noun": "chou rouge",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "chouchinois": {
  "name": "Chou chinois",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.9,
  "noun": "chou chinois",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "choubruxelles": {
  "name": "Choux de Bruxelles",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "endives": {
  "name": "Endives",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 1.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "celeribranche": {
  "name": "Céleri branche",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.7,
  "noun": "céleri",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "celerirave": {
  "name": "Céleri-rave",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 2.2,
  "noun": "céleri-rave",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "fenouil": {
  "name": "Fenouil",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.4,
  "noun": "fenouil",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "navet": {
  "name": "Navets",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 1.45,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "panais": {
  "name": "Panais",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "topinambour": {
  "name": "Topinambours",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "potimarron": {
  "name": "Potimarron",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "butternut": {
  "name": "Courge butternut",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "concombre": {
  "name": "Concombre",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.15,
  "noun": "concombre",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "radis": {
  "name": "Radis roses",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.5,
  "noun": "botte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "betterave": {
  "name": "Betteraves cuites",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "oignonrouge": {
  "name": "Oignons rouges",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "echalote": {
  "name": "Échalotes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 250,
  "price": 1.75,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "cebette": {
  "name": "Oignons nouveaux",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.4,
  "noun": "botte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "tomcerise": {
  "name": "Tomates cerises",
  "rayon": "legumes",
  "unit": "g",
  "pack": 250,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "poivronrouge": {
  "name": "Poivron rouge",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.15,
  "noun": "poivron",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "poivronjaune": {
  "name": "Poivron jaune",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.2,
  "noun": "poivron",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "epinardsfrais": {
  "name": "Pousses d’épinards",
  "rayon": "legumes",
  "unit": "g",
  "pack": 200,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "roquette": {
  "name": "Roquette",
  "rayon": "legumes",
  "unit": "g",
  "pack": 125,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "mache": {
  "name": "Mâche",
  "rayon": "legumes",
  "unit": "g",
  "pack": 150,
  "price": 1.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "iceberg": {
  "name": "Salade iceberg",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.25,
  "noun": "salade",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "hvertsfrais": {
  "name": "Haricots verts frais",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "asperges": {
  "name": "Asperges vertes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 4.5,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "pleurotes": {
  "name": "Pleurotes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 200,
  "price": 2.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "shiitake": {
  "name": "Champignons shiitake",
  "rayon": "legumes",
  "unit": "g",
  "pack": 150,
  "price": 3.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "blettes": {
  "name": "Blettes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "pdtgrenaille": {
  "name": "Pommes de terre grenaille",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "citron": {
  "name": "Citron jaune",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 2,
  "price": 1.2,
  "noun": "citron",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "citronvert": {
  "name": "Citron vert",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 2,
  "price": 1.3,
  "noun": "citron vert",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "orange": {
  "name": "Oranges",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "pommes": {
  "name": "Pommes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "bananes": {
  "name": "Bananes",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "mangue": {
  "name": "Mangue",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 2.3,
  "noun": "mangue",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "ananas": {
  "name": "Ananas",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 2.9,
  "noun": "ananas",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "fraises": {
  "name": "Fraises",
  "rayon": "legumes",
  "unit": "g",
  "pack": 250,
  "price": 3.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "framboises": {
  "name": "Framboises",
  "rayon": "legumes",
  "unit": "g",
  "pack": 125,
  "price": 2.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "myrtilles": {
  "name": "Myrtilles",
  "rayon": "legumes",
  "unit": "g",
  "pack": 125,
  "price": 2.7,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "raisin": {
  "name": "Raisin blanc",
  "rayon": "legumes",
  "unit": "g",
  "pack": 500,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "figues": {
  "name": "Figues fraîches",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 4,
  "price": 3.4,
  "noun": "figue",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "clementine": {
  "name": "Clémentines",
  "rayon": "legumes",
  "unit": "g",
  "pack": 1000,
  "price": 2.5,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "kiwi": {
  "name": "Kiwis",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 4,
  "price": 2.4,
  "noun": "kiwi",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "grenade": {
  "name": "Grenade",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 2.2,
  "noun": "grenade",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "persil": {
  "name": "Persil frais",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.1,
  "noun": "botte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "coriandre": {
  "name": "Coriandre fraîche",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.25,
  "noun": "botte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "basilic": {
  "name": "Basilic frais",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.6,
  "noun": "bouquet",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "ciboulette": {
  "name": "Ciboulette fraîche",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.2,
  "noun": "botte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "menthe": {
  "name": "Menthe fraîche",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.3,
  "noun": "botte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "thym": {
  "name": "Thym frais",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.4,
  "noun": "bouquet",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "romarin": {
  "name": "Romarin frais",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.4,
  "noun": "bouquet",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "gingembre": {
  "name": "Gingembre frais",
  "rayon": "legumes",
  "unit": "g",
  "pack": 100,
  "price": 1.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "pimentfrais": {
  "name": "Piment frais",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 2,
  "price": 1.2,
  "noun": "piment",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "radisnoir": {
  "name": "Radis noir",
  "rayon": "legumes",
  "unit": "pc",
  "pack": 1,
  "price": 1.8,
  "noun": "radis noir",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "poussesoja": {
  "name": "Pousses de soja",
  "rayon": "legumes",
  "unit": "g",
  "pack": 200,
  "price": 1.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "dinde": {
  "name": "Escalopes de dinde",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 5.2,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "aiguillettes": {
  "name": "Aiguillettes de poulet",
  "rayon": "viande",
  "unit": "g",
  "pack": 400,
  "price": 4.7,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "poulet"
  ],
  "tier": "std"
 },
 "pilons": {
  "name": "Pilons de poulet",
  "rayon": "viande",
  "unit": "g",
  "pack": 800,
  "price": 4.2,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "poulet"
  ],
  "tier": "eco"
 },
 "pouletentier": {
  "name": "Poulet fermier entier",
  "rayon": "viande",
  "unit": "g",
  "pack": 1400,
  "price": 9.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "poulet"
  ],
  "tier": "std"
 },
 "cuissecanard": {
  "name": "Cuisses de canard confites",
  "rayon": "viande",
  "unit": "g",
  "pack": 700,
  "price": 8.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "pintade": {
  "name": "Suprêmes de pintade",
  "rayon": "viande",
  "unit": "g",
  "pack": 400,
  "price": 8.5,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "chapondinde": {
  "name": "Rôti de dinde festif",
  "rayon": "viande",
  "unit": "g",
  "pack": 800,
  "price": 11.5,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "boeufmijoter": {
  "name": "Bœuf à mijoter (bourguignon)",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 6.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf"
  ],
  "tier": "std"
 },
 "entrecote": {
  "name": "Entrecôte de bœuf",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 8.8,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf"
  ],
  "tier": "gourmet"
 },
 "rumsteck": {
  "name": "Pavé de rumsteck",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 7.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf"
  ],
  "tier": "gourmet"
 },
 "rotiboeuf": {
  "name": "Rôti de bœuf",
  "rayon": "viande",
  "unit": "g",
  "pack": 700,
  "price": 13.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf"
  ],
  "tier": "gourmet"
 },
 "escalopeveau": {
  "name": "Escalopes de veau",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 7.8,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "blanquette": {
  "name": "Veau pour blanquette",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 7.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "paupiette": {
  "name": "Paupiettes de veau",
  "rayon": "viande",
  "unit": "pc",
  "pack": 2,
  "price": 5.4,
  "noun": "paupiette",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "coteagneau": {
  "name": "Côtelettes d’agneau",
  "rayon": "viande",
  "unit": "g",
  "pack": 350,
  "price": 8.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "sourisagneau": {
  "name": "Souris d’agneau",
  "rayon": "viande",
  "unit": "g",
  "pack": 600,
  "price": 12.5,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "merguez": {
  "name": "Merguez",
  "rayon": "viande",
  "unit": "g",
  "pack": 330,
  "price": 3.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "boeuf",
   "epice"
  ],
  "tier": "std"
 },
 "filetmignon": {
  "name": "Filet mignon de porc",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 6.8,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "coteporc": {
  "name": "Côtes de porc",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 4.1,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "eco"
 },
 "echineporc": {
  "name": "Échine de porc",
  "rayon": "viande",
  "unit": "g",
  "pack": 500,
  "price": 4.2,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "eco"
 },
 "rotiporc": {
  "name": "Rôti de porc",
  "rayon": "viande",
  "unit": "g",
  "pack": 800,
  "price": 6.5,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "poitrinefumee": {
  "name": "Poitrine fumée en tranches",
  "rayon": "viande",
  "unit": "g",
  "pack": 200,
  "price": 2.6,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "bacon": {
  "name": "Bacon en tranches",
  "rayon": "viande",
  "unit": "g",
  "pack": 150,
  "price": 2.3,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "jamboncru": {
  "name": "Jambon cru",
  "rayon": "viande",
  "unit": "g",
  "pack": 100,
  "price": 2.95,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "chorizo": {
  "name": "Chorizo",
  "rayon": "viande",
  "unit": "g",
  "pack": 225,
  "price": 2.75,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "chipolatas": {
  "name": "Chipolatas",
  "rayon": "viande",
  "unit": "g",
  "pack": 330,
  "price": 3.4,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "saucissefumee": {
  "name": "Saucisse fumée (Morteau)",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 3.9,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "std"
 },
 "boudinblanc": {
  "name": "Boudin blanc",
  "rayon": "viande",
  "unit": "g",
  "pack": 375,
  "price": 4.2,
  "noun": "",
  "d": "viande",
  "c": [
   "porc",
   "lactose"
  ],
  "t": [],
  "tier": "noel"
 },
 "boudinnoir": {
  "name": "Boudin noir",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 3.2,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "eco"
 },
 "pancetta": {
  "name": "Pancetta",
  "rayon": "viande",
  "unit": "g",
  "pack": 100,
  "price": 2.8,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "foiegras": {
  "name": "Bloc de foie gras",
  "rayon": "viande",
  "unit": "g",
  "pack": 150,
  "price": 12.9,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "truite": {
  "name": "Pavés de truite fraîche",
  "rayon": "viande",
  "unit": "g",
  "pack": 260,
  "price": 4.6,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "truitefumee": {
  "name": "Truite fumée",
  "rayon": "viande",
  "unit": "g",
  "pack": 140,
  "price": 3.9,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "dorade": {
  "name": "Filets de dorade",
  "rayon": "viande",
  "unit": "g",
  "pack": 250,
  "price": 5.9,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "bar": {
  "name": "Filets de bar",
  "rayon": "viande",
  "unit": "g",
  "pack": 250,
  "price": 6.5,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "lieunoir": {
  "name": "Filets de lieu noir",
  "rayon": "viande",
  "unit": "g",
  "pack": 400,
  "price": 3.9,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "maquereaufrais": {
  "name": "Filets de maquereau frais",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 3.8,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "thonfrais": {
  "name": "Steak de thon frais",
  "rayon": "viande",
  "unit": "g",
  "pack": 250,
  "price": 6.4,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "moules": {
  "name": "Moules fraîches",
  "rayon": "viande",
  "unit": "g",
  "pack": 1000,
  "price": 4.5,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "calamars": {
  "name": "Anneaux de calamars",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 4.8,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "gambas": {
  "name": "Gambas crues",
  "rayon": "viande",
  "unit": "g",
  "pack": 300,
  "price": 7.5,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "crabe": {
  "name": "Chair de crabe",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 3.6,
  "noun": "boîte",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "surimi": {
  "name": "Bâtonnets de surimi",
  "rayon": "viande",
  "unit": "g",
  "pack": 200,
  "price": 1.75,
  "noun": "",
  "d": "poisson",
  "c": [
   "gluten",
   "oeuf"
  ],
  "t": [],
  "tier": "eco"
 },
 "oeufstruite": {
  "name": "Œufs de truite",
  "rayon": "viande",
  "unit": "g",
  "pack": 50,
  "price": 4.9,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "huitres": {
  "name": "Huîtres creuses (×12)",
  "rayon": "viande",
  "unit": "pc",
  "pack": 12,
  "price": 9.9,
  "noun": "huître",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "rillettes": {
  "name": "Rillettes de porc",
  "rayon": "viande",
  "unit": "g",
  "pack": 220,
  "price": 2.6,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "eco"
 },
 "viandehacheeporc": {
  "name": "Chair à saucisse",
  "rayon": "viande",
  "unit": "g",
  "pack": 400,
  "price": 3.6,
  "noun": "",
  "d": "viande",
  "c": [
   "porc"
  ],
  "t": [],
  "tier": "eco"
 },
 "pouletfume": {
  "name": "Blanc de poulet tranché",
  "rayon": "viande",
  "unit": "g",
  "pack": 160,
  "price": 2.5,
  "noun": "",
  "d": "viande",
  "c": [],
  "t": [
   "poulet"
  ],
  "tier": "std"
 },
 "comte": {
  "name": "Comté affiné",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 3.4,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "emmental": {
  "name": "Emmental râpé",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "eco"
 },
 "burrata": {
  "name": "Burrata",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 1,
  "price": 2.6,
  "noun": "burrata",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "ricotta": {
  "name": "Ricotta",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 250,
  "price": 1.75,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "mascarpone": {
  "name": "Mascarpone",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 250,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "roquefort": {
  "name": "Roquefort",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "bleu": {
  "name": "Bleu d’Auvergne",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "camembert": {
  "name": "Camembert",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 250,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "reblochon": {
  "name": "Reblochon",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 450,
  "price": 5.9,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "raclette": {
  "name": "Fromage à raclette",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 400,
  "price": 4.6,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "cantal": {
  "name": "Cantal",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "cheddar": {
  "name": "Cheddar râpé",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "halloumi": {
  "name": "Halloumi",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 225,
  "price": 3.4,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "pecorino": {
  "name": "Pecorino",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 3.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "fromagefrais": {
  "name": "Fromage frais à tartiner",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "ailfinesherbes": {
  "name": "Fromage ail et fines herbes",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "fromageblanc": {
  "name": "Fromage blanc",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 500,
  "price": 1.55,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "eco"
 },
 "yaourt": {
  "name": "Yaourt nature",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 500,
  "price": 1.35,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "eco"
 },
 "yaourtgrec": {
  "name": "Yaourt à la grecque",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 450,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "skyr": {
  "name": "Skyr nature",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 450,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "cremeliquide": {
  "name": "Crème liquide entière",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 200,
  "price": 1.25,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "cremesoja": {
  "name": "Crème soja cuisine",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 200,
  "price": 1.35,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "laitavoine": {
  "name": "Boisson avoine",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 1000,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "laitamande": {
  "name": "Boisson amande",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 1000,
  "price": 1.75,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "beurresale": {
  "name": "Beurre demi-sel",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 250,
  "price": 2.5,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "patebrisee": {
  "name": "Pâte brisée",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.25,
  "noun": "rouleau",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "patesablee": {
  "name": "Pâte sablée",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.35,
  "noun": "rouleau",
  "d": null,
  "c": [
   "gluten",
   "oeuf"
  ],
  "t": [],
  "tier": "std"
 },
 "patepizza": {
  "name": "Pâte à pizza",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.3,
  "noun": "rouleau",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "bricks": {
  "name": "Feuilles de brick",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 10,
  "price": 1.65,
  "noun": "feuille",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "blinis": {
  "name": "Blinis",
  "rayon": "cremerie",
  "unit": "pc",
  "pack": 16,
  "price": 2.1,
  "noun": "blini",
  "d": null,
  "c": [
   "gluten",
   "lactose",
   "oeuf"
  ],
  "t": [],
  "tier": "noel"
 },
 "tofu": {
  "name": "Tofu nature",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 250,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "tofufume": {
  "name": "Tofu fumé",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.45,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "tempeh": {
  "name": "Tempeh",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "gorgonzola": {
  "name": "Gorgonzola",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 150,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "saintnectaire": {
  "name": "Saint-Nectaire",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 220,
  "price": 3.6,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "gourmet"
 },
 "cremeanglaise": {
  "name": "Crème anglaise",
  "rayon": "cremerie",
  "unit": "ml",
  "pack": 500,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [
   "lactose",
   "oeuf"
  ],
  "t": [],
  "tier": "noel"
 },
 "tagliatelles": {
  "name": "Tagliatelles",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.45,
  "noun": "",
  "d": null,
  "c": [
   "gluten",
   "oeuf"
  ],
  "t": [],
  "tier": "std"
 },
 "gnocchis": {
  "name": "Gnocchis à poêler",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.75,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "lasagnes": {
  "name": "Feuilles de lasagnes",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "nouillesriz": {
  "name": "Nouilles de riz",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 250,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "udon": {
  "name": "Nouilles udon",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 400,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "std"
 },
 "ramen": {
  "name": "Nouilles chinoises",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 250,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "rizbasmati": {
  "name": "Riz basmati",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 1000,
  "price": 2.7,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "rizarborio": {
  "name": "Riz à risotto (Arborio)",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "rizcomplet": {
  "name": "Riz complet",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 1000,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "quinoa": {
  "name": "Quinoa",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 2.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "boulgour": {
  "name": "Boulgour",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.75,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "ble": {
  "name": "Blé tendre (type Ebly)",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.85,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "floconsavoine": {
  "name": "Flocons d’avoine",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.25,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "painmie": {
  "name": "Pain de mie",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 14,
  "price": 1.35,
  "noun": "tranche",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "painburger": {
  "name": "Pains à burger",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 4,
  "price": 1.85,
  "noun": "pain",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "std"
 },
 "baguette": {
  "name": "Baguette",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.15,
  "noun": "baguette",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "painpita": {
  "name": "Pains pita",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 6,
  "price": 1.95,
  "noun": "pita",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "std"
 },
 "naan": {
  "name": "Pains naan",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 2,
  "price": 1.9,
  "noun": "naan",
  "d": null,
  "c": [
   "gluten",
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "chapelure": {
  "name": "Chapelure / Panko",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 1.45,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "eco"
 },
 "lentbeluga": {
  "name": "Lentilles beluga",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 400,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "gourmet"
 },
 "flageolets": {
  "name": "Flageolets",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.05,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "poiscasses": {
  "name": "Pois cassés",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "eco"
 },
 "houmous": {
  "name": "Houmous",
  "rayon": "cremerie",
  "unit": "g",
  "pack": 200,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "std"
 },
 "olivesnoires": {
  "name": "Olives noires dénoyautées",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 1.5,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "olivesvertes": {
  "name": "Olives vertes dénoyautées",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 1.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "capres": {
  "name": "Câpres",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 100,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "cornichons": {
  "name": "Cornichons",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "tomsechees": {
  "name": "Tomates séchées à l’huile",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 190,
  "price": 2.5,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "concentretom": {
  "name": "Concentré de tomate",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 140,
  "price": 0.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "pestorosso": {
  "name": "Pesto rosso",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 190,
  "price": 2.05,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "tapenade": {
  "name": "Tapenade noire",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 100,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "artichauts": {
  "name": "Cœurs d’artichauts",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 2.2,
  "noun": "boîte",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "cepessecs": {
  "name": "Cèpes séchés",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 40,
  "price": 4.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "maquereauxboite": {
  "name": "Filets de maquereaux (boîte)",
  "rayon": "epicerie",
  "unit": "pc",
  "pack": 1,
  "price": 1.7,
  "noun": "boîte",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "anchois": {
  "name": "Filets d’anchois",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 50,
  "price": 2.1,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "saucesoja": {
  "name": "Sauce soja",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 250,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "std"
 },
 "teriyaki": {
  "name": "Sauce teriyaki",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 250,
  "price": 2.7,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "std"
 },
 "nuocmam": {
  "name": "Sauce nuoc-mâm",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 200,
  "price": 2.3,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "std"
 },
 "sriracha": {
  "name": "Sauce sriracha",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 200,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "harissa": {
  "name": "Harissa",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 140,
  "price": 1.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "eco"
 },
 "curryrouge": {
  "name": "Pâte de curry rouge",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 100,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "curryvert": {
  "name": "Pâte de curry vert",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 100,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "epice"
  ],
  "tier": "std"
 },
 "miso": {
  "name": "Pâte miso",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 3.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "tahini": {
  "name": "Tahini (purée de sésame)",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 3.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "beurrecacahuete": {
  "name": "Beurre de cacahuète",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 350,
  "price": 2.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "balsamique": {
  "name": "Vinaigre balsamique",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 250,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "moutardeanc": {
  "name": "Moutarde à l’ancienne",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "cremecoco": {
  "name": "Crème de coco",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 200,
  "price": 1.45,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "vinrouge": {
  "name": "Vin rouge de cuisine",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 750,
  "price": 3.5,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "cidre": {
  "name": "Cidre brut",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 750,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "amandes": {
  "name": "Amandes effilées",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 125,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "noisettes": {
  "name": "Noisettes décortiquées",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 2.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "pistaches": {
  "name": "Pistaches décortiquées",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 100,
  "price": 3.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "pignons": {
  "name": "Pignons de pin",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 80,
  "price": 3.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "cajou": {
  "name": "Noix de cajou",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "sesame": {
  "name": "Graines de sésame",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 1.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "graines_courge": {
  "name": "Graines de courge",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "raisinssecs": {
  "name": "Raisins secs",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 250,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "cranberries": {
  "name": "Cranberries séchées",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 150,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "cocorapee": {
  "name": "Noix de coco râpée",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 125,
  "price": 1.25,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "chocolatlait": {
  "name": "Chocolat au lait pâtissier",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "std"
 },
 "chocolatblanc": {
  "name": "Chocolat blanc pâtissier",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 180,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [
   "lactose"
  ],
  "t": [],
  "tier": "noel"
 },
 "cacao": {
  "name": "Cacao en poudre non sucré",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 250,
  "price": 2.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "compote": {
  "name": "Compote de pommes",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 700,
  "price": 1.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "confitoignon": {
  "name": "Confit d’oignons",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 120,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "confitfigue": {
  "name": "Confit de figues",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 120,
  "price": 2.7,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "crememarrons": {
  "name": "Crème de marrons",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 500,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "sirop_erable": {
  "name": "Sirop d’érable",
  "rayon": "epicerie",
  "unit": "ml",
  "pack": 250,
  "price": 4.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "speculoos": {
  "name": "Biscuits spéculoos",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 250,
  "price": 1.65,
  "noun": "",
  "d": null,
  "c": [
   "gluten"
  ],
  "t": [],
  "tier": "noel"
 },
 "boudoirs": {
  "name": "Biscuits à la cuillère",
  "rayon": "epicerie",
  "unit": "g",
  "pack": 200,
  "price": 1.6,
  "noun": "",
  "d": null,
  "c": [
   "gluten",
   "oeuf"
  ],
  "t": [],
  "tier": "std"
 },
 "petitspois": {
  "name": "Petits pois surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 1000,
  "price": 2.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "brocolisurg": {
  "name": "Brocolis surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 1000,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "choufleursurg": {
  "name": "Chou-fleur surgelé",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 1000,
  "price": 2.3,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "poeleeleg": {
  "name": "Poêlée de légumes surgelée",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 750,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "edamame": {
  "name": "Fèves edamame surgelées",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 400,
  "price": 2.95,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "std"
 },
 "feves": {
  "name": "Fèves pelées surgelées",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 400,
  "price": 2.6,
  "noun": "",
  "d": null,
  "c": [],
  "t": [
   "legumineuses"
  ],
  "tier": "std"
 },
 "champiforest": {
  "name": "Champignons forestiers surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 450,
  "price": 3.8,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "pommesnoisettes": {
  "name": "Pommes noisettes surgelées",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 750,
  "price": 2.1,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "frites": {
  "name": "Frites au four surgelées",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 1000,
  "price": 2.15,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "fruitsrouges": {
  "name": "Fruits rouges surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 450,
  "price": 3.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "manguesurg": {
  "name": "Mangue en dés surgelée",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 450,
  "price": 3.2,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "std"
 },
 "colinsurg": {
  "name": "Filets de colin surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 400,
  "price": 3.6,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "crevettessurg": {
  "name": "Crevettes crues surgelées",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 300,
  "price": 5.2,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 },
 "ratatouillesurg": {
  "name": "Ratatouille cuisinée surgelée",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 750,
  "price": 2.4,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "eco"
 },
 "pdtpersillade": {
  "name": "Pommes de terre sarladaises surgelées",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 600,
  "price": 2.9,
  "noun": "",
  "d": null,
  "c": [],
  "t": [],
  "tier": "noel"
 },
 "calamarssurg": {
  "name": "Calamars surgelés",
  "rayon": "surgeles",
  "unit": "g",
  "pack": 400,
  "price": 4.5,
  "noun": "",
  "d": "poisson",
  "c": [],
  "t": [],
  "tier": "gourmet"
 }
}};
