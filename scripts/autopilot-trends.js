/**
 * RADAR DE TENDENCIAS AUTOMATIZADO (RSS Públicos + OmniRoute Free + AliExpress API)
 * ----------------------------------------------------------------------------------
 * Ejecutado cada 3 días vía GitHub Actions (`autopilot-trends.yml`):
 * 1) Recolecta tendencias reales desde feeds RSS públicos (Slickdeals, HotUKDeals,
 *    Chollometro, Dealabs, MyDealz, Google News Gaming/Tech ES+EN, YouTube RSS).
 * 2) Usa 1 única llamada a OmniRoute `combo/free` para extraer modelos concretos
 *    clasificados en las 11 categorías del sitio (con fallback determinista sin IA).
 * 3) Busca cada producto en AliExpress Portals API con `ALI_TRACKING_ID`, filtra por
 *    calidad/descuento/ventas y lo publica automáticamente en `public.cuponestech_products`.
 *
 * Uso:
 *   node --env-file=.env scripts/autopilot-trends.js --to-db
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORY_SLUGS } from '../src/data/i18nDictionaries.js';
import {
  searchAliExpressProducts,
  normalizeAliExpressApiProduct
} from '../src/data/affiliateClients.js';
import {
  upsertProductToDB,
  pruneStaleAutoProductsInDB
} from '../src/data/dbClient.js';
import { isValidCuratedProduct } from './sync-curated-catalog.js';
import { scoreGamingProduct } from './sync-gaming-catalog.js';

const __filename = fileURLToPath(import.meta.url);

export const TREND_RSS_FEEDS = [
  { name: 'slickdeals', url: 'https://slickdeals.net/newsearch.php?mode=frontpage&searcharea=deals&searchin=first&rss=1' },
  { name: 'hotukdeals', url: 'https://www.hotukdeals.com/rss/hot' },
  { name: 'chollometro', url: 'https://www.chollometro.com/rss/populares' },
  { name: 'dealabs', url: 'https://www.dealabs.com/rss/hot' },
  { name: 'mydealz', url: 'https://www.mydealz.de/rss/hot' },
  { name: 'gnews_gaming', url: 'https://news.google.com/rss/search?q=best+budget+hall+effect+controller+OR+mechanical+keyboard+OR+gaming+mouse+2026&hl=en-US&gl=US&ceid=US:en' },
  { name: 'gnews_tech', url: 'https://news.google.com/rss/search?q=best+budget+IEM+OR+GaN+charger+OR+retro+handheld+OR+dash+cam+2026&hl=en-US&gl=US&ceid=US:en' },
  { name: 'gnews_es', url: 'https://news.google.com/rss/search?q=mejor+teclado+mecanico+OR+mando+hall+effect+OR+auriculares+calidad+precio+aliexpress&hl=es-419&gl=MX&ceid=MX:es-419' },
  { name: 'yt_hipyotech', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCXlDgfWY2JbsYEam2m68Hyw' }
];

const CATEGORY_LABELS_ES = {
  'moda-ropa': 'Moda y Calzado',
  'smart-home': 'Hogar y Cocina',
  'belleza-cuidado': 'Belleza y Salud',
  'tech-gadgets': 'Tech y Gadgets',
  'accesorios-moviles': 'Móviles y Audio',
  'perifericos-gaming': 'Periféricos Gaming',
  'herramientas-autos': 'Auto y Herramientas',
  'juguetes-hobbies': 'Juguetes y Drones',
  'deportes-outdoor': 'Deporte y Camping',
  'mascotas': 'Mascotas',
  'bebes-oficina': 'Bebés y Oficina'
};

export const FALLBACK_TREND_QUERIES = [
  { query: 'GameSir Cyclone 2', category: 'perifericos-gaming' },
  { query: 'Aula Win60HE keyboard', category: 'perifericos-gaming' },
  { query: 'Attack Shark R11 Ultra mouse', category: 'perifericos-gaming' },
  { query: 'Trimui Smart Pro console', category: 'perifericos-gaming' },
  { query: 'UGREEN Nexode Pro 65W', category: 'tech-gadgets' },
  { query: 'Firebat Mini PC N100', category: 'tech-gadgets' },
  { query: 'QCY HT08 MeloBuds Pro', category: 'accesorios-moviles' },
  { query: 'Baseus Blade 100W power bank', category: 'accesorios-moviles' },
  { query: 'Xiaomi Mijia smart lamp', category: 'smart-home' },
  { query: 'Pagani Design PD1701', category: 'moda-ropa' },
  { query: 'VGR V-003 hair clipper', category: 'belleza-cuidado' },
  { query: '70mai A510 dash cam', category: 'herramientas-autos' },
  { query: 'MOYU RS3M V5 cube', category: 'juguetes-hobbies' },
  { query: 'Amazfit Bip 5 smartwatch', category: 'deportes-outdoor' },
  { query: 'automatic cat feeder camera', category: 'mascotas' },
  { query: 'Phomemo M110 label printer', category: 'bebes-oficina' }
];

function decodeBasicEntities(str) {
  return String(str || '')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractRssTitles(xmlText, maxItems = 25) {
  const matches = String(xmlText || '').matchAll(/<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/gi);
  const skipRe = /^(google news|google\s+noticias|slickdeals|hotukdeals|chollometro|dealabs|mydealz|youtube)$/i;
  const seen = new Set();
  const titles = [];

  for (const m of matches) {
    const clean = decodeBasicEntities(m[1]).replace(/\s+-\s+[^-]{2,35}$/, '').trim();
    if (!clean || clean.length < 8 || skipRe.test(clean) || /\s+OR\s+/.test(clean)) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    titles.push(clean.slice(0, 140));
    if (titles.length >= maxItems) break;
  }

  return titles;
}

export function parseTrendCandidatesJson(rawText, validCategories = CATEGORY_SLUGS) {
  const str = String(rawText || '').trim();
  if (!str) return [];

  const validSet = new Set(validCategories);
  const fenced = str.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidateBlock = fenced ? fenced[1].trim() : str;
  const arrMatch = candidateBlock.match(/\[[\s\S]*\]/);
  if (!arrMatch) return [];

  let parsed;
  try {
    parsed = JSON.parse(arrMatch[0]);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];
  const seen = new Set();
  const output = [];

  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const query = String(item.query || item.model || item.product || '').trim();
    const category = String(item.category || '').trim().toLowerCase();
    if (query.length < 3 || query.length > 70 || !validSet.has(category)) continue;
    const key = query.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    output.push({ query, category });
    if (output.length >= 24) break;
  }

  return output;
}

function parseNumeric(val) {
  const n = Number(String(val || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function isHighQualityTrendCandidate(
  rawProduct,
  { minDiscount = 20, minSales = 30, minPrice = 12 } = {}
) {
  if (!isValidCuratedProduct(rawProduct, { minPrice })) return false;
  const discPct = parseNumeric(rawProduct?.discount);
  const sales = parseNumeric(rawProduct?.lastest_volume);
  if (discPct < minDiscount) return false;
  if (sales < minSales) return false;
  return true;
}

async function fetchFeedTitles(feed) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(feed.url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CuponesTechTrendRadar/1.0)' },
      signal: controller.signal
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return extractRssTitles(xml, 18);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function extractModelsWithOmniRoute(titles, omnirouteApiKey) {
  if (!omnirouteApiKey || !titles.length) return [];

  const prompt = [
    'Eres curador de e-commerce para AliExpress. De los siguientes titulares recientes de foros/noticias/ofertas, extrae entre 14 y 22 nombres concretos de productos físicos populares (Marca + Modelo o tipo específico) ideales para vender en AliExpress con descuento.',
    `Usa EXCLUSIVAMENTE estas categorías válidas: ${CATEGORY_SLUGS.join(', ')}.`,
    'Evita suscripciones digitales, tarjetas de regalo, comida o videojuegos en código. Responde SOLO un JSON array válido con objetos {"query":"Marca Modelo","category":"slug"} sin texto adicional.',
    'Titulares:',
    titles.slice(0, 75).map((t, i) => `${i + 1}. ${t}`).join('\n')
  ].join('\n');

  for (const model of ['qwen/qwen3.8-27b', 'combo/free']) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 35000);
    try {
      const res = await fetch('https://omniroute-ai-gateway-u9zh.onrender.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${omnirouteApiKey}`
        },
        body: JSON.stringify({
          model,
          max_tokens: 1800,
          temperature: 0.3,
          messages: [{ role: 'user', content: prompt }]
        }),
        signal: controller.signal
      });
      if (!res.ok) continue;
      const json = await res.json();
      const content = json?.choices?.[0]?.message?.content || json?.choices?.[0]?.message?.reasoning || '';
      const parsed = parseTrendCandidatesJson(content, CATEGORY_SLUGS);
      if (parsed.length >= 4) return parsed;
    } catch {
      // intenta siguiente modelo del combo gratuito
    } finally {
      clearTimeout(timer);
    }
  }

  return [];
}

function getDailyFallbackQueries(count = 12) {
  const dayOffset = new Date().getUTCDate() % FALLBACK_TREND_QUERIES.length;
  const rotated = [
    ...FALLBACK_TREND_QUERIES.slice(dayOffset),
    ...FALLBACK_TREND_QUERIES.slice(0, dayOffset)
  ];
  return rotated.slice(0, count);
}

export async function runTrendRadar({
  appKey,
  appSecret,
  trackingId = 'default',
  omnirouteApiKey = '',
  saveToDb = false
} = {}) {
  const feedResults = await Promise.allSettled(TREND_RSS_FEEDS.map(fetchFeedTitles));
  const collectedTitles = [];
  let feedsOk = 0;

  for (const r of feedResults) {
    if (r.status === 'fulfilled' && r.value.length > 0) {
      feedsOk++;
      collectedTitles.push(...r.value);
    }
  }

  let candidates = await extractModelsWithOmniRoute(collectedTitles, omnirouteApiKey);
  const usedAi = candidates.length >= 4;

  if (!usedAi) {
    candidates = getDailyFallbackQueries(14);
  } else {
    // Mezclar 6 queries deterministas para cubrir categorías que no hayan salido en RSS del día
    const existingCats = new Set(candidates.map((c) => c.category));
    for (const fb of getDailyFallbackQueries(FALLBACK_TREND_QUERIES.length)) {
      if (!existingCats.has(fb.category)) {
        candidates.push(fb);
        existingCats.add(fb.category);
      }
      if (candidates.length >= 24) break;
    }
  }

  const seenIds = new Set();
  const discovered = [];
  const concurrency = 3;

  for (let i = 0; i < candidates.length; i += concurrency) {
    if (discovered.length >= 28) break;
    const batch = candidates.slice(i, i + concurrency);
    const batchRes = await Promise.allSettled(
      batch.map(async (cand) => {
        const items = await searchAliExpressProducts({
          keywords: cand.query,
          shipToCountry: 'US',
          targetCurrency: 'USD',
          targetLanguage: 'ES',
          sort: 'LAST_VOLUME_DESC',
          pageNo: 1,
          pageSize: 10,
          appKey,
          appSecret,
          trackingId
        });
        return { cand, items };
      })
    );

    for (const r of batchRes) {
      if (r.status !== 'fulfilled') continue;
      const { cand, items } = r.value;
      const valid = items
        .filter((p) => isHighQualityTrendCandidate(p, { minDiscount: 20, minSales: 30, minPrice: 12 }))
        .sort((a, b) => scoreGamingProduct(b) - scoreGamingProduct(a));

      let keptForQuery = 0;
      for (const raw of valid) {
        if (keptForQuery >= 2 || discovered.length >= 28) break;
        const pid = String(raw.product_id);
        if (seenIds.has(pid)) continue;
        seenIds.add(pid);

        const normalized = normalizeAliExpressApiProduct(raw, {
          countries: ['global'],
          dealType: 'trend-radar'
        });

        discovered.push({
          query: cand.query,
          dbProduct: {
            id: `api-trend-${normalized.ProductId}`,
            productId: normalized.ProductId,
            store: 'aliexpress',
            title: normalized['Product Desc'],
            trackingUrl: normalized['Promotion Url'],
            imageUrl: normalized['Image Url'],
            originPrice: normalized['Origin Price'],
            discountPrice: normalized['Discount Price'],
            discount: normalized.Discount,
            currency: normalized.Currency || 'USD',
            category: cand.category,
            categoryLabel: CATEGORY_LABELS_ES[cand.category] || cand.category,
            countries: ['global'],
            sourceOrigin: 'trend_radar_auto'
          }
        });
        keptForQuery++;
      }
    }
  }

  let savedToDb = 0;
  let dbErrors = 0;
  let prune = { prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 };

  if (saveToDb && process.env.DATABASE_URL) {
    for (const item of discovered) {
      try {
        await upsertProductToDB(item.dbProduct);
        savedToDb++;
      } catch (err) {
        dbErrors++;
        console.error(`[Trends] Error guardando ${item.dbProduct.id}:`, err.message);
      }
    }
    prune = await pruneStaleAutoProductsInDB({ maxPerCategory: 35, staleDaysWithoutDiscount: 14 });
  }

  return {
    timestamp: new Date().toISOString(),
    feedsOk,
    totalFeeds: TREND_RSS_FEEDS.length,
    titlesCollected: collectedTitles.length,
    usedAi,
    candidatesTested: candidates.length,
    discovered: discovered.length,
    savedToDb,
    dbErrors,
    prune,
    sample: discovered.slice(0, 6).map((d) => ({
      id: d.dbProduct.id,
      category: d.dbProduct.category,
      discount: d.dbProduct.discount,
      price: d.dbProduct.discountPrice,
      title: d.dbProduct.title.slice(0, 60)
    }))
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const appKey = process.env.ALI_APP_KEY;
  const appSecret = process.env.ALI_APP_SECRET;
  const trackingId = process.env.ALI_TRACKING_ID || 'default';
  const omnirouteApiKey = process.env.OMNIROUTE_API_KEY || '';
  const saveToDb = process.argv.includes('--to-db');

  if (!appKey || !appSecret) {
    console.error('Error: Faltan ALI_APP_KEY o ALI_APP_SECRET');
    process.exit(1);
  }

  runTrendRadar({ appKey, appSecret, trackingId, omnirouteApiKey, saveToDb })
    .then((summary) => {
      console.log('=== RADAR DE TENDENCIAS COMPLETADO ===');
      console.log(JSON.stringify(summary, null, 2));
      process.exit(0);
    })
    .catch((err) => {
      console.error('Error fatal en autopilot-trends:', err.message);
      process.exit(1);
    });
}
