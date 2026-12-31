# Caddie International — Menus & listes de courses au budget

Application web internationale (page unique ultra-rapide + fonctions serverless Vercel) permettant de composer des menus de la semaine ou des repas de fête adaptés au **budget**, au **pays**, à la **langue**, à la **devise**, au **supermarché**, au **matériel de cuisine** et aux **prix alimentaires locaux réels** de chaque utilisateur — **100 % gratuite et sans compte**.

- **Production :** https://caddie.creatix-studio.fr/
- **Dépôt GitHub :** https://github.com/Creatix-Studio-fr/caddie

---

## Architecture du projet

```
index.html                     Interface complète V4 (SPA légère, mobile-first avec tab-bar fixe, thème forêt sombre & clair, RTL arabe)
styles/caddie-v4.css           Système de design V4 fidèle aux maquettes officielles (Desktop, Tablette & Mobile + safe-area)
lib/app_v4.js                  Navigation Desktop/Mobile, carrousel empilé tactile, fiches recettes 3 zones, favoris locaux & photos communautaires
lib/recipe_sig.js              Identification culinaire stable des recettes (indépendante de la langue) & correspondance stricte anti-faux-positifs
lib/image_sanitize.js          Validation binaire des images & suppression serveur des métadonnées EXIF, GPS, XMP et commentaires
lib/countries.js               Configuration centralisée : 7 langues, 13 pays, 7 devises, enseignes, Drive & fuseaux horaires
lib/catalogue.js               Catalogue de référence des 294 ingrédients (unités, rayons, allergènes, paliers)
lib/openprices.js              Connecteur Open Prices (Open Food Facts, ODbL) isolé par pays, devise, enseigne & zone
lib/providers/public_stats.js  Connecteurs statistiques publics officiels (WFP/HDX Algérie, StatCan, US BLS, UK ONS, CSO Ireland)
lib/providers/kroger.js        Connecteur optionnel Kroger Public API (prix par magasin aux États-Unis)
i18n/ui.js                     Traductions centralisées de l'interface & des 40 unités en 7 langues
i18n/ui_v4.js                  Traductions complètes en 7 langues des nouveautés V4 (navigation, fiches recettes, photos communautaires, modération)
i18n/ingredients.js            Traductions complètes des 294 ingrédients en 7 langues
i18n/recipes.js                Traductions complètes des 62 recettes intégrées (titres, étapes, astuces)
api/community.js               API sécurisée des photos communautaires (stockage privé en attente, retrait sans compte par code, modération protégée)
api/prix.js                    Moteur intelligent de tarification à 6 niveaux de priorité + statistiques de couverture
api/geo.js                     Géocodage international (codes postaux, wilayas DZ & villes des 13 pays, pas de 0,15°)
api/menus.js                   Génération IA multilingue & locale (Gemini -> secours Groq/xAI) avec validation stricte
api/photo.js                   Illustrations culinaires HD (Unsplash / Pixabay / Pexels + 51 photos WebP locales)
api/config.js                  Analytics sans cookies (Umami Cloud) + détection automatique du pays par IP Edge Vercel
supabase/community_photos.sql  Schéma SQL gratuit Supabase (table RLS + buckets `community-pending` privé et `community-approved` public)
```

---

## Langues prises en charge (7 langues + RTL)

- **Français (`fr`)**
- **English (`en`)**
- **Deutsch (`de`)**
- **Español (`es`)**
- **Nederlands (`nl`)**
- **العربية (`ar`, interface complète en lecture RTL `dir="rtl"`)**
- **Italiano (`it`)**

La langue d'affichage et le pays de courses sont **totalement indépendants** via le bouton **Globe** dans l'en-tête (ex. interface en français pour faire ses courses aux États-Unis en `USD`, ou interface en arabe en France en `EUR`).

---

## Pays, devises et enseignes (13 pays)

Le pays de l'utilisateur est **détecté automatiquement** dès l'arrivée (fuseau horaire instantané + en-tête IP Edge Vercel `x-vercel-ip-country` / secours `api.country.is`, avec une notification discrète de **5 secondes** permettant de changer en 1 clic).

