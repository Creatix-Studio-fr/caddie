# Caddie avec l'IA

Ce dossier contient le site complet et son petit serveur IA.

```
index.html          le site (déjà réglé pour appeler /api/menus)
api/menus.js        le serveur : il appelle Gemini avec ta clé secrète et vérifie les réponses
lib/catalogue.js    la liste des ingrédients que l'IA a le droit d'utiliser
```

## Mise en ligne, pas à pas

### 1. Obtenir une clé Gemini (gratuit)
1. Va sur https://aistudio.google.com et connecte-toi avec ton compte Google.
2. Cherche « Get API key » (obtenir une clé API), crée une clé, copie-la.
3. Garde-la pour toi. Ne la colle jamais dans index.html ni dans un message.

### 2. Mettre les fichiers sur GitHub
1. Crée un compte sur https://github.com si besoin.
2. « New repository » : nom `caddie`, laisse-le en **Private**, puis « Create repository ».
3. Clique « uploading an existing file », glisse tout le contenu du dossier (index.html, api, lib), puis « Commit changes ».
   Vérifie que les dossiers `api` et `lib` sont bien présents.

### 3. Publier avec Vercel (gratuit)
1. Va sur https://vercel.com et connecte-toi avec GitHub.
2. « Add New… » puis « Project », choisis le dépôt `caddie`, « Import ».
3. Ne change aucun réglage de build. Avant de cliquer « Deploy », ouvre « Environment Variables » et ajoute :
   - Name : `GEMINI_API_KEY`
   - Value : ta clé
4. Clique « Deploy ». Au bout d'une minute, Vercel te donne l'adresse de ton site.

### 4. Tester
Ouvre l'adresse, fais le parcours jusqu'à « Composer mes menus ». Les recettes venant de l'IA ont une pastille « IA ».
Si aucune pastille n'apparaît, le site a utilisé ses recettes de secours. Voir « Si ça ne marche pas ».

## Nouveautés
- **Mode Fête (Dîners & soirées)** : choix direct sur l'accueil entre *Semaine* et *Fête* (Entrée + Plat de fête + Dessert pour 2 à 12 convives, paillettes dorées légères désactivables, palette émeraude/or, et **carte du menu de fête téléchargeable/partageable en PNG sans les prix** pour les invités).
- **Budget intelligent (3 paliers)** : catalogue étendu à **294 ingrédients** de supermarché français (fruits & légumes, herbes, boucherie, poissonnerie, fromages & crémerie, épicerie du monde, surgelés, fêtes). En **petit budget**, l'algorithme et l'IA mutualisent les paquets pour éviter le gaspillage ; en **budget large (Gourmet)**, ils visent 80–95 % du budget avec des recettes plus sophistiquées (magret, Saint-Jacques, burrata, dorade, veau, sauces maison…). Le prompt IA pré-filtre automatiquement les exclusions et adapte la liste selon le mode pour rester rapide et gratuit.
- **Photos HD par recette (Unsplash + Pixabay + Pexels, 100 % gratuit)** : `api/photo.js` récupère automatiquement la photo studio HD adaptée à chaque recette (avec cache CDN 7 jours et secours local WebP).
  1. **Unsplash (gratuit, 50 req/h)** : crée une application gratuite sur https://unsplash.com/developers et ajoute `UNSPLASH_ACCESS_KEY` dans **Vercel → Settings → Environment Variables**.
  2. **Pixabay (gratuit, 100 req/min = 6 000/h, inscription ouverte)** : crée un compte gratuit sur https://pixabay.com/api/docs/ et ajoute `PIXABAY_API_KEY` dans Vercel pour un secours massif. *(Optionnel : `PEXELS_API_KEY` reste aussi supportée si tu as déjà une clé.)* Redéploie.
- **Assistant Drive guidé & interactif** : sur la liste de courses, un guide illustré en 3 étapes + checklist interactive ouvre directement la recherche pré-remplie sur Carrefour, Auchan, Intermarché, Courses U ou E.Leclerc Drive et synchronise la progression en direct.
- **Statistiques 100 % gratuites (Umami Cloud)** : suivi sans cookies des vues, étapes du parcours, clics, générations IA vs locales, partages et cartes de menu de fête.
  1. Crée un compte gratuit sur https://cloud.umami.is (100 000 événements/mois gratuits, sans carte bancaire).
  2. Ajoute ton site dans Umami et copie ton `Website ID`.
  3. Dans **Vercel → Settings → Environment Variables**, ajoute `UMAMI_WEBSITE_ID` = ton ID (optionnel : `UMAMI_SCRIPT_URL`), puis redéploie. `/api/config` active le tracking automatiquement.
