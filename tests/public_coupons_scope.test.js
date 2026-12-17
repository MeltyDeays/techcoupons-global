import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildActiveCouponsQuery, pruneCouponsInDB } from '../src/data/dbClient.js';
import { getCouponsForLocale, getCampaignsForLocale } from '../src/data/couponsGenerator.js';
import { parseAndValidateFeed, resolveCleanAliExpressLandingUrl } from '../scripts/ingest-coupons.js';

const now = new Date('2026-11-19T12:00:00Z');
const base = {
  store: 'aliexpress',
  countries: ['us'],
  userType: 'all',
  currency: 'USD',
  discountType: 'fixed',
  discountValue: 5,
  minSpend: 39,
  validFrom: '2026-11-18T00:00:00Z',
  validUntil: '2026-11-25T23:59:59Z',
  channel: 'both',
  sourceUrl: 'https://portals.aliexpress.com',
  lastVerifiedAt: '2026-11-19T00:00:00Z',
  category: null,
  title: { es: 'Descuento', en: 'Discount' }
};

describe('Filtro público de coupon_scope', () => {
  it('buildActiveCouponsQuery incluye coupon_scope = \'cart\' en el WHERE', () => {
    const { sql, values } = buildActiveCouponsQuery({ country: 'us' });
    assert.match(sql, /coupon_scope\s*=\s*'cart'/);
    assert.match(sql, /valid_from\s*<=\s*NOW\(\)/);
    assert.match(sql, /valid_until\s*>\s*NOW\(\)/);
    assert.deepEqual(values, ['us', 50]);
  });

  it('getCouponsForLocale excluye filas con couponScope = campaign', () => {
    const cartRow = { ...base, id: 'ali-demo-1', code: 'DEMO5', couponScope: 'cart' };
    const campaignRow = { ...base, id: 'ali-campaign-2', code: '', couponScope: 'campaign' };
    const result = getCouponsForLocale('es-us', {}, { coupons: [cartRow, campaignRow], now });
    assert.equal(result.length, 1);
    assert.equal(result[0].id, 'ali-demo-1');
  });

  it('buildActiveCouponsQuery soporta scope = campaign y scope = all', () => {
    const camp = buildActiveCouponsQuery({ country: 'us', scope: 'campaign' });
    assert.match(camp.sql, /coupon_scope\s*=\s*'campaign'/);
    assert.deepEqual(camp.values, ['us', 50]);

    const all = buildActiveCouponsQuery({ country: 'us', scope: 'all' });
    assert.match(all.sql, /coupon_scope\s+IN\s*\('cart',\s*'campaign'\)/);
    assert.deepEqual(all.values, ['us', 50]);
  });

  it('getCampaignsForLocale devuelve solo campañas vigentes y excluye vencidas o cart', () => {
    const cartRow = { ...base, id: 'ali-demo-1', code: 'DEMO5', couponScope: 'cart' };
    const activeCamp = {
      ...base,
      id: 'ali-camp-active',
      code: 'NO-CODE',
      couponScope: 'campaign',
      discountType: 'percent',
      discountValue: 60,
      minSpend: 0,
      affiliateUrl: 'https://s.click.aliexpress.com/e/_cCamp1'
    };
    const expiredCamp = {
      ...activeCamp,
      id: 'ali-camp-expired',
      validUntil: '2026-11-19T11:00:00Z'
    };

    const campaigns = getCampaignsForLocale('es-us', {}, { coupons: [cartRow, activeCamp, expiredCamp], now });
    assert.equal(campaigns.length, 1);
    assert.equal(campaigns[0].id, 'ali-camp-active');
    assert.equal(campaigns[0].affiliateLink, 'https://s.click.aliexpress.com/e/_cCamp1');
  });

  it('pruneCouponsInDB borra vencidos y solo poda ausentes cuando keepIds no está vacío', async () => {
    const calls = [];
    const mockPool = {
      async query(sql, params) {
        calls.push({ sql, params });
        return { rowCount: calls.length === 1 ? 3 : 2, rows: [] };
      }
    };

    const res = await pruneCouponsInDB({ sourceOrigin: 'admitad', couponScope: 'cart', keepIds: ['a', 'b'] }, mockPool);
    assert.deepEqual(res, { deletedExpired: 3, deletedRemoved: 2, totalDeleted: 5 });
    assert.equal(calls.length, 2);
    assert.match(calls[0].sql, /valid_until\s*<=\s*NOW\(\)/);
    assert.match(calls[1].sql, /NOT\s*\(id\s*=\s*ANY\(\$3::text\[\]\)\)/);

    calls.length = 0;
    const emptyKeep = await pruneCouponsInDB({ sourceOrigin: 'admitad', couponScope: 'cart', keepIds: [] }, mockPool);
    assert.equal(calls.length, 1);
    assert.equal(emptyKeep.deletedRemoved, 0);
  });

  it('parseAndValidateFeed (admitad) fija UTC en fechas naive, respeta excluding ship to： y deduplica al más restrictivo', () => {
    const raw = [
      {
        id: 1,
        promocode: 'SNAE02',
        name: 'WW Snowfall: Get US $2 off on orders over $15',
        description: 'Valid Dec 15 – Dec 18\r\nexcluding ship to：US,BR',
        regions: ['US', 'BR', 'PA', 'EC'],
        date_start: '2026-12-16T00:00:00',
        date_end: '2026-12-18T23:59:00'
      },
      {
        id: 2,
        promocode: 'SNAE02',
        name: 'WW Snowfall: Get US $2 off on orders over $15',
        description: 'Valid Dec 15 – Dec 18',
        regions: ['global'],
        date_start: '2026-12-16T00:00:00',
        date_end: '2026-12-18T23:59:00'
      }
    ];
    const { valid } = parseAndValidateFeed(raw, 'admitad', { now: new Date('2026-12-17T12:00:00Z') });
    assert.equal(valid.length, 1);
    assert.equal(valid[0].validUntil, '2026-12-18T23:59:00.000Z');
    assert.deepEqual(valid[0].countries.sort(), ['ec', 'pa']);

    // Mismo código en dos países distintos se conserva (no se colapsa HU vs CZ)
    const multiRegion = parseAndValidateFeed([
      { ...raw[1], id: 3, promocode: 'SNCEE02', regions: ['HU'] },
      { ...raw[1], id: 4, promocode: 'SNCEE02', regions: ['CZ'] }
    ], 'admitad', { now: new Date('2026-12-17T12:00:00Z') });
    assert.equal(multiRegion.valid.length, 2);
  });

  it('campañas: extrae dl_target_url en 302, limpia títulos/EUR en US, ignora % falsos y ordena estacionales primero', async () => {
    const clean = await resolveCleanAliExpressLandingUrl('https://rzekl.com/g/snow', async () => ({
      ok: false,
      status: 302,
      headers: {
        get: (h) => h.toLowerCase() === 'location'
          ? 'https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_x&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fssr%2F300003507%2Fglo-main%3Faf%3D123'
          : null
      }
    }));
    assert.equal(clean, 'https://www.aliexpress.com/ssr/300003507/glo-main');

    const { valid } = parseAndValidateFeed([
      {
        id: 10, species: 'action', promocode: 'NOT REQUIRED',
        name: '3 Artículos por 5,99€. PC', description: 'promo code is not required',
        discount: '5€', regions: ['ES', 'US'], date_start: '2024-01-01T00:00:00', date_end: null
      },
      {
        id: 11, species: 'action', promocode: 'NOT REQUIRED',
        name: 'US WAREHOUSE PRODUCTS!', description: '<US> Fast shipping',
        discount: '70%', regions: ['US'], date_start: '2022-08-01T00:00:00', date_end: null
      }
    ], 'admitad', { now: new Date('2026-12-17T12:00:00Z') });

    const esCamp = valid.find((c) => c.id === 'ali-campaign-10');
    assert.deepEqual(esCamp.countries, ['es']);
    assert.equal(esCamp.discountValue, 1);

    const usCamp = valid.find((c) => c.id === 'ali-campaign-11');
    assert.equal(usCamp.title.es, 'US Warehouse Products');
    assert.equal(usCamp.discountValue, 70);

    const sorted = getCampaignsForLocale('en-us', {}, {
      coupons: [
        { ...base, id: 'evergreen', code: 'NO-CODE', couponScope: 'campaign', discountType: 'percent', discountValue: 90, validFrom: '2024-01-01T00:00:00Z', validUntil: '2026-12-31T00:00:00Z', lastVerifiedAt: '2026-12-17T00:00:00Z' },
        { ...base, id: 'seasonal', code: 'NO-CODE', couponScope: 'campaign', discountType: 'percent', discountValue: 60, validFrom: '2026-12-16T00:00:00Z', validUntil: '2026-12-18T23:59:00Z', lastVerifiedAt: '2026-12-17T00:00:00Z' }
      ],
      now: new Date('2026-12-17T12:00:00Z')
    });
    assert.equal(sorted[0].id, 'seasonal');
    assert.equal(sorted[0].isEvergreen, false);
    assert.equal(sorted[1].id, 'evergreen');
    assert.equal(sorted[1].isEvergreen, true);
  });
});
