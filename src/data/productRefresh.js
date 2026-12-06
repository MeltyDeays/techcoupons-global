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
  deactivateProductsByIdsInDB
} from './dbClient.js';

function formatDiscountValue(rawDiscount) {
  const str = String(rawDiscount || '').trim();
  if (!str) return '';
  const num = Number(str.replace(/[^\d.]/g, ''));
  if (!Number.isFinite(num) || num <= 0) return '';
  return `${Math.round(num)}%`;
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
  const toDeactivate = [];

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
      if (!fresh) {
        toDeactivate.push(row.id);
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
        discount,
        currency,
        trackingUrl,
        imageUrl
      });
    }

    const writeConcurrency = 5;
    for (let u = 0; u < pendingUpdates.length; u += writeConcurrency) {
      const chunk = pendingUpdates.slice(u, u + writeConcurrency);
      await Promise.all(chunk.map((payload) => updatePricing(payload)));
      updated += chunk.length;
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
    skippedNonNumeric,
    batchErrors
  };
}