- **Matériel** : une étape du questionnaire (après « À éviter ») où l'on coche ce que l'on possède : plaques, four, micro-ondes, air fryer, cocotte-minute, robot cuiseur, mijoteuse, cuiseur à riz, mixeur. Les recettes qui demandent un appareil absent sont écartées, et l'IA ne peut utiliser que le matériel coché.
- **Le double de recettes** : l'IA génère 2 fois plus de recettes que de repas demandés (28 maximum). Le site garde les meilleures pour le budget ; les autres sont des « idées de réserve » utilisées par « Autre idée » et « Ajouter une recette ».
- **Détail d'une recette** : toucher une recette du menu ouvre une fiche (préparation, cuisson, temps total, quantités pour le nombre de personnes, matériel, étapes, allergènes).
- **Onglet Recettes** : sur l'écran « Ta liste de courses », l'onglet « Recettes » déplie le détail de toutes les recettes du menu, avec un bouton pour les copier.

## Prix réels avec Open Prices
Le site utilise maintenant les prix réellement relevés par la communauté sur [Open Prices](https://prices.openfoodfacts.org) (Open Food Facts) : prix par magasin, date du relevé, code-barres du produit et photo de preuve.
- **Écran « Où fais-tu tes courses ? »** : un code postal facultatif permet de viser les relevés autour de chez toi. Le code postal est converti en coordonnées (arrondies à 1 km) par le service officiel de géocodage de l'IGN, directement depuis le navigateur.
- **`api/prix.js`** : interroge Open Prices pour chaque ingrédient (catégories dans `lib/openprices.js`, tableau `MAP`), ramène chaque relevé au prix du paquet du catalogue, écarte les valeurs aberrantes, les produits bio et les relevés hors de France, puis garde la médiane la plus précise : même enseigne près de chez toi, même enseigne ailleurs, autres magasins du coin, puis moyenne France. Sans assez de relevés, le site garde son prix estimé.
- **Cache** : la réponse est gardée 6 h par Vercel pour chaque combinaison enseigne + zone, donc le calcul (une centaine d'appels à Open Prices) n'a lieu qu'une fois toutes les quelques heures. Le site charge les prix en arrière-plan dès l'accueil.
- **Gemini** : le site envoie à `/api/menus` les prix réels des paquets. Le serveur les revérifie (nombres plausibles uniquement, jamais de texte venant d'Open Prices) et les met dans le prompt, avec la liste des « bons plans » (au moins 12 % moins chers que d'habitude) et des ingrédients devenus chers, pour que l'IA compose des recettes adaptées au budget. Les prix affichés restent calculés par le site, jamais par l'IA.
- **Transparence** : dans la liste de courses, chaque ligne indique « relevé » (avec la date) ou « estimé », et le panneau « D'où viennent les prix ? » donne le magasin, le nombre de relevés, la date et un lien vers les relevés du produit sur Open Prices. La source et la licence ODbL sont citées.
- **Réglage** : pour voir ce que trouve chaque ingrédient, ouvre `/api/prix?store=leclerc&debug=1` (nombre d'appels, de relevés et niveau de précision par ingrédient). Si un ingrédient reste « estimé », ajuste ses catégories dans `MAP` (lib/openprices.js). Variable facultative `OPEN_PRICES_UA` : texte envoyé comme User-Agent (par exemple le nom de ton site et un contact).

## Comment ça marche
1. Le site envoie tes réponses (dont le matériel) à `/api/menus`.
2. Le serveur donne à Gemini la liste des ingrédients autorisés, ton matériel, tes envies et tes exclusions, et lui demande le double de recettes avec leurs étapes.
3. Il vérifie chaque recette : ingrédients connus, quantités raisonnables, aucun aliment à éviter, matériel possédé, étapes présentes.
   Le régime, les allergènes et les étiquettes sont déduits des ingrédients par le serveur, jamais par l'IA.
4. Le site calcule lui-même les prix. L'IA ne voit pas le budget en euros du panier, seulement un objectif par repas.
5. Si l'IA est lente, en panne ou a atteint sa limite gratuite, le site retombe sur ses recettes intégrées.

## Réglages utiles
- `GEMINI_MODEL` (variable facultative) : modèle principal. Par défaut `gemini-3.5-flash-lite`.
- `GEMINI_FALLBACK_MODEL` (facultative, vide par défaut) : modèle de secours essayé uniquement après 3 échecs temporaires du modèle principal. Ne l'active qu'après avoir vérifié qu'il est disponible pour ton projet et consulté son tarif/quotas. Il peut consommer un quota différent ou être payant.
- `GROQ_API_KEY` (facultative, gratuit) : si définie, sert de secours automatique gratuit (jusqu'à ~1 000 requêtes/jour supplémentaires) lorsque Gemini renvoie `429` (quota atteint) ou `503`. Variable associée facultative : `GROQ_MODEL` (par défaut `llama-3.3-70b-versatile`).
- En cas de 500/503 ou de timeout, le serveur effectue jusqu'à 3 tentatives avec attente progressive. Les erreurs 429 (quota) ne sont pas répétées automatiquement sur Gemini et basculent directement sur Groq si `GROQ_API_KEY` est configurée.
- `api/menus.js` intègre désormais un cache léger en mémoire d'instance (15 min) pour éviter de consommer du quota sur des profils identiques lors d'un pic de trafic (contourné automatiquement par « Recomposer »), et utilise le format structuré `responseMimeType` + `responseJsonSchema` de Gemini v1beta.
- `api/prix.js` arrondit les coordonnées au pas de `0,15°` (≈ 16 km, cohérent avec le rayon de 40 km d'Open Prices) avec un cache CDN de 12 h (`stale-while-revalidate` 48 h) pour protéger l'API Open Prices et économiser le temps CPU Vercel.
- `vercel.json` fixe la durée maximale de la fonction IA à 60 secondes ; vérifie que ton offre Vercel autorise cette durée. Comme l'IA écrit maintenant le double de recettes avec leurs étapes, une génération prend de 10 à 30 secondes. Le serveur arrête de relancer Gemini avant la limite des 60 s, et le site retombe alors sur ses recettes intégrées (qui ont aussi leurs étapes).
- Ajouter un ingrédient : ajoute-le dans la liste `RAW` de `index.html` ET dans `lib/catalogue.js`.
- Après chaque modification d'une variable d'environnement, il faut redéployer.

## Si ça ne marche pas
- Pas de pastille « IA » : dans Vercel, ouvre ton projet puis « Logs » (ou l'onglet « Functions »), refais un parcours et regarde l'erreur.
  - `cle_manquante` : la variable `GEMINI_API_KEY` n'existe pas ou le projet n'a pas été redéployé après l'ajout.
  - `quota` : la limite gratuite de Google est atteinte, réessaie plus tard.
  - `service_indisponible` : Google a renvoyé 503 après les nouvelles tentatives ; consulte les logs Vercel pour le message détaillé. C'est généralement une surcharge temporaire côté Google.
  - `ia_indisponible` : autre erreur Google ou problème réseau ; les logs Vercel affichent maintenant le statut et le message renvoyés par Google. Vérifie aussi la clé et `GEMINI_MODEL`.
- Le lien te demande de te connecter à Vercel : va dans Settings, Deployment Protection, et désactive la protection pour la production.

## Combien de personnes par jour ?
Chaque parcours terminé fait une requête à l'IA, et « Tout recomposer » en fait une de plus.
Google ne publie plus ses limites gratuites. Mesures relevées par des tiers en automne 2026, par projet et sans garantie :
- `gemini-3.5-flash-lite` : environ 15 requêtes par minute et 500 par jour, soit entre 250 et 500 personnes par jour selon qu'elles recomposent ou non.
- `gemini-3.8-flash` : environ 5 par minute et 20 par jour.
Le compteur du jour repart à zéro vers 9 h, heure de Paris. Tes vraies limites sont visibles dans ton compte AI Studio.
Quand la limite est atteinte, personne n'est bloqué : le site utilise ses recettes intégrées pour les visiteurs suivants.

## Sécurité
- La clé reste dans Vercel. Elle n'apparaît dans aucun fichier du site.
- N'importe qui connaissant l'adresse peut appeler `/api/menus` et consommer ta limite gratuite. Le serveur freine les rafales (8 demandes par minute et par adresse), mais pour un vrai lancement il faudra ajouter une protection anti-abus (captcha ou comptes).
- Le serveur n'envoie à Google que des préférences de repas, aucune donnée personnelle.
