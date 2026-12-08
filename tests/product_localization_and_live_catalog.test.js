import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  NATIVE_PRODUCT_LANGS,
  NATIVE_PRODUCT_LANG_SET,
  normalizeTitleI18n,
  resolveLocalizedProductTitle,
  selectCatalogDealsSource,
  filterDealsByLocalizedQuery,
  mapDbProductToCatalogDeal,
  normalizeManualProductPayload
} from '../src/utils/manualCatalog.js';
import {
  fetchLocalizedTitlesForProducts,
  translateTitleFallbackWithOmniRoute,
  enrichProductsWithLocalizedTitles,
  isNumericAliExpressId,
  getMissingNativeLangs
} from '../src/data/productLocalization.js';
import {
  evaluateProductAvailabilityAndPrice,
  refreshActiveProductsInDB
} from '../src/data/productRefresh.js';
import {
  ensureProductsSchema,
  upsertProductToDB,
  updateProductTitlesInDB,
  getActiveProductsRawFromDB
} from '../src/data/dbClient.js';
import { createProductsHandler } from '../api/products.js';
import {
  LOCALES,
  getLocaleConfig,
  getCatalogDealsForMarket,
  buildStructuredData
} from '../src/config/locales.js';
import { CATEGORY_SLUGS } from '../src/data/i18nDictionaries.js';
import STATIC_DEALS from '../src/data/aliexpress_catalog_deals.json' with { type: 'json' };
import {
  FALLBACK_TREND_QUERIES,
  getDailyFallbackQueries,
  runTrendRadar
} from '../scripts/autopilot-trends.js';
import { curateAllCategoriesCatalog } from '../scripts/sync-curated-catalog.js';
import { curateGamingCatalog } from '../scripts/sync-gaming-catalog.js';
import { backfillProductTitles } from '../scripts/backfill-product-titles.js';
import { buildStaticBodyMarkup } from '../scripts/prerender-and-sitemap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const EXPECTED_NATIVE_LANGS = [
  'en', 'es', 'fr', 'de', 'it', 'pt', 'pl', 'nl',
  'ru', 'ja', 'ko', 'ar', 'tr', 'th', 'vi', 'he'
];

const EXPECTED_FALLBACK_LANGS = [
  'sv', 'no', 'da', 'fi', 'el', 'cs', 'ro', 'hu', 'uk', 'zh', 'ms'
];

function buildAll16Titles(prefix = 'GameSir Nova 2 Lite') {
  return Object.fromEntries(
    EXPECTED_NATIVE_LANGS.map((lang) => [lang, `[${lang.toUpperCase()}] ${prefix}`])
  );
}

function createMockRes() {
  return {
    statusCode: 0,
    headers: {},
    body: null,
    ended: false,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
    end() {
      this.ended = true;
      return this;
    }
  };
}

describe('1. Language Resolution (resolveLocalizedProductTitle, NATIVE_PRODUCT_LANGS, normalizeTitleI18n)', () => {
  it('NATIVE_PRODUCT_LANGS contiene los 16 idiomas nativos exactos y cubre junto a los 11 de respaldo los 27 idiomas del sitio', () => {
    assert.deepEqual(NATIVE_PRODUCT_LANGS, EXPECTED_NATIVE_LANGS);
    assert.equal(NATIVE_PRODUCT_LANG_SET.size, 16);

    const siteLangs = [...new Set(LOCALES.map((l) => l.lang))];
    assert.equal(siteLangs.length, 27);
    for (const lang of EXPECTED_NATIVE_LANGS) {
      assert.ok(siteLangs.includes(lang), `Falta idioma nativo ${lang} en LOCALES`);
    }
    for (const lang of EXPECTED_FALLBACK_LANGS) {
      assert.ok(siteLangs.includes(lang), `Falta idioma fallback ${lang} en LOCALES`);
      assert.equal(NATIVE_PRODUCT_LANG_SET.has(lang), false);
    }
  });

  it('resolveLocalizedProductTitle devuelve título nativo en los 16 idiomas y usa fallback a en en los 11 restantes', () => {
    const deal = {
      ProductId: '100500889911',
      'Product Desc': 'Fallback Desc',
      titleI18n: buildAll16Titles('Teclado Aula F75')
    };

    for (const lang of EXPECTED_NATIVE_LANGS) {
      assert.equal(
        resolveLocalizedProductTitle(deal, lang),
        `[${lang.toUpperCase()}] Teclado Aula F75`
      );
    }

    // Códigos de locale completos también resuelven al idioma base
    assert.equal(resolveLocalizedProductTitle(deal, 'es-mx'), '[ES] Teclado Aula F75');
    assert.equal(resolveLocalizedProductTitle(deal, 'pt-BR'), '[PT] Teclado Aula F75');
    assert.equal(resolveLocalizedProductTitle(deal, 'fr-ca'), '[FR] Teclado Aula F75');

    // Los 11 idiomas restantes caen en 'en'
    for (const lang of EXPECTED_FALLBACK_LANGS) {
      assert.equal(
        resolveLocalizedProductTitle(deal, lang),
        '[EN] Teclado Aula F75',
        `Idioma ${lang} debe caer en inglés`
      );
    }
  });

  it('resolveLocalizedProductTitle y normalizeTitleI18n manejan traducciones parciales, ausentes o productos manuales sin ID numérico', () => {
    const partial = {
      ProductId: 'ss-manual-xyz',
      'Product Desc': 'Producto Manual Español',
      title_i18n: '{"ES-MX": "  Título ES  ", "en": "  English Title  ", "invalid_key": "x", "fr": "   "}'
    };
    const normalized = normalizeTitleI18n(partial.title_i18n);
    assert.deepEqual(normalized, { es: 'Título ES', en: 'English Title' });

    const mappedPartial = mapDbProductToCatalogDeal({
      id: 'manual-ss-manual-xyz',
      product_id: 'ss-manual-xyz',
      title: 'Producto Manual Español',
      title_i18n: partial.title_i18n
    });
    assert.equal(resolveLocalizedProductTitle(mappedPartial, 'es'), 'Título ES');
    assert.equal(resolveLocalizedProductTitle(mappedPartial, 'de'), 'English Title');

    const noEnNoTarget = {
      ProductId: 'ss-manual-02',
      'Product Desc': 'Soporte Aluminio Laptop',
      titleI18n: { es: 'Soporte Aluminio ES' }
    };
    assert.equal(resolveLocalizedProductTitle(noEnNoTarget, 'fr'), 'Soporte Aluminio Laptop');

    const emptyI18n = {
      ProductId: 'ss-manual-03',
      title: 'Título Raw BD',
      titleI18n: {}
    };
    assert.equal(resolveLocalizedProductTitle(emptyI18n, 'ja'), 'Título Raw BD');
    assert.equal(resolveLocalizedProductTitle(null, 'en'), '');
  });
});

