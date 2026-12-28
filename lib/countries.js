(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CADDIE_COUNTRIES = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LANGUAGES = {
    fr: { code: 'fr', label: 'Français', native: 'Français', dir: 'ltr', ogLocale: 'fr_FR', intlLocale: 'fr-FR', aiName: 'français' },
    en: { code: 'en', label: 'English', native: 'English', dir: 'ltr', ogLocale: 'en_US', intlLocale: 'en-US', aiName: 'English' },
    de: { code: 'de', label: 'Deutsch', native: 'Deutsch', dir: 'ltr', ogLocale: 'de_DE', intlLocale: 'de-DE', aiName: 'Deutsch' },
    es: { code: 'es', label: 'Español', native: 'Español', dir: 'ltr', ogLocale: 'es_ES', intlLocale: 'es-ES', aiName: 'español' },
    nl: { code: 'nl', label: 'Nederlands', native: 'Nederlands', dir: 'ltr', ogLocale: 'nl_NL', intlLocale: 'nl-NL', aiName: 'Nederlands' },
    ar: { code: 'ar', label: 'العربية', native: 'العربية', dir: 'rtl', ogLocale: 'ar_MA', intlLocale: 'ar-MA', aiName: 'العربية الفصحى الواضحة' },
    it: { code: 'it', label: 'Italiano', native: 'Italiano', dir: 'ltr', ogLocale: 'it_IT', intlLocale: 'it-IT', aiName: 'italiano' }
  };

  const COUNTRY_NAMES = {
    FR: { fr: 'France', en: 'France', de: 'Frankreich', es: 'Francia', nl: 'Frankrijk', ar: 'فرنسا', it: 'Francia' },
    DZ: { fr: 'Algérie', en: 'Algeria', de: 'Algerien', es: 'Argelia', nl: 'Algerije', ar: 'الجزائر', it: 'Algeria' },
    BE: { fr: 'Belgique', en: 'Belgium', de: 'Belgien', es: 'Bélgica', nl: 'België', ar: 'بلجيكا', it: 'Belgio' },
    CH: { fr: 'Suisse', en: 'Switzerland', de: 'Schweiz', es: 'Suiza', nl: 'Zwitserland', ar: 'سويسرا', it: 'Svizzera' },
    CA: { fr: 'Canada', en: 'Canada', de: 'Kanada', es: 'Canadá', nl: 'Canada', ar: 'كندا', it: 'Canada' },
    GB: { fr: 'Royaume-Uni', en: 'United Kingdom', de: 'Vereinigtes Königreich', es: 'Reino Unido', nl: 'Verenigd Koninkrijk', ar: 'المملكة المتحدة', it: 'Regno Unito' },
    US: { fr: 'États-Unis', en: 'United States', de: 'Vereinigte Staaten', es: 'Estados Unidos', nl: 'Verenigde Staten', ar: 'الولايات المتحدة', it: 'Stati Uniti' },
    IE: { fr: 'Irlande', en: 'Ireland', de: 'Irland', es: 'Irlanda', nl: 'Ierland', ar: 'أيرلندا', it: 'Irlanda' },
    DE: { fr: 'Allemagne', en: 'Germany', de: 'Deutschland', es: 'Alemania', nl: 'Duitsland', ar: 'ألمانيا', it: 'Germania' },
    ES: { fr: 'Espagne', en: 'Spain', de: 'Spanien', es: 'España', nl: 'Spanje', ar: 'إسبانيا', it: 'Spagna' },
    NL: { fr: 'Pays-Bas', en: 'Netherlands', de: 'Niederlande', es: 'Países Bajos', nl: 'Nederland', ar: 'هولندا', it: 'Paesi Bassi' },
    MA: { fr: 'Maroc', en: 'Morocco', de: 'Marokko', es: 'Marruecos', nl: 'Marokko', ar: 'المغرب', it: 'Marocco' },
    IT: { fr: 'Italie', en: 'Italy', de: 'Italien', es: 'Italia', nl: 'Italië', ar: 'إيطاليا', it: 'Italia' }
  };

  const COUNTRIES = {
    FR: {
      code: 'FR',
      currency: 'EUR',
      defaultLang: 'fr',
      numLocale: 'fr-FR',
      defaultUnits: 'metric',
      postalExample: '69001',
      bounds: [-22.5, 51.6, -63.5, 56.0],
      hasLocalBaseline: true,
      baselineLabel: 'Référence documentée E.Leclerc France (2026)',
      culinaryHint: 'French supermarket products and home cooking traditions.',
      budget: {
        weekDefault: 40, feteDefault: 75,
        weekPresets: [25, 40, 65, 100, 150], feteGuestPresets: [8, 14, 20, 28, 38],
        ecoMeal: 2.2, eqMeal: 4.5, ecoGuest: 10, eqGuest: 22,
        slMinWeek: 10, slMaxWeek: 220, slStep: 5, maxRefWeek: 6.5, maxRefFete: 32
      },
      stores: [
        { id: 'leclerc', n: 'E.Leclerc', token: 'Leclerc', reSource: 'leclerc', k: 1.00, drive: { home: 'https://www.leclercdrive.fr/', search: null } },
        { id: 'carrefour', n: 'Carrefour', token: 'Carrefour', reSource: 'carrefour', k: 1.08, drive: { home: 'https://www.carrefour.fr/courses', search: 'https://www.carrefour.fr/s?q={q}' } },
        { id: 'intermarche', n: 'Intermarché', token: 'Intermarché', reSource: 'intermarch', k: 1.04, drive: { home: 'https://www.intermarche.com/', search: 'https://www.intermarche.com/recherche/{q}' } },
        { id: 'auchan', n: 'Auchan', token: 'Auchan', reSource: 'auchan', k: 1.06, drive: { home: 'https://www.auchan.fr/courses', search: 'https://www.auchan.fr/recherche?text={q}' } },
        { id: 'systemeu', n: 'Super U', token: 'Super U', reSource: '\\b(super u|hyper u|u express|systeme u|marche u)\\b', k: 1.07, drive: { home: 'https://www.coursesu.com/', search: 'https://www.coursesu.com/recherche?q={q}' } },
        { id: 'lidl', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.94, drive: { home: null, search: null } },
        { id: 'aldi', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.93, drive: { home: null, search: null } },
        { id: 'other_fr', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.02, drive: { home: null, search: null } }
      ]
    },
    BE: {
      code: 'BE',
      currency: 'EUR',
      defaultLang: 'fr',
      numLocale: 'fr-BE',
      defaultUnits: 'metric',
      postalExample: '1000',
      bounds: [49.4, 51.6, 2.5, 6.5],
      hasLocalBaseline: false,
      culinaryHint: 'Belgian supermarket products and Belgian/European home cooking.',
      budget: {
        weekDefault: 45, feteDefault: 80,
        weekPresets: [30, 45, 70, 110, 160], feteGuestPresets: [9, 15, 22, 30, 40],
        ecoMeal: 2.4, eqMeal: 4.8, ecoGuest: 11, eqGuest: 24,
        slMinWeek: 15, slMaxWeek: 240, slStep: 5, maxRefWeek: 7.0, maxRefFete: 34
      },
      stores: [
        { id: 'colruyt', n: 'Colruyt', token: 'Colruyt', reSource: 'colruyt|okay', k: 1.00, drive: { home: 'https://www.collectandgo.be/', search: 'https://www.colruyt.be/fr/rechercher?searchTerm={q}' } },
        { id: 'delhaize', n: 'Delhaize', token: 'Delhaize', reSource: 'delhaize', k: 1.09, drive: { home: 'https://www.delhaize.be/', search: 'https://www.delhaize.be/fr/search?q={q}' } },
        { id: 'carrefour_be', n: 'Carrefour', token: 'Carrefour', reSource: 'carrefour', k: 1.07, drive: { home: 'https://www.carrefour.be/', search: 'https://www.carrefour.be/fr/search?q={q}' } },
        { id: 'lidl_be', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.94, drive: { home: null, search: null } },
        { id: 'aldi_be', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.93, drive: { home: null, search: null } },
        { id: 'other_be', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.01, drive: { home: null, search: null } }
      ]
    },
    CH: {
      code: 'CH',
      currency: 'CHF',
      defaultLang: 'fr',
      numLocale: 'fr-CH',
      defaultUnits: 'metric',
      postalExample: '1201',
      bounds: [45.7, 47.9, 5.9, 10.6],
      hasLocalBaseline: false,
      culinaryHint: 'Swiss supermarket products (Migros, Coop, Denner) and Swiss/Alpine/European home cooking.',
      budget: {
        weekDefault: 70, feteDefault: 120,
        weekPresets: [45, 70, 105, 150, 220], feteGuestPresets: [14, 22, 32, 44, 58],
        ecoMeal: 3.8, eqMeal: 7.5, ecoGuest: 16, eqGuest: 34,
        slMinWeek: 20, slMaxWeek: 360, slStep: 5, maxRefWeek: 11.0, maxRefFete: 50
      },
      stores: [
        { id: 'migros', n: 'Migros', token: 'Migros', reSource: 'migros', k: 1.00, drive: { home: 'https://www.migros.ch/', search: 'https://www.migros.ch/fr/search?query={q}' } },
        { id: 'coop_ch', n: 'Coop', token: 'Coop', reSource: '\\bcoop\\b', k: 1.04, drive: { home: 'https://www.coop.ch/', search: 'https://www.coop.ch/fr/search/?text={q}' } },
        { id: 'denner', n: 'Denner', token: 'Denner', reSource: 'denner', k: 0.92, drive: { home: 'https://www.denner.ch/', search: null } },
        { id: 'lidl_ch', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.88, drive: { home: null, search: null } },
        { id: 'aldi_ch', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.88, drive: { home: null, search: null } },
        { id: 'other_ch', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    CA: {
      code: 'CA',
      currency: 'CAD',
      defaultLang: 'fr',
      numLocale: 'fr-CA',
      defaultUnits: 'metric',
      postalExample: 'H2X 1Y4',
      bounds: [41.6, 83.2, -141.1, -52.5],
      hasLocalBaseline: false,
      culinaryHint: 'Canadian supermarket products and Canadian/North American home cooking.',
      budget: {
        weekDefault: 65, feteDefault: 110,
        weekPresets: [40, 65, 95, 140, 210], feteGuestPresets: [12, 20, 28, 38, 52],
        ecoMeal: 3.5, eqMeal: 7.0, ecoGuest: 15, eqGuest: 32,
        slMinWeek: 20, slMaxWeek: 340, slStep: 5, maxRefWeek: 10.5, maxRefFete: 46
      },
      stores: [
        { id: 'metro_ca', n: 'Metro', token: 'Metro', reSource: '\\bmetro\\b', k: 1.04, drive: { home: 'https://www.metro.ca/', search: 'https://www.metro.ca/epicerie-en-ligne/recherche?filter={q}' } },
        { id: 'iga', n: 'IGA', token: 'IGA', reSource: '\\biga\\b|sobeys', k: 1.06, drive: { home: 'https://www.iga.net/', search: 'https://www.iga.net/fr/search?k={q}' } },
        { id: 'maxi', n: 'Maxi', token: 'Maxi', reSource: '\\bmaxi\\b|no frills', k: 0.93, drive: { home: 'https://www.maxi.ca/', search: 'https://www.maxi.ca/fr/search?search-bar={q}' } },
        { id: 'superc', n: 'Super C', token: 'Super C', reSource: 'super c|food basics', k: 0.93, drive: { home: 'https://www.superc.ca/', search: 'https://www.superc.ca/recherche?filter={q}' } },
        { id: 'walmart_ca', n: 'Walmart', token: 'Walmart', reSource: 'walmart', k: 0.94, drive: { home: 'https://www.walmart.ca/', search: 'https://www.walmart.ca/search?q={q}' } },
        { id: 'provigo', n: 'Provigo', token: 'Provigo', reSource: 'provigo|loblaws', k: 1.05, drive: { home: 'https://www.provigo.ca/', search: 'https://www.provigo.ca/fr/search?search-bar={q}' } },
        { id: 'other_ca', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    GB: {
      code: 'GB',
      currency: 'GBP',
      defaultLang: 'en',
      numLocale: 'en-GB',
      defaultUnits: 'metric',
      postalExample: 'SW1A 1AA',
      bounds: [49.8, 61.0, -8.7, 2.0],
      hasLocalBaseline: false,
      culinaryHint: 'British supermarket products and modern UK home cooking.',
      budget: {
        weekDefault: 35, feteDefault: 65,
        weekPresets: [20, 35, 55, 85, 130], feteGuestPresets: [7, 12, 18, 25, 34],
        ecoMeal: 1.9, eqMeal: 3.9, ecoGuest: 8.5, eqGuest: 19,
        slMinWeek: 10, slMaxWeek: 200, slStep: 5, maxRefWeek: 5.8, maxRefFete: 28
      },
      stores: [
        { id: 'tesco_gb', n: 'Tesco', token: 'Tesco', reSource: 'tesco', k: 1.00, drive: { home: 'https://www.tesco.com/groceries/', search: 'https://www.tesco.com/groceries/en-GB/search?query={q}' } },
        { id: 'asda', n: 'Asda', token: 'Asda', reSource: 'asda', k: 0.97, drive: { home: 'https://groceries.asda.com/', search: 'https://groceries.asda.com/search/{q}' } },
        { id: 'sainsburys', n: "Sainsbury's", token: 'Sainsbury', reSource: 'sainsbury', k: 1.04, drive: { home: 'https://www.sainsburys.co.uk/gol-ui/groceries', search: 'https://www.sainsburys.co.uk/gol-ui/SearchResults/{q}' } },
        { id: 'morrisons', n: 'Morrisons', token: 'Morrisons', reSource: 'morrisons', k: 1.01, drive: { home: 'https://groceries.morrisons.com/', search: 'https://groceries.morrisons.com/search?q={q}' } },
        { id: 'aldi_gb', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.90, drive: { home: 'https://groceries.aldi.co.uk/', search: 'https://groceries.aldi.co.uk/en-GB/Search?keywords={q}' } },
        { id: 'lidl_gb', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.91, drive: { home: null, search: null } },
        { id: 'other_gb', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    US: {
      code: 'US',
      currency: 'USD',
      defaultLang: 'en',
      numLocale: 'en-US',
      defaultUnits: 'imperial',
      postalExample: '10001',
      bounds: [18.5, 71.6, -179.9, -66.5],
      hasLocalBaseline: false,
      culinaryHint: 'American grocery store products and modern US home cooking (avoid rare European-only specialty cuts like guinea fowl or boudin blanc unless requested).',
      budget: {
        weekDefault: 55, feteDefault: 95,
        weekPresets: [35, 55, 85, 125, 180], feteGuestPresets: [10, 18, 25, 35, 48],
        ecoMeal: 2.9, eqMeal: 5.8, ecoGuest: 13, eqGuest: 28,
        slMinWeek: 15, slMaxWeek: 300, slStep: 5, maxRefWeek: 8.8, maxRefFete: 40
      },
      stores: [
        { id: 'kroger', n: 'Kroger', token: 'Kroger', reSource: 'kroger|ralphs|fred meyer|king soopers|smiths|harris teeter', k: 1.00, drive: { home: 'https://www.kroger.com/', search: 'https://www.kroger.com/search?query={q}' } },
        { id: 'walmart_us', n: 'Walmart', token: 'Walmart', reSource: 'walmart', k: 0.93, drive: { home: 'https://www.walmart.com/cp/food/976759', search: 'https://www.walmart.com/search?q={q}' } },
        { id: 'aldi_us', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.89, drive: { home: 'https://new.aldi.us/', search: 'https://new.aldi.us/results?q={q}' } },
        { id: 'target', n: 'Target', token: 'Target', reSource: '\\btarget\\b', k: 1.03, drive: { home: 'https://www.target.com/c/grocery/-/N-5xt1a', search: 'https://www.target.com/s?searchTerm={q}' } },
        { id: 'costco', n: 'Costco', token: 'Costco', reSource: 'costco', k: 0.95, drive: { home: 'https://www.costco.com/grocery-household.html', search: 'https://www.costco.com/CatalogSearch?keyword={q}' } },
        { id: 'other_us', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    IE: {
      code: 'IE',
      currency: 'EUR',
      defaultLang: 'en',
      numLocale: 'en-IE',
      defaultUnits: 'metric',
      postalExample: 'D02 X285',
      bounds: [51.3, 55.5, -10.7, -5.9],
      hasLocalBaseline: false,
      culinaryHint: 'Irish supermarket products (Tesco, Dunnes, SuperValu) and modern Irish/European home cooking.',
      budget: {
        weekDefault: 45, feteDefault: 80,
        weekPresets: [30, 45, 70, 105, 155], feteGuestPresets: [9, 15, 22, 30, 40],
        ecoMeal: 2.4, eqMeal: 4.9, ecoGuest: 11, eqGuest: 24,
        slMinWeek: 15, slMaxWeek: 240, slStep: 5, maxRefWeek: 7.0, maxRefFete: 34
      },
      stores: [
        { id: 'tesco_ie', n: 'Tesco', token: 'Tesco', reSource: 'tesco', k: 1.00, drive: { home: 'https://www.tesco.ie/groceries/', search: 'https://www.tesco.ie/groceries/en-IE/search?query={q}' } },
        { id: 'dunnes', n: 'Dunnes Stores', token: 'Dunnes', reSource: 'dunnes', k: 1.03, drive: { home: 'https://www.dunnesstoresgrocery.com/', search: 'https://www.dunnesstoresgrocery.com/sm/delivery/rsid/258/results?q={q}' } },
        { id: 'supervalu', n: 'SuperValu', token: 'SuperValu', reSource: 'supervalu', k: 1.05, drive: { home: 'https://shop.supervalu.ie/', search: 'https://shop.supervalu.ie/sm/delivery/rsid/5550/results?q={q}' } },
        { id: 'lidl_ie', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.92, drive: { home: null, search: null } },
        { id: 'aldi_ie', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.91, drive: { home: null, search: null } },
        { id: 'other_ie', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    DE: {
      code: 'DE',
      currency: 'EUR',
      defaultLang: 'de',
      numLocale: 'de-DE',
      defaultUnits: 'metric',
      postalExample: '10115',
      bounds: [47.2, 55.1, 5.8, 15.1],
      hasLocalBaseline: false,
      culinaryHint: 'German supermarket products (Edeka, REWE, Aldi, Lidl, Kaufland) and German/European home cooking.',
      budget: {
        weekDefault: 40, feteDefault: 75,
        weekPresets: [25, 40, 65, 100, 150], feteGuestPresets: [8, 14, 20, 28, 38],
        ecoMeal: 2.1, eqMeal: 4.4, ecoGuest: 10, eqGuest: 22,
        slMinWeek: 10, slMaxWeek: 220, slStep: 5, maxRefWeek: 6.5, maxRefFete: 32
      },
      stores: [
        { id: 'edeka', n: 'Edeka', token: 'Edeka', reSource: 'edeka', k: 1.05, drive: { home: 'https://www.edeka24.de/', search: 'https://www.edeka24.de/index.php?cl=search&searchparam={q}' } },
        { id: 'rewe', n: 'REWE', token: 'REWE', reSource: 'rewe', k: 1.04, drive: { home: 'https://shop.rewe.de/', search: 'https://shop.rewe.de/productList?search={q}' } },
        { id: 'aldi_de', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.92, drive: { home: null, search: null } },
        { id: 'lidl_de', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.93, drive: { home: 'https://www.lidl.de/', search: 'https://www.lidl.de/q/search?q={q}' } },
        { id: 'kaufland', n: 'Kaufland', token: 'Kaufland', reSource: 'kaufland', k: 0.96, drive: { home: 'https://www.kaufland.de/', search: 'https://www.kaufland.de/s/?search_value={q}' } },
        { id: 'other_de', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    ES: {
      code: 'ES',
      currency: 'EUR',
      defaultLang: 'es',
      numLocale: 'es-ES',
      defaultUnits: 'metric',
      postalExample: '28001',
      bounds: [27.5, 43.9, -18.3, 4.4],
      hasLocalBaseline: false,
      culinaryHint: 'Spanish supermarket products (Mercadona, Carrefour, Dia, Eroski, Alcampo) and Spanish/Mediterranean home cooking.',
      budget: {
        weekDefault: 38, feteDefault: 70,
        weekPresets: [25, 38, 60, 95, 140], feteGuestPresets: [8, 13, 19, 26, 36],
        ecoMeal: 2.0, eqMeal: 4.2, ecoGuest: 9.5, eqGuest: 20,
        slMinWeek: 10, slMaxWeek: 210, slStep: 5, maxRefWeek: 6.2, maxRefFete: 30
      },
      stores: [
        { id: 'mercadona', n: 'Mercadona', token: 'Mercadona', reSource: 'mercadona', k: 1.00, drive: { home: 'https://tienda.mercadona.es/', search: null } },
        { id: 'carrefour_es', n: 'Carrefour', token: 'Carrefour', reSource: 'carrefour', k: 1.04, drive: { home: 'https://www.carrefour.es/supermercado', search: 'https://www.carrefour.es/supermercado/s?q={q}' } },
        { id: 'lidl_es', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.94, drive: { home: null, search: null } },
        { id: 'dia', n: 'Dia', token: 'Dia', reSource: '\\bdia\\b', k: 0.98, drive: { home: 'https://www.dia.es/', search: 'https://www.dia.es/search?q={q}' } },
        { id: 'eroski', n: 'Eroski', token: 'Eroski', reSource: 'eroski', k: 1.03, drive: { home: 'https://supermercado.eroski.es/', search: 'https://supermercado.eroski.es/es/search/results/?q={q}' } },
        { id: 'alcampo', n: 'Alcampo', token: 'Alcampo', reSource: 'alcampo|auchan', k: 0.98, drive: { home: 'https://www.compraonline.alcampo.es/', search: 'https://www.compraonline.alcampo.es/search?q={q}' } },
        { id: 'other_es', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    NL: {
      code: 'NL',
      currency: 'EUR',
      defaultLang: 'nl',
      numLocale: 'nl-NL',
      defaultUnits: 'metric',
      postalExample: '1012 JS',
      bounds: [50.7, 53.6, 3.3, 7.3],
      hasLocalBaseline: false,
      culinaryHint: 'Dutch supermarket products (Albert Heijn, Jumbo, PLUS, Lidl, Aldi) and Dutch/international home cooking.',
      budget: {
        weekDefault: 45, feteDefault: 80,
        weekPresets: [30, 45, 70, 105, 155], feteGuestPresets: [9, 15, 22, 30, 40],
        ecoMeal: 2.3, eqMeal: 4.7, ecoGuest: 11, eqGuest: 23,
        slMinWeek: 15, slMaxWeek: 240, slStep: 5, maxRefWeek: 6.8, maxRefFete: 33
      },
      stores: [
        { id: 'albertheijn', n: 'Albert Heijn', token: 'Albert Heijn', reSource: 'albert heijn|\\bah\\b', k: 1.04, drive: { home: 'https://www.ah.nl/', search: 'https://www.ah.nl/zoeken?query={q}' } },
        { id: 'jumbo', n: 'Jumbo', token: 'Jumbo', reSource: 'jumbo', k: 1.00, drive: { home: 'https://www.jumbo.com/', search: 'https://www.jumbo.com/producten/?searchType=keyword&searchTerms={q}' } },
        { id: 'lidl_nl', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.92, drive: { home: null, search: null } },
        { id: 'plus_nl', n: 'PLUS', token: 'PLUS', reSource: '\\bplus\\b', k: 1.02, drive: { home: 'https://www.plus.nl/', search: 'https://www.plus.nl/zoekresultaten?SearchTerm={q}' } },
        { id: 'aldi_nl', n: 'Aldi', token: 'Aldi', reSource: 'aldi', k: 0.91, drive: { home: null, search: null } },
        { id: 'other_nl', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    MA: {
      code: 'MA',
      currency: 'MAD',
      defaultLang: 'fr',
      numLocale: 'fr-MA',
      defaultUnits: 'metric',
      postalExample: '20000',
      bounds: [20.7, 36.0, -17.2, -0.9],
      hasLocalBaseline: false,
      culinaryHint: 'Moroccan supermarket products (Marjane, BIM, Carrefour, Aswak Assalam, Atacadao) and Moroccan/Mediterranean home cooking (avoid pork and cooking alcohol unless explicitly requested).',
      budget: {
        weekDefault: 300, feteDefault: 550,
        weekPresets: [180, 300, 450, 700, 1000], feteGuestPresets: [55, 95, 140, 200, 280],
        ecoMeal: 16, eqMeal: 34, ecoGuest: 75, eqGuest: 165,
        slMinWeek: 80, slMaxWeek: 1600, slStep: 20, maxRefWeek: 50, maxRefFete: 240
      },
      stores: [
        { id: 'marjane', n: 'Marjane', token: 'Marjane', reSource: 'marjane|مرجان', k: 1.00, drive: { home: 'https://www.marjane.ma/', search: 'https://www.marjane.ma/search?q={q}' } },
        { id: 'carrefour_ma', n: 'Carrefour', token: 'Carrefour', reSource: 'carrefour|كارفور', k: 1.03, drive: { home: 'https://bringo.ma/', search: null } },
        { id: 'bim_ma', n: 'BIM', token: 'BIM', reSource: '\\bbim\\b|بيم', k: 0.90, drive: { home: null, search: null } },
        { id: 'aswak', n: 'Aswak Assalam', token: 'Aswak', reSource: 'aswak|أسواق السلام', k: 1.00, drive: { home: 'https://www.aswakassalam.com/', search: null } },
        { id: 'atacadao', n: 'Atacadao', token: 'Atacadao', reSource: 'atacad', k: 0.92, drive: { home: null, search: null } },
        { id: 'other_ma', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    DZ: {
      code: 'DZ',
      currency: 'DZD',
      defaultLang: 'fr',
      numLocale: 'fr-DZ',
      defaultUnits: 'metric',
      postalExample: '16000 Alger',
      bounds: [18.9, 37.3, -8.8, 12.1],
      hasLocalBaseline: false,
      culinaryHint: 'Algerian supermarket & local market products (Uno, Ardis, Family Shop, Carrefour, Four Weeks, Supérette) and authentic Algerian/Mediterranean home cooking (couscous, chorba, tajine zitoune, chakshouka, gratins, roast chicken, lentils, chickpeas, sardines — strictly halal: NEVER use pork or cooking alcohol unless explicitly requested).',
      budget: {
        weekDefault: 4500, feteDefault: 8000,
        weekPresets: [2500, 4500, 7000, 10000, 15000], feteGuestPresets: [900, 1500, 2200, 3200, 4500],
        ecoMeal: 220, eqMeal: 450, ecoGuest: 1100, eqGuest: 2400,
        slMinWeek: 1500, slMaxWeek: 25000, slStep: 500, maxRefWeek: 720, maxRefFete: 3600
      },
      stores: [
        { id: 'uno_dz', n: 'Uno', token: 'Uno', reSource: '\\buno\\b|numidis', k: 1.00, drive: { home: 'https://www.unohypermarket.dz/', search: null } },
        { id: 'ardis', n: 'Ardis', token: 'Ardis', reSource: 'ardis', k: 1.02, drive: { home: null, search: null } },
        { id: 'familyshop', n: 'Family Shop', token: 'Family', reSource: 'famil[iy]\\s*shop', k: 0.96, drive: { home: null, search: null } },
        { id: 'carrefour_dz', n: 'Carrefour', token: 'Carrefour', reSource: 'carrefour|كارفور', k: 1.05, drive: { home: null, search: null } },
        { id: 'fourweeks', n: 'Four Weeks', token: 'Four Weeks', reSource: 'four\\s*weeks', k: 0.98, drive: { home: null, search: null } },
        { id: 'superette_dz', n: 'Supérette & Marché', token: 'Superette', reSource: 'superette|supérette|marche|marché|viva', k: 0.93, drive: { home: null, search: null } },
        { id: 'yassir_dz', n: 'Yassir Market', token: 'Yassir', reSource: 'yassir', k: 1.06, drive: { home: 'https://yassir.com/fr/market', search: null } },
        { id: 'other_dz', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    },
    IT: {
      code: 'IT',
      currency: 'EUR',
      defaultLang: 'it',
      numLocale: 'it-IT',
      defaultUnits: 'metric',
      postalExample: '00184',
      bounds: [35.4, 47.2, 6.5, 18.6],
      hasLocalBaseline: false,
      culinaryHint: 'Italian supermarket products (Conad, Coop, Esselunga, Eurospin, Lidl) and authentic Italian/Mediterranean home cooking.',
      budget: {
        weekDefault: 40, feteDefault: 75,
        weekPresets: [25, 40, 65, 100, 150], feteGuestPresets: [8, 14, 20, 28, 38],
        ecoMeal: 2.1, eqMeal: 4.3, ecoGuest: 10, eqGuest: 21,
        slMinWeek: 10, slMaxWeek: 220, slStep: 5, maxRefWeek: 6.4, maxRefFete: 31
      },
      stores: [
        { id: 'conad', n: 'Conad', token: 'Conad', reSource: 'conad', k: 1.00, drive: { home: 'https://spesaonline.conad.it/', search: 'https://spesaonline.conad.it/ricerca?q={q}' } },
        { id: 'coop_it', n: 'Coop', token: 'Coop', reSource: '\\bcoop\\b|ipercoop|unicoop', k: 1.01, drive: { home: 'https://www.easycoop.com/', search: 'https://www.easycoop.com/catalogsearch/result/?q={q}' } },
        { id: 'esselunga', n: 'Esselunga', token: 'Esselunga', reSource: 'esselunga', k: 1.03, drive: { home: 'https://spesaonline.esselunga.it/', search: null } },
        { id: 'eurospin', n: 'Eurospin', token: 'Eurospin', reSource: 'eurospin', k: 0.90, drive: { home: 'https://laspesaonline.eurospin.it/', search: null } },
        { id: 'lidl_it', n: 'Lidl', token: 'Lidl', reSource: 'lidl', k: 0.92, drive: { home: null, search: null } },
        { id: 'other_it', n: 'Autre magasin', isOther: true, token: '', reSource: '', k: 1.00, drive: { home: null, search: null } }
      ]
    }
  };

  const COUNTRY_ORDER = ['FR', 'DZ', 'MA', 'BE', 'CH', 'CA', 'GB', 'US', 'IE', 'DE', 'ES', 'NL', 'IT'];
  const LANG_ORDER = ['fr', 'en', 'de', 'es', 'nl', 'ar', 'it'];

  const TZ_TO_COUNTRY = {
    'Africa/Algiers': 'DZ',
    'Africa/Casablanca': 'MA',
    'Africa/El_Aaiun': 'MA',
    'Europe/Paris': 'FR',
    'Europe/Brussels': 'BE',
    'Europe/Zurich': 'CH',
    'Europe/London': 'GB',
    'Europe/Belfast': 'GB',
    'Europe/Guernsey': 'GB',
    'Europe/Isle_of_Man': 'GB',
    'Europe/Jersey': 'GB',
    'Europe/Dublin': 'IE',
    'Europe/Berlin': 'DE',
    'Europe/Busingen': 'DE',
    'Europe/Madrid': 'ES',
    'Africa/Ceuta': 'ES',
    'Atlantic/Canary': 'ES',
    'Europe/Amsterdam': 'NL',
    'Europe/Rome': 'IT',
    'Europe/Vatican': 'IT',
    'Europe/San_Marino': 'IT'
  };

  function countryFromTimezone(tz) {
    const s = String(tz || '').trim();
    if (!s) return null;
    if (TZ_TO_COUNTRY[s]) return TZ_TO_COUNTRY[s];
    if (/^America\/(Montreal|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Quebec|Ottawa|Moncton|Thunder_Bay|Yellowknife|Whitehorse|Glace_Bay|Goose_Bay|Iqaluit| Dawson|Rankin_Inlet)/.test(s)) return 'CA';
    if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Indiana\/|Kentucky\/|North_Dakota\/|Boise|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak)|^Pacific\/Honolulu/.test(s)) return 'US';
    return null;
  }

  function getCountry(code) {
    const c = String(code || '').toUpperCase();
    return COUNTRIES[c] || COUNTRIES.FR;
  }

  function getLang(code) {
    const l = String(code || '').toLowerCase().split(/[-_]/)[0];
    return LANGUAGES[l] || LANGUAGES.fr;
  }

  function getStore(countryCode, storeId) {
    const c = getCountry(countryCode);
    const alias = storeId === 'superu' ? 'systemeu' : storeId;
    return c.stores.find(s => s.id === alias) || c.stores[0];
  }

  function countryName(countryCode, langCode) {
    const c = String(countryCode || 'FR').toUpperCase();
    const l = getLang(langCode).code;
    return (COUNTRY_NAMES[c] && (COUNTRY_NAMES[c][l] || COUNTRY_NAMES[c].en)) || c;
  }

  function detectInitialLocale(navLangs, timeZone) {
    const list = Array.isArray(navLangs) && navLangs.length ? navLangs : ['fr-FR'];
    let lang = null, navCountry = null;
    const tzCountry = timeZone !== undefined ? countryFromTimezone(timeZone) : null;
    for (const raw of list) {
      const parts = String(raw || '').trim().split(/[-_]/);
      const l = (parts[0] || '').toLowerCase();
      const r = (parts[1] || '').toUpperCase();
      if (!lang && LANGUAGES[l]) lang = l;
      if (!navCountry && r && COUNTRIES[r]) navCountry = r;
      if (lang && navCountry) break;
    }
    if (!lang) lang = 'fr';
    // La langue du navigateur et le pays physique sont détectés indépendamment :
    // 1. Fuseau horaire physique (ex. Africa/Algiers avec navigateur fr-FR -> lang='fr', country='DZ')
    // 2. Code région du navigateur s'il correspond à un pays supporté
    // 3. Solution de secours par langue si aucun signal géographique n'est disponible
    let country = null, method = 'default_fallback';
    if (tzCountry && COUNTRIES[tzCountry]) {
      country = tzCountry;
      method = 'timezone';
    } else if (navCountry && COUNTRIES[navCountry]) {
      country = navCountry;
      method = 'browser_locale';
    } else {
      const defaultCountryByLang = { fr: 'FR', en: 'US', de: 'DE', es: 'ES', nl: 'NL', ar: 'DZ', it: 'IT' };
      country = defaultCountryByLang[lang] || 'FR';
    }
    return { lang, country, fromTz: method === 'timezone', method };
  }

  return {
    LANGUAGES,
    COUNTRIES,
    COUNTRY_NAMES,
    COUNTRY_ORDER,
    LANG_ORDER,
    getCountry,
    getLang,
    getStore,
    countryName,
    countryFromTimezone,
    detectInitialLocale
  };
});
