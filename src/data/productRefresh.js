/**
 * REFRESCO AUTOMÁTICO DE PRECIOS, DESCUENTOS Y DISPONIBILIDAD EN ALIEXPRESS
 * -------------------------------------------------------------------------
 * Consulta `aliexpress.affiliate.productdetail.get` en lotes para actualizar
 * precios/descuentos vigentes en `public.cuponestech_products` y desactivar
 * productos que dejaron de estar disponibles o perdieron stock/enlace.
 */
import { fetchAliExpressProductDetailsBatch } from './affiliateClients.js';
import {
  getActiveProductsRawFromDB,
  updateProductPricingInDB,
  updateProductTitlesInDB,
  deactivateProductsByIdsInDB
} from './dbClient.js';
import {
  fetchLocalizedTitlesForProducts,
  getMissingNativeLangs
} from './productLocalization.js';
import { normalizeTitleI18n } from '../utils/manualCatalog.js';

function parsePriceNumber(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  const str = String(raw || '').trim();
  if (!str) return NaN;
  const cleaned = str.replace(/[^\d.-]/g, '');
  if (!cleaned) return NaN;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function formatDiscountValue(rawDiscount) {
  const str = String(rawDiscount || '').trim();
  if (!str) return '';
  const num = Number(str.replace(/[^\d.]/g, ''));
  if (!Number.isFinite(num) || num <= 0) return '';
  return `${Math.round(num)}%`;
}

export function evaluateProductAvailabilityAndPrice(fresh, prevRow = null) {
  if (!fresh || typeof fresh !== 'object') {
    return { valid: false, reason: 'missing_in_api' };
  }

  if (
    fresh.available_stock === 0 ||
    fresh.available_stock === '0' ||
    fresh.stock === 0 ||
    fresh.stock === '0' ||
    fresh.is_available === false ||
    /^(offline|inactive|unavailable|out_of_stock)$/i.test(String(fresh.status || '').trim())
  ) {
    return { valid: false, reason: 'out_of_stock' };
  }

  const hasPromoLink = Boolean(String(fresh.promotion_link || '').trim());
  const hasImage = Boolean(String(fresh.product_main_image_url || '').trim());
  const hasEmptyExplicitTitle = 'product_title' in fresh && !String(fresh.product_title || '').trim();
  if (!hasPromoLink || !hasImage || hasEmptyExplicitTitle) {
    return { valid: false, reason: 'missing_required_fields' };
  }

  const origVal = fresh.target_original_price ?? fresh.original_price ?? '';
  const saleVal = fresh.target_sale_price ?? fresh.sale_price ?? origVal;
  const salePrice = parsePriceNumber(saleVal);

  if (!Number.isFinite(salePrice) || salePrice <= 0) {
    return { valid: false, reason: 'invalid_price' };
  }
  if (salePrice < 0.50 || salePrice > 5000) {
    return { valid: false, reason: 'anomalous_price_range' };
  }

  const origPrice = parsePriceNumber(origVal);
  if (Number.isFinite(origPrice) && origPrice > 0 && salePrice > origPrice * 1.01) {
    return { valid: false, reason: 'anomalous_inverted_price' };
  }

  const discountPct = parsePriceNumber(fresh.discount);
  if (Number.isFinite(discountPct) && discountPct >= 98 && Number.isFinite(origPrice) && origPrice > 0) {
    return { valid: false, reason: 'anomalous_discount' };
  }

  const prevSalePrice = parsePriceNumber(prevRow?.discount_price || prevRow?.origin_price);
  if (Number.isFinite(prevSalePrice) && prevSalePrice >= 5) {
    if (salePrice > prevSalePrice * 10 || salePrice < prevSalePrice * 0.05) {
      return { valid: false, reason: 'anomalous_price_jump' };
    }
  }

  return { valid: true, reason: null };
}

export async function refreshActiveProductsInDB({
  appKey,
  appSecret,
  trackingId = 'default',
  batchSize = 40,
  deps = {}
} = {}) {
  const getRaw = deps.getActiveProductsRawFromDB || getActiveProductsRawFromDB;
  const fetchBatch = deps.fetchAliExpressProductDetailsBatch || fetchAliExpressProductDetailsBatch;
  const updatePricing = deps.updateProductPricingInDB || updateProductPricingInDB;
  const deactivateMany = deps.deactivateProductsByIdsInDB || deactivateProductsByIdsInDB;
  const fetchTitles = deps.fetchLocalizedTitlesForProducts || (deps.fetchAliExpressProductDetailsBatch ? null : fetchLocalizedTitlesForProducts);
  const updateTitles = deps.updateProductTitlesInDB || (deps.updateProductPricingInDB ? null : updateProductTitlesInDB);

  const rows = await getRaw(1000);
  const numericRows = [];
  let skippedNonNumeric = 0;

  for (const row of rows) {
    const pid = String(row?.product_id || '').trim();
    if (/^\d{6,}$/.test(pid)) {
      numericRows.push({ ...row, product_id: pid });
    } else {
      skippedNonNumeric++;
    }
  }

  let checked = 0;
  let updated = 0;
  let priceChanged = 0;
  let batchErrors = 0;
  let titlesBackfilled = 0;
  const toDeactivate = [];
  const deactivatedReasons = {};
  const survivingForI18n = [];

  for (let i = 0; i < numericRows.length; i += batchSize) {
    const batch = numericRows.slice(i, i + batchSize);
    const productIds = batch.map((r) => r.product_id);
    checked += batch.length;

    let res;
    try {
      res = await fetchBatch({
        productIds,
        targetCurrency: 'USD',
        targetLanguage: 'ES',
        country: 'US',
        appKey,
        appSecret,
        trackingId
      });
    } catch {
      batchErrors++;
      continue;
    }

    if (!res?.ok) {
      batchErrors++;
      continue;
    }

    const returnedProducts = Array.isArray(res.products) ? res.products : [];
    // Circuit breaker: si un lote >= 5 devuelve 0 resultados, evitar falsa desactivación masiva
    if (batch.length >= 5 && returnedProducts.length === 0) {
      batchErrors++;
      continue;
    }

    const byPid = new Map();
    for (const p of returnedProducts) {
      if (p?.product_id) byPid.set(String(p.product_id), p);
    }

    const pendingUpdates = [];

    for (const row of batch) {
      const fresh = byPid.get(row.product_id);
      const evaluation = evaluateProductAvailabilityAndPrice(fresh, row);
      if (!evaluation.valid) {
        toDeactivate.push(row.id);
        deactivatedReasons[row.id] = evaluation.reason;
        continue;
      }

      const currency = String(fresh.target_sale_price_currency || fresh.sale_price_currency || row.currency || 'USD').toUpperCase();
      const origVal = fresh.target_original_price || fresh.original_price || '';
      const saleVal = fresh.target_sale_price || fresh.sale_price || origVal || '';
      const originPrice = origVal ? `${currency} ${origVal}` : (row.origin_price || '');
      const discountPrice = saleVal ? `${currency} ${saleVal}` : (row.discount_price || '');
      const discount = formatDiscountValue(fresh.discount);
      const trackingUrl = fresh.promotion_link || '';
      const imageUrl = fresh.product_main_image_url || '';

      const hasChanged =
        originPrice !== (row.origin_price || '') ||
        discountPrice !== (row.discount_price || '') ||
        discount !== (row.discount || '');

      if (hasChanged) priceChanged++;

      pendingUpdates.push({
        id: row.id,
        originPrice,
        discountPrice,
        previousDiscountPrice: discountPrice !== (row.discount_price || '') ? (row.discount_price || '') : undefined,
        discount,
        currency,
        trackingUrl,
        imageUrl
      });

      const missingLangs = getMissingNativeLangs(row.title_i18n);
      if (missingLangs.length > 0) {
        survivingForI18n.push({ row, fresh, missingLangs });
      }
    }

    const writeConcurrency = 5;
    for (let u = 0; u < pendingUpdates.length; u += writeConcurrency) {
      const chunk = pendingUpdates.slice(u, u + writeConcurrency);
      await Promise.all(chunk.map((payload) => updatePricing(payload)));
      updated += chunk.length;
    }
  }

  if (fetchTitles && updateTitles && survivingForI18n.length > 0) {
    const missingLangSet = new Set();
    const pidsNeedingI18n = [];
    for (const item of survivingForI18n) {
      pidsNeedingI18n.push(item.row.product_id);
      for (const l of item.missingLangs) missingLangSet.add(l);
    }

    try {
      const fetchedMap = await fetchTitles({
        productIds: pidsNeedingI18n,
        langs: [...missingLangSet],
        batchSize,
        appKey,
        appSecret,
        trackingId
      });

      for (const item of survivingForI18n) {
        const apiTitles = fetchedMap instanceof Map ? normalizeTitleI18n(fetchedMap.get(item.row.product_id)) : {};
        const esFallback = String(item.fresh?.product_title || item.row.title || '').trim();
        const combined = {
          ...normalizeTitleI18n(item.row.title_i18n),
          ...(esFallback ? { es: esFallback } : {}),
          ...apiTitles
        };
        if (Object.keys(combined).length > 0) {
          await updateTitles({
            id: item.row.id,
            titleI18n: combined,
            title: item.row.title || combined.es || combined.en || ''
          });
          titlesBackfilled++;
        }
      }
    } catch {
      // No bloquear el refresco diario de precios si falla la localización secundaria
    }
  }

  const deactivatedIds = toDeactivate.length ? await deactivateMany(toDeactivate) : [];

  return {
    status: 'CONNECTED',
    checked,
    updated,
    priceChanged,
    deactivated: deactivatedIds.length,
    deactivatedIds,
    deactivatedReasons,
    titlesBackfilled,
    skippedNonNumeric,
    batchErrors
  };
}
