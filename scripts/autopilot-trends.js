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
import { enrichProductsWithLocalizedTitles } from '../src/data/productLocalization.js';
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
  // moda-ropa
  { query: 'Pagani Design mechanical watch', category: 'moda-ropa' },
  { query: 'Addiesdive automatic diver watch', category: 'moda-ropa' },
  { query: 'Mark Ryden anti theft backpack', category: 'moda-ropa' },
  { query: 'Tomtoc crossbody sling bag', category: 'moda-ropa' },
  // smart-home
  { query: 'Xiaomi Mijia smart desk lamp', category: 'smart-home' },
  { query: 'Tuya Zigbee smart thermostat plug', category: 'smart-home' },
  { query: 'portable espresso coffee maker electric', category: 'smart-home' },
  { query: 'cordless handheld vacuum cleaner', category: 'smart-home' },
  // belleza-cuidado
  { query: 'VGR V-003 hair clipper', category: 'belleza-cuidado' },
  { query: 'Kemei professional beard trimmer', category: 'belleza-cuidado' },
  { query: 'Oclean electric sonic toothbrush', category: 'belleza-cuidado' },
  { query: 'high speed ionic hair dryer', category: 'belleza-cuidado' },
  // tech-gadgets
  { query: 'UGREEN Nexode Pro 65W', category: 'tech-gadgets' },
  { query: 'Firebat Mini PC N100', category: 'tech-gadgets' },
  { query: 'Beelink Mini PC N100', category: 'tech-gadgets' },
  { query: 'UGREEN NVMe SSD enclosure 10Gbps', category: 'tech-gadgets' },
  // accesorios-moviles
  { query: 'QCY HT08 MeloBuds Pro', category: 'accesorios-moviles' },
  { query: 'Baseus Blade 100W power bank', category: 'accesorios-moviles' },
  { query: 'Anker Soundcore wireless earbuds', category: 'accesorios-moviles' },
  { query: 'MagSafe 3 in 1 wireless charger', category: 'accesorios-moviles' },
  // perifericos-gaming
  { query: 'GameSir Cyclone 2', category: 'perifericos-gaming' },
  { query: 'Aula Win60HE keyboard', category: 'perifericos-gaming' },
  { query: 'Attack Shark R11 Ultra mouse', category: 'perifericos-gaming' },
  { query: 'Trimui Smart Pro console', category: 'perifericos-gaming' },
  // herramientas-autos
  { query: '70mai A510 dash cam', category: 'herramientas-autos' },
  { query: 'Xiaomi portable tire inflator 2', category: 'herramientas-autos' },
  { query: 'Baseus car jump starter power bank', category: 'herramientas-autos' },
  { query: 'electric precision screwdriver set', category: 'herramientas-autos' },
  // juguetes-hobbies
  { query: 'MOYU RS3M V5 cube', category: 'juguetes-hobbies' },
  { query: 'brushless GPS mini drone 4K', category: 'juguetes-hobbies' },
  { query: 'RC drift car 4WD high speed', category: 'juguetes-hobbies' },
  { query: 'technic building blocks supercar', category: 'juguetes-hobbies' },
  // deportes-outdoor
  { query: 'Amazfit Bip 5 smartwatch', category: 'deportes-outdoor' },
  { query: 'CYCPLUS bike GPS computer', category: 'deportes-outdoor' },
  { query: 'deep tissue percussion massage gun', category: 'deportes-outdoor' },
  { query: 'Naturehike rechargeable camping lantern', category: 'deportes-outdoor' },
  // mascotas
  { query: 'automatic cat feeder camera', category: 'mascotas' },
  { query: 'stainless steel cat water fountain', category: 'mascotas' },
  { query: 'pet grooming vacuum clipper kit', category: 'mascotas' },
  { query: 'interactive cat laser toy', category: 'mascotas' },
  // bebes-oficina
  { query: 'Phomemo M110 label printer', category: 'bebes-oficina' },
  { query: 'Niimbot thermal label maker', category: 'bebes-oficina' },
  { query: 'aluminum ergonomic laptop stand', category: 'bebes-oficina' },
  { query: 'wireless video baby monitor', category: 'bebes-oficina' }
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
    if (output.length >= 33) break;
  }

  return output;
}

