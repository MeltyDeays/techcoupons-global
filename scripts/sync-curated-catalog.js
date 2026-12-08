/**
 * CURADOR MULTI-CATEGORÍA DE ALTA CONVERSIÓN (11 CATEGORÍAS CANÓNICAS)
 * ----------------------------------------------------------------------
 * Busca productos populares con descuento real en AliExpress Open Platform API
 * para las 11 categorías del sitio, filtrando repuestos/accesorios sueltos y
 * asignando directamente `promotion_link` con tu `ALI_TRACKING_ID`.
 *
 * Uso:
 *   node --env-file=.env scripts/sync-curated-catalog.js --to-db
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  searchAliExpressProducts,
  normalizeAliExpressApiProduct
} from '../src/data/affiliateClients.js';
import { upsertProductToDB } from '../src/data/dbClient.js';
import { enrichProductsWithLocalizedTitles } from '../src/data/productLocalization.js';
import { scoreGamingProduct } from './sync-gaming-catalog.js';

const __filename = fileURLToPath(import.meta.url);

export const CURATED_EXCLUDE_RE = /\b(funda|fundas|carcasa|carcasas|estuche|patines|skates|mouse feet|grip tape|pegatina|sticker|keycaps?\b|teclas de repuesto|cable de repuesto|kit de cableado|cables duros|hardwire kit|thumb\s*grip|joystick cap|silicone cover|case only|storage bag|faceplate|protector|repuesto|reemplazo|rodillo|scroll wheel|rueda de metal|replacement|shell only|cover for|bag for|stand for|holder for|suelto|spare part|empty box|only case|solo funda|solo cable|pantalla de repuesto|lcd replacement|battery replacement)\b/i;

export const CURATED_CATEGORY_SPECS = [
  {
    category: 'perifericos-gaming',
    categoryLabel: 'Periféricos Gaming',
    limit: 14,
    minPrice: 12,
    queries: [
      'GameSir G8 Galileo',
      'GameSir G8 Plus',
      'GameSir X5 Lite',
      'Fifine AM8 microphone',
      'Fifine K688',
      'Anbernic RG35XX Plus',
      'Miyoo Mini Plus',
      'R36S handheld console',
      'KZ Castor IEM',
      'Moondrop Chu II'
    ]
  },
  {
    category: 'tech-gadgets',
    categoryLabel: 'Tech y Gadgets',
    limit: 18,
    minPrice: 14,
    queries: [
      'UGREEN Nexode GaN 65W',
      'UGREEN Nexode 100W',
      'Mini PC Intel N100 Beelink',
      'GMKtec Mini PC N100',
      'UGREEN NVMe SSD enclosure',
      'Xiaomi Monitor Light Bar',
      'Anker Soundcore Q30',
      'UGREEN USB C Hub 10Gbps'
    ]
  },
  {
    category: 'accesorios-moviles',
    categoryLabel: 'Móviles y Audio',
    limit: 18,
    minPrice: 10,
    queries: [
      'Baseus power bank 20000mAh 65W',
      'UGREEN power bank fast charge',
      'Soundcore wireless earbuds',
      'QCY MeloBuds ANC',
      'MagSafe 3 in 1 wireless charger',
      'magnetic phone cooler gaming',
      'Baseus GaN charger 65W'
    ]
  },
  {
    category: 'smart-home',
    categoryLabel: 'Hogar y Cocina',
    limit: 18,
    minPrice: 12,
    queries: [
      'Xiaomi smart desk lamp LED',
      'portable espresso coffee maker',
      'electric spin scrubber cleaning',
      'smart humidifier aroma diffuser',
      'Tuya Zigbee smart plug',
      'cordless handheld vacuum cleaner'
    ]
  },
  {
    category: 'moda-ropa',
    categoryLabel: 'Moda y Calzado',
    limit: 16,
    minPrice: 14,
    queries: [
      'Pagani Design mechanical watch',
      'Addiesdive automatic watch',
      'Mark Ryden anti theft backpack',
      'Tomtoc crossbody sling bag',
      'polarized sunglasses UV400 men',
      'men minimalist sneakers running'
    ]
  },
  {
    category: 'belleza-cuidado',
    categoryLabel: 'Belleza y Salud',
    limit: 16,
    minPrice: 10,
    queries: [
      'VGR hair clipper trimmer',
      'Kemei professional hair trimmer',
      'high speed ionic hair dryer',
      'Oclean electric toothbrush',
      'ultrasonic facial skin scrubber',
      'LED light therapy face mask'
    ]
  },
  {
    category: 'herramientas-autos',
    categoryLabel: 'Auto y Herramientas',
    limit: 18,
    minPrice: 14,
    queries: [
      '70mai car dash cam',
      'DDPAI dash cam',
      'Baseus portable tire inflator',
      'Xiaomi tire inflator 2',
      'car jump starter power bank',
      'wireless CarPlay adapter',
      'electric precision screwdriver set',
      'laser level self leveling'
    ]
  },
  {
    category: 'juguetes-hobbies',
    categoryLabel: 'Juguetes y Drones',
    limit: 16,
    minPrice: 14,
    queries: [
      'brushless GPS mini drone 4K',
      'RC drift car 4WD high speed',
      'technic building blocks supercar',
      '3D printing pen OLED',
      'GAN magnetic speed cube'
    ]
  },
  {
    category: 'deportes-outdoor',
    categoryLabel: 'Deporte y Camping',
    limit: 16,
    minPrice: 12,
    queries: [
      'Amazfit GPS smartwatch',
      'Zeblaze GPS smartwatch',
      'CYCPLUS bike GPS computer',
      'deep tissue massage gun',
      'Naturehike camping lantern',
      'bike LED headlight rechargeable'
    ]
  },
  {
    category: 'mascotas',
    categoryLabel: 'Mascotas',
    limit: 16,
    minPrice: 12,
    queries: [
      'stainless steel cat water fountain',
      'automatic pet feeder WiFi',
      'pet grooming vacuum kit',
      'interactive cat laser toy',
      'orthopedic dog bed washable'
    ]
  },
  {
    category: 'bebes-oficina',
    categoryLabel: 'Bebés y Oficina',
    limit: 16,
    minPrice: 12,
    queries: [
      'Niimbot thermal label printer',
      'Phomemo label maker',
      'aluminum ergonomic laptop stand',
      'gas spring monitor arm mount',
      'XXL desk mat minimalist',
      'wireless video baby monitor'
    ]
  }
];

function parseNumeric(val) {
  const n = Number(String(val || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function isValidCuratedProduct(rawProduct, spec) {
  if (!rawProduct || typeof rawProduct !== 'object') return false;
  if (!rawProduct.product_id || !rawProduct.product_title || !rawProduct.product_main_image_url || !rawProduct.promotion_link) {
    return false;
  }
  const title = String(rawProduct.product_title).trim();
  if (!title) return false;
  if (CURATED_EXCLUDE_RE.test(title)) {
    return false;
  }
  const salePrice = parseNumeric(rawProduct.target_sale_price || rawProduct.sale_price);
  if (salePrice < (spec?.minPrice ?? 0)) return false;

  return true;
}

function buildTitleSignature(rawProduct) {
  const normTitle = String(rawProduct?.product_title || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 42);
  const price = parseNumeric(rawProduct?.target_sale_price || rawProduct?.sale_price).toFixed(2);
  return `${normTitle}|${price}`;
}

export async function curateAllCategoriesCatalog({
  appKey,
  appSecret,
  trackingId = 'default',
  specs = CURATED_CATEGORY_SPECS,
  searchFn = searchAliExpressProducts,
  concurrency = 3,
  localize = false,
  deps = {}
} = {}) {
  const seenIds = new Set();
  const seenSignatures = new Set();
  const curated = [];
  const categoryStats = [];

  for (const spec of specs) {
    const queryBuckets = [];

    for (let i = 0; i < spec.queries.length; i += concurrency) {
      const batch = spec.queries.slice(i, i + concurrency);
      const batchRes = await Promise.allSettled(
        batch.map((keywords) =>
          searchFn({
            keywords,
            shipToCountry: 'US',
            targetCurrency: 'USD',
            targetLanguage: 'ES',
            sort: 'LAST_VOLUME_DESC',
            pageNo: 1,
            pageSize: 10,
            appKey,
            appSecret,
            trackingId
          })
        )
      );

      for (const r of batchRes) {
        if (r.status === 'fulfilled' && Array.isArray(r.value)) {
          const validBucket = r.value
            .filter((p) => isValidCuratedProduct(p, spec))
            .sort((a, b) => scoreGamingProduct(b) - scoreGamingProduct(a));
          queryBuckets.push(validBucket);
        }
      }
    }

    // Round-robin entre consultas para asegurar variedad en cada categoría
    const interleaved = [];
    const maxLen = Math.max(0, ...queryBuckets.map((b) => b.length));
    for (let idx = 0; idx < maxLen; idx++) {
      for (const bucket of queryBuckets) {
        if (idx < bucket.length) interleaved.push(bucket[idx]);
      }
    }

    let kept = 0;
    let discountedKept = 0;

    for (const raw of interleaved) {
      if (kept >= spec.limit) break;
      const pid = String(raw.product_id);
      const sig = buildTitleSignature(raw);
      if (seenIds.has(pid) || seenSignatures.has(sig)) continue;

      seenIds.add(pid);
      seenSignatures.add(sig);

      const normalized = normalizeAliExpressApiProduct(raw, {
        countries: ['global'],
        dealType: 'api-curated'
      });

      const discPct = parseNumeric(normalized.Discount);
      if (discPct > 0) discountedKept++;
      kept++;

      curated.push({
        category: spec.category,
        dbProduct: {
          id: `api-cat-${normalized.ProductId}`,
          productId: normalized.ProductId,
          store: 'aliexpress',
          title: normalized['Product Desc'],
          trackingUrl: normalized['Promotion Url'],
          imageUrl: normalized['Image Url'],
          originPrice: normalized['Origin Price'],
          discountPrice: normalized['Discount Price'],
          discount: normalized.Discount,
          currency: normalized.Currency || 'USD',
          category: spec.category,
          categoryLabel: spec.categoryLabel,
          countries: ['global'],
          sourceOrigin: 'aliexpress_api_curated'
        }
      });
    }

    categoryStats.push({
      category: spec.category,
      categoryLabel: spec.categoryLabel,
      kept,
      discountedKept,
      candidates: interleaved.length
    });
  }

  const finalCurated = localize && curated.length > 0
    ? await (deps.enrichProductsWithLocalizedTitles || enrichProductsWithLocalizedTitles)(curated, {
        appKey,
        appSecret,
        trackingId,
        deps
      })
    : curated;

  return { curated: finalCurated, categoryStats };
}

async function main() {
  const appKey = process.env.ALI_APP_KEY;
  const appSecret = process.env.ALI_APP_SECRET;
  const trackingId = process.env.ALI_TRACKING_ID || 'default';
  const saveToDb = process.argv.includes('--to-db');

  if (!appKey || !appSecret) {
    console.error('Error: Faltan ALI_APP_KEY o ALI_APP_SECRET en .env');
    process.exit(1);
  }

  console.log(`Curando catálogo popular en ${CURATED_CATEGORY_SPECS.length} categorías...`);
  const { curated, categoryStats } = await curateAllCategoriesCatalog({
    appKey,
    appSecret,
    trackingId,
    localize: saveToDb
  });

  let inserted = 0;
  let dbErrors = 0;
  if (saveToDb) {
    for (const item of curated) {
      try {
        await upsertProductToDB(item.dbProduct);
        inserted++;
      } catch (err) {
        dbErrors++;
        console.error(`Error guardando ${item.dbProduct.id}:`, err.message);
      }
    }
  }

  console.log('\nResumen por categoría:');
  for (const s of categoryStats) {
    console.log(` - ${s.category} (${s.categoryLabel}): ${s.kept} seleccionados (${s.discountedKept} con descuento) de ${s.candidates} válidos`);
  }
  console.log(`\nTotal curados: ${curated.length}${saveToDb ? ` | Guardados en DB: ${inserted} (errores: ${dbErrors})` : ' (dry-run)'}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  main().catch((err) => {
    console.error('Error fatal en sync-curated-catalog:', err.message);
    process.exit(1);
  });
}
