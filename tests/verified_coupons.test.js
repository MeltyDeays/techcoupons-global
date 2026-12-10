import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { LOCALES, getLocaleConfig } from '../src/config/locales.js';
import { validateCoupon, VERIFIED_COUPONS, getVerifiedCouponsForLocale } from '../src/data/verifiedCoupons.js';
import { getCouponLabels } from '../src/data/couponLabelsI18n.js';
import { getCouponsForLocale } from '../src/data/couponsGenerator.js';
import {
  parseAndValidateFeed,
  resolveCleanAliExpressLandingUrl,
  enrichCampaignsWithPortalsLinks
} from '../scripts/ingest-coupons.js';
import { isNewUserCoupon } from '../src/data/couponLifecycle.js';

const NOW = new Date('2026-11-12T12:00:00Z');
const base = {
  id: 'ali-us-test',
  store: 'aliexpress',
  code: 'TEST5',
  countries: ['us'],
  userType: 'all',
  currency: 'USD',
  discountType: 'fixed',
  discountValue: 5,
  minSpend: 39,
  validFrom: '2026-11-10T00:00:00Z',
  validUntil: '2026-11-17T23:59:59Z',
  channel: 'both',
  sourceUrl: 'https://www.aliexpress.us/p/promo-codes',
  lastVerifiedAt: '2026-11-11T20:00:00Z',
  category: null,
  title: { es: 'US$5 en compras de US$39', en: '$5 off $39' }
};
const list = (over = {}) => ({ coupons: [{ ...base, ...over }], now: NOW });

