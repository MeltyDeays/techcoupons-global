import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Routes, Route } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer as createViteServer } from 'vite';

import { createTrackClickHandler } from '../api/track-click.js';
import { getAnalyticsConfig, trackOutboundClick } from '../src/utils/analytics.js';
import { LOCALES } from '../src/config/locales.js';
import { AFFILIATE_CONFIG } from '../src/config/affiliateConfig.js';
import {
  getActiveOrNextEvent,
  getEventBannerText,
  getEventSidebarAlt
} from '../src/data/eventsCalendar.js';
import { getCouponLabels } from '../src/data/couponLabelsI18n.js';
import { getVerifiedCouponsForLocale } from '../src/data/verifiedCoupons.js';
import { calculateCartSavings, pickFillerProducts } from '../src/utils/cartCalculator.js';
import {
  getAlertsChannelConfig,
  detectPriceDropProducts,
  dispatchAlerts
} from '../src/data/alertsDispatcher.js';
import { isAuthorizedAlertsRequest, createSendAlertsHandler } from '../api/send-alerts.js';
import { getMonetizationConfig } from '../src/config/monetizationConfig.js';
import { BASE_COMPARISONS } from '../src/data/comparisonsData.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readRel = (relPath) => fs.readFileSync(path.join(ROOT, relPath), 'utf8');

function mockRes() {
  const out = { statusCode: 200, headers: {}, body: null, ended: false };
  return {
    out,
    setHeader(k, v) { out.headers[k] = v; },
    status(code) {
      out.statusCode = code;
      return this;
    },
    json(payload) {
      out.body = payload;
      return this;
    },
    end() {
      out.ended = true;
      return this;
    }
  };
}

