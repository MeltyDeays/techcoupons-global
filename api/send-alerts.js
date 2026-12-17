/**
 * ENDPOINT PROTEGIDO PARA DESPACHO DE ALERTAS (R4)
 * -------------------------------------------------------------------------
 * GET/POST /api/send-alerts?dryRun=1
 * Protegido con CRON_SECRET o ADMIN_SECRET (fail-closed en producción).
 */
import crypto from 'node:crypto';
import { dispatchAlerts } from '../src/data/alertsDispatcher.js';
import {
  isAuthorizedWithAdminSecret,
  isProductionEnvironment,
  getHeaderCaseInsensitive,
  applyValidatedCorsHeaders
} from './_adminAuth.js';

function safeEqual(a, b) {
  if (!a || !b) return false;
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function isAuthorizedAlertsRequest(req, env = process.env) {
  if (isAuthorizedWithAdminSecret(req)) return true;
  const cronSecret = String(env.CRON_SECRET || '').trim();
  if (!cronSecret) {
    return !isProductionEnvironment() && !env.ADMIN_SECRET;
  }
  const auth = getHeaderCaseInsensitive(req?.headers, 'authorization').trim();
  const bearer = auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '';
  const querySecret = String(req?.query?.secret || '').trim();
  return safeEqual(bearer, cronSecret) || safeEqual(querySecret, cronSecret);
}

export function createSendAlertsHandler(deps = {}) {
  const dispatchFn = deps.dispatchAlerts || dispatchAlerts;
  const authFn = deps.isAuthorized || isAuthorizedAlertsRequest;

  return async function handler(req, res) {
    applyValidatedCorsHeaders(req, res, {
      methods: 'GET, POST, OPTIONS',
      cacheControl: 'no-store'
    });

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    if (req.method !== 'GET' && req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: 'Método no permitido' });
    }

    if (isProductionEnvironment() && !process.env.CRON_SECRET && !process.env.ADMIN_SECRET) {
      return res.status(503).json({ ok: false, error: 'CRON_SECRET o ADMIN_SECRET no configurado en producción' });
    }

    if (!authFn(req)) {
      return res.status(401).json({ ok: false, error: 'No autorizado' });
    }

    try {
      const dryRun = req.query?.dryRun === '1' || req.query?.dryRun === 'true' || req.body?.dryRun === true;
      const lookbackHours = Number(req.query?.lookbackHours || req.body?.lookbackHours || 48);
      const minDropPercent = Number(req.query?.minDropPercent || req.body?.minDropPercent || 5);
      const maxItems = Number(req.query?.maxItems || req.body?.maxItems || 8);

      const summary = await dispatchFn({
        dryRun,
        lookbackHours,
        minDropPercent,
        maxItems
      });

      return res.status(200).json({ ok: true, ...summary });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  };
}

export default createSendAlertsHandler();