describe('2. Localized Search Filtering & HotDealsGrid Contract', () => {
  const sampleDeals = [
    {
      ProductId: '100500111222',
      'Product Desc': 'Teclado Mecánico Inalámbrico',
      titleI18n: {
        en: 'Wireless Mechanical Keyboard',
        es: 'Teclado Mecánico Inalámbrico',
        fr: 'Clavier Mécanique Sans Fil',
        de: 'Kabellose Mechanische Tastatur',
        ru: 'Беспроводная механическая клавиатура'
      }
    },
    {
      ProductId: '100500333444',
      'Product Desc': 'Ratón Gaming Ligero',
      titleI18n: {
        en: 'Lightweight Gaming Mouse',
        es: 'Ratón Gaming Ligero',
        fr: 'Souris Gaming Légère'
      }
    }
  ];

  it('filterDealsByLocalizedQuery filtra estrictamente en el idioma de la bandera activa y por ProductId', () => {
    // Bandera fr-fr (lang = 'fr'): buscar término en español NO debe coincidir con el título francés
    assert.equal(filterDealsByLocalizedQuery(sampleDeals, 'Teclado', 'fr').length, 0);
    assert.equal(filterDealsByLocalizedQuery(sampleDeals, 'Wireless', 'fr').length, 0);

    const frMatches = filterDealsByLocalizedQuery(sampleDeals, 'Clavier', 'fr');
    assert.equal(frMatches.length, 1);
    assert.equal(frMatches[0].ProductId, '100500111222');

    // Bandera sv-se (lang = 'sv', fallback a 'en'): coincide con título en inglés, no con español/francés
    assert.equal(filterDealsByLocalizedQuery(sampleDeals, 'Teclado', 'sv').length, 0);
    assert.equal(filterDealsByLocalizedQuery(sampleDeals, 'Mechanical Keyboard', 'sv').length, 1);

    // Coincidencia por ProductId independiente del idioma
    const byId = filterDealsByLocalizedQuery(sampleDeals, '100500333444', 'fr');
    assert.equal(byId.length, 1);
    assert.equal(byId[0].ProductId, '100500333444');

    // Consulta vacía retorna todo
    assert.equal(filterDealsByLocalizedQuery(sampleDeals, '   ', 'fr').length, 2);
  });

  it('HotDealsGrid.jsx usa exclusivamente selectCatalogDealsSource, resolveLocalizedProductTitle y filterDealsByLocalizedQuery', () => {
    const gridSource = fs.readFileSync(path.join(ROOT_DIR, 'src/components/HotDealsGrid.jsx'), 'utf-8');
    assert.match(gridSource, /fetch\(['"]\/api\/products\?limit=500['"]\)/);
    assert.match(gridSource, /selectCatalogDealsSource\(liveProducts,\s*ALL_DEALS\)/);
    assert.match(gridSource, /resolveLocalizedProductTitle\(deal,\s*localeConfig\.lang\)/);
    assert.match(gridSource, /filterDealsByLocalizedQuery\(base,\s*searchQuery,\s*localeConfig\.lang\)/);
    assert.equal(gridSource.includes('mergeCatalogDeals'), false);
  });
});

describe('3. Exclusive Live DB Source (selectCatalogDealsSource, locales, prerender)', () => {
  const liveDeals = [
    {
      id: 'api-trend-999000111',
      ProductId: '999000111',
      'Image Url': 'https://img.test/live1.jpg',
      'Product Desc': 'Cargador Vivo BD',
      titleI18n: buildAll16Titles('Live Charger 65W'),
      'Origin Price': 'USD 39.99',
      'Discount Price': 'USD 19.99',
      Discount: '50%',
      Currency: 'USD',
      'Promotion Url': 'https://s.click.aliexpress.com/e/live1',
      category: 'tech-gadgets',
      countries: ['global']
    }
  ];

  it('selectCatalogDealsSource nunca mezcla JSON estático cuando liveDeals tiene elementos y cae en fallback solo si está vacío/nulo', () => {
    const selectedLive = selectCatalogDealsSource(liveDeals, STATIC_DEALS);
    assert.equal(selectedLive.length, 1);
    assert.equal(selectedLive[0].ProductId, '999000111');

    assert.equal(selectCatalogDealsSource([], STATIC_DEALS).length, STATIC_DEALS.length);
    assert.equal(selectCatalogDealsSource(null, STATIC_DEALS).length, STATIC_DEALS.length);
    assert.equal(selectCatalogDealsSource(undefined, STATIC_DEALS).length, STATIC_DEALS.length);
  });

  it('getCatalogDealsForMarket y buildStructuredData usan solo liveDeals cuando no está vacío y localizan el título según bandera', () => {
    const frLocale = getLocaleConfig('fr-fr');
    const svLocale = getLocaleConfig('sv-se');

    const frDeals = getCatalogDealsForMarket(frLocale, { liveDeals });
    assert.equal(frDeals.length, 1);
    assert.equal(frDeals[0].ProductId, '999000111');

    const fallbackDeals = getCatalogDealsForMarket(frLocale, { liveDeals: [] });
    assert.ok(fallbackDeals.length > 1);
    assert.equal(fallbackDeals.some((d) => d.ProductId === '999000111'), false);

    const frSchemas = buildStructuredData(frLocale, [], 'https://cuponestech.tech/fr-fr', { type: 'home' }, [], { liveDeals });
    const frItemList = frSchemas.find((s) => s['@type'] === 'ItemList');
    assert.equal(frItemList.numberOfItems, 1);
    assert.equal(frItemList.itemListElement[0].item.name, '[FR] Live Charger 65W');

    const svSchemas = buildStructuredData(svLocale, [], 'https://cuponestech.tech/sv-se', { type: 'home' }, [], { liveDeals });
    const svItemList = svSchemas.find((s) => s['@type'] === 'ItemList');
    assert.equal(svItemList.itemListElement[0].item.name, '[EN] Live Charger 65W');
  });

  it('buildStaticBodyMarkup (prerender-and-sitemap.js) renderiza solo liveDeals con título localizado y hace fallback solo si está vacío', () => {
    const deLocale = getLocaleConfig('de-de');
    const liveHtml = buildStaticBodyMarkup(deLocale, { type: 'home', storeFilter: null }, [], { liveDeals });

    assert.match(liveHtml, /\[DE\] Live Charger 65W/);
    assert.equal(liveHtml.includes(STATIC_DEALS[0]['Product Desc']), false);

    const fallbackHtml = buildStaticBodyMarkup(deLocale, { type: 'home', storeFilter: null }, [], { liveDeals: [] });
    assert.ok(fallbackHtml.includes('deal-static-card'));
    assert.equal(fallbackHtml.includes('[DE] Live Charger 65W'), false);

    const prerenderSource = fs.readFileSync(path.join(ROOT_DIR, 'scripts/prerender-and-sitemap.js'), 'utf-8');
    assert.match(prerenderSource, /getActiveProductsFromDB\(\{\s*limit:\s*500\s*\}\)/);
    assert.match(prerenderSource, /liveDeals:\s*dbProducts/);
  });
});

describe('4. Daily Stock & Anomalous/Invalid Price Deactivation (productRefresh.js)', () => {
  const validFresh = {
    product_id: '100500123456',
    product_title: 'GameSir Cyclone 2 Controller',
    product_main_image_url: 'https://img.test/p.jpg',
    promotion_link: 'https://s.click.aliexpress.com/e/p',
    target_original_price: '50.00',
    target_sale_price: '29.99',
    discount: '40%'
  };

  it('evaluateProductAvailabilityAndPrice detecta falta de stock, campos faltantes y todos los precios anómalos/inválidos', () => {
    assert.deepEqual(evaluateProductAvailabilityAndPrice(null), { valid: false, reason: 'missing_in_api' });

    for (const stockCase of [
      { ...validFresh, available_stock: 0 },
      { ...validFresh, available_stock: '0' },
      { ...validFresh, stock: 0 },
      { ...validFresh, stock: '0' },
      { ...validFresh, is_available: false },
      { ...validFresh, status: 'out_of_stock' },
      { ...validFresh, status: 'offline' },
      { ...validFresh, status: 'unavailable' }
    ]) {
      assert.deepEqual(evaluateProductAvailabilityAndPrice(stockCase), { valid: false, reason: 'out_of_stock' });
    }

    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, promotion_link: '' }),
      { valid: false, reason: 'missing_required_fields' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, product_main_image_url: '' }),
      { valid: false, reason: 'missing_required_fields' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, product_title: '   ' }),
      { valid: false, reason: 'missing_required_fields' }
    );

    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: '0' }),
      { valid: false, reason: 'invalid_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: '0.00' }),
      { valid: false, reason: 'invalid_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: -5 }),
      { valid: false, reason: 'invalid_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: '-5.00' }),
      { valid: false, reason: 'invalid_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: 'USD -5.00' }),
      { valid: false, reason: 'invalid_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: 'abc', target_original_price: '' }),
      { valid: false, reason: 'invalid_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: '0.49', target_original_price: '1.00' }),
      { valid: false, reason: 'anomalous_price_range' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_sale_price: '5000.01', target_original_price: '6000.00' }),
      { valid: false, reason: 'anomalous_price_range' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_original_price: '20.00', target_sale_price: '25.00' }),
      { valid: false, reason: 'anomalous_inverted_price' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice({ ...validFresh, target_original_price: '100.00', target_sale_price: '1.99', discount: '98%' }),
      { valid: false, reason: 'anomalous_discount' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice(
        { ...validFresh, target_original_price: '300.00', target_sale_price: '250.00', discount: '17%' },
        { discount_price: 'USD 20.00' }
      ),
      { valid: false, reason: 'anomalous_price_jump' }
    );
    assert.deepEqual(
      evaluateProductAvailabilityAndPrice(
        { ...validFresh, target_original_price: '100.00', target_sale_price: '4.50', discount: '95%' },
        { discount_price: 'USD 100.00' }
      ),
      { valid: false, reason: 'anomalous_price_jump' }
    );

    assert.deepEqual(
      evaluateProductAvailabilityAndPrice(validFresh, { discount_price: 'USD 32.00' }),
      { valid: true, reason: null }
    );
  });

  it('refreshActiveProductsInDB desactiva productos sin stock/con precio anómalo y rellena title_i18n faltante en sobrevivientes', async () => {
    const updatedTitles = [];
    let deactivatedIds = [];

    const result = await refreshActiveProductsInDB({
      appKey: 'k',
      appSecret: 's',
      deps: {
        getActiveProductsRawFromDB: async () => [
          {
            id: 'api-trend-100001',
            product_id: '100001',
            title: 'Producto Sobreviviente',
            title_i18n: { es: 'Producto Sobreviviente' },
            origin_price: 'USD 40.00',
            discount_price: 'USD 20.00',
            discount: '50%',
            currency: 'USD'
          },
          {
            id: 'api-trend-100002',
            product_id: '100002',
            title: 'Sin Stock',
            origin_price: 'USD 40.00',
            discount_price: 'USD 20.00',
            discount: '50%',
            currency: 'USD'
          },
          {
            id: 'api-trend-100003',
            product_id: '100003',
            title: 'Precio Anómalo',
            origin_price: 'USD 100.00',
            discount_price: 'USD 50.00',
            discount: '50%',
            currency: 'USD'
          }
        ],
        fetchAliExpressProductDetailsBatch: async () => ({
          ok: true,
          products: [
            {
              product_id: '100001',
              product_title: 'Producto Sobreviviente ES',
              target_original_price: '40.00',
              target_sale_price: '19.99',
              discount: '50%',
              promotion_link: 'https://s.click.aliexpress.com/e/100001',
              product_main_image_url: 'https://img.test/100001.jpg'
            },
            {
              product_id: '100002',
              product_title: 'Sin Stock',
              available_stock: 0,
              target_original_price: '40.00',
              target_sale_price: '20.00',
              discount: '50%',
              promotion_link: 'https://s.click.aliexpress.com/e/100002',
              product_main_image_url: 'https://img.test/100002.jpg'
            },
            {
              product_id: '100003',
              product_title: 'Precio Anómalo',
              target_original_price: '100.00',
              target_sale_price: '1.00',
              discount: '99%',
              promotion_link: 'https://s.click.aliexpress.com/e/100003',
              product_main_image_url: 'https://img.test/100003.jpg'
            }
          ]
        }),
        updateProductPricingInDB: async ({ id }) => ({ id }),
        fetchLocalizedTitlesForProducts: async ({ productIds, langs }) => {
          assert.deepEqual(productIds, ['100001']);
          assert.ok(langs.includes('en'));
          assert.equal(langs.includes('es'), false);
          return new Map([['100001', buildAll16Titles('Survivor Product')]]);
        },
        updateProductTitlesInDB: async (payload) => {
          updatedTitles.push(payload);
          return payload;
        },
        deactivateProductsByIdsInDB: async (ids) => {
          deactivatedIds = ids;
          return ids;
        }
      }
    });

    assert.equal(result.updated, 1);
    assert.equal(result.deactivated, 2);
    assert.deepEqual(deactivatedIds.sort(), ['api-trend-100002', 'api-trend-100003']);
    assert.equal(result.deactivatedReasons['api-trend-100002'], 'out_of_stock');
    assert.equal(result.deactivatedReasons['api-trend-100003'], 'anomalous_discount');
    assert.equal(result.titlesBackfilled, 1);
    assert.equal(updatedTitles.length, 1);
    assert.equal(Object.keys(updatedTitles[0].titleI18n).length, 16);
  });
});

describe('5. 11 Canonical Category Balance & Multilingual title_i18n Persistence', () => {
  it('autopilot-trends.js cubre equilibradamente las 11 categorías canónicas y persiste 16 idiomas en runTrendRadar', async () => {
    const countByCat = Object.fromEntries(CATEGORY_SLUGS.map((s) => [s, 0]));
    for (const item of FALLBACK_TREND_QUERIES) {
      assert.ok(CATEGORY_SLUGS.includes(item.category), `Categoría inválida: ${item.category}`);
      countByCat[item.category]++;
    }
    for (const slug of CATEGORY_SLUGS) {
      assert.ok(countByCat[slug] >= 3, `FALLBACK_TREND_QUERIES debe tener >=3 queries para ${slug}`);
    }

    const daily22 = getDailyFallbackQueries(22, 3);
    assert.equal(daily22.length, 22);
    const dailyCounts = Object.fromEntries(CATEGORY_SLUGS.map((s) => [s, 0]));
    for (const item of daily22) dailyCounts[item.category]++;
    for (const slug of CATEGORY_SLUGS) {
      assert.equal(dailyCounts[slug], 2, `getDailyFallbackQueries(22) debe dar 2 queries a ${slug}`);
    }

    let seq = 325680000000;
    const upserted = [];
    const summary = await runTrendRadar({
      appKey: 'k',
      appSecret: 's',
      saveToDb: true,
      deps: {
        collectedTitles: ['Hot deal'],
        // IA solo devuelve 1 categoría: runTrendRadar debe rellenar las otras 10 equilibradamente
        aiCandidates: [{ query: 'GameSir Cyclone 2', category: 'perifericos-gaming' }],
        searchAliExpressProducts: async ({ keywords }) => {
          seq++;
          return [{
            product_id: String(seq),
            product_title: `${keywords} Official`,
            product_main_image_url: `https://img.test/${seq}.jpg`,
            promotion_link: `https://s.click.aliexpress.com/e/${seq}`,
            target_original_price: '49.99',
            target_sale_price: '24.99',
            discount: '50%',
            lastest_volume: 120
          }];
        },
        fetchAliExpressProductDetailsBatch: async ({ productIds, targetLanguage }) => ({
          ok: true,
          products: productIds.map((pid) => ({
            product_id: pid,
            product_title: `[${targetLanguage}] Trend ${pid}`
          }))
        }),
        sleep: async () => {},
        upsertProductToDB: async (prod) => {
          upserted.push(prod);
          return prod;
        },
        pruneStaleAutoProductsInDB: async () => ({ prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 })
      }
    });

    assert.equal(summary.usedAi, false); // <4 aiCandidates -> fallback 22 queries (2 per all 11 categories)
    assert.equal(Object.keys(summary.categoryCounts).length, 11);
    for (const slug of CATEGORY_SLUGS) {
      assert.ok(summary.categoryCounts[slug] >= 1, `Falta producto descubierto en categoría ${slug}`);
    }
    assert.equal(summary.savedToDb, upserted.length);
    for (const prod of upserted) {
      assert.equal(Object.keys(prod.titleI18n).length, 16);
      assert.equal(prod.titleI18n.fr, `[FR] Trend ${prod.productId}`);
    }
  });

  it('runTrendRadar con >=25 aiCandidates sesgados a 1-2 categorías (usedAi=true) limita cap por categoría y rellena las 11 categorías', async () => {
    const skewedAiCandidates = [
      ...Array.from({ length: 15 }, (_, idx) => ({ query: `Gaming Item ${idx + 1}`, category: 'perifericos-gaming' })),
      ...Array.from({ length: 12 }, (_, idx) => ({ query: `Tech Item ${idx + 1}`, category: 'tech-gadgets' }))
    ];
    let seq = 325690000000;
    const searchedQueries = [];

    const summary = await runTrendRadar({
      appKey: 'k',
      appSecret: 's',
      saveToDb: true,
      deps: {
        collectedTitles: ['Hot deal'],
        aiCandidates: skewedAiCandidates,
        searchAliExpressProducts: async ({ keywords }) => {
          searchedQueries.push(keywords);
          seq++;
          return [{
            product_id: String(seq),
            product_title: `${keywords} Official`,
            product_main_image_url: `https://img.test/${seq}.jpg`,
            promotion_link: `https://s.click.aliexpress.com/e/${seq}`,
            target_original_price: '49.99',
            target_sale_price: '24.99',
            discount: '50%',
            lastest_volume: 120
          }];
        },
        fetchAliExpressProductDetailsBatch: async ({ productIds, targetLanguage }) => ({
          ok: true,
          products: productIds.map((pid) => ({
            product_id: pid,
            product_title: `[${targetLanguage}] Trend ${pid}`
          }))
        }),
        sleep: async () => {},
        upsertProductToDB: async (prod) => prod,
        pruneStaleAutoProductsInDB: async () => ({ prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 })
      }
    });

    assert.equal(summary.usedAi, true);
    // Máx 3 queries de perifericos-gaming y 3 de tech-gadgets (cap) + 2 por cada una de las 9 restantes = 24
    assert.equal(summary.candidatesTested, 24);
    assert.equal(searchedQueries.filter((q) => q.startsWith('Gaming Item')).length, 3);
    assert.equal(searchedQueries.filter((q) => q.startsWith('Tech Item')).length, 3);
    assert.equal(Object.keys(summary.categoryCounts).length, 11);
    for (const slug of CATEGORY_SLUGS) {
      assert.ok(summary.categoryCounts[slug] >= 1, `Falta producto descubierto en categoría ${slug} con usedAi=true`);
    }
  });

  it('sync-curated-catalog y sync-gaming-catalog adjuntan titleI18n en los 16 idiomas cuando localize=true', async () => {
    const curatedRes = await curateAllCategoriesCatalog({
      appKey: 'k',
      appSecret: 's',
      localize: true,
      specs: [{
        category: 'tech-gadgets',
        categoryLabel: 'Tech y Gadgets',
        limit: 1,
        minPrice: 10,
        queries: ['UGREEN Nexode 65W']
      }],
      searchFn: async () => [{
        product_id: '325680999001',
        product_title: 'UGREEN Nexode 65W GaN Charger',
        product_main_image_url: 'https://img.test/ugreen.jpg',
        promotion_link: 'https://s.click.aliexpress.com/e/ugreen',
        target_original_price: '39.99',
        target_sale_price: '24.99',
        discount: '38%',
        lastest_volume: 500
      }],
      deps: {
        fetchAliExpressProductDetailsBatch: async ({ productIds, targetLanguage }) => ({
          ok: true,
          products: productIds.map((pid) => ({
            product_id: pid,
            product_title: `[${targetLanguage}] UGREEN 65W`
          }))
        }),
        sleep: async () => {}
      }
    });
    assert.equal(curatedRes.curated.length, 1);
    assert.equal(Object.keys(curatedRes.curated[0].dbProduct.titleI18n).length, 16);
    assert.equal(curatedRes.curated[0].dbProduct.titleI18n.ja, '[JA] UGREEN 65W');

    const gamingRes = await curateGamingCatalog({
      appKey: 'k',
      appSecret: 's',
      localize: true,
      specs: [{
        family: 'GameSir Nova 2 Lite',
        queries: ['GameSir Nova 2 Lite'],
        limit: 1,
        minPrice: 15,
        brandRe: /gamesir/i,
        modelRe: /nova\s*2\s*lite/i
      }],
      searchFn: async () => [{
        product_id: '325680999002',
        product_title: 'GameSir Nova 2 Lite Hall Effect Controller',
        product_main_image_url: 'https://img.test/nova2.jpg',
        promotion_link: 'https://s.click.aliexpress.com/e/nova2',
        target_original_price: '35.00',
        target_sale_price: '21.99',
        discount: '37%',
        lastest_volume: 300
      }],
      deps: {
        fetchAliExpressProductDetailsBatch: async ({ productIds, targetLanguage }) => ({
          ok: true,
          products: productIds.map((pid) => ({
            product_id: pid,
            product_title: `[${targetLanguage}] GameSir Nova 2 Lite`
          }))
        }),
        sleep: async () => {}
      }
    });
    assert.equal(gamingRes.curated.length, 1);
    assert.equal(Object.keys(gamingRes.curated[0].dbProduct.titleI18n).length, 16);
    assert.equal(gamingRes.curated[0].dbProduct.titleI18n.ko, '[KO] GameSir Nova 2 Lite');
  });

  it('POST /api/products enriquece 16 idiomas para ID numérico y mantiene compatibilidad con deep link manual sin ID numérico', async () => {
    const persisted = [];
    const handler = createProductsHandler({
      isDbConfigured: () => true,
      appKey: 'k',
      appSecret: 's',
      omnirouteApiKey: '',
      fetchLocalizedTitlesForProducts: async ({ productIds }) => {
        const map = new Map();
        for (const id of productIds) {
          map.set(id, buildAll16Titles(`AliExpress Item ${id}`));
        }
        return map;
      },
      upsertProductToDB: async (prod) => {
        persisted.push(prod);
        return mapDbProductToCatalogDeal({
          ...prod,
          product_id: prod.productId,
          tracking_url: prod.trackingUrl,
          image_url: prod.imageUrl,
          origin_price: prod.originPrice,
          discount_price: prod.discountPrice,
          category_label: prod.categoryLabel,
          title_i18n: prod.titleI18n
        });
      }
    });

    process.env.ADMIN_SECRET = 'test_secret_i18n';
    try {
      // 1) Alta con ID numérico en URL de AliExpress -> enriquece 16 idiomas automáticamente
      const numRes = createMockRes();
      await handler({
        method: 'POST',
        headers: { 'x-admin-secret': 'test_secret_i18n' },
        body: {
          trackingUrl: 'https://www.aliexpress.com/item/100500778899.html',
          imageInput: 'https://ae-pic-a1.aliexpress-media.com/kf/demo.png',
          title: 'Producto Numérico',
          category: 'tech-gadgets'
        }
      }, numRes);
      assert.equal(numRes.statusCode, 201);
      assert.equal(numRes.body.product.ProductId, '100500778899');
      assert.equal(Object.keys(numRes.body.product.titleI18n).length, 16);
      assert.equal(resolveLocalizedProductTitle(numRes.body.product, 'de'), '[DE] AliExpress Item 100500778899');

      // 2) Alta manual deep link SIN ID numérico y sin OMNIROUTE_API_KEY -> guarda sin fallar y hace fallback a Product Desc
      const manualRes = createMockRes();
      await handler({
        method: 'POST',
        headers: { 'x-admin-secret': 'test_secret_i18n' },
        body: {
          trackingUrl: 'https://s.click.aliexpress.com/deep_link.htm?aff_short_key=abc&dl_target_url=1',
          imageInput: 'https://ae-pic-a1.aliexpress-media.com/kf/manual.png',
          title: 'Producto Manual Sin ID Numérico',
          category: 'tech-gadgets'
        }
      }, manualRes);
      assert.equal(manualRes.statusCode, 201);
      assert.equal(isNumericAliExpressId(manualRes.body.product.ProductId), false);
      assert.deepEqual(manualRes.body.product.titleI18n, {});
      assert.equal(resolveLocalizedProductTitle(manualRes.body.product, 'fr'), 'Producto Manual Sin ID Numérico');

      // 3) Alta manual no numérica con OmniRoute mockeado
      const omniHandler = createProductsHandler({
        isDbConfigured: () => true,
        omnirouteApiKey: 'omni-test-key',
        translateTitleFallbackWithOmniRoute: async () => buildAll16Titles('Translated Manual'),
        upsertProductToDB: async (prod) => mapDbProductToCatalogDeal({
          ...prod,
          product_id: prod.productId,
          tracking_url: prod.trackingUrl,
          image_url: prod.imageUrl,
          title_i18n: prod.titleI18n
        })
      });
      const omniRes = createMockRes();
      await omniHandler({
        method: 'POST',
        headers: { 'x-admin-secret': 'test_secret_i18n' },
        body: {
          trackingUrl: 'https://s.click.aliexpress.com/e/_manualxyz',
          imageInput: 'https://ae-pic-a1.aliexpress-media.com/kf/manual2.png',
          title: 'Producto Manual Traducible',
          category: 'tech-gadgets'
        }
      }, omniRes);
      assert.equal(omniRes.statusCode, 201);
      assert.equal(Object.keys(omniRes.body.product.titleI18n).length, 16);
      assert.equal(resolveLocalizedProductTitle(omniRes.body.product, 'pl'), '[PL] Translated Manual');

      // 4) Si enrichmentTimeoutMs vence durante POST /api/products, el producto igual se persiste (201)
      const timeoutHandler = createProductsHandler({
        isDbConfigured: () => true,
        appKey: 'k',
        appSecret: 's',
        enrichmentTimeoutMs: 500,
        fetchLocalizedTitlesForProducts: async ({ delayMs, maxRetries }) => {
          assert.equal(delayMs, 80);
          assert.equal(maxRetries, 1);
          await new Promise((resolve) => {
            const t = setTimeout(resolve, 650);
            if (typeof t.unref === 'function') t.unref();
          });
          return new Map([['100500778800', buildAll16Titles('Late Title')]]);
        },
        upsertProductToDB: async (prod) => mapDbProductToCatalogDeal({
          ...prod,
          product_id: prod.productId,
          tracking_url: prod.trackingUrl,
          image_url: prod.imageUrl,
          title_i18n: prod.titleI18n
        })
      });
      const timeoutRes = createMockRes();
      await timeoutHandler({
        method: 'POST',
        headers: { 'x-admin-secret': 'test_secret_i18n' },
        body: {
          trackingUrl: 'https://www.aliexpress.com/item/100500778800.html',
          imageInput: 'https://ae-pic-a1.aliexpress-media.com/kf/timeout.png',
          title: 'Producto Timeout Fallback',
          category: 'tech-gadgets'
        }
      }, timeoutRes);
      assert.equal(timeoutRes.statusCode, 201);
      assert.equal(timeoutRes.body.ok, true);
      assert.equal(timeoutRes.body.product.ProductId, '100500778800');
      assert.equal(resolveLocalizedProductTitle(timeoutRes.body.product, 'en'), 'Producto Timeout Fallback');
    } finally {
      delete process.env.ADMIN_SECRET;
    }

    assert.equal(persisted.length, 2);
  });

  it('dbClient (ensureProductsSchema, upsertProductToDB, updateProductTitlesInDB) persiste y fusiona title_i18n JSONB sin sobrescribir traducciones', async () => {
    const queries = [];
    const mockPool = {
      async query(sql, values = []) {
        queries.push({ sql, values });
        if (sql.includes('INSERT INTO public.cuponestech_products')) {
          return {
            rows: [{
              id: values[0],
              product_id: values[1],
              title: values[3],
              tracking_url: values[4],
              image_url: values[5],
              category: values[10],
              category_label: values[11],
              countries: values[12],
              title_i18n: JSON.parse(values[14])
            }]
          };
        }
        if (sql.includes('UPDATE public.cuponestech_products')) {
          return {
            rows: [{ id: values[0], title_i18n: JSON.parse(values[1]) }]
          };
        }
        return { rows: [] };
      }
    };

    await ensureProductsSchema(mockPool);
    assert.ok(queries[0].sql.includes('ADD COLUMN IF NOT EXISTS title_i18n JSONB NOT NULL DEFAULT'));

    const saved = await upsertProductToDB({
      id: 'api-trend-123456',
      productId: '123456',
      title: 'Título ES',
      titleI18n: { ES: '  Título ES ', en: 'English Title', bad: 'ignored' },
      trackingUrl: 'https://s.click.aliexpress.com/e/123',
      imageUrl: 'https://img.test/123.jpg',
      category: 'tech-gadgets'
    }, mockPool);

    const insertCall = queries.find((q) => q.sql.includes('INSERT INTO public.cuponestech_products'));
    assert.ok(insertCall.sql.includes("COALESCE(public.cuponestech_products.title_i18n, '{}'::jsonb) || EXCLUDED.title_i18n"));
    assert.deepEqual(saved.titleI18n, { es: 'Título ES', en: 'English Title' });

    const updated = await updateProductTitlesInDB({
      id: 'api-trend-123456',
      titleI18n: { fr: 'Titre FR' },
      title: 'Fallback Title'
    }, mockPool);
    const updateCall = queries.find((q) => q.sql.includes('SET title_i18n = COALESCE(title_i18n'));
    assert.ok(updateCall);
    assert.equal(updateCall.sql.includes('is_active ='), false);
    assert.equal(updated.id, 'api-trend-123456');
  });

  it('productLocalization (fetchLocalizedTitlesForProducts, translateTitleFallbackWithOmniRoute) reintenta fallos y maneja errores sin romper', async () => {
    let attemptsForEs = 0;
    const calls = [];
    const map = await fetchLocalizedTitlesForProducts({
      productIds: ['100500111222', 'ss-non-numeric', '100500111222'],
      langs: ['es', 'en'],
      batchSize: 40,
      delayMs: 0,
      maxRetries: 2,
      deps: {
        sleep: async () => {},
        fetchAliExpressProductDetailsBatch: async ({ productIds, targetLanguage }) => {
          calls.push({ productIds, targetLanguage });
          if (targetLanguage === 'ES' && attemptsForEs === 0) {
            attemptsForEs++;
            return { ok: false, products: [] };
          }
          return {
            ok: true,
            products: productIds.map((pid) => ({
              product_id: pid,
              product_title: `${targetLanguage}-${pid}`
            }))
          };
        }
      }
    });

    assert.equal(calls.length, 3); // ES fail + ES retry + EN ok
    assert.deepEqual(map.get('100500111222'), {
      es: 'ES-100500111222',
      en: 'EN-100500111222'
    });
    assert.equal(map.has('ss-non-numeric'), false);

    // translateTitleFallbackWithOmniRoute: sin clave -> {}, JSON fenced -> normalizado, error -> {}
    assert.deepEqual(await translateTitleFallbackWithOmniRoute({ title: 'Algo', omnirouteApiKey: '' }), {});
    const translated = await translateTitleFallbackWithOmniRoute({
      title: 'Teclado',
      omnirouteApiKey: 'key',
      fetchImpl: async () => ({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: '```json\n{"es":"Teclado","en":"Keyboard","fr":"Clavier"}\n```' } }]
        })
      })
    });
    assert.deepEqual(translated, { es: 'Teclado', en: 'Keyboard', fr: 'Clavier' });

    const safeErr = await translateTitleFallbackWithOmniRoute({
      title: 'Teclado',
      omnirouteApiKey: 'key',
      fetchImpl: async () => { throw new Error('network down'); }
    });
    assert.deepEqual(safeErr, {});

    assert.equal(getMissingNativeLangs({ es: 'Hola', en: 'Hello' }).length, 14);
    const enrichedList = await enrichProductsWithLocalizedTitles([
      { dbProduct: { productId: '100500111222', title: 'Fallback' } }
    ], {
      delayMs: 0,
      deps: {
        sleep: async () => {},
        fetchLocalizedTitlesForProducts: async () => new Map([['100500111222', buildAll16Titles('Enriched')]])
      }
    });
    assert.equal(Object.keys(enrichedList[0].dbProduct.titleI18n).length, 16);
    assert.equal((await getActiveProductsRawFromDB(10, null)).length, 0);
  });

  it('backfill-product-titles.js ejecuta dry-run sin mutar y actualiza idempotente los 16 idiomas en ejecución mockeada', async () => {
    const sampleRows = [
      { id: 'api-trend-1005001', product_id: '1005001', title: 'Prod 1', title_i18n: { es: 'Prod 1 ES' } },
      { id: 'api-trend-1005002', product_id: '1005002', title: 'Prod 2', title_i18n: buildAll16Titles('Complete') },
      { id: 'manual-ss-abc', product_id: 'ss-abc', title: 'Manual Prod', title_i18n: {} }
    ];

    let fetchCalled = false;
    let updateCalled = false;
    const drySummary = await backfillProductTitles({
      dryRun: true,
      deps: {
        getActiveProductsRawFromDB: async () => sampleRows,
        fetchLocalizedTitlesForProducts: async () => {
          fetchCalled = true;
          return new Map();
        },
        updateProductTitlesInDB: async () => {
          updateCalled = true;
          return null;
        }
      }
    });

    assert.equal(drySummary.dryRun, true);
    assert.equal(drySummary.totalActive, 3);
    assert.equal(drySummary.numericCount, 2);
    assert.equal(drySummary.nonNumericCount, 1);
    assert.equal(drySummary.needingUpdate, 1);
    assert.equal(fetchCalled, false);
    assert.equal(updateCalled, false);

    const dbUpdates = [];
    const liveSummary = await backfillProductTitles({
      appKey: 'k',
      appSecret: 's',
      delayMs: 0,
      dryRun: false,
      deps: {
        getActiveProductsRawFromDB: async () => sampleRows,
        fetchLocalizedTitlesForProducts: async ({ productIds, langs }) => {
          assert.deepEqual(productIds, ['1005001']);
          assert.equal(langs.length, 15); // falta todo menos 'es'
          return new Map([['1005001', buildAll16Titles('Backfilled 1')]]);
        },
        updateProductTitlesInDB: async (payload) => {
          dbUpdates.push(payload);
          return payload;
        }
      }
    });

    assert.equal(liveSummary.updated, 1);
    assert.equal(liveSummary.updateErrors, 0);
    assert.equal(dbUpdates.length, 1);
    assert.equal(Object.keys(dbUpdates[0].titleI18n).length, 16);
    assert.equal(liveSummary.coverageByLang.en, 2);
    assert.equal(liveSummary.coverageByLang.ru, 2);
  });
});
