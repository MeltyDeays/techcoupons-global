import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidGamingProduct,
  GAMING_SEARCH_SPECS
} from '../scripts/sync-gaming-catalog.js';
import {
  isValidCuratedProduct,
  CURATED_CATEGORY_SPECS
} from '../scripts/sync-curated-catalog.js';
import { CATEGORY_SLUGS } from '../src/data/i18nDictionaries.js';

const baseValid = {
  product_main_image_url: 'https://img.test/p.jpg',
  promotion_link: 'https://s.click.aliexpress.com/e/demo',
  discount: '52%'
};

describe('Filtro de curación gaming (sync-gaming-catalog)', () => {
  it('acepta GameSir Nova, Beitong KP40/70, Aula F75 HE, Attack Shark X3 Pro y VXE Dragonfly R1 Pro Max', () => {
    const gamesirSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'GameSir Nova 2 Lite');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '1',
      product_title: 'Control Inalámbrico GameSir Nova 2 Lite Hall Effect',
      target_sale_price: '24.99'
    }, gamesirSpec), true);

    const beitongSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Beitong KP40');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '2',
      product_title: 'Control Inalámbrico BEITONG KP40 Elite Hall Effect',
      target_sale_price: '89.99'
    }, beitongSpec), true);

    const aulaSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Teclados Aula');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '3',
      product_title: 'Teclado Mecánico AULA F75 HE Magnético',
      target_sale_price: '69.00'
    }, aulaSpec), true);

    const sharkSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Mouse Attack Shark');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '4',
      product_title: 'Ratón Inalámbrico ATTACK SHARK X3 Pro PAW3395',
      target_sale_price: '36.59'
    }, sharkSpec), true);

    const vxeSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Mouse VXE Dragonfly R1');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '5',
      product_title: 'Mouse ATK VXE Dragonfly R1 Pro Max Esports',
      target_sale_price: '29.59'
    }, vxeSpec), true);
  });

  it('rechaza fundas de silicona, docks de carga, bolsas, carcasas magnéticas y patines baratos', () => {
    const novaSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'GameSir Super Nova / Nova HD');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '10',
      product_title: 'GameSir cargador Dock Nova 2 Lite Super Nova estación de carga',
      target_sale_price: '24.65'
    }, novaSpec), false);

    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '11',
      product_title: 'Carcasa Magnética GameSir para Super Nova Controle',
      target_sale_price: '25.00'
    }, novaSpec), false);

    const beitong70Spec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Beitong KP50/KP70');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '12',
      product_title: 'BEITONG KP70/KP40 Gamepad Bolsa de almacenamiento',
      target_sale_price: '49.00'
    }, beitong70Spec), false);

    const vxeSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Mouse VXE Dragonfly R1');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '13',
      product_title: 'Patines de ratón VXE Dragonfly R1 mouse skates',
      target_sale_price: '1.77'
    }, vxeSpec), false);

    const sharkSpec = GAMING_SEARCH_SPECS.find((s) => s.family === 'Mouse Attack Shark');
    assert.equal(isValidGamingProduct({
      ...baseValid,
      product_id: '14',
      product_title: 'Rodillo de ratón para Attack Shark X11, rueda de Metal, reemplazo',
      target_sale_price: '18.05'
    }, sharkSpec), false);
  });

  it('CURATED_CATEGORY_SPECS cubre las 11 categorías canónicas y filtra piezas sueltas', () => {
    const curatedCats = new Set(CURATED_CATEGORY_SPECS.map((s) => s.category));
    for (const slug of CATEGORY_SLUGS) {
      assert.ok(curatedCats.has(slug), `Falta categoría ${slug} en CURATED_CATEGORY_SPECS`);
    }
    const techSpec = CURATED_CATEGORY_SPECS.find((s) => s.category === 'tech-gadgets');
    assert.equal(isValidCuratedProduct({
      ...baseValid,
      product_id: '20',
      product_title: 'UGREEN Cargador GaN 65W Nexode USB-C Carga Rápida',
      target_sale_price: '24.99'
    }, techSpec), true);
    assert.equal(isValidCuratedProduct({
      ...baseValid,
      product_id: '21',
      product_title: 'Funda silicona protector para cargador UGREEN',
      target_sale_price: '15.00'
    }, techSpec), false);
  });
});