describe('Cupones verificados', () => {
  it('V1: catálogo real arranca sin cupones hardcodeados en código', () => {
    assert.equal(VERIFIED_COUPONS.length, 0, 'No debe haber cupones hardcodeados en código; todos viven en BD');
  });

  it('V2: cupón completo y vigente es publicable', () => {
    assert.deepEqual(validateCoupon(base, NOW), []);
  });

  it('V3: falta de campos obligatorios bloquea publicación', () => {
    for (const k of ['code', 'countries', 'userType', 'currency', 'sourceUrl', 'validUntil', 'lastVerifiedAt']) {
      assert.ok(validateCoupon({ ...base, [k]: undefined }, NOW).includes(k), k);
    }
  });

  it('V4: vencido, no iniciado o verificación vieja se ocultan', () => {
    assert.ok(validateCoupon({ ...base, validUntil: '2026-11-11T00:00:00Z' }, NOW).includes('expired'));
    assert.ok(validateCoupon({ ...base, validFrom: '2026-11-13T00:00:00Z' }, NOW).includes('not started'));
    assert.ok(validateCoupon({ ...base, lastVerifiedAt: '2026-10-01T00:00:00Z' }, NOW).includes('verification stale'));
  });

  it('V5: solo aparece en el país de la cuenta', () => {
    assert.equal(getCouponsForLocale('en-us', {}, list()).length, 1);
    assert.equal(getCouponsForLocale('es-us', {}, list()).length, 1);
    assert.equal(getCouponsForLocale('es-mx', {}, list()).length, 0);
  });

  it('V6: requisitos visibles en moneda real sin conversión', () => {
    const [c] = getCouponsForLocale('es-us', {}, list({ userType: 'new', channel: 'app' }));
    const txt = c.requirements.join(' | ');
    assert.match(txt, /Solo cuentas nuevas/);
    assert.match(txt, /Solo en la app/);
    assert.match(txt, /39/);
    assert.match(txt, /sin envío/);
    assert.equal(c.expiresAt, base.validUntil);
  });

  it('V7: enlace sin parámetros falsos; cupón de carrito aparece en cualquier categoría', () => {
    const [c] = getCouponsForLocale('en-us', { categoryFilter: 'mascotas' }, list());
    assert.ok(!/[?&](region|code)=/.test(c.affiliateLink));
    assert.equal(getCouponsForLocale('en-us', { categoryFilter: 'mascotas' }, list({ category: 'tech-gadgets' })).length, 0);
  });

  it('V8: Temu se oculta en países sin Temu', () => {
    assert.equal(getCouponsForLocale('es-ni', {}, list({ store: 'temu', countries: ['ni'] })).length, 0);
  });

  it('V9: Cupones con countries: [global] o [*] se publican en todos los países soportados', () => {
    const globalAli = list({ countries: ['global'] });
    assert.equal(getCouponsForLocale('en-us', {}, globalAli).length, 1);
    assert.equal(getCouponsForLocale('es-es', {}, globalAli).length, 1);
    assert.equal(getCouponsForLocale('es-mx', {}, globalAli).length, 1);
    assert.equal(getCouponsForLocale('ja-jp', {}, globalAli).length, 1);

    const [c] = getCouponsForLocale('es-es', {}, globalAli);
    assert.match(c.requirements.join(' '), /Global/i);
  });

  it('V10: Ingestión automática normaliza feeds de Admitad y AliExpress con países globales y regionales', () => {
    const nowMs = Date.now();
    const startIso = new Date(nowMs - 24 * 60 * 60 * 1000).toISOString();
    const endIso = new Date(nowMs + 10 * 24 * 60 * 60 * 1000).toISOString();
    const upcomingIso = new Date(nowMs + 2 * 24 * 60 * 60 * 1000).toISOString();

    const admitadFeed = [
      {
        id: 101,
        promocode: 'ADMITAD_GLOBAL',
        advcampaign_name: 'AliExpress WW',
        regions: ['WW'],
        discount: 10,
        discount_type: 'fixed',
        min_spend: 50,
        date_start: startIso,
        date_end: endIso,
        gotolink: 'https://ad.admitad.com/g/12345/'
      },
      {
        id: 102,
        promocode: 'ADMITAD_ES',
        advcampaign_name: 'AliExpress ES',
        regions: ['ES'],
        discount: 5,
        discount_type: 'fixed',
        min_spend: 25,
        date_start: startIso,
        date_end: endIso,
        gotolink: 'https://ad.admitad.com/g/67890/'
      },
      {
        id: 971141,
        promocode: 'HUKD5',
        name: 'UK New User codes:\r\nHUKD5: £15-£5',
        regions: ['GB'],
        discount: '33%',
        species: 'promocode',
        date_start: startIso,
        date_end: endIso,
        goto_link: 'https://rzekl.com/g/r1tevjhrf1/'
      },
      {
        id: 972484,
        promocode: 'AEUKDEC31',
        name: 'UK Christmas Sale Code AEUKDEC31: 31 GBP off on orders over 245 GBP',
        regions: ['GB'],
        discount: '12%',
        species: 'promocode',
        date_start: upcomingIso,
        date_end: endIso,
        goto_link: 'https://rzekl.com/g/9slct87tcp/'
      },
      {
        id: 972478,
        promocode: 'OTUCS51',
        name: 'WW Christmas Sale Codes\r\nGet $51 off orders over $460 — OTUCS51',
        description: 'Excluded countries: US,ES,GB,MX',
        regions: ['US', 'ES', 'GB', 'MX', 'PA', 'EC'],
        discount: '11%',
        species: 'promocode',
        date_start: startIso,
        date_end: endIso,
        goto_link: 'https://rzekl.com/g/dw8xc79p4a/'
      },
      {
        id: 861990,
        promocode: 'NOT REQUIRED',
        name: '30% discount for First Order in Poland',
        regions: ['PL'],
        discount: '30%',
        species: 'action',
        date_start: startIso,
        date_end: null,
        goto_link: 'https://rzekl.com/g/792f6wdh5w/'
      }
    ];

    const { valid } = parseAndValidateFeed(admitadFeed, 'admitad', { allowUpcoming: true });
    assert.equal(valid.length, 6);
    assert.equal(valid.filter((c) => c.couponScope === 'cart').length, 5);
    assert.equal(valid[5].id, 'ali-campaign-861990');
    assert.equal(valid[5].couponScope, 'campaign');
    assert.deepEqual(valid[0].countries, ['global']);
    assert.deepEqual(valid[1].countries, ['es']);
    assert.equal(valid[2].currency, 'GBP');
    assert.equal(valid[2].discountValue, 5);
    assert.equal(valid[2].minSpend, 15);
    assert.equal(valid[2].userType, 'new');
    assert.equal(valid[2].affiliateUrl, 'https://s.click.aliexpress.com/e/_c3mBZjPN');
    assert.equal(valid[3].currency, 'GBP');
    assert.equal(valid[3].discountValue, 31);
    assert.equal(valid[3].minSpend, 245);
    assert.deepEqual(valid[4].countries, ['pa', 'ec']);
    assert.equal(valid[4].discountValue, 51);
    assert.equal(valid[4].minSpend, 460);

    // Por defecto sin allowUpcoming, el cupón futuro (AEUKDEC31) se oculta en validación pública
    assert.ok(validateCoupon(valid[3], new Date(nowMs)).includes('not started'));
    for (const cartItem of valid.filter((c) => c.couponScope === 'cart')) {
      assert.equal(cartItem.title.es.toUpperCase().includes(cartItem.code.toUpperCase()), false, `title.es expone código ${cartItem.code}`);
      assert.equal(cartItem.title.en.toUpperCase().includes(cartItem.code.toUpperCase()), false, `title.en expone código ${cartItem.code}`);
    }
  });

  it('V11: isNewUserCoupon detecta correctamente cupones para cuentas nuevas vs universales', () => {
    assert.equal(isNewUserCoupon({ userType: 'new' }), true);
    assert.equal(isNewUserCoupon({ userType: 'all', code: '12NEWUSOFF' }), true);
    assert.equal(isNewUserCoupon({ userType: 'all', title: 'Solo cuentas nuevas' }), true);
    assert.equal(isNewUserCoupon({ userType: 'all', requirements: ['New accounts only (first order)'] }), true);
    assert.equal(isNewUserCoupon({ userType: 'all', code: 'SAVE10', title: 'Descuento general' }), false);
    assert.equal(isNewUserCoupon({ userType: 'existing', code: 'VIPBACK' }), false);
    assert.equal(isNewUserCoupon(null), false);
  });

  it('V12: traduce títulos, requisitos, tarjetas y filtros de cupones en los 27 idiomas sin fuga de inglés', () => {
    const langs = [...new Set(LOCALES.map((l) => l.lang))];
    assert.equal(langs.length, 27);

    const enLoc = getLocaleConfig('en-us');
    const enLabels = getCouponLabels('en');
    const xmasNow = new Date('2026-12-10T21:18:00Z');
    const globalSample = [{
      ...base,
      id: 'ali-global-sample',
      code: '12NEWUSOFF',
      countries: ['global'],
      validFrom: '2026-12-08T00:00:00Z',
      validUntil: '2026-12-14T04:59:59Z',
      lastVerifiedAt: '2026-12-10T21:18:00Z',
      title: {
        es: 'Descuento de $12 en compras desde $80 — Código 12NEWUSOFF',
        en: '$12 off orders over $80 — Code 12NEWUSOFF'
      },
      notes: {
        es: 'Aplica en pedidos elegibles — Código 12NEWUSOFF',
        en: 'Valid on eligible orders — Code 12NEWUSOFF'
      }
    }];
    const [enCoupon] = getVerifiedCouponsForLocale(enLoc, globalSample, xmasNow);
    assert.equal(enCoupon.title.includes('12NEWUSOFF'), false, 'en title no debe exponer el código');
    assert.equal(String(enCoupon.appliesToText || '').includes('12NEWUSOFF'), false, 'en note no debe exponer el código');

    for (const lang of langs) {
      const loc = LOCALES.find((l) => l.lang === lang);
      const labels = getCouponLabels(lang);
      const [localizedCoupon] = getVerifiedCouponsForLocale(loc, globalSample, xmasNow);

      assert.ok(localizedCoupon, `Falta cupón localizado para ${lang}`);
      assert.equal(localizedCoupon.title.includes('12NEWUSOFF'), false, `${lang} coupon title expuso el código`);
      assert.equal(String(localizedCoupon.appliesToText || '').includes('12NEWUSOFF'), false, `${lang} note expuso el código`);
      if (lang !== 'en') {
        assert.notEqual(localizedCoupon.title, enCoupon.title, `${lang} coupon title cayó en inglés`);
        assert.notEqual(localizedCoupon.verifiedLabel, enCoupon.verifiedLabel, `${lang} verifiedLabel cayó en inglés`);
        assert.notEqual(localizedCoupon.requirements[0], enCoupon.requirements[0], `${lang} req country cayó en inglés`);
        assert.notEqual(localizedCoupon.requirements[1], enCoupon.requirements[1], `${lang} req userType cayó en inglés`);
        assert.notEqual(localizedCoupon.requirements[2], enCoupon.requirements[2], `${lang} req minSpend cayó en inglés`);
        assert.notEqual(labels.card.newAccountsBanner, enLabels.card.newAccountsBanner, `${lang} card.newAccountsBanner cayó en inglés`);
        assert.notEqual(labels.card.allShoppersBanner, enLabels.card.allShoppersBanner, `${lang} card.allShoppersBanner cayó en inglés`);
        assert.notEqual(labels.card.modalNewTitle, enLabels.card.modalNewTitle, `${lang} card.modalNewTitle cayó en inglés`);
        assert.notEqual(labels.section.sectionHeading, enLabels.section.sectionHeading, `${lang} section.sectionHeading cayó en inglés`);
        assert.notEqual(labels.section.filterAccountLabel, enLabels.section.filterAccountLabel, `${lang} section.filterAccountLabel cayó en inglés`);
        assert.notEqual(labels.section.filterNew, enLabels.section.filterNew, `${lang} section.filterNew cayó en inglés`);
        assert.notEqual(labels.campaigns.heading, enLabels.campaigns.heading, `${lang} campaigns.heading cayó en inglés`);
        assert.notEqual(labels.campaigns.subtitle, enLabels.campaigns.subtitle, `${lang} campaigns.subtitle cayó en inglés`);
        assert.notEqual(labels.campaigns.noCodeBadge, enLabels.campaigns.noCodeBadge, `${lang} campaigns.noCodeBadge cayó en inglés`);
        assert.notEqual(labels.campaigns.ctaLabel, enLabels.campaigns.ctaLabel, `${lang} campaigns.ctaLabel cayó en inglés`);
        assert.notEqual(labels.campaigns.autoDiscountNote, enLabels.campaigns.autoDiscountNote, `${lang} campaigns.autoDiscountNote cayó en inglés`);
        assert.notEqual(labels.campaigns.upToOff(60), enLabels.campaigns.upToOff(60), `${lang} campaigns.upToOff cayó en inglés`);
      }
    }
  });

  it('V13: normaliza campañas sin código con TTL y firma URLs limpias con AliExpress Portals', async () => {
    const rawItems = [
      {
        id: 972471,
        name: 'WW Christmas Sale 07-12-2026 - 13-12-2026',
        species: 'action',
        promocode: 'NOT REQUIRED',
        discount: '60%',
        date_start: '2026-12-07T00:00:00',
        date_end: '2026-12-13T23:59:00',
        regions: ['US', 'ES'],
        goto_link: 'https://rzekl.com/g/camp1'
      },
      {
        id: 627266,
        name: 'Super Ofertas - Hasta 90% de descuento',
        species: 'action',
        promocode: 'NOT REQUIRED',
        discount: '90%',
        date_start: '2026-01-01T00:00:00',
        date_end: null,
        regions: ['ES', 'US'],
        goto_link: 'https://rzekl.com/g/camp2'
      },
      {
        id: 342434,
        name: 'DO BRASIL | VENDEDORES LOCAIS E ENTREGA EXPRESSA',
        species: 'action',
        promocode: 'NOT REQUIRED',
        discount: '81%',
        date_start: '2026-01-01T00:00:00',
        date_end: null,
        regions: [],
        goto_link: 'https://rzekl.com/g/campbr'
      },
      {
        id: 451320,
        name: 'Home page (Smart links)',
        species: 'action',
        promocode: 'NOT REQUIRED',
        discount: '55%',
        date_start: '2026-01-01T00:00:00',
        date_end: null,
        regions: ['US'],
        goto_link: 'https://rzekl.com/g/home'
      },
      {
        id: 861990,
        name: 'Broken 404 Campaign',
        species: 'action',
        promocode: 'NOT REQUIRED',
        discount: '30%',
        date_start: '2026-12-01T00:00:00',
        date_end: null,
        regions: ['PL'],
        goto_link: 'https://rzekl.com/g/broken404'
      }
    ];

    const now = new Date('2026-12-10T12:00:00Z');
    const { valid, invalid } = parseAndValidateFeed(rawItems, 'admitad', { now });
    assert.equal(invalid.length, 1);
    assert.equal(invalid[0].coupon.id, 'ali-campaign-451320');
    assert.equal(valid.length, 4);

    const brCamp = valid.find((c) => c.id === 'ali-campaign-342434');
    assert.deepEqual(brCamp.countries, ['br']);
    assert.equal(brCamp.code, 'NO-CODE');

    const superCamp = valid.find((c) => c.id === 'ali-campaign-627266');
    const ttlDays = (new Date(superCamp.validUntil).getTime() - Date.now()) / (24 * 60 * 60 * 1000);
    assert.ok(ttlDays > 13.5 && ttlDays <= 14.1, `TTL inesperado: ${ttlDays}`);

    const mockFetch = async (url) => {
      if (url.endsWith('camp1')) {
        return {
          ok: true,
          status: 200,
          url: 'https://best.aliexpress.com/?aff_fcid=123&dp=abc&cv=999&aff_fsk=xyz&spm=1.2'
        };
      }
      if (url.endsWith('camp2')) {
        return {
          ok: true,
          status: 200,
          url: 'https://www.aliexpress.com/gcp/300000511/TxdMXJMWfr?wh_weex=true&af=2607077&dp=zzz'
        };
      }
      if (url.endsWith('campbr')) {
        return {
          ok: true,
          status: 200,
          url: 'https://es.aliexpress.com/?gatewayAdapt=glo2esp'
        };
      }
      if (url.endsWith('broken404')) {
        return { ok: true, status: 200, url: 'https://www.aliexpress.com/s/error/404' };
      }
      return { ok: false, status: 404, url };
    };

    const clean1 = await resolveCleanAliExpressLandingUrl('https://rzekl.com/g/camp2', mockFetch);
    assert.equal(clean1, 'https://www.aliexpress.com/gcp/300000511/TxdMXJMWfr?wh_weex=true');
    const cleanBr = await resolveCleanAliExpressLandingUrl('https://rzekl.com/g/campbr', mockFetch);
    assert.equal(cleanBr, 'https://www.aliexpress.com/');
    const clean404 = await resolveCleanAliExpressLandingUrl('https://rzekl.com/g/broken404', mockFetch);
    assert.equal(clean404, null);

    const enriched = await enrichCampaignsWithPortalsLinks(valid, {
      appKey: 'k',
      appSecret: 's',
      trackingId: 'default',
      fetchImpl: mockFetch,
      generateLinkImpl: async ({ targetUrl }) =>
        `https://s.click.aliexpress.com/e/_mock?to=${encodeURIComponent(targetUrl)}`
    });

    assert.equal(enriched.length, 3);
    assert.ok(enriched.every((c) => c.sourceOrigin === 'aliexpress_portal'));
    assert.ok(enriched.every((c) => c.affiliateUrl.startsWith('https://s.click.aliexpress.com/')));
    assert.equal(enriched.find((c) => c.id === 'ali-campaign-972471').sourceUrl, 'https://best.aliexpress.com/');

    // Si Portals no firma (devuelve la URL original), la campaña no se publica.
    const unsigned = await enrichCampaignsWithPortalsLinks(valid.slice(0, 1), {
      appKey: 'k',
      appSecret: 's',
      fetchImpl: mockFetch,
      generateLinkImpl: async ({ targetUrl }) => targetUrl
    });
    assert.equal(unsigned.length, 0);
  });

  it('V14: parsea cupones JP con sufijo 円 como JPY fijo con compra mínima (no 11% sin mínimo)', () => {
    const now = Date.now();
    const { valid } = parseAndValidateFeed([{
      id: 972835,
      promocode: 'JPA03',
      name: 'JP Christmas Sale Code Get 560円 off orders over 4,800円',
      regions: ['JP'],
      discount: '11%',
      species: 'promocode',
      date_start: new Date(now - 86400000).toISOString(),
      date_end: new Date(now + 5 * 86400000).toISOString(),
      goto_link: 'https://rzekl.com/g/jp1/'
    }], 'admitad');
    assert.equal(valid.length, 1);
    assert.equal(valid[0].currency, 'JPY');
    assert.equal(valid[0].discountType, 'fixed');
    assert.equal(valid[0].discountValue, 560);
    assert.equal(valid[0].minSpend, 4800);
    assert.equal(valid[0].title.es.includes('JPA03'), false);

    const eu = parseAndValidateFeed([
      { id: 1, promocode: '12CSDE39', name: 'DE Christmas Sale Code 39€ Rabatt ab 345€', regions: ['DE'], discount: '11%', species: 'promocode', date_start: new Date(now - 86400000).toISOString(), date_end: new Date(now + 5 * 86400000).toISOString(), goto_link: 'https://rzekl.com/g/de1/' },
      { id: 2, promocode: '12CSNL55', name: 'NL Christmas Sale Code 55€ korting op bestellingen van meer dan 460€', regions: ['NL'], discount: '11%', species: 'promocode', date_start: new Date(now - 86400000).toISOString(), date_end: new Date(now + 5 * 86400000).toISOString(), goto_link: 'https://rzekl.com/g/nl1/' }
    ], 'admitad').valid;
    assert.equal(eu.length, 2);
    assert.deepEqual([eu[0].currency, eu[0].discountType, eu[0].discountValue, eu[0].minSpend], ['EUR', 'fixed', 39, 345]);
    assert.deepEqual([eu[1].currency, eu[1].discountType, eu[1].discountValue, eu[1].minSpend], ['EUR', 'fixed', 55, 460]);
  });
});
