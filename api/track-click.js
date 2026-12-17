/**
 * ENDPOINT DE TRACKING DE CLICS SALIENTES (R1)
 * -------------------------------------------------------------------------
 * POST /api/track-click -> Registra clics salientes en Supabase sin bloquear UX
 * GET  /api/track-click -> Resumen protegido con ADMIN_SECRET
 */
import { insertOutboundClickToDB, getOutboundClickStatsFromDB } from '../src/data/dbClient.js';
import {
  isAuthorizedWithAdminSecret,
  isAdminSecretMissingInProd,
  applyValidatedCorsHeaders,
  getHeaderCaseInsensitive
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

export function normalizeOutboundClickInput(body = {}, headers = {}) {
  const destinationUrl = String(body.destinationUrl || '').trim();
  if (!/^https?:\/\//i.test(destinationUrl)) {
    return { valid: false, error: 'destinationUrl inválida (debe iniciar con http:// o https://)' };
  }

  return {
    valid: true,
    click: {
      locale: String(body.locale || 'en-us').toLowerCase().slice(0, 16),
      country: String(body.country || 'us').toLowerCase().slice(0, 8),
      store: String(body.store || 'aliexpress').toLowerCase().slice(0, 40),
      couponId: body.couponId ? String(body.couponId).slice(0, 120) : null,
      couponCode: body.couponCode ? String(body.couponCode).slice(0, 64) : null,
      productId: body.productId ? String(body.productId).slice(0, 120) : null,
      destinationUrl: destinationUrl.slice(0, 2000),
      clickType: String(body.clickType || 'outbound').slice(0, 40),
      sourceSection: String(body.sourceSection || 'catalog').slice(0, 60),
      referrer: body.referrer
        ? String(body.referrer).slice(0, 500)
        : (getHeaderCaseInsensitive(headers, 'referer').slice(0, 500) || null),
      userAgent: getHeaderCaseInsensitive(headers, 'user-agent').slice(0, 300) || null
    }
  };
}

export function createTrackClickHandler(deps = {}) {
  const insertFn = deps.insertOutboundClickToDB || insertOutboundClickToDB;
  const statsFn = deps.getOutboundClickStatsFromDB || getOutboundClickStatsFromDB;
  const isDbConfigured = deps.isDbConfigured || (() => Boolean(process.env.DATABASE_URL));
  const checkAuth = deps.isAuthorized || isAuthorizedWithAdminSecret;
  const checkMissingSecret = deps.isAdminSecretMissingInProd || isAdminSecretMissingInProd;

  return async function handler(req, res) {
    applyValidatedCorsHeaders(req, res, {
      methods: 'GET, POST, OPTIONS',
      cacheControl: 'no-store'
    });

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    if (req.method === 'GET') {
      if (checkMissingSecret()) {
        return res.status(503).json({ ok: false, error: 'ADMIN_SECRET no configurado en producción' });
      }
      if (!checkAuth(req)) {
        return res.status(401).json({ ok: false, error: 'No autorizado' });
      }
      if (!isDbConfigured()) {
        return res.status(200).json({ ok: true, persisted: false, stats: { total: 0, byStore: [], topItems: [] } });
      }
      try {
        const days = Number(req.query?.days || 7);
        const limit = Number(req.query?.limit || 25);
        const stats = await statsFn({ days, limit });
        return res.status(200).json({ ok: true, persisted: true, stats });
      } catch (err) {
        return res.status(500).json({ ok: false, error: err.message });
      }
    }

    if (req.method === 'POST') {
      const parsed = parseJsonBody(req.body);
      if (parsed === null) {
        return res.status(400).json({ ok: false, error: 'JSON inválido' });
      }
      const norm = normalizeOutboundClickInput(parsed, req.headers || {});
      if (!norm.valid) {
        return res.status(400).json({ ok: false, error: norm.error });
      }

      if (!isDbConfigured()) {
        return res.status(200).json({ ok: true, persisted: false, reason: 'DATABASE_URL not configured' });
      }

      try {
        const inserted = await insertFn(norm.click);
        return res.status(200).json({
          ok: true,
          persisted: Boolean(inserted),
          id: inserted?.id || null
        });
      } catch {
        return res.status(200).json({ ok: true, persisted: false });
      }
    }

    return res.status(405).json({ ok: false, error: 'Método no permitido' });
  };
}

export default createTrackClickHandler();