| Pays | Code | Devise | Enseignes configurées (+ « Autre magasin ») |
|---|---|---|---|
| France | `FR` | `EUR` | E.Leclerc, Carrefour, Intermarché, Auchan, Super U, Lidl, Aldi |
| Algérie | `DZ` | `DZD` (`DA` / `د.ج`) | Uno, Ardis, Family Shop, Carrefour, Four Weeks, Supérette & Marché, Yassir Market |
| Maroc | `MA` | `MAD` | Marjane, Carrefour, BIM, Aswak Assalam, Atacadao |
| Belgique | `BE` | `EUR` | Colruyt, Delhaize, Carrefour, Lidl, Aldi |
| Suisse | `CH` | `CHF` | Migros, Coop, Denner, Lidl, Aldi |
| Canada | `CA` | `CAD` | Metro, IGA, Maxi, Super C, Walmart, Provigo |
| Royaume-Uni | `GB` | `GBP` | Tesco, Asda, Sainsbury's, Morrisons, Aldi, Lidl |
| États-Unis | `US` | `USD` | Kroger, Walmart, Aldi, Target, Costco |
| Irlande | `IE` | `EUR` | Tesco, Dunnes Stores, SuperValu, Lidl, Aldi |
| Allemagne | `DE` | `EUR` | Edeka, REWE, Aldi, Lidl, Kaufland |
| Espagne | `ES` | `EUR` | Mercadona, Carrefour, Lidl, Dia, Eroski, Alcampo |
| Pays-Bas | `NL` | `EUR` | Albert Heijn, Jumbo, Lidl, PLUS, Aldi |
| Italie | `IT` | `EUR` | Conad, Coop, Esselunga, Eurospin, Lidl |

**Isolation stricte :** deux pays partageant l'euro (`FR`, `BE`, `DE`, `ES`, `IT`, `NL`, `IE`) ne mélangent jamais leurs prix, aucune conversion de taux de change n'est utilisée comme substitut à un prix local, et l'IA n'invente jamais de tarif.

---

## Moteur de tarification à 6 niveaux (`api/prix.js`)

1. **Prix relevé local (`magasin_local` → *Prix relevé*)** : relevé récent de l'enseigne choisie dans un rayon de ~40 km (Open Prices / Kroger local).
2. **Prix enseigne national (`magasin_pays` → *Prix relevé*)** : relevé de la même enseigne dans le même pays (Open Prices).
3. **Prix autres enseignes du pays (`pays` → *Prix relevé*)** : relevés vérifiés dans le même pays et la même devise (Open Prices / Kroger US).
4. **Prix moyens statistiques publics (`stat_publique` → *Prix moyen*)** : séries officielles nationales gratuites sous licence ouverte :
   - **Algérie (`DZ`, `DZD`)** : UN World Food Programme / HDX — *Algeria Food Prices* (`wfp_food_prices_dza.csv`, prix de détail vérifiés en dinars algériens).
   - **Canada (`CA`, `CAD`)** : Statistique Canada WDS — Table `18-10-0245-01` (prix de détail mensuels par province).
   - **États-Unis (`US`, `USD`)** : U.S. Bureau of Labor Statistics (BLS) — séries `APU00007...` (*Average Retail Food Prices*).
   - **Royaume-Uni (`GB`, `GBP`)** : Office for National Statistics (ONS) — séries `MM23` (*Consumer Price Inflation Average Prices*).
   - **Irlande (`IE`, `EUR`)** : Central Statistics Office (CSO) — cube PxStat `CPM12` (*National Average Prices*).
5. **Estimation locale documentée (`estime_local` → *Prix estimé*)** : uniquement lorsqu'une base de référence locale documentée existe pour le pays (`FR` : référence E.Leclerc France 2026 en `EUR`).
6. **Prix indisponible & saisie manuelle (`indisponible` → *Prix indisponible* / *Prix saisi*)** : un prix manquant n'est **jamais considéré comme égal à zéro** et aucune économie certaine n'est annoncée sur un panier incomplet (affichage du `% d'articles tarifés` et du `Sous-total connu ≥ ...`). L'utilisateur peut renseigner ou modifier manuellement le prix en magasin de n'importe quel article (isolé par pays et devise sur son appareil).

---

## Suivi statistique sans cookies (Umami Cloud)

