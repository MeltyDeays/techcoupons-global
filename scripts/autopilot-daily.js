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
import { parseAndValidateFeed } from './ingest-coupons.js';
import { parseAdmitadXml } from './ingest-admitad-xml.js';
import {
  upsertCouponToDB,
  pruneStaleAutoProductsInDB
} from '../src/data/dbClient.js';
import { refreshActiveProductsInDB } from '../src/data/productRefresh.js';

const __filename = fileURLToPath(import.meta.url);

export async function runDailyAutopilot() {
  const summary = {
    timestamp: new Date().toISOString(),
    coupons: { status: 'STANDBY', fetched: 0, cartValid: 0, saved: 0 },
    productsRefresh: { status: 'STANDBY' },
    prune: { prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 }
  };

  // 1. Cupones Admitad (OAuth2 primario, XML respaldo)
  const admitadXmlUrl = process.env.ADMITAD_COUPONS_XML_URL;
  const admitadToken = process.env.ADMITAD_API_TOKEN;
  const admitadClientId = process.env.ADMITAD_CLIENT_ID;
  const admitadClientSecret = process.env.ADMITAD_CLIENT_SECRET;
  const admitadWebsiteId = process.env.ADMITAD_WEBSITE_ID;

  let cartCoupons = [];
  let admitadOk = false;

  if (admitadToken || (admitadClientId && admitadClientSecret)) {
    try {
      const rawCoupons = await fetchAdmitadActiveCoupons({
        token: admitadToken,
        clientId: admitadClientId,
        clientSecret: admitadClientSecret,
        websiteId: admitadWebsiteId,
        limit: 500
      });
      const { valid } = parseAndValidateFeed(rawCoupons, 'admitad', { allowUpcoming: true });
      cartCoupons = valid.filter((c) => c.couponScope === 'cart');
      summary.coupons = {
        status: 'CONNECTED',
        source: 'OAUTH2_API',
        fetched: rawCoupons.length,
        cartValid: cartCoupons.length,
        saved: 0
      };
      admitadOk = true;
    } catch (err) {
      summary.coupons = { status: 'ERROR', source: 'OAUTH2_API', message: err.message, saved: 0 };
    }
  }

  if (!admitadOk && admitadXmlUrl) {
    try {
      const resp = await fetch(admitadXmlUrl);
      if (resp.ok) {
        const xmlText = await resp.text();
        const parsed = parseAdmitadXml(xmlText, { allowUpcoming: true });
        cartCoupons = parsed.valid.filter((c) => c.couponScope === 'cart');
        summary.coupons = {
          status: 'CONNECTED',
          source: 'LIVE_XML_FEED',
          fetched: parsed.total,
          cartValid: cartCoupons.length,
          saved: 0
        };
      }
    } catch (err) {
      summary.coupons = { status: 'ERROR', source: 'LIVE_XML_FEED', message: err.message, saved: 0 };
    }
  }

  if (process.env.DATABASE_URL && cartCoupons.length > 0) {
    let saved = 0;
    for (const c of cartCoupons) {
      try {
        await upsertCouponToDB(c);
        saved++;
      } catch (err) {
        console.error(`[Daily] Error guardando cupón ${c.id}:`, err.message);
      }
    }
    summary.coupons.saved = saved;
  }

  // 2. Refresco de precios, descuentos y disponibilidad en AliExpress
  const aliAppKey = process.env.ALI_APP_KEY;
  const aliAppSecret = process.env.ALI_APP_SECRET;
  const aliTrackingId = process.env.ALI_TRACKING_ID || 'default';

  if (aliAppKey && aliAppSecret && process.env.DATABASE_URL) {
    summary.productsRefresh = await refreshActiveProductsInDB({
      appKey: aliAppKey,
      appSecret: aliAppSecret,
      trackingId: aliTrackingId,
      batchSize: 40
    });
  }

  // 3. Rotación y limpieza automática de productos vencidos/excedentes
  if (process.env.DATABASE_URL) {
    summary.prune = await pruneStaleAutoProductsInDB({
      maxPerCategory: 35,
      staleDaysWithoutDiscount: 14
    });
  }

  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  runDailyAutopilot()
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
