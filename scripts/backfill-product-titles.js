/**
 * BACKFILL IDEMPOTENTE DE TÍTULOS MULTILINGÜES (16 IDIOMAS NATIVOS)
 * -----------------------------------------------------------------
 * Lee los productos activos en `public.cuponestech_products`, detecta cuáles
 * carecen de alguno de los 16 idiomas nativos (`EN..HE`), consulta lotes de 40
 * en AliExpress Open Platform con pacing y reintentos exponenciales, y persiste
 * `title_i18n` sin alterar `is_active` ni precios.
 *
 * Uso:
 *   node --env-file=.env scripts/backfill-product-titles.js --dry-run
 *   node --env-file=.env scripts/backfill-product-titles.js
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getActiveProductsRawFromDB,
  updateProductTitlesInDB
} from '../src/data/dbClient.js';
import {
  fetchLocalizedTitlesForProducts,
  translateTitleFallbackWithOmniRoute,
  isNumericAliExpressId,
  getMissingNativeLangs
} from '../src/data/productLocalization.js';
import {
  NATIVE_PRODUCT_LANGS,
  normalizeTitleI18n
} from '../src/utils/manualCatalog.js';

const __filename = fileURLToPath(import.meta.url);

export async function backfillProductTitles({
  appKey,
  appSecret,
  trackingId = 'default',
  omnirouteApiKey = '',
  limit = 500,
  batchSize = 40,
  delayMs = 280,
  maxRetries = 3,
  dryRun = false,
  deps = {}
} = {}) {
  const getRaw = deps.getActiveProductsRawFromDB || getActiveProductsRawFromDB;
  const updateTitles = deps.updateProductTitlesInDB || updateProductTitlesInDB;
  const fetchTitles = deps.fetchLocalizedTitlesForProducts || fetchLocalizedTitlesForProducts;
  const translateFallback = deps.translateTitleFallbackWithOmniRoute || translateTitleFallbackWithOmniRoute;

  const rows = await getRaw(limit);
  const numericRows = [];
  const nonNumericRows = [];

  for (const row of rows) {
    const pid = String(row?.product_id || '').trim();
    if (isNumericAliExpressId(pid)) {
      numericRows.push({ ...row, product_id: pid });
    } else {
      nonNumericRows.push({ ...row, product_id: pid });
    }
  }

  const numericNeedingUpdate = [];
  const missingLangUnion = new Set();

  for (const row of numericRows) {
    const missing = getMissingNativeLangs(row.title_i18n, NATIVE_PRODUCT_LANGS);
    if (missing.length > 0) {
      numericNeedingUpdate.push({ row, missing });
      for (const l of missing) missingLangUnion.add(l);
    }
  }

  let titlesMap = new Map();
  if (!dryRun && numericNeedingUpdate.length > 0) {
    titlesMap = await fetchTitles({
      productIds: numericNeedingUpdate.map((x) => x.row.product_id),
      langs: [...missingLangUnion],
      batchSize,
      appKey,
      appSecret,
      trackingId,
      delayMs,
      maxRetries,
      deps
    });
  }

  let updated = 0;
  let updateErrors = 0;
  const finalMapsById = new Map();

  for (const row of rows) {
    finalMapsById.set(row.id, normalizeTitleI18n(row.title_i18n));
  }

  if (!dryRun) {
    for (const { row } of numericNeedingUpdate) {
      const existing = normalizeTitleI18n(row.title_i18n);
      const fetched = titlesMap instanceof Map ? normalizeTitleI18n(titlesMap.get(row.product_id)) : {};
      const merged = { ...existing, ...fetched };
      if (Object.keys(merged).length === 0 && row.title) {
        merged.es = String(row.title).trim();
      }
      finalMapsById.set(row.id, merged);

      if (Object.keys(fetched).length > 0) {
        try {
          await updateTitles({
            id: row.id,
            titleI18n: merged,
            title: row.title || merged.es || merged.en || ''
          });
          updated++;
        } catch {
          updateErrors++;
        }
      }
    }

    if (omnirouteApiKey) {
      for (const row of nonNumericRows) {
        const missing = getMissingNativeLangs(row.title_i18n, NATIVE_PRODUCT_LANGS);
        if (missing.length === 0 || !row.title) continue;
        const existing = normalizeTitleI18n(row.title_i18n);
        const translated = await translateFallback({
          title: row.title,
          sourceLang: 'es',
          omnirouteApiKey
        });
        const merged = { ...translated, ...existing };
        finalMapsById.set(row.id, merged);
        if (Object.keys(merged).length > Object.keys(existing).length) {
          try {
            await updateTitles({
              id: row.id,
              titleI18n: merged,
              title: row.title || merged.es || merged.en || ''
            });
            updated++;
          } catch {
            updateErrors++;
          }
        }
      }
    }
  }

  const coverageByLang = Object.fromEntries(NATIVE_PRODUCT_LANGS.map((l) => [l, 0]));
  for (const map of finalMapsById.values()) {
    for (const lang of NATIVE_PRODUCT_LANGS) {
      if (map[lang]) coverageByLang[lang]++;
    }
  }

  const sample = rows.slice(0, 3).map((row) => {
    const map = finalMapsById.get(row.id) || {};
    return {
      id: row.id,
      productId: row.product_id,
      langsCount: Object.keys(map).length,
      es: map.es || '',
      en: map.en || '',
      fr: map.fr || '',
      de: map.de || '',
      pt: map.pt || '',
      ru: map.ru || ''
    };
  });

  return {
    dryRun,
    totalActive: rows.length,
    numericCount: numericRows.length,
    nonNumericCount: nonNumericRows.length,
    needingUpdate: numericNeedingUpdate.length,
    missingLangsRequested: [...missingLangUnion],
    updated,
    updateErrors,
    coverageByLang,
    sample
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const dryRun = process.argv.includes('--dry-run');
  const appKey = process.env.ALI_APP_KEY;
  const appSecret = process.env.ALI_APP_SECRET;
  const trackingId = process.env.ALI_TRACKING_ID || 'default';
  const omnirouteApiKey = process.env.OMNIROUTE_API_KEY || '';

  if (!dryRun && (!appKey || !appSecret)) {
    console.error('Error: Faltan ALI_APP_KEY o ALI_APP_SECRET en .env');
    process.exit(1);
  }
  if (!dryRun && !process.env.DATABASE_URL) {
    console.error('Error: Falta DATABASE_URL en .env');
    process.exit(1);
  }

  backfillProductTitles({
    appKey,
    appSecret,
    trackingId,
    omnirouteApiKey,
    dryRun
  })
    .then((summary) => {
      console.log('=== BACKFILL DE TÍTULOS MULTILINGÜES COMPLETADO ===');
      console.log(JSON.stringify(summary, null, 2));
      process.exit(0);
    })
    .catch((err) => {
      console.error('Error fatal en backfill-product-titles:', err.message);
      process.exit(1);
    });
}
