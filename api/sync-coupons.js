/**
 * RADAR OFICIAL DE CUPONES — ENDPOINT DE SINCRONIZACIÓN PERIÓDICA
 * -------------------------------------------------------------
 * Ejecutado semanalmente vía Vercel Cron o webhook manual autenticado.
 * Consulta las APIs oficiales de Admitad y AliExpress Portals, descarta
 * cupones vencidos y valida las condiciones de uso reales antes de publicarlos.
 */
import { parseAndValidateFeed, enrichCampaignsWithPortalsLinks } from '../scripts/ingest-coupons.js';
import {
  fetchAdmitadActiveCoupons,
  fetchAliExpressMultiCountryDeals,
  getTemuIntegrationConfig,
  fetchTemuAffiliateOffers
} from '../src/data/affiliateClients.js';
import { upsertCouponToDB, pruneCouponsInDB } from '../src/data/dbClient.js';
import { LOCALES, BASE_DOMAIN } from '../src/config/locales.js';
import { submitIndexNow } from '../src/utils/indexnow.js';
import { isAuthorizedWithAdminSecret, applyValidatedCorsHeaders } from './_adminAuth.js';
import { refreshActiveProductsInDB } from '../src/data/productRefresh.js';

export default async function handler(req, res) {
  if (typeof res.setHeader === 'function') {
    applyValidatedCorsHeaders(req, res, {
      methods: 'GET, POST, OPTIONS',
      cacheControl: 'no-store, max-age=0'
    });
  }

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. Verificación de seguridad (Bearer CRON_SECRET o ADMIN_SECRET desde /admin)
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers?.authorization || '';
  const hasCronMatch = Boolean(cronSecret && authHeader === `Bearer ${cronSecret}`);
  const hasAdminMatch = Boolean(process.env.ADMIN_SECRET && isAuthorizedWithAdminSecret(req));

  if (cronSecret && !hasCronMatch && !hasAdminMatch) {
    return res.status(401).json({ ok: false, error: 'Unauthorized cron trigger' });
  }

  const mode = String(req.query?.mode || 'all').toLowerCase();
  const isProductsOnly = mode === 'products';
  const includeCart = mode === 'all' || mode === 'coupons';
  const includeCampaigns = mode === 'all' || mode === 'campaigns';
  const skipAliProducts = mode === 'coupons' || mode === 'campaigns';

  const results = {
    timestamp: new Date().toISOString(),
    mode,
    admitad: { status: 'STANDBY', fetched: 0, valid: 0 },
    aliexpress: { status: 'STANDBY', fetched: 0, valid: 0 },
    temu: { status: 'STANDBY', fetched: 0, valid: 0 },
    syncedCoupons: []
  };

  // 2. Conexión Oficial Admitad (prioriza API OAuth2 sobre feed XML; XML queda como respaldo)
  const admitadXmlUrl = process.env.ADMITAD_COUPONS_XML_URL;
  const admitadToken = process.env.ADMITAD_API_TOKEN;
  const admitadClientId = process.env.ADMITAD_CLIENT_ID;
  const admitadClientSecret = process.env.ADMITAD_CLIENT_SECRET;
  const admitadWebsiteId = process.env.ADMITAD_WEBSITE_ID;

  let admitadSynced = false;
  let syncedAdmitadCartIds = [];
  let syncedAliCampaignIds = [];
  let syncedAdmitadCampaignIds = [];

  if (!isProductsOnly && (admitadToken || (admitadClientId && admitadClientSecret))) {
    try {
      const rawCoupons = await fetchAdmitadActiveCoupons({
        token: admitadToken,
        clientId: admitadClientId,
        clientSecret: admitadClientSecret,
        websiteId: admitadWebsiteId,
        limit: 500
      });

      const { valid, invalid } = parseAndValidateFeed(rawCoupons, 'admitad', { allowUpcoming: true });
      const cartCoupons = includeCart ? valid.filter((c) => c.couponScope === 'cart') : [];
      const rawCampaigns = includeCampaigns ? valid.filter((c) => c.couponScope === 'campaign') : [];
      const enrichedCampaigns = includeCampaigns
        ? await enrichCampaignsWithPortalsLinks(rawCampaigns, {
            appKey: process.env.ALI_APP_KEY,
            appSecret: process.env.ALI_APP_SECRET,
            trackingId: process.env.ALI_TRACKING_ID || 'default'
          })
        : [];
      const campaignsSkipped = rawCampaigns.length - enrichedCampaigns.length;

      results.admitad = {
        status: 'CONNECTED',
        source: 'OAUTH2_API',
        fetched: rawCoupons.length,
        valid: cartCoupons.length,
        cartValid: cartCoupons.length,
        campaignsValid: enrichedCampaigns.length,
        campaignsSkipped,
        rejected: invalid.length
      };
      results.syncedCoupons.push(...cartCoupons, ...enrichedCampaigns);
      syncedAdmitadCartIds = cartCoupons.map((c) => c.id);
      syncedAliCampaignIds = enrichedCampaigns.filter((c) => c.sourceOrigin === 'aliexpress_portal').map((c) => c.id);
      syncedAdmitadCampaignIds = enrichedCampaigns.filter((c) => c.sourceOrigin === 'admitad').map((c) => c.id);
      admitadSynced = true;
    } catch (err) {
      results.admitad = { status: 'ERROR', source: 'OAUTH2_API', message: err.message };
    }
  }

  if (!isProductsOnly && !admitadSynced && admitadXmlUrl) {
    try {
      const resp = await fetch(admitadXmlUrl);
      if (resp.ok) {
        const xmlText = await resp.text();
        const { parseAdmitadXml } = await import('../scripts/ingest-admitad-xml.js');
        const parsed = parseAdmitadXml(xmlText, { allowUpcoming: true });
        const cartCoupons = includeCart ? parsed.valid.filter((c) => c.couponScope === 'cart') : [];
        const rawCampaigns = includeCampaigns ? parsed.valid.filter((c) => c.couponScope === 'campaign') : [];
        const enrichedCampaigns = includeCampaigns
          ? await enrichCampaignsWithPortalsLinks(rawCampaigns, {
              appKey: process.env.ALI_APP_KEY,
              appSecret: process.env.ALI_APP_SECRET,
              trackingId: process.env.ALI_TRACKING_ID || 'default'
            })
          : [];
        const campaignsSkipped = rawCampaigns.length - enrichedCampaigns.length;

        results.admitad = {
          status: 'CONNECTED',
          source: 'LIVE_XML_FEED',
          fetched: parsed.total,
          valid: cartCoupons.length,
          cartValid: cartCoupons.length,
          campaignsValid: enrichedCampaigns.length,
          campaignsSkipped,
          rejected: parsed.invalid.length
        };
        results.syncedCoupons.push(...cartCoupons, ...enrichedCampaigns);
        syncedAdmitadCartIds = cartCoupons.map((c) => c.id);
        syncedAliCampaignIds = enrichedCampaigns.filter((c) => c.sourceOrigin === 'aliexpress_portal').map((c) => c.id);
        syncedAdmitadCampaignIds = enrichedCampaigns.filter((c) => c.sourceOrigin === 'admitad').map((c) => c.id);
        admitadSynced = true;
      } else {
        results.admitad = { status: 'ERROR', source: 'LIVE_XML_FEED', message: `HTTP ${resp.status} al leer feed XML` };
      }
    } catch (err) {
      results.admitad = { status: 'ERROR', source: 'LIVE_XML_FEED', message: err.message };
    }
  }

  // 3. Conexión Oficial AliExpress Portals
  const aliAppKey = process.env.ALI_APP_KEY;
  const aliAppSecret = process.env.ALI_APP_SECRET;
  const aliTrackingId = process.env.ALI_TRACKING_ID;

  if (aliAppKey && aliAppSecret && !skipAliProducts) {
    if (!isProductsOnly) {
      try {
        const { deals, rawCouponItems } = await fetchAliExpressMultiCountryDeals({
          appKey: aliAppKey,
          appSecret: aliAppSecret,
          trackingId: aliTrackingId || 'default',
          globalPages: 1,
          regionalPages: 1,
          pageSize: 40,
          maxPerGlobalFeed: 20,
          maxPerRegionalFeed: 15,
          concurrency: 6
        });

        const { valid, invalid } = parseAndValidateFeed(rawCouponItems, 'aliexpress');
        // Cupones vinculados a un producto específico permanecen en el catálogo de deals, no en cuponestech_coupons
        results.aliexpress = {
          status: 'CONNECTED',
          fetched: deals.length,
          productCoupons: valid.length,
          rejected: invalid.length,
          scope: 'product-catalog-only'
        };
      } catch (err) {
        results.aliexpress = { status: 'ERROR', message: err.message };
      }
    }

    if (process.env.DATABASE_URL) {
      try {
        results.productsRefresh = await refreshActiveProductsInDB({
          appKey: aliAppKey,
          appSecret: aliAppSecret,
          trackingId: aliTrackingId || 'default'
        });
      } catch (err) {
        results.productsRefresh = { status: 'ERROR', message: err.message };
      }
    }
  } else if (aliAppKey && !aliAppSecret && !skipAliProducts) {
    results.aliexpress = { status: 'MISSING_SECRET', message: 'Falta ALI_APP_SECRET para firmar requests con HMAC-SHA256' };
  }

  // 3b. Estado e integración Temu (Admitad campaign / Takeads / Directo por env vars)
  if (!isProductsOnly) {
    const temuConfig = getTemuIntegrationConfig(process.env);
    if (temuConfig.configured) {
      try {
        const temuData = await fetchTemuAffiliateOffers(process.env, {
          admitadCoupons: results.syncedCoupons
        });
        const existingTemuCoupons = results.syncedCoupons.filter((c) => c.store === 'temu');
        const candidateTemuCoupons = temuData.coupons.filter(
          (c) => !existingTemuCoupons.some((e) => e.id === c.id && e.code === c.code)
        );
        let extraValidTemu = [];
        if (candidateTemuCoupons.length > 0) {
          const parsedTemu = parseAndValidateFeed(candidateTemuCoupons, temuConfig.source || 'admitad', { allowUpcoming: true });
          extraValidTemu = parsedTemu.valid.filter((c) => c.couponScope === 'cart');
          results.syncedCoupons.push(...extraValidTemu);
        }
        const totalTemuValid = existingTemuCoupons.length + extraValidTemu.length;
        results.temu = {
          status: temuData.status,
          source: temuConfig.source,
          campaignId: temuConfig.admitadCampaignId || null,
          fetched: temuData.coupons.length + temuData.offers.length,
          valid: totalTemuValid
        };
      } catch (err) {
        results.temu = { status: 'ERROR', source: temuConfig.source, message: err.message };
      }
    } else {
      results.temu = { status: 'STANDBY', source: temuConfig.source, fetched: 0, valid: 0 };
    }
  }

  // 4. Persistencia en Base de Datos Temporal (Supabase / PostgreSQL)
  if (!isProductsOnly && process.env.DATABASE_URL && results.syncedCoupons.length > 0) {
    let savedToDb = 0;
    for (const c of results.syncedCoupons) {
      try {
        await upsertCouponToDB(c);
        savedToDb++;
      } catch (err) {
        console.error('Error guardando cupón en BD:', err.message);
      }
    }
    results.savedToDb = savedToDb;
  }

  if (!isProductsOnly && process.env.DATABASE_URL) {
    const pruned = { deletedExpired: 0, deletedRemoved: 0, totalDeleted: 0 };
    const accum = (r) => {
      pruned.deletedExpired += r.deletedExpired;
      pruned.deletedRemoved += r.deletedRemoved;
      pruned.totalDeleted += r.totalDeleted;
    };
    if (includeCart && admitadSynced && syncedAdmitadCartIds.length > 0) {
      accum(await pruneCouponsInDB({ sourceOrigin: 'admitad', couponScope: 'cart', keepIds: syncedAdmitadCartIds }));
    } else {
      accum(await pruneCouponsInDB());
    }
    if (includeCampaigns && admitadSynced) {
      if (syncedAliCampaignIds.length > 0) accum(await pruneCouponsInDB({ sourceOrigin: 'aliexpress_portal', couponScope: 'campaign', keepIds: syncedAliCampaignIds }));
      if (syncedAdmitadCampaignIds.length > 0) accum(await pruneCouponsInDB({ sourceOrigin: 'admitad', couponScope: 'campaign', keepIds: syncedAdmitadCampaignIds }));
    }
    results.couponsPruned = pruned;
  }

  const isConfigured =
    results.admitad.status === 'CONNECTED' ||
    results.aliexpress.status === 'CONNECTED' ||
    results.temu.status === 'CONNECTED' ||
    results.productsRefresh?.status === 'CONNECTED';

  const activeTemuCountries = new Set(
    results.syncedCoupons
      .filter((c) => c.store === 'temu')
      .flatMap((c) => c.countries || [])
  );
  const hasGlobalTemu = activeTemuCountries.has('global') || activeTemuCountries.has('*');

  const indexNowUrls = [
    `${BASE_DOMAIN}/`,
    ...LOCALES.flatMap((loc) => {
      const urls = [`${BASE_DOMAIN}/${loc.code}`];
      const hasTemuSupport = (loc.stores || []).includes('temu');
      const hasTemuInventory = hasGlobalTemu || activeTemuCountries.has(loc.iso);
      if (hasTemuSupport && hasTemuInventory) {
        urls.push(`${BASE_DOMAIN}/${loc.code}/temu`);
      }
      return urls;
    })
  ];
  results.indexNow = process.env.NODE_TEST_CONTEXT
    ? { ok: true, skipped: true, totalUrls: indexNowUrls.length }
    : await submitIndexNow(indexNowUrls);

  return res.status(200).json({
    ok: true,
    message: isConfigured
      ? `Sincronización completada con éxito: ${results.syncedCoupons.length} cupones válidos procesados.`
      : 'Radar en standby: esperando credenciales de Admitad (ADMITAD_API_TOKEN o ADMITAD_CLIENT_ID/SECRET) o AliExpress (ALI_APP_KEY + ALI_APP_SECRET).',
    results
  });
}
