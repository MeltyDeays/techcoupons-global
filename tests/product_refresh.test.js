import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { refreshActiveProductsInDB } from '../src/data/productRefresh.js';

describe('Refresco automático de precios y disponibilidad (productRefresh.js)', () => {
  it('actualiza precios/descuentos, desactiva productos ausentes y omite IDs no numéricos', async () => {
    const updatedCalls = [];
    let deactivatedIds = [];

    const result = await refreshActiveProductsInDB({
      appKey: 'k',
      appSecret: 's',
      trackingId: 't',
      batchSize: 40,
      deps: {
        getActiveProductsRawFromDB: async () => [
          {
            id: 'api-gaming-100001',
            product_id: '100001',
            origin_price: 'USD 50.00',
            discount_price: 'USD 25.00',
            discount: '50%',
            currency: 'USD'
          },
          {
            id: 'api-gaming-100002',
            product_id: '100002',
            origin_price: 'USD 40.00',
            discount_price: 'USD 20.00',
            discount: '50%',
            currency: 'USD'
          },
          {
            id: 'manual-ss-abc123',
            product_id: 'ss-abc123',
            origin_price: 'USD 15.00',
            discount_price: 'USD 10.00',
            discount: '33%',
            currency: 'USD'
          }
        ],
        fetchAliExpressProductDetailsBatch: async () => ({
          ok: true,
          products: [
            {
              product_id: 100001,
              target_original_price: '50.00',
              target_sale_price: '29.99',
              target_sale_price_currency: 'USD',
              discount: '40%',
              promotion_link: 'https://s.click.aliexpress.com/e/new100001',
              product_main_image_url: 'https://img.test/1.jpg'
            }
          ]
        }),
        updateProductPricingInDB: async (payload) => {
          updatedCalls.push(payload);
          return { id: payload.id };
        },
        deactivateProductsByIdsInDB: async (ids) => {
          deactivatedIds = ids;
          return ids;
        }
      }
    });

    assert.equal(result.checked, 2);
    assert.equal(result.skippedNonNumeric, 1);
    assert.equal(result.updated, 1);
    assert.equal(result.priceChanged, 1);
    assert.equal(result.deactivated, 1);
    assert.deepEqual(deactivatedIds, ['api-gaming-100002']);
    assert.equal(updatedCalls[0].discountPrice, 'USD 29.99');
    assert.equal(updatedCalls[0].discount, '40%');
  });

  it('activa circuit breaker si un lote >= 5 devuelve 0 resultados sin desactivar productos', async () => {
    let deactivateCalled = false;
    const rows = Array.from({ length: 5 }, (_, idx) => ({
      id: `api-cat-${100000 + idx}`,
      product_id: String(100000 + idx),
      origin_price: 'USD 20.00',
      discount_price: 'USD 10.00',
      discount: '50%',
      currency: 'USD'
    }));

    const result = await refreshActiveProductsInDB({
      appKey: 'k',
      appSecret: 's',
      deps: {
        getActiveProductsRawFromDB: async () => rows,
        fetchAliExpressProductDetailsBatch: async () => ({ ok: true, products: [] }),
        updateProductPricingInDB: async () => null,
        deactivateProductsByIdsInDB: async () => {
          deactivateCalled = true;
          return [];
        }
      }
    });

    assert.equal(result.checked, 5);
    assert.equal(result.batchErrors, 1);
    assert.equal(result.deactivated, 0);
    assert.equal(deactivateCalled, false);
  });
});
