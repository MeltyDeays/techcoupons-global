import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import syncHandler from '../api/sync-coupons.js';
import {
  signAliExpressRequest,
  classifyAliExpressCategory,
  parseAliExpressPromoCodeInfo,
  normalizeAliExpressApiProduct,
  buildFeedCountrySchedule,
  getTemuIntegrationConfig,
  fetchTemuAffiliateOffers
} from '../src/data/affiliateClients.js';
import { AFFILIATE_CONFIG } from '../src/config/affiliateConfig.js';
import { parseAndValidateFeed } from '../scripts/ingest-coupons.js';
import { mergeCatalogDeals } from '../scripts/sync-aliexpress-api.js';
import { createAliExpressSearchHandler } from '../api/aliexpress-search.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

describe('Radar Oficial Sincronizador (api/sync-coupons.js)', () => {
  it('SYNC-01: Responde en standby ordenado cuando no hay API keys configuradas', async () => {
    let statusCode = 0;
    let jsonBody = null;

    const req = { headers: {} };
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(data) {
        jsonBody = data;
        return this;
      }
    };

    await syncHandler(req, res);

    assert.equal(statusCode, 200);
    assert.equal(jsonBody.ok, true);
    assert.equal(jsonBody.results.admitad.status, 'STANDBY');
    assert.equal(jsonBody.results.aliexpress.status, 'STANDBY');
    assert.match(jsonBody.message, /Radar en standby/i);
  });

  it('SYNC-02: Rechaza llamada no autorizada si existe CRON_SECRET', async () => {
    process.env.CRON_SECRET = 'secret_test_token_123';
    let statusCode = 0;
    let jsonBody = null;

    const req = { headers: { authorization: 'Bearer wrong_token' } };
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(data) {
        jsonBody = data;
        return this;
      }
    };

    await syncHandler(req, res);

    assert.equal(statusCode, 401);
    assert.equal(jsonBody.ok, false);
    assert.equal(jsonBody.error, 'Unauthorized cron trigger');

    delete process.env.CRON_SECRET;
  });

  it('SYNC-03: Firma requests de AliExpress correctamente con HMAC-SHA256 en mayúsculas', () => {
    const apiName = '/aliexpress/affiliate/featuredpromo/get';
    const params = {
      app_key: '12345678',
      format: 'json',
      timestamp: '1700000000000',
      v: '2.0'
    };
    const secret = 'my_test_secret_key';

    const signature = signAliExpressRequest(apiName, params, secret, 'sha256');

    assert.equal(typeof signature, 'string');
    assert.equal(signature, signature.toUpperCase(), 'La firma debe ser estrictamente en mayúsculas');
    assert.equal(signature.length, 64, 'SHA-256 en hex debe tener 64 caracteres');
  });

  it('SYNC-04: Advierte si falta ALI_APP_SECRET cuando solo se provee ALI_APP_KEY', async () => {
    process.env.ALI_APP_KEY = 'test_app_key';
    delete process.env.ALI_APP_SECRET;

    let statusCode = 0;
    let jsonBody = null;

    const req = { headers: {} };
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(data) {
        jsonBody = data;
        return this;
      }
    };

    await syncHandler(req, res);

    assert.equal(statusCode, 200);
    assert.equal(jsonBody.results.aliexpress.status, 'MISSING_SECRET');

    delete process.env.ALI_APP_KEY;
  });

  it('SYNC-05: Normaliza productos y códigos promo de AliExpress API multi-país y global', () => {
    const sampleApiProduct = {
      product_id: 999888,
      product_title: 'SmallRig RGB Video Light',
      product_main_image_url: 'https://ae-pic-a1.aliexpress-media.com/kf/test.jpg',
      promotion_link: 'https://s.click.aliexpress.com/e/test123',
      target_original_price: '100.00',
      target_sale_price: '45.00',
      target_sale_price_currency: 'USD',
      discount: '55%',
      first_level_category_name: 'Consumer Electronics',
      second_level_category_name: 'Camera & Photo',
      promo_code_info: {
        promo_code: 'TESTCODE1',
        code_value: 'On order over USD 12.0 , get USD 1.00 off',
        code_mini_spend: '12.0',
        code_quantity: '500',
        code_availabletime_start: '2026-10-31 00:00:00',
        code_availabletime_end: '2026-12-30 23:59:59'
      }
    };

    const parsedCode = parseAliExpressPromoCodeInfo(sampleApiProduct.promo_code_info);
    assert.equal(parsedCode.code, 'TESTCODE1');
    assert.equal(parsedCode.numericValue, 1);
    assert.equal(parsedCode.codeValueText, 'USD 1.00');
    assert.equal(parsedCode.minSpendText, 'USD 12.00');

    const normalized = normalizeAliExpressApiProduct(sampleApiProduct, { countries: ['mx'] });
    assert.equal(normalized.category, 'tech-gadgets');
    assert.deepEqual(normalized.countries, ['mx']);
    assert.equal(normalized['Code Name'], 'TESTCODE1');

    assert.equal(classifyAliExpressCategory({ first_level_category_name: 'Home & Garden', second_level_category_name: 'Pet Products' }), 'mascotas');
    assert.equal(classifyAliExpressCategory({ first_level_category_name: 'Consumer Electronics', second_level_category_name: 'Games & Accessories' }), 'perifericos-gaming');

    const schedule = buildFeedCountrySchedule();
    assert.ok(schedule.some((s) => s.countries.includes('global')));
    assert.ok(schedule.some((s) => s.countries.includes('mx')));

    const { valid } = parseAndValidateFeed([{
      ...sampleApiProduct.promo_code_info,
      product_id: sampleApiProduct.product_id,
      product_title: sampleApiProduct.product_title,
      code_promotionurl: sampleApiProduct.promotion_link,
      countries: ['global'],
      category: 'tech-gadgets'
    }], 'aliexpress');
    assert.equal(valid.length, 1);
    assert.equal(valid[0].discountValue, 1);
    assert.equal(valid[0].minSpend, 12);
    assert.match(valid[0].notes.es, /SmallRig RGB Video Light/);
  });

  it('SYNC-06: mergeCatalogDeals preserva catálogo base global y combina países sin duplicar', () => {
    const existing = [{ ProductId: '100', 'Code Name': 'BASE1', dealType: 'featured' }];
    const fresh = [
      { ProductId: '100', 'Code Name': 'NEW1', countries: ['mx'], dealType: 'api-regional' },
      { ProductId: '200', 'Code Name': '', countries: ['br'], dealType: 'api-regional' }
    ];
    const merged = mergeCatalogDeals(existing, fresh);
    assert.equal(merged.length, 2);
    assert.equal(merged[0]['Code Name'], 'BASE1');
    assert.deepEqual(merged[0].countries, ['global']);
    assert.deepEqual(merged[1].countries, ['br']);
  });

  it('SYNC-07: aliexpress-search valida auth, keywords, filtra descuentos y devuelve promotion_link', async () => {
    const makeRes = () => {
      const out = { statusCode: 0, body: null };
      return {
        out,
        setHeader() {},
        status(c) { out.statusCode = c; return this; },
        json(d) { out.body = d; return this; },
        end() { return this; }
      };
    };

    const unauthHandler = createAliExpressSearchHandler({
      isAdminSecretMissingInProd: () => false,
      isAuthorizedWithAdminSecret: () => false
    });
    const r401 = makeRes();
    await unauthHandler({ method: 'GET', headers: {}, query: { q: 'keyboard' } }, r401);
    assert.equal(r401.out.statusCode, 401);

    const okHandler = createAliExpressSearchHandler({
      isAdminSecretMissingInProd: () => false,
      isAuthorizedWithAdminSecret: () => true,
      getCreds: () => ({ appKey: 'k', appSecret: 's', trackingId: 'tr1' }),
      searchAliExpressProducts: async () => [
        {
          product_id: 111,
          product_title: 'Hall Effect Keyboard 60%',
          product_main_image_url: 'https://img.test/kb.jpg',
          promotion_link: 'https://s.click.aliexpress.com/e/kb111',
          target_original_price: '100.00',
          target_sale_price: '49.00',
          target_sale_price_currency: 'USD',
          discount: '51%',
          commission_rate: '5.0%'
        },
        {
          product_id: 222,
          product_title: 'Full Price Keycaps',
          product_main_image_url: 'https://img.test/kc.jpg',
          promotion_link: 'https://s.click.aliexpress.com/e/kc222',
          target_original_price: '20.00',
          target_sale_price: '20.00',
          target_sale_price_currency: 'USD',
          discount: '0%'
        }
      ]
    });

    const r400 = makeRes();
    await okHandler({ method: 'GET', headers: {}, query: {} }, r400);
    assert.equal(r400.out.statusCode, 400);

    const r200 = makeRes();
    await okHandler({ method: 'GET', headers: {}, query: { q: 'hall effect keyboard', onlyDiscounted: 'true' } }, r200);
    assert.equal(r200.out.statusCode, 200);
    assert.equal(r200.out.body.total, 1);
    assert.equal(r200.out.body.products[0].ProductId, '111');
    assert.equal(r200.out.body.products[0]['Promotion Url'], 'https://s.click.aliexpress.com/e/kb111');
  });

  it('SYNC-08: Temu inicia en STANDBY sin env vars y se activa vía Admitad o credenciales directas sin secretos en código', async () => {
    const standbyCfg = getTemuIntegrationConfig({});
    assert.equal(standbyCfg.status, 'STANDBY');
    assert.equal(standbyCfg.configured, false);

    const standbyRes = await fetchTemuAffiliateOffers({});
    assert.equal(standbyRes.status, 'STANDBY');
    assert.equal(standbyRes.configured, false);
    assert.deepEqual(standbyRes.coupons, []);

    const trackingOnlyCfg = getTemuIntegrationConfig({
      TEMU_AFFILIATE_SOURCE: 'impact',
      TEMU_BASE_TRACKING_URL: 'https://temu.example.test/track?id=pub1'
    });
    assert.equal(trackingOnlyCfg.status, 'TRACKING_ONLY');
    assert.equal(trackingOnlyCfg.configured, true);
    assert.equal(trackingOnlyCfg.source, 'impact');

    const admitadEnv = {
      ADMITAD_CLIENT_ID: 'mock_cid',
      ADMITAD_CLIENT_SECRET: 'mock_csec',
      ADMITAD_TEMU_CAMPAIGN_ID: '998877',
      TEMU_BASE_TRACKING_URL: 'https://ad.admitad.com/g/mocktemu'
    };
    const admitadCfg = getTemuIntegrationConfig(admitadEnv);
    assert.equal(admitadCfg.status, 'READY');
    assert.equal(admitadCfg.configured, true);
    assert.equal(admitadCfg.hasAdmitadCampaign, true);

    const admitadOffers = await fetchTemuAffiliateOffers(admitadEnv, {
      admitadCoupons: [
        { id: 'c-ali', store: 'aliexpress', advcampaign_id: '111111', code: 'ALI5' },
        { id: 'c-temu', store: 'temu', advcampaign_id: '998877', code: 'TEMU20' }
      ]
    });
    assert.equal(admitadOffers.status, 'CONNECTED');
    assert.equal(admitadOffers.source, 'admitad');
    assert.equal(admitadOffers.campaignId, '998877');
    assert.equal(admitadOffers.coupons.length, 1);
    assert.equal(admitadOffers.coupons[0].code, 'TEMU20');

    const directEnv = {
      TEMU_AFFILIATE_SOURCE: 'direct',
      TEMU_API_KEY: 'mock_key',
      TEMU_API_SECRET: 'mock_secret',
      TEMU_AFFILIATE_ID: 'mock_aff_id'
    };
    const directCfg = getTemuIntegrationConfig(directEnv);
    assert.equal(directCfg.status, 'READY');
    assert.equal(directCfg.hasDirectCredentials, true);

    const directOffers = await fetchTemuAffiliateOffers(directEnv, {
      fetchDirectOffers: async (cfg) => ({
        coupons: [{ id: 'direct-1', store: 'temu', code: 'TEMU15' }],
        offers: [{ id: 'offer-1', url: `https://temu.example.test/${cfg.affiliateId}` }]
      })
    });
    assert.equal(directOffers.status, 'CONNECTED');
    assert.equal(directOffers.coupons.length, 1);
    assert.equal(directOffers.offers.length, 1);

    // Verifica results.temu en api/sync-coupons.js en modo standby
    let statusCode = 0;
    let jsonBody = null;
    await syncHandler(
      { headers: {} },
      {
        status(c) { statusCode = c; return this; },
        json(d) { jsonBody = d; return this; }
      }
    );
    assert.equal(statusCode, 200);
    assert.equal(jsonBody.results.temu.status, 'STANDBY');

    // Verifica ausencia de credenciales hardcodeadas en src/config/affiliateConfig.js y src/data/affiliateClients.js
    assert.equal(typeof AFFILIATE_CONFIG.temuBaseTrackingUrl, 'string');
    assert.equal(AFFILIATE_CONFIG.temuBaseTrackingUrl, '');
    assert.equal(AFFILIATE_CONFIG.sidebarBanners.temuBannerUrl, '');

    const configSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'config', 'affiliateConfig.js'), 'utf-8');
    const clientsSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'data', 'affiliateClients.js'), 'utf-8');
    for (const src of [configSrc, clientsSrc]) {
      assert.doesNotMatch(src, /sk-[A-Za-z0-9]{16,}/);
      assert.doesNotMatch(src, /ghp_[A-Za-z0-9]{16,}/);
      assert.doesNotMatch(src, /AIza[A-Za-z0-9_-]{20,}/);
      assert.doesNotMatch(src, /Bearer\s+[A-Za-z0-9._-]{16,}/);
    }
  });

  it('SYNC-09: Takeads Temu maneja 401 PENDING_MODERATION y normaliza cupones Temu en 200', async () => {
    const takeadsEnv = {
      TEMU_AFFILIATE_SOURCE: 'takeads',
      TAKEADS_PLATFORM_ID: 'mock-plat-id',
      TAKEADS_PUBLIC_KEY: 'mock_tk_pub',
      TAKEADS_ACCOUNT_PUBLIC_KEY: 'mock_tk_acc'
    };
    const cfg = getTemuIntegrationConfig(takeadsEnv);
    assert.equal(cfg.status, 'READY');
    assert.equal(cfg.hasTakeadsCredentials, true);

    const res401 = await fetchTemuAffiliateOffers(takeadsEnv, {
      fetchImpl: async () => ({
        ok: false,
        status: 401,
        json: async () => ({ errors: [{ status: '401', code: '0401' }] })
      })
    });
    assert.equal(res401.status, 'PENDING_MODERATION');
    assert.equal(res401.source, 'takeads');
    assert.deepEqual(res401.coupons, []);

    const res200 = await fetchTemuAffiliateOffers(takeadsEnv, {
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        json: async () => ({
          data: [
            {
              id: 'tk-1',
              merchantName: 'Temu',
              name: '20% off Temu orders',
              code: 'TEMU20',
              trackingLink: 'https://takeads.example.test/temu',
              countryCodes: ['US', 'MX']
            },
            {
              id: 'tk-2',
              merchantName: 'OtherStore',
              name: '10% off Other',
              code: 'OTHER10',
              trackingLink: 'https://takeads.example.test/other'
            }
          ]
        })
      })
    });
    assert.equal(res200.status, 'CONNECTED');
    assert.equal(res200.coupons.length, 1);
    assert.equal(res200.coupons[0].store, 'temu');
    assert.equal(res200.coupons[0].sourceOrigin, 'takeads');
    assert.equal(res200.coupons[0].couponScope, 'cart');
    assert.equal(res200.coupons[0].discountType, 'percent');
    assert.equal(res200.coupons[0].discountValue, 20);
    assert.deepEqual(res200.coupons[0].countries, ['us', 'mx']);
  });
});
