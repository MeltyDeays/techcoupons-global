/**
 * AUTOPILOT DIARIO (0% IA, 100% DETERMINISTA)
 * ------------------------------------------
 * Ejecutado diariamente vía GitHub Actions (`autopilot-daily.yml`):
 * 1) Sincroniza cupones reales desde Admitad OAuth2 API (respaldo XML).
 * 2) Refresca precios, descuentos y disponibilidad de todos los productos activos.
 * 3) Desactiva productos agotados o excedentes sin descuento.
 *
 * Uso:
 *   node --env-file=.env scripts/autopilot-daily.js
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchAdmitadActiveCoupons } from '../src/data/affiliateClients.js';
import { parseAndValidateFeed, enrichCampaignsWithPortalsLinks } from './ingest-coupons.js';
import { parseAdmitadXml } from './ingest-admitad-xml.js';
import {
  upsertCouponToDB,
  pruneCouponsInDB,
  pruneStaleAutoProductsInDB
} from '../src/data/dbClient.js';
import { refreshActiveProductsInDB } from '../src/data/productRefresh.js';

const __filename = fileURLToPath(import.meta.url);

export async function runDailyAutopilot({ mode = 'all' } = {}) {
  const activeMode = String(mode || 'all').toLowerCase();
  const runCoupons = activeMode === 'all' || activeMode === 'coupons';
  const runCampaigns = activeMode === 'all' || activeMode === 'campaigns';
  const runProducts = activeMode === 'all' || activeMode === 'products';

  const summary = {
    timestamp: new Date().toISOString(),
    mode: activeMode,
    coupons: { status: runCoupons || runCampaigns ? 'STANDBY' : 'SKIPPED', fetched: 0, cartValid: 0, campaignsValid: 0, saved: 0 },
    productsRefresh: { status: runProducts ? 'STANDBY' : 'SKIPPED' },
    prune: { prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 }
  };

  // 1. Cupones y Campañas Admitad (OAuth2 primario, XML respaldo)
  const admitadXmlUrl = process.env.ADMITAD_COUPONS_XML_URL;
  const admitadToken = process.env.ADMITAD_API_TOKEN;
  const admitadClientId = process.env.ADMITAD_CLIENT_ID;
  const admitadClientSecret = process.env.ADMITAD_CLIENT_SECRET;
  const admitadWebsiteId = process.env.ADMITAD_WEBSITE_ID;

  let cartCoupons = [];
  let enrichedCampaigns = [];
  let admitadOk = false;

  if ((runCoupons || runCampaigns) && (admitadToken || (admitadClientId && admitadClientSecret))) {
    try {
      const rawCoupons = await fetchAdmitadActiveCoupons({
        token: admitadToken,
        clientId: admitadClientId,
        clientSecret: admitadClientSecret,
        websiteId: admitadWebsiteId,
        limit: 500
      });
      const { valid } = parseAndValidateFeed(rawCoupons, 'admitad', { allowUpcoming: true });
      cartCoupons = runCoupons ? valid.filter((c) => c.couponScope === 'cart') : [];
      const rawCampaigns = runCampaigns ? valid.filter((c) => c.couponScope === 'campaign') : [];
      enrichedCampaigns = runCampaigns
        ? await enrichCampaignsWithPortalsLinks(rawCampaigns, {
            appKey: process.env.ALI_APP_KEY,
            appSecret: process.env.ALI_APP_SECRET,
            trackingId: process.env.ALI_TRACKING_ID || 'default'
          })
        : [];
      summary.coupons = {
        status: 'CONNECTED',
        source: 'OAUTH2_API',
        fetched: rawCoupons.length,
        cartValid: cartCoupons.length,
        campaignsValid: enrichedCampaigns.length,
        saved: 0
      };
      admitadOk = true;
    } catch (err) {
      summary.coupons = { status: 'ERROR', source: 'OAUTH2_API', message: err.message, saved: 0 };
    }
  }

  if ((runCoupons || runCampaigns) && !admitadOk && admitadXmlUrl) {
    try {
      const resp = await fetch(admitadXmlUrl);
      if (resp.ok) {
        const xmlText = await resp.text();
        const parsed = parseAdmitadXml(xmlText, { allowUpcoming: true });
        cartCoupons = runCoupons ? parsed.valid.filter((c) => c.couponScope === 'cart') : [];
        const rawCampaigns = runCampaigns ? parsed.valid.filter((c) => c.couponScope === 'campaign') : [];
        enrichedCampaigns = runCampaigns
          ? await enrichCampaignsWithPortalsLinks(rawCampaigns, {
              appKey: process.env.ALI_APP_KEY,
              appSecret: process.env.ALI_APP_SECRET,
              trackingId: process.env.ALI_TRACKING_ID || 'default'
            })
          : [];
        summary.coupons = {
          status: 'CONNECTED',
          source: 'LIVE_XML_FEED',
          fetched: parsed.total,
          cartValid: cartCoupons.length,
          campaignsValid: enrichedCampaigns.length,
          saved: 0
        };
        admitadOk = true;
      }
    } catch (err) {
      summary.coupons = { status: 'ERROR', source: 'LIVE_XML_FEED', message: err.message, saved: 0 };
    }
  }

  const allToSave = [...cartCoupons, ...enrichedCampaigns];
  if (process.env.DATABASE_URL && allToSave.length > 0) {
    let saved = 0;
    for (const c of allToSave) {
      try {
        await upsertCouponToDB(c);
        saved++;
      } catch (err) {
        console.error(`[Daily] Error guardando cupón ${c.id}:`, err.message);
      }
    }
    summary.coupons.saved = saved;
  }

  if (process.env.DATABASE_URL && (runCoupons || runCampaigns)) {
    const pruned = { deletedExpired: 0, deletedRemoved: 0, totalDeleted: 0 };
    const accum = (r) => {
      pruned.deletedExpired += r.deletedExpired;
      pruned.deletedRemoved += r.deletedRemoved;
      pruned.totalDeleted += r.totalDeleted;
    };
    if (runCoupons && admitadOk && cartCoupons.length > 0) {
      accum(await pruneCouponsInDB({
        sourceOrigin: 'admitad',
        couponScope: 'cart',
        keepIds: cartCoupons.map((c) => c.id)
      }));
    } else if (runCoupons || !runCampaigns) {
      accum(await pruneCouponsInDB());
    }
    if (runCampaigns && admitadOk && enrichedCampaigns.length > 0) {
      const aliIds = enrichedCampaigns.filter((c) => c.sourceOrigin === 'aliexpress_portal').map((c) => c.id);
      const admIds = enrichedCampaigns.filter((c) => c.sourceOrigin === 'admitad').map((c) => c.id);
      if (aliIds.length > 0) accum(await pruneCouponsInDB({ sourceOrigin: 'aliexpress_portal', couponScope: 'campaign', keepIds: aliIds }));
      if (admIds.length > 0) accum(await pruneCouponsInDB({ sourceOrigin: 'admitad', couponScope: 'campaign', keepIds: admIds }));
    } else if (runCampaigns && !runCoupons) {
      accum(await pruneCouponsInDB());
    }
    summary.coupons.pruned = pruned;
  }

  // 2. Refresco diario de precios, descuentos y disponibilidad en AliExpress
  const aliAppKey = process.env.ALI_APP_KEY;
  const aliAppSecret = process.env.ALI_APP_SECRET;
  const aliTrackingId = process.env.ALI_TRACKING_ID || 'default';

  if (runProducts && aliAppKey && aliAppSecret && process.env.DATABASE_URL) {
    summary.productsRefresh = await refreshActiveProductsInDB({
      appKey: aliAppKey,
      appSecret: aliAppSecret,
      trackingId: aliTrackingId,
      batchSize: 40
    });
  }

  // 3. Rotación y limpieza automática de productos vencidos/excedentes
  if (runProducts && process.env.DATABASE_URL) {
    summary.prune = await pruneStaleAutoProductsInDB({
      maxPerCategory: 35,
      staleDaysWithoutDiscount: 14
    });
  }

  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const modeArg = process.argv.slice(2).find((a) => a.startsWith('--mode='));
  const mode = modeArg ? modeArg.replace('--mode=', '').trim() : 'all';
  runDailyAutopilot({ mode })
    .then((summary) => {
      console.log('=== AUTOPILOT DIARIO COMPLETADO ===');
      console.log(JSON.stringify(summary, null, 2));
      process.exit(0);
    })
    .catch((err) => {
      console.error('Error fatal en autopilot-daily:', err.message);
      process.exit(1);
    });
}