Respecte `Global Privacy Control (GPC)` et `Do Not Track`, dédoublonne les événements et enrichit anonymement chaque étape de l'entonnoir avec `country`, `currency`, `lang`, `mode`, `device_type` (`mobile` / `tablet` / `desktop`), `browser_env` (`youtube`, `tiktok`, `instagram`, `facebook`, `browser`) et `traffic_source` :

- `country_detected`, `country_changed`
- `start_clicked`, `express_menu_clicked`
- `questionnaire_step_completed`, `menu_generated`, `generation_error`
- `shopping_list_viewed`, `shopping_list_copied`, `shopping_list_shared`

---

## Variables d'environnement (Vercel)

Toutes les clés restent exclusivement côté serveur dans **Vercel → Settings → Environment Variables** (aucune clé exposée dans le navigateur, aucun service payant obligatoire) :

| Variable | Requise ? | Rôle |
|---|---|---|
| `GEMINI_API_KEY` | Recommandée | Clé gratuite Google AI Studio (`https://aistudio.google.com`) pour la génération de menus IA (`gemini-3.5-flash-lite` par défaut). |
| `GEMINI_MODEL` | Facultative | Modèle Gemini principal (défaut : `gemini-3.5-flash-lite`). |
| `GEMINI_FALLBACK_MODEL` | Facultative | Modèle Gemini secondaire après échecs 500/503. |
| `GROQ_API_KEY` | Facultative | Clé gratuite Groq (`https://console.groq.com`) servant de secours IA automatique en cas de quota/panne Gemini (`GROQ_MODEL` défaut : `llama-3.3-70b-versatile`). |
| `UNSPLASH_ACCESS_KEY` | Facultative | Clé gratuite Unsplash Developers (50 req/h) pour les photos culinaires HD (`api/photo.js`). |
| `PIXABAY_API_KEY` | Facultative | Clé gratuite Pixabay API (6 000 req/h) en secours photo HD (`PEXELS_API_KEY` également supportée). |
| `UMAMI_WEBSITE_ID` | Facultative | Identifiant Umami Cloud gratuit (`https://cloud.umami.is`) pour les statistiques sans cookies (`UMAMI_SCRIPT_URL` optionnelle). |
| `OPEN_PRICES_UA` | Facultative | User-Agent personnalisé envoyé à l'API Open Prices (`Caddie/2.0 (+https://caddie.creatix-studio.fr)` par défaut). |
| `BLS_API_KEY` | Facultative | Clé d'enregistrement gratuite U.S. BLS (`https://data.bls.gov/registrationEngine/`) augmentant le quota quotidien de l'API publique américaine de 25 à 500 appels/jour (avec cache CDN 12 h + snapshot de secours intégré). |
| `KROGER_CLIENT_ID` | Facultative | Identifiant client gratuit Kroger Developer (`https://developer.kroger.com`, OAuth2 `product.compact`) pour enrichir les prix temps réel par magasin aux États-Unis. |
| `KROGER_CLIENT_SECRET` | Facultative | Secret client associé à `KROGER_CLIENT_ID` (conservé strictement côté serveur). |
| `SUPABASE_URL` | Facultative | URL d'un projet gratuit Supabase (`https://xxxx.supabase.co`, Free Tier 0 €) pour activer la banque collaborative de photos communautaires (`supabase/community_photos.sql`). |
| `SUPABASE_SERVICE_ROLE_KEY` | Facultative | Clé secrète serveur Supabase associée à `SUPABASE_URL` (strictement côté serveur dans `/api/community`, jamais exposée au navigateur). |
| `CADDIE_ADMIN_TOKEN` | Facultative | Jeton secret choisi par l'administrateur pour accéder à l'interface protégée de modération des photos communautaires. |

---

## Licences des données de prix

- **Open Prices** : © Open Food Facts et contributeurs — [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/).
- **UN World Food Programme / HDX (Algérie)** : *Creative Commons Attribution for Intergovernmental Organisations (CC BY-IGO)*.
- **Statistique Canada** : Licence du gouvernement ouvert – Canada (*Statistics Canada Open Licence*).
- **U.S. Bureau of Labor Statistics (BLS)** : Domaine public fédéral américain.
- **UK Office for National Statistics (ONS)** : *Open Government Licence v3.0*.
- **Central Statistics Office Ireland (CSO)** : *Creative Commons Attribution 4.0 (CC-BY 4.0)*.
