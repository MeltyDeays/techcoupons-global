/**
 * ENDPOINT DE BÚSQUEDA DIRECTA EN ALIEXPRESS PORTALS (PRODUCTOS ESPECÍFICOS CON AFILIADO)
 * --------------------------------------------------------------------------------------
 * GET / POST /api/aliexpress-search
 * Busca productos por palabra clave (ej. "hall effect keyboard"), filtra por descuento
 * y devuelve enlaces de afiliado ya firmados (promotion_link con ALI_TRACKING_ID).
 */
import {
  searchAliExpressProducts,
  normalizeAliExpressApiProduct
} from '../src/data/affiliateClients.js';
import {
  isAuthorizedWithAdminSecret,
  isAdminSecretMissingInProd,
  applyValidatedCorsHeaders
} from './_adminAuth.js';

function parseJsonBody(rawBody) {
  if (!rawBody) return {};
  if (typeof rawBody === 'object') return rawBody;
  if (typeof rawBody === 'string') {
    try {
      return JSON.parse(rawBody);
    } catch {
      return null;
    }
  }
  return {};
}

function parseDiscountPct(val) {
  const num = Number(String(val || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

export function createAliExpressSearchHandler(deps = {}) {
  const searchFn = deps.searchAliExpressProducts || searchAliExpressProducts;
  const getCreds = deps.getCreds || (() => ({
    appKey: process.env.ALI_APP_KEY,
    appSecret: process.env.ALI_APP_SECRET,
    trackingId: process.env.ALI_TRACKING_ID || 'default'
  }));
  const checkAdminMissing = deps.isAdminSecretMissingInProd || isAdminSecretMissingInProd;
  const checkAdminAuth = deps.isAuthorizedWithAdminSecret || isAuthorizedWithAdminSecret;

  return async function handler(req, res) {
    if (typeof res.setHeader === 'function') {
      applyValidatedCorsHeaders(req, res, {
        methods: 'GET, POST, OPTIONS',
        cacheControl: 'no-store, max-age=0'
      });
    }

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    if (req.method !== 'GET' && req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: `Método ${req.method} no permitido.` });
    }

    if (checkAdminMissing()) {
      return res.status(503).json({
        ok: false,
        error: 'ADMIN_SECRET no está configurado en el servidor de producción.'
      });
    }

    if (!checkAdminAuth(req)) {
      return res.status(401).json({ ok: false, error: 'No autorizado. Verifica el ADMIN_SECRET.' });
    }

    const body = req.method === 'POST' ? parseJsonBody(req.body) : {};
    if (body === null) {
      return res.status(400).json({ ok: false, error: 'JSON inválido en el cuerpo de la solicitud.' });
    }

    const input = { ...(req.query || {}), ...(body || {}) };
    const keywords = String(input.q ?? input.keywords ?? '').trim();
    if (!keywords || keywords.length > 120) {
      return res.status(400).json({
        ok: false,
        error: keywords ? 'La búsqueda no debe exceder 120 caracteres.' : 'Falta el parámetro de búsqueda (q o keywords).'
      });
    }

    const { appKey, appSecret, trackingId } = getCreds();
    if (!appKey || !appSecret) {
      return res.status(503).json({
        ok: false,
        error: 'Faltan ALI_APP_KEY o ALI_APP_SECRET en el servidor.'
      });
    }

    const country = String(input.country || 'US').toUpperCase().trim() || 'US';
    const currency = String(input.currency || 'USD').toUpperCase().trim() || 'USD';
    const language = String(input.language || 'ES').toUpperCase().trim() || 'ES';
    const sort = String(input.sort || 'LAST_VOLUME_DESC').toUpperCase().trim();
    const onlyDiscounted = input.onlyDiscounted === undefined
      ? true
      : String(input.onlyDiscounted).toLowerCase() !== 'false' && input.onlyDiscounted !== false;
    const pageNo = Math.max(1, Number(input.page || input.pageNo) || 1);
    const pageSize = Math.min(Math.max(1, Number(input.pageSize) || 20), 40);

    try {
      const rawProducts = await searchFn({
        keywords,
        shipToCountry: country,
        targetCurrency: currency,
        targetLanguage: language,
        sort,
        pageNo,
        pageSize,
        appKey,
        appSecret,
        trackingId
      });

      const targetCountries = country === 'GLOBAL' ? ['global'] : [country.toLowerCase()];
      let products = rawProducts
        .filter((p) => p?.product_id && p?.product_title && (p?.promotion_link || p?.product_detail_url))
        .map((p) => ({
          ...normalizeAliExpressApiProduct(p, {
            countries: targetCountries,
            dealType: 'api-search'
          }),
          hasAffiliateTrackingLink: Boolean(p?.promotion_link)
        }));

      if (onlyDiscounted) {
        products = products.filter((p) => parseDiscountPct(p.Discount) > 0);
      }

      if (sort === 'DISCOUNT_DESC') {
        products.sort((a, b) => parseDiscountPct(b.Discount) - parseDiscountPct(a.Discount));
      }

      return res.status(200).json({
        ok: true,
        query: keywords,
        country,
        currency,
        total: products.length,
        products
      });
    } catch (err) {
      return res.status(502).json({
        ok: false,
        error: `Error consultando AliExpress Open Platform: ${err.message}`
      });
    }
  };
}

export default createAliExpressSearchHandler();