describe('R1: Analytics & Outbound Click Tracking', () => {
  it('track-click handler validates destinationUrl, persists/skips gracefully, and protects GET', async () => {
    const inserted = [];
    const handlerWithDb = createTrackClickHandler({
      isDbConfigured: () => true,
      isAdminSecretMissingInProd: () => false,
      isAuthorized: (req) => req.headers?.['x-admin-secret'] === 'ok-secret',
      insertOutboundClickToDB: async (click) => {
        inserted.push(click);
        return { id: 42 };
      },
      getOutboundClickStatsFromDB: async () => ({ total: 1, byStore: [{ store: 'aliexpress', count: 1 }], topItems: [] })
    });

    const badUrlRes = mockRes();
    await handlerWithDb({ method: 'POST', body: { destinationUrl: 'javascript:alert(1)' }, headers: {} }, badUrlRes);
    assert.equal(badUrlRes.out.statusCode, 400);

    const badJsonRes = mockRes();
    await handlerWithDb({ method: 'POST', body: '{bad-json', headers: {} }, badJsonRes);
    assert.equal(badJsonRes.out.statusCode, 400);

    const validRes = mockRes();
    await handlerWithDb({
      method: 'POST',
      body: {
        locale: 'es-mx',
        country: 'mx',
        store: 'aliexpress',
        couponCode: 'SSMX14',
        destinationUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN',
        sourceSection: 'coupon_card'
      },
      headers: {}
    }, validRes);
    assert.equal(validRes.out.statusCode, 200);
    assert.equal(validRes.out.body.persisted, true);
    assert.equal(validRes.out.body.id, 42);
    assert.equal(inserted[0].couponCode, 'SSMX14');

    const handlerNoDb = createTrackClickHandler({ isDbConfigured: () => false });
    const skipRes = mockRes();
    await handlerNoDb({
      method: 'POST',
      body: { destinationUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN' },
      headers: {}
    }, skipRes);
    assert.equal(skipRes.out.statusCode, 200);
    assert.equal(skipRes.out.body.ok, true);
    assert.equal(skipRes.out.body.persisted, false);

    const unauthGet = mockRes();
    await handlerWithDb({ method: 'GET', headers: {} }, unauthGet);
    assert.equal(unauthGet.out.statusCode, 401);

    const authGet = mockRes();
    await handlerWithDb({ method: 'GET', headers: { 'x-admin-secret': 'ok-secret' }, query: { days: '7' } }, authGet);
    assert.equal(authGet.out.statusCode, 200);
    assert.equal(authGet.out.body.stats.total, 1);
  });

  it('analytics.js reads public VITE_* env vars and dispatches valid outbound clicks', () => {
    const prevGa4 = process.env.VITE_GA4_MEASUREMENT_ID;
    const prevUmami = process.env.VITE_UMAMI_WEBSITE_ID;
    const prevVercel = process.env.VITE_VERCEL_ANALYTICS_ENABLED;
    try {
      delete process.env.VITE_GA4_MEASUREMENT_ID;
      delete process.env.VITE_UMAMI_WEBSITE_ID;
      delete process.env.VITE_VERCEL_ANALYTICS_ENABLED;
      assert.equal(getAnalyticsConfig().anyEnabled, false);

      process.env.VITE_GA4_MEASUREMENT_ID = 'G-TEST12345';
      process.env.VITE_UMAMI_WEBSITE_ID = 'umami-site-1';
      process.env.VITE_VERCEL_ANALYTICS_ENABLED = 'true';
      const cfg = getAnalyticsConfig();
      assert.equal(cfg.anyEnabled, true);
      assert.equal(cfg.ga4Id, 'G-TEST12345');
      assert.equal(cfg.umamiWebsiteId, 'umami-site-1');
      assert.equal(cfg.vercelEnabled, true);

      const sent = [];
      const ok = trackOutboundClick(
        { store: 'aliexpress', destinationUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN' },
        { fetchImpl: async (url, init) => { sent.push({ url, init }); return { ok: true }; } }
      );
      assert.equal(ok, true);
      assert.equal(sent.length, 1);
      assert.equal(sent[0].url, '/api/track-click');
      assert.equal(trackOutboundClick({ destinationUrl: 'ftp://invalid' }), false);
    } finally {
      if (prevGa4 === undefined) delete process.env.VITE_GA4_MEASUREMENT_ID; else process.env.VITE_GA4_MEASUREMENT_ID = prevGa4;
      if (prevUmami === undefined) delete process.env.VITE_UMAMI_WEBSITE_ID; else process.env.VITE_UMAMI_WEBSITE_ID = prevUmami;
      if (prevVercel === undefined) delete process.env.VITE_VERCEL_ANALYTICS_ENABLED; else process.env.VITE_VERCEL_ANALYTICS_ENABLED = prevVercel;
    }
  });
});

describe('R2: Calendar, Localized Sidebar/CTA, Metadata & Sync Labels', () => {
  it('snowfall-offers is active Dec 15-18 and localized with sidebarAlt and ctaLabel in all 27 languages', () => {
    const active = getActiveOrNextEvent(new Date('2026-12-16T12:00:00Z'));
    assert.equal(active.id, 'snowfall-offers');
    assert.equal(active.status, 'LIVE');

    const langs = [...new Set(LOCALES.map((l) => l.lang))];
    assert.equal(langs.length, 27);
    const enBanner = getEventBannerText('en', 'snowfall-offers');
    const enAlt = getEventSidebarAlt('en', 'snowfall-offers');

    for (const lang of langs) {
      const txt = getEventBannerText(lang, 'snowfall-offers');
      const alt = getEventSidebarAlt(lang, 'snowfall-offers');
      assert.ok(txt.ctaLabel && txt.ctaLabel.length > 0, `Missing ctaLabel for ${lang}`);
      assert.ok(alt && alt.length > 0, `Missing sidebarAlt for ${lang}`);
      if (lang !== 'en') {
        assert.notEqual(txt.ctaLabel, enBanner.ctaLabel, `${lang} ctaLabel fell back to EN`);
        assert.notEqual(alt, enAlt, `${lang} sidebarAlt fell back to EN`);
      }
    }
  });

  it('removes 11.11 banner/filter relics, updates index.html to 66 global regions, and CouponCard to 3-day cookie', () => {
    assert.equal(AFFILIATE_CONFIG.aliexpress1111BannerUrl, undefined);
    assert.equal(AFFILIATE_CONFIG.aliexpress1111BannerImg, undefined);
    assert.equal(AFFILIATE_CONFIG.activeCampaignBanner.active, true);

    const layoutSrc = readRel('src/components/Layout.jsx');
    const bannerSrc = readRel('src/components/EventCountdownBanner.jsx');
    const indexHtml = readRel('index.html');
    const couponCardSrc = readRel('src/components/CouponCard.jsx');

    assert.doesNotMatch(layoutSrc, /aliexpress1111Banner|AliExpress 11\.11 Sale - Up to 90% Off/);
    assert.doesNotMatch(bannerSrc, /onlyEvent1111|onToggle1111/);
    assert.match(bannerSrc, /txt\.ctaLabel/);
    assert.match(indexHtml, /66 global regions/);
    assert.doesNotMatch(indexHtml, /23 global regions/);
    assert.match(couponCardSrc, /3 días/);
    assert.doesNotMatch(couponCardSrc, /30 días/);
  });

  it('distinguishes verifiedAutoSync vs manual verified across all 27 languages', () => {
    const now = new Date('2026-12-16T12:00:00Z');
    const langs = [...new Set(LOCALES.map((l) => l.lang))];
    const sampleBase = {
      id: 'ali-sync-check',
      store: 'aliexpress',
      code: 'SYNC10',
      countries: ['global'],
      userType: 'all',
      currency: 'USD',
      discountType: 'fixed',
      discountValue: 10,
      minSpend: 69,
      validFrom: '2026-12-10T00:00:00Z',
      validUntil: '2026-12-25T23:59:59Z',
      channel: 'both',
      sourceUrl: 'https://www.aliexpress.com',
      lastVerifiedAt: '2026-12-16T10:00:00Z',
      title: { en: '$10 off $69', es: '$10 en $69' }
    };

    for (const lang of langs) {
      const loc = LOCALES.find((l) => l.lang === lang);
      const labels = getCouponLabels(lang).req;
      assert.equal(typeof labels.verifiedAutoSync, 'function', `Missing verifiedAutoSync for ${lang}`);
      assert.notEqual(labels.verifiedAutoSync('2026-12-16'), labels.verified('2026-12-16'));

      const [autoItem, manualItem] = getVerifiedCouponsForLocale(
        loc,
        [
          { ...sampleBase, id: 'auto-1', sourceOrigin: 'admitad' },
          { ...sampleBase, id: 'manual-1', sourceOrigin: 'manual_verificado' }
        ],
        now
      );
      assert.equal(autoItem.isAutoSynced, true);
      assert.equal(manualItem.isAutoSynced, false);
      assert.notEqual(autoItem.verifiedLabel, manualItem.verifiedLabel);
    }
  });
});

describe('R3: Cart Savings Calculator & Filler Products', () => {
  it('picks best coupon, computes exact amountNeeded to next tier, and picks 1-2 country-matching fillers', () => {
    const coupons = [
      { id: 'c1', code: 'SSUS14', couponScope: 'cart', currency: 'USD', discountType: 'fixed', discountValue: 14, minSpend: 89 },
      { id: 'c2', code: 'SSUS26', couponScope: 'cart', currency: 'USD', discountType: 'fixed', discountValue: 26, minSpend: 135 },
      { id: 'camp', code: 'NO-CODE', couponScope: 'campaign', currency: 'USD', discountType: 'percent', discountValue: 60, minSpend: 0 }
    ];

    const calc = calculateCartSavings({ cartAmount: 95, coupons, currencyCode: 'USD' });
    assert.equal(calc.valid, true);
    assert.equal(calc.bestCoupon.code, 'SSUS14');
    assert.equal(calc.bestDiscount, 14);
    assert.equal(calc.finalTotal, 81);
    assert.equal(calc.nextTier.code, 'SSUS26');
    assert.equal(calc.amountNeeded, 40);
    assert.equal(calc.additionalSavings, 12);

    const zeroCalc = calculateCartSavings({ cartAmount: 0, coupons, currencyCode: 'USD' });
    assert.equal(zeroCalc.valid, false);
    assert.equal(zeroCalc.amountNeeded, 89);

    const products = [
      { ProductId: 'p-mx-only', countries: ['mx'], 'Discount Price': '$12.00', 'Promotion Url': 'https://s.click.aliexpress.com/e/mx' },
      { ProductId: 'p-expensive', countries: ['us'], 'Discount Price': '$180.00', 'Promotion Url': 'https://s.click.aliexpress.com/e/exp' },
      { ProductId: 'p-ideal-1', countries: ['us'], 'Discount Price': '$42.00', 'Promotion Url': 'https://s.click.aliexpress.com/e/i1' },
      { ProductId: 'p-ideal-2', countries: ['global'], 'Discount Price': '$45.00', 'Promotion Url': 'https://s.click.aliexpress.com/e/i2' }
    ];

    const fillers = pickFillerProducts({
      products,
      amountNeeded: calc.amountNeeded,
      countryIso: 'us',
      lang: 'en',
      limit: 2
    });
    assert.equal(fillers.length, 2);
    assert.deepEqual(fillers.map((p) => p.id), ['p-ideal-1', 'p-ideal-2']);
  });
});

describe('R4: Multi-Channel Alerts Dispatcher & Endpoint', () => {
  it('operates in STANDBY when unconfigured, detects price drops, deduplicates, and formats dryRun', async () => {
    const emptyCfg = getAlertsChannelConfig({});
    assert.equal(emptyCfg.telegram.enabled, false);
    assert.equal(emptyCfg.whatsapp.enabled, false);
    assert.equal(emptyCfg.email.enabled, false);

    const drops = detectPriceDropProducts([
      { id: 'prod-1', discount_price: '$29.99', previous_discount_price: '$39.99', title: 'GameSir Pad' },
      { id: 'prod-2', discount_price: '$50.00', previous_discount_price: '$50.00', title: 'Same Price' }
    ]);
    assert.equal(drops.length, 1);
    assert.equal(drops[0].dropPct, 25);

    const deps = {
      getRecentCouponsForAlertsFromDB: async () => [
        { id: 'c-new', code: 'NEW10', store: 'aliexpress', discountType: 'fixed', discountValue: 10, minSpend: 69, currency: 'USD', validUntil: '2026-12-20T00:00:00Z' },
        { id: 'c-old', code: 'OLD5', store: 'aliexpress', discountType: 'fixed', discountValue: 5, minSpend: 39, currency: 'USD', validUntil: '2026-12-20T00:00:00Z' }
      ],
      getPriceDropProductsForAlertsFromDB: async () => [
        { id: 'prod-1', discount_price: '$29.99', previous_discount_price: '$39.99', title: 'GameSir Pad', tracking_url: 'https://s.click.aliexpress.com/e/pad' }
      ],
      getSentAlertKeysFromDB: async () => new Set(['coupon_new:c-old:2026-12-20'])
    };

    const standbyRes = await dispatchAlerts({ dryRun: false, env: {}, deps });
    assert.equal(standbyRes.status, 'STANDBY');
    assert.equal(standbyRes.newItems, 2);
    assert.equal(standbyRes.sent, 0);

    const dryRes = await dispatchAlerts({ dryRun: true, env: {}, deps });
    assert.equal(dryRes.status, 'DRY_RUN');
    assert.equal(dryRes.newItems, 2);
    assert.match(dryRes.preview.text, /NEW10/);
    assert.match(dryRes.preview.text, /BAJADA -25%/);
    assert.doesNotMatch(dryRes.preview.text, /OLD5/);
  });

  it('send-alerts endpoint enforces CRON_SECRET auth and returns dryRun summary', async () => {
    const prevAdmin = process.env.ADMIN_SECRET;
    process.env.ADMIN_SECRET = 'admin-secret-xyz';
    try {
      const reqBad = { headers: { authorization: 'Bearer wrong' }, query: {} };
      const reqGood = { headers: { authorization: 'Bearer cron-secret-123' }, query: {} };
      assert.equal(isAuthorizedAlertsRequest(reqBad, { CRON_SECRET: 'cron-secret-123', ADMIN_SECRET: 'admin-secret-xyz' }), false);
      assert.equal(isAuthorizedAlertsRequest(reqGood, { CRON_SECRET: 'cron-secret-123', ADMIN_SECRET: 'admin-secret-xyz' }), true);
    } finally {
      if (prevAdmin === undefined) delete process.env.ADMIN_SECRET;
      else process.env.ADMIN_SECRET = prevAdmin;
    }

    const handler = createSendAlertsHandler({
      isAuthorized: (req) => req.headers?.authorization === 'Bearer cron-secret-123',
      dispatchAlerts: async ({ dryRun }) => ({ status: dryRun ? 'DRY_RUN' : 'STANDBY', candidates: 1, newItems: 1, sent: 0 })
    });

    const unauth = mockRes();
    await handler({ method: 'GET', headers: {}, query: { dryRun: '1' } }, unauth);
    assert.equal(unauth.out.statusCode, 401);

    const okRes = mockRes();
    await handler({ method: 'GET', headers: { authorization: 'Bearer cron-secret-123' }, query: { dryRun: '1' } }, okRes);
    assert.equal(okRes.out.statusCode, 200);
    assert.equal(okRes.out.body.ok, true);
    assert.equal(okRes.out.body.status, 'DRY_RUN');
  });
});

describe('R5: Multi-Monetization Config, DisplayAdSlot Placement & Comparisons', () => {
  it('loads digital/cashback/physical/featured configs cleanly without hardcoded secrets', () => {
    const cfg = getMonetizationConfig();
    assert.equal(cfg.digitalPartners.length, 6);
    assert.equal(cfg.cashbackPartners.length, 3);
    assert.equal(cfg.physicalStores.length, 6);
    assert.ok(cfg.featuredDeals.some((d) => d.brand === 'GameSir'));
    assert.ok(cfg.featuredDeals.some((d) => d.brand === 'Attack Shark'));
    assert.ok(cfg.featuredDeals.some((d) => d.brand === 'Aula'));
    assert.ok(cfg.featuredDeals.some((d) => d.brand === 'VXE'));
    assert.equal(BASE_COMPARISONS.length >= 3, true);
    assert.ok(BASE_COMPARISONS.every((c) => Array.isArray(c.picks) && c.picks.length >= 2));
  });

  it('restricts DisplayAdSlot strictly to guides and faq placements and never near coupon cards', () => {
    const displayAdSrc = readRel('src/components/DisplayAdSlot.jsx');
    const guidesSrc = readRel('src/pages/GuidesPage.jsx');
    const legalSrc = readRel('src/pages/LegalPage.jsx');
    const couponCardSrc = readRel('src/components/CouponCard.jsx');
    const appSrc = readRel('src/App.jsx');

    assert.match(displayAdSrc, /ALLOWED_DISPLAY_AD_PLACEMENTS\s*=\s*\['guides',\s*'faq'\]/);
    assert.match(guidesSrc, /<DisplayAdSlot\s+placement="guides"/);
    assert.match(legalSrc, /<DisplayAdSlot\s+placement="faq"/);
    assert.doesNotMatch(couponCardSrc, /DisplayAdSlot/);
    assert.doesNotMatch(appSrc, /DisplayAdSlot/);
  });

  const PARTNER_ENV_KEYS = [
    'VITE_PARTNER_ENEBA_URL',
    'VITE_PARTNER_KINGUIN_URL',
    'VITE_PARTNER_G2A_URL',
    'VITE_PARTNER_CDKEYS_URL',
    'VITE_PARTNER_NORDVPN_URL',
    'VITE_PARTNER_SURFSHARK_URL'
  ];
  const STORE_ENV_KEYS = [
    'VITE_STORE_BANGGOOD_URL',
    'VITE_STORE_GEEKBUYING_URL',
    'VITE_STORE_DHGATE_URL',
    'VITE_STORE_SHEIN_URL',
    'VITE_STORE_AMAZON_ONELINK_URL',
    'VITE_STORE_MERCADOLIBRE_URL'
  ];
  const ALL_PARTNER_STORE_NAMES = [
    'Eneba',
    'Kinguin',
    'G2A',
    'CDKeys',
    'NordVPN',
    'Surfshark',
    'Banggood',
    'Geekbuying',
    'DHgate',
    'SHEIN',
    'Amazon Associates',
    'Mercado Libre'
  ];

  async function withMonetizationEnv(overrides, fn) {
    const allKeys = [...PARTNER_ENV_KEYS, ...STORE_ENV_KEYS];
    const snapshot = Object.fromEntries(allKeys.map((k) => [k, process.env[k]]));
    try {
      for (const k of allKeys) delete process.env[k];
      for (const [k, v] of Object.entries(overrides || {})) {
        if (v === undefined || v === null) delete process.env[k];
        else process.env[k] = v;
      }
      return await fn();
    } finally {
      for (const k of allKeys) {
        if (snapshot[k] === undefined) delete process.env[k];
        else process.env[k] = snapshot[k];
      }
    }
  }

  async function renderComparisonsSsr(pathname = '/en-us/comparisons') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
      logLevel: 'silent'
    });
    try {
      const { default: ComparisonsPage } = await vite.ssrLoadModule('/src/pages/ComparisonsPage.jsx');
      return renderToStaticMarkup(
        React.createElement(
          StaticRouter,
          { location: pathname },
          React.createElement(
            Routes,
            null,
            React.createElement(Route, {
              path: '/:locale/comparisons',
              element: React.createElement(ComparisonsPage)
            })
          )
        )
      );
    } finally {
      await vite.close();
    }
  }

  it('marks unconfigured and non-HTTP partner/store env vars as configured: false with empty urls', async () => {
    await withMonetizationEnv({}, () => {
      const cfg = getMonetizationConfig();
      assert.equal(cfg.activeDigitalPartners.length, 0);
      assert.equal(cfg.activePhysicalStores.length, 0);
      assert.ok(cfg.digitalPartners.every((p) => p.configured === false && p.url === ''));
      assert.ok(cfg.physicalStores.every((st) => st.configured === false && st.url === ''));
    });

    await withMonetizationEnv(
      {
        VITE_PARTNER_ENEBA_URL: 'javascript:alert(1)',
        VITE_PARTNER_NORDVPN_URL: 'ftp://vpn.example.com',
        VITE_STORE_BANGGOOD_URL: '/relative/path',
        VITE_STORE_SHEIN_URL: '   '
      },
      () => {
        const cfg = getMonetizationConfig();
        assert.equal(cfg.activeDigitalPartners.length, 0);
        assert.equal(cfg.activePhysicalStores.length, 0);
        assert.ok(cfg.digitalPartners.every((p) => p.configured === false && p.url === ''));
        assert.ok(cfg.physicalStores.every((st) => st.configured === false && st.url === ''));
      }
    );
  });

  it('hides unconfigured partners and stores in ComparisonsPage SSR while keeping AliExpress Portals picks', async () => {
    await withMonetizationEnv({}, async () => {
      const html = await renderComparisonsSsr('/en-us/comparisons');

      for (const name of ALL_PARTNER_STORE_NAMES) {
        assert.equal(html.includes(name), false, `Unconfigured partner/store leaked into SSR HTML: ${name}`);
      }
      assert.equal(html.includes('Digital Gaming Keys &amp; Privacy VPN Partners'), false);
      assert.equal(html.includes('Digital Gaming Keys & Privacy VPN Partners'), false);
      assert.equal(html.includes('Verified Global &amp; Regional Stores'), false);
      assert.equal(html.includes('Verified Global & Regional Stores'), false);

      assert.equal(html.includes('https://s.click.aliexpress.com/e/_c3mBZjPN'), true);
      assert.equal(html.includes('GameSir Nova 2 Lite'), true);
      assert.equal(html.includes('VXE Dragonfly R1 Pro'), true);
    });
  });

  it('renders only configured NordVPN and Banggood partners in ComparisonsPage SSR', async () => {
    const nordUrl = 'https://go.nordvpn.net/aff_c?offer_id=15&aff_id=999';
    const banggoodUrl = 'https://ad.admitad.com/g/banggood-test/';

    await withMonetizationEnv(
      {
        VITE_PARTNER_NORDVPN_URL: nordUrl,
        VITE_STORE_BANGGOOD_URL: banggoodUrl
      },
      async () => {
        const html = await renderComparisonsSsr('/en-us/comparisons');
        const decodedHtml = html.replace(/&amp;/g, '&');

        assert.equal(decodedHtml.includes('NordVPN'), true);
        assert.equal(decodedHtml.includes(nordUrl), true);
        assert.equal(decodedHtml.includes('Banggood'), true);
        assert.equal(decodedHtml.includes(banggoodUrl), true);
        assert.equal(decodedHtml.includes('https://s.click.aliexpress.com/e/_c3mBZjPN'), true);

        const hiddenNames = ALL_PARTNER_STORE_NAMES.filter((n) => n !== 'NordVPN' && n !== 'Banggood');
        for (const name of hiddenNames) {
          assert.equal(decodedHtml.includes(name), false, `Unexpected unconfigured partner/store rendered: ${name}`);
        }
      }
    );
  });
});
