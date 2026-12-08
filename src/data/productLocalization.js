/**
 * LOCALIZACIÓN MULTILINGÜE DE TÍTULOS DE PRODUCTOS (16 IDIOMAS NATIVOS)
 * ----------------------------------------------------------------------
 * Obtiene títulos nativos por lotes desde `aliexpress.affiliate.productdetail.get`
 * para los 16 idiomas soportados (EN..HE) con pacing y reintentos exponenciales,
 * más traducción de respaldo opcional vía OmniRoute para productos manuales sin ID numérico.
 */
import { fetchAliExpressProductDetailsBatch } from './affiliateClients.js';
import {
  NATIVE_PRODUCT_LANGS,
  NATIVE_PRODUCT_LANG_SET,
  normalizeTitleI18n
} from '../utils/manualCatalog.js';

const sleep = (ms) => (ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve());

export function isNumericAliExpressId(id) {
  return /^\d{6,}$/.test(String(id || '').trim());
}

export function getMissingNativeLangs(titleI18n, langs = NATIVE_PRODUCT_LANGS) {
  const normalized = normalizeTitleI18n(titleI18n);
  return langs.filter((lang) => !normalized[lang]);
}

export async function fetchLocalizedTitlesForProducts({
  productIds = [],
  batchSize = 40,
  langs = NATIVE_PRODUCT_LANGS,
  appKey,
  appSecret,
  trackingId = 'default',
  delayMs = 280,
  maxRetries = 3,
  deps = {}
} = {}) {
  const result = new Map();
  const fetchBatch = deps.fetchAliExpressProductDetailsBatch || fetchAliExpressProductDetailsBatch;
  const sleepFn = deps.sleep || sleep;

  const cleanIds = [...new Set(
    (Array.isArray(productIds) ? productIds : [])
      .map((id) => String(id || '').trim())
      .filter(isNumericAliExpressId)
  )];

  if (!cleanIds.length) return result;
  if (!deps.fetchAliExpressProductDetailsBatch && (!appKey || !appSecret)) {
    return result;
  }

  const cleanLangs = [...new Set(
    (Array.isArray(langs) ? langs : NATIVE_PRODUCT_LANGS)
      .map((l) => String(l || '').trim().toLowerCase().split('-')[0])
      .filter((l) => NATIVE_PRODUCT_LANG_SET.has(l))
  )];

  const safeBatchSize = Math.min(Math.max(Number(batchSize) || 40, 1), 40);
  const retries = Math.max(0, Number(maxRetries) ?? 3);
  const baseDelay = Math.max(0, Number(delayMs) ?? 280);
  let requestIndex = 0;

  for (const lang of cleanLangs) {
    const apiLang = lang.toUpperCase();

    for (let i = 0; i < cleanIds.length; i += safeBatchSize) {
      const batchIds = cleanIds.slice(i, i + safeBatchSize);

      if (requestIndex > 0 && baseDelay > 0) {
        await sleepFn(baseDelay);
      }
      requestIndex++;

      let res = null;
      for (let attempt = 0; attempt <= retries; attempt++) {
        try {
          res = await fetchBatch({
            productIds: batchIds,
            targetCurrency: 'USD',
            targetLanguage: apiLang,
            country: 'US',
            appKey,
            appSecret,
            trackingId
          });
          if (res?.ok) break;
        } catch {
          res = null;
        }

        if (attempt < retries) {
          const backoff = baseDelay > 0 ? baseDelay * Math.pow(2, attempt + 1) : 0;
          await sleepFn(backoff);
        }
      }

      if (!res?.ok || !Array.isArray(res.products)) continue;

      for (const p of res.products) {
        const pid = String(p?.product_id || '').trim();
        const title = String(p?.product_title || '').trim();
        if (!pid || !title) continue;
        if (!result.has(pid)) result.set(pid, {});
        result.get(pid)[lang] = title;
      }
    }
  }

  return result;
}