function parseNumeric(val) {
  const n = Number(String(val || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function isHighQualityTrendCandidate(
  rawProduct,
  { minDiscount = 0, minSales = 10, minPrice = 12 } = {}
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
    'Eres curador de e-commerce para AliExpress. De los siguientes titulares recientes de foros/noticias/ofertas, extrae entre 22 y 33 nombres concretos de productos físicos populares (Marca + Modelo o tipo específico) ideales para vender en AliExpress con descuento, repartidos de forma equilibrada entre TODAS las 11 categorías.',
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

export function getDailyFallbackQueries(count = 22, daySeed = new Date().getUTCDate()) {
  const byCategory = new Map(CATEGORY_SLUGS.map((slug) => [slug, []]));
  for (const item of FALLBACK_TREND_QUERIES) {
    if (byCategory.has(item.category)) {
      byCategory.get(item.category).push(item);
    }
  }

  const rotatedBuckets = CATEGORY_SLUGS.map((slug) => {
    const list = byCategory.get(slug) || [];
    if (!list.length) return [];
    const offset = daySeed % list.length;
    return [...list.slice(offset), ...list.slice(0, offset)];
  });

  const roundRobin = [];
  const maxLen = Math.max(0, ...rotatedBuckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of rotatedBuckets) {
      if (i < bucket.length) roundRobin.push(bucket[i]);
    }
  }

  return roundRobin.slice(0, Math.max(1, count));
}

export async function runTrendRadar({
  appKey,
  appSecret,
  trackingId = 'default',
  omnirouteApiKey = '',
  saveToDb = false,
  deps = {}
} = {}) {
  const searchFn = deps.searchAliExpressProducts || searchAliExpressProducts;
  const upsertFn = deps.upsertProductToDB || upsertProductToDB;
  const pruneFn = deps.pruneStaleAutoProductsInDB || pruneStaleAutoProductsInDB;
  const enrichFn = deps.enrichProductsWithLocalizedTitles || enrichProductsWithLocalizedTitles;

  let collectedTitles = [];
  let feedsOk = 0;
  if (Array.isArray(deps.collectedTitles)) {
    collectedTitles = deps.collectedTitles;
    feedsOk = deps.feedsOk ?? 1;
  } else {
    const feedResults = await Promise.allSettled(TREND_RSS_FEEDS.map(fetchFeedTitles));
    for (const r of feedResults) {
      if (r.status === 'fulfilled' && r.value.length > 0) {
        feedsOk++;
        collectedTitles.push(...r.value);
      }
    }
  }

  let candidates = Array.isArray(deps.aiCandidates)
    ? deps.aiCandidates
    : await extractModelsWithOmniRoute(collectedTitles, omnirouteApiKey);
  const usedAi = candidates.length >= 4;

  if (!usedAi) {
    candidates = getDailyFallbackQueries(22);
  } else {
    // Filtrar categorías válidas, limitar máx. 3 por categoría y garantizar >= 2 queries en las 11 categorías
    const validCategorySet = new Set(CATEGORY_SLUGS);
    const catCounts = new Map(CATEGORY_SLUGS.map((slug) => [slug, 0]));
    const seenQueries = new Set();
    const balanced = [];
    for (const c of candidates) {
      const cat = String(c?.category || '').trim().toLowerCase();
      const qKey = String(c?.query || '').trim().toLowerCase();
      if (!qKey || !validCategorySet.has(cat) || seenQueries.has(qKey)) continue;
      const curr = catCounts.get(cat) || 0;
      if (curr >= 3) continue;
      seenQueries.add(qKey);
      balanced.push({ query: String(c.query).trim(), category: cat });
      catCounts.set(cat, curr + 1);
    }

    for (const fb of getDailyFallbackQueries(FALLBACK_TREND_QUERIES.length)) {
      const currCount = catCounts.get(fb.category) || 0;
      const qKey = fb.query.toLowerCase();
      if (currCount < 2 && !seenQueries.has(qKey)) {
        balanced.push(fb);
        seenQueries.add(qKey);
        catCounts.set(fb.category, currCount + 1);
      }
    }
    candidates = balanced;
  }

  const seenIds = new Set();
  const bucketsByCategory = new Map(CATEGORY_SLUGS.map((slug) => [slug, []]));
  const concurrency = 3;

  for (let i = 0; i < candidates.length; i += concurrency) {
    const batch = candidates.slice(i, i + concurrency);
    const batchRes = await Promise.allSettled(
      batch.map(async (cand) => {
        const items = await searchFn({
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
      const valid = (Array.isArray(items) ? items : [])
        .filter((p) => isHighQualityTrendCandidate(p, { minDiscount: 0, minSales: 10, minPrice: 12 }))
        .sort((a, b) => scoreGamingProduct(b) - scoreGamingProduct(a));

      const catBucket = bucketsByCategory.get(cand.category) || [];
      let keptForQuery = 0;
      for (const raw of valid) {
        if (keptForQuery >= 2 || catBucket.length >= 4) break;
        const pid = String(raw.product_id);
        if (seenIds.has(pid)) continue;
        seenIds.add(pid);

        const normalized = normalizeAliExpressApiProduct(raw, {
          countries: ['global'],
          dealType: 'trend-radar'
        });

        catBucket.push({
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
      bucketsByCategory.set(cand.category, catBucket);
    }
  }

  // Selección round-robin por categoría para asegurar variedad equilibrada (máx 44 productos, máx 4/cat)
  const discoveredRaw = [];
  const maxPerCat = 4;
  for (let slot = 0; slot < maxPerCat; slot++) {
    for (const slug of CATEGORY_SLUGS) {
      const catBucket = bucketsByCategory.get(slug) || [];
      if (slot < catBucket.length && discoveredRaw.length < 44) {
        discoveredRaw.push(catBucket[slot]);
      }
    }
  }

  const discovered = discoveredRaw.length
    ? await enrichFn(discoveredRaw, {
        appKey,
        appSecret,
        trackingId,
        omnirouteApiKey,
        deps
      })
    : [];

  let savedToDb = 0;
  let dbErrors = 0;
  let prune = { prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 };

  if (saveToDb && (process.env.DATABASE_URL || deps.upsertProductToDB)) {
    for (const item of discovered) {
      try {
        await upsertFn(item.dbProduct);
        savedToDb++;
      } catch (err) {
        dbErrors++;
        console.error(`[Trends] Error guardando ${item.dbProduct.id}:`, err.message);
      }
    }
    prune = await pruneFn({ maxPerCategory: 35, staleDaysWithoutDiscount: 14 });
  }

  const categoryCounts = {};
  for (const item of discovered) {
    const cat = item.dbProduct.category;
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  }

  return {
    timestamp: new Date().toISOString(),
    feedsOk,
    totalFeeds: TREND_RSS_FEEDS.length,
    titlesCollected: collectedTitles.length,
    usedAi,
    candidatesTested: candidates.length,
    discovered: discovered.length,
    categoryCounts,
    savedToDb,
    dbErrors,
    prune,
    sample: discovered.slice(0, 6).map((d) => ({
      id: d.dbProduct.id,
      category: d.dbProduct.category,
      discount: d.dbProduct.discount,
      price: d.dbProduct.discountPrice,
      title: d.dbProduct.title.slice(0, 60),
      langs: Object.keys(d.dbProduct.titleI18n || {}).length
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
