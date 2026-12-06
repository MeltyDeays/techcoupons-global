import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  extractRssTitles,
  parseTrendCandidatesJson,
  isHighQualityTrendCandidate
} from '../scripts/autopilot-trends.js';

describe('Radar de Tendencias Automatizado (autopilot-trends.js)', () => {
  it('extractRssTitles extrae títulos limpios y omite cabeceras de feeds', () => {
    const xml = `
      <rss><channel>
        <title>Google News</title>
        <item><title><![CDATA[GameSir Cyclone 2 Hall Effect Review - Retro Tech]]></title></item>
        <item><title>Aula F75 Mechanical Keyboard Deal &amp; Coupon - Dealabs</title></item>
        <item><title>Google News</title></item>
      </channel></rss>
    `;
    const titles = extractRssTitles(xml);
    assert.deepEqual(titles, [
      'GameSir Cyclone 2 Hall Effect Review',
      'Aula F75 Mechanical Keyboard Deal & Coupon'
    ]);
  });

  it('parseTrendCandidatesJson parsea JSON con fences markdown y filtra categorías inválidas', () => {
    const raw = [
      '```json',
      '[',
      '  {"query": "GameSir Cyclone 2", "category": "perifericos-gaming"},',
      '  {"query": "UGREEN Nexode 65W", "category": "tech-gadgets"},',
      '  {"query": "Juego digital", "category": "categoria-falsa"},',
      '  {"query": "GameSir Cyclone 2", "category": "perifericos-gaming"}',
      ']',
      '```'
    ].join('\n');

    const parsed = parseTrendCandidatesJson(raw);
    assert.equal(parsed.length, 2);
    assert.deepEqual(parsed[0], { query: 'GameSir Cyclone 2', category: 'perifericos-gaming' });
    assert.deepEqual(parsed[1], { query: 'UGREEN Nexode 65W', category: 'tech-gadgets' });
  });

  it('isHighQualityTrendCandidate exige >=20% descuento, >=30 ventas, >=$12 y rechaza fundas/repuestos', () => {
    const base = {
      product_id: '3256800001',
      product_main_image_url: 'https://img.test/1.jpg',
      promotion_link: 'https://s.click.aliexpress.com/e/trend1'
    };

    assert.equal(isHighQualityTrendCandidate({
      ...base,
      product_title: 'UGREEN Nexode 65W GaN Cargador Rápido',
      target_sale_price: '24.99',
      discount: '45%',
      lastest_volume: 120
    }), true);

    assert.equal(isHighQualityTrendCandidate({
      ...base,
      product_title: 'UGREEN Nexode 65W GaN Cargador',
      target_sale_price: '24.99',
      discount: '10%',
      lastest_volume: 120
    }), false);

    assert.equal(isHighQualityTrendCandidate({
      ...base,
      product_title: 'UGREEN Nexode 65W GaN Cargador',
      target_sale_price: '24.99',
      discount: '45%',
      lastest_volume: 5
    }), false);

    assert.equal(isHighQualityTrendCandidate({
      ...base,
      product_title: 'Funda silicona protector para cargador UGREEN',
      target_sale_price: '15.00',
      discount: '50%',
      lastest_volume: 500
    }), false);
  });
});