export async function translateTitleFallbackWithOmniRoute({
  title,
  sourceLang = 'es',
  omnirouteApiKey,
  fetchImpl = fetch
} = {}) {
  const cleanTitle = String(title || '').trim();
  if (!cleanTitle || !omnirouteApiKey) return {};

  const prompt = [
    `Translate this e-commerce product title from "${sourceLang}" into concise, natural product titles for each of these 16 ISO language codes: ${NATIVE_PRODUCT_LANGS.join(', ')}.`,
    'Keep brand names, model numbers, and technical specs unchanged.',
    'Return ONLY a valid JSON object mapping each 2-letter lowercase language code to its translated string.',
    `Title: ${cleanTitle}`
  ].join('\n');

  for (const model of ['qwen/qwen3.8-27b', 'combo/free']) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetchImpl('https://omniroute-ai-gateway-u9zh.onrender.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${omnirouteApiKey}`
        },
        body: JSON.stringify({
          model,
          max_tokens: 1200,
          temperature: 0.2,
          messages: [{ role: 'user', content: prompt }]
        }),
        signal: controller.signal
      });
      if (!res.ok) continue;
      const json = await res.json();
      const raw = String(json?.choices?.[0]?.message?.content || '').trim();
      const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
      const candidate = fenced ? fenced[1].trim() : raw;
      const objMatch = candidate.match(/\{[\s\S]*\}/);
      if (!objMatch) continue;
      const parsed = JSON.parse(objMatch[0]);
      const normalized = normalizeTitleI18n(parsed);
      if (Object.keys(normalized).length >= 2) {
        return normalized;
      }
    } catch {
      // best-effort: probar siguiente modelo o retornar vacío
    } finally {
      clearTimeout(timer);
    }
  }

  return {};
}

export async function enrichProductsWithLocalizedTitles(items = [], options = {}) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length) return [];

  const {
    appKey,
    appSecret,
    trackingId = 'default',
    omnirouteApiKey = '',
    langs = NATIVE_PRODUCT_LANGS,
    batchSize = 40,
    delayMs = 280,
    maxRetries = 3,
    deps = {}
  } = options;

  const fetchTitlesFn = deps.fetchLocalizedTitlesForProducts || fetchLocalizedTitlesForProducts;
  const translateFallbackFn = deps.translateTitleFallbackWithOmniRoute || translateTitleFallbackWithOmniRoute;

  const numericIds = [];
  for (const entry of list) {
    const prod = entry?.dbProduct || entry;
    const pid = String(prod?.productId || prod?.product_id || '').trim();
    if (isNumericAliExpressId(pid)) numericIds.push(pid);
  }

  let titlesMap = new Map();
  if (numericIds.length > 0) {
    try {
      titlesMap = await fetchTitlesFn({
        productIds: numericIds,
        batchSize,
        langs,
        appKey,
        appSecret,
        trackingId,
        delayMs,
        maxRetries,
        deps
      });
    } catch {
      titlesMap = new Map();
    }
  }

  const enriched = [];
  for (const entry of list) {
    const hasWrapper = Boolean(entry && typeof entry === 'object' && entry.dbProduct);
    const prod = hasWrapper ? entry.dbProduct : entry;
    if (!prod || typeof prod !== 'object') {
      enriched.push(entry);
      continue;
    }

    const pid = String(prod.productId || prod.product_id || '').trim();
    const existingMap = normalizeTitleI18n(prod.titleI18n || prod.title_i18n);
    const apiMap = titlesMap instanceof Map ? normalizeTitleI18n(titlesMap.get(pid)) : {};
    let mergedMap = { ...existingMap, ...apiMap };

    if (!isNumericAliExpressId(pid) && Object.keys(mergedMap).length === 0 && omnirouteApiKey && prod.title) {
      const translated = await translateFallbackFn({
        title: prod.title,
        sourceLang: 'es',
        omnirouteApiKey
      });
      mergedMap = { ...translated, ...mergedMap };
    }

    const fallbackTitle = String(prod.title || mergedMap.es || mergedMap.en || '').trim();
    const updatedProd = {
      ...prod,
      title: fallbackTitle || prod.title,
      titleI18n: mergedMap
    };

    enriched.push(hasWrapper ? { ...entry, dbProduct: updatedProd } : updatedProd);
  }

  return enriched;
}
