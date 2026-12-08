/**
 * CURADOR Y SINCRONIZADOR DE PERIFÉRICOS GAMING (AliExpress Open Platform API)
 * --------------------------------------------------------------------------
 * Busca variantes específicas de mandos Hall Effect / mecánicos, teclados y mouse
 * con descuento y enlace de afiliado ya asignado (ALI_TRACKING_ID), filtrando
 * accesorios/repuestos y publicando directamente en `public.cuponestech_products`.
 *
 * Uso:
 *   node --env-file=.env scripts/sync-gaming-catalog.js --to-db
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  searchAliExpressProducts,
  normalizeAliExpressApiProduct
} from '../src/data/affiliateClients.js';
import { upsertProductToDB } from '../src/data/dbClient.js';
import { enrichProductsWithLocalizedTitles } from '../src/data/productLocalization.js';

const __filename = fileURLToPath(import.meta.url);

export const ACCESSORY_EXCLUDE_RE = /\b(funda|fundas|carcasa|carcasas|estuche|bolsa|soporte|dock|base de carga|estaci[oó]n de carga|cargador|patines|skates|mouse feet|grip tape|pegatina|sticker|keycaps?\b|teclas de repuesto|cable de repuesto|receptor usb|dongle|thumb\s*grip|joystick cap|silicone cover|case only|storage bag|charging station|faceplate|protector|repuesto|reemplazo|rodillo|scroll wheel|rueda de metal|replacement|shell only|cover for|bag for|stand for|holder for)\b/i;

export const GAMING_SEARCH_SPECS = [
  // GameSir Nova (todas las variantes, ediciones y versiones mejoradas/giroscópicas)
  {
    family: 'GameSir Nova',
    queries: ['GameSir Nova Lite'],
    limit: 4,
    minPrice: 14,
    brandRe: /gamesir/i,
    modelRe: /nova\s*lite/i
  },
  {
    family: 'GameSir Nova 2 Lite',
    queries: ['GameSir Nova 2 Lite', 'GameSir Nova Lite 2'],
    limit: 4,
    minPrice: 16,
    brandRe: /gamesir/i,
    modelRe: /nova\s*(2\s*lite|lite\s*2)/i
  },
  {
    family: 'GameSir Nova Ediciones/Colab',
    queries: ['GameSir Nova 2 Lite Rocket', 'GameSir Nova Lite Iron Man', 'GameSir Nova Lite collab'],
    limit: 3,
    minPrice: 16,
    brandRe: /gamesir/i,
    modelRe: /nova/i
  },
  {
    family: 'GameSir Super Nova / Nova HD',
    queries: ['GameSir Super Nova', 'GameSir Nova HD'],
    limit: 4,
    minPrice: 22,
    brandRe: /gamesir/i,
    modelRe: /(super\s*nova|nova\s*hd|\bnova\b)/i
  },
  {
    family: 'GameSir Hall/Mecánicos Pro',
    queries: ['GameSir Cyclone 2', 'GameSir G7 HE'],
    limit: 3,
    minPrice: 25,
    brandRe: /gamesir/i,
    modelRe: /(cyclone|g7)/i
  },

  // Beitong (mandos mecánicos y Hall Effect)
  {
    family: 'Beitong KP20',
    queries: ['Beitong KP20', 'Beitong Kunpeng 20'],
    limit: 2,
    minPrice: 25,
    brandRe: /beitong/i,
    modelRe: /(kp\s*20|kunpeng\s*20)/i
  },
  {
    family: 'Beitong KP40',
    queries: ['Beitong KP40', 'Beitong Kunpeng 40'],
    limit: 3,
    minPrice: 35,
    brandRe: /beitong/i,
    modelRe: /(kp\s*40|kunpeng\s*40)/i
  },
  {
    family: 'Beitong KP50/KP70',
    queries: ['Beitong KP50', 'Beitong KP70', 'Beitong Kunpeng 70'],
    limit: 3,
    minPrice: 45,
    brandRe: /beitong/i,
    modelRe: /(kp\s*[57]0|kunpeng\s*[57]0)/i
  },
  {
    family: 'Beitong Hall Effect',
    queries: ['Beitong Asura 2 Pro', 'Beitong Hall Effect gamepad'],
    limit: 2,
    minPrice: 20,
    brandRe: /beitong/i,
    modelRe: /(asura|zeus|kunpeng|hall|gamepad|control)/i
  },

  // Mandos Hall Effect / mecánicos adicionales
  {
    family: 'EasySMX Hall Effect',
    queries: ['EasySMX X10', 'EasySMX X20'],
    limit: 2,
    minPrice: 20,
    brandRe: /easysmx/i,
    modelRe: /(x10|x20|x05|hall)/i
  },
  {
    family: 'Flydigi Mecánicos',
    queries: ['Flydigi Vader 4 Pro', 'Flydigi Direwolf 3'],
    limit: 2,
    minPrice: 25,
    brandRe: /flydigi/i,
    modelRe: /(vader|direwolf|apex)/i
  },

  // Teclados mecánicos y Hall Effect
  {
    family: 'Teclados Ajazz',
    queries: ['Ajazz AK820', 'Ajazz AK820 Pro', 'Ajazz AK680 Max HE', 'Ajazz NK61'],
    limit: 5,
    minPrice: 16,
    brandRe: /ajazz/i,
    modelRe: /(teclado|keyboard|ak820|ak680|nk61|ak992)/i
  },
  {
    family: 'Teclados MageGee',
    queries: ['MageGee mechanical keyboard', 'MageGee Sky81', 'MageGee MK-Box'],
    limit: 4,
    minPrice: 16,
    brandRe: /magegee/i,
    modelRe: /(teclado|keyboard|sky81|mk-?box|star61|ts91)/i
  },
  {
    family: 'Teclados Attack Shark',
    queries: ['Attack Shark X68HE', 'Attack Shark R68 HE', 'Attack Shark R82 HE', 'Attack Shark K86'],
    limit: 5,
    minPrice: 22,
    brandRe: /attack\s*shark/i,
    modelRe: /(teclado|keyboard|x68|x65|r68|r82|k86|m87|\bhe\b)/i
  },
  {
    family: 'Teclados Aula',
    queries: ['Aula F75', 'Aula F75 HE', 'Aula F87', 'Aula F99', 'Aula Win60HE', 'Aula Win68HE', 'Aula Hero 68HE'],
    limit: 6,
    minPrice: 22,
    brandRe: /aula/i,
    modelRe: /(teclado|keyboard|f75|f87|f99|win60|win68|hero\s*68)/i
  },

  // Mouse gaming y todas sus variantes
  {
    family: 'Mouse Attack Shark',
    queries: ['Attack Shark X3', 'Attack Shark X3 Pro', 'Attack Shark X6', 'Attack Shark X11', 'Attack Shark R1 mouse', 'Attack Shark R3'],
    limit: 5,
    minPrice: 15,
    brandRe: /attack\s*shark/i,
    modelRe: /(mouse|rat[oó]n|x3|x6|x11|r1|r3|r6|paw3395)/i
  },
  {
    family: 'Mouse VXE Dragonfly R1',
    queries: ['VXE Dragonfly R1', 'VXE Dragonfly R1 Pro', 'VXE Dragonfly R1 Pro Max', 'VXE Dragonfly R1 SE'],
    limit: 5,
    minPrice: 16,
    brandRe: /(vxe|dragonfly|atk)/i,
    modelRe: /(dragonfly|r1\s*(se|pro|max)?|mouse|rat[oó]n)/i
  }
];

function parseNumeric(val) {
  const n = Number(String(val || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function isValidGamingProduct(rawProduct, spec) {
  if (!rawProduct || typeof rawProduct !== 'object') return false;
  if (!rawProduct.product_id || !rawProduct.product_title || !rawProduct.product_main_image_url || !rawProduct.promotion_link) {
    return false;
  }
  const title = String(rawProduct.product_title).trim();
  if (!title || ACCESSORY_EXCLUDE_RE.test(title)) return false;

  const salePrice = parseNumeric(rawProduct.target_sale_price || rawProduct.sale_price);
  if (salePrice < (spec?.minPrice ?? 0)) return false;

  if (spec?.brandRe && !spec.brandRe.test(title)) return false;
  if (spec?.modelRe && !spec.modelRe.test(title)) return false;

  return true;
}

export function scoreGamingProduct(rawProduct) {
  const title = String(rawProduct?.product_title || '');
  const discountPct = parseNumeric(rawProduct?.discount);
  const volume = parseNumeric(rawProduct?.lastest_volume);

  let score = volume + discountPct * 10;
  if (discountPct > 0) score += 50000;
  if (discountPct >= 20) score += 20000;
  if (/\b(hall\s*effect|efecto\s*hall|magn[eé]tico|magnetic|\bhe\b|mec[aá]nico|mechanical)\b/i.test(title)) {
    score += 10000;
  }
  return score;
}

function buildTitleSignature(rawProduct) {
  const normTitle = String(rawProduct?.product_title || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 45);
  const price = parseNumeric(rawProduct?.target_sale_price || rawProduct?.sale_price).toFixed(2);
  return `${normTitle}|${price}`;
}

export async function curateGamingCatalog({
  appKey,
  appSecret,
  trackingId = 'default',
  specs = GAMING_SEARCH_SPECS,
  searchFn = searchAliExpressProducts,
  concurrency = 3,
  localize = false,
  deps = {}
} = {}) {
  const seenIds = new Set();
  const seenSignatures = new Set();
  const curated = [];
  const familyStats = [];

  for (const spec of specs) {
    const candidates = [];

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
            pageSize: 15,
            appKey,
            appSecret,
            trackingId
          })
        )
      );

      for (const r of batchRes) {
        if (r.status === 'fulfilled' && Array.isArray(r.value)) {
          candidates.push(...r.value);
        }
      }
    }

    const filtered = candidates
      .filter((p) => isValidGamingProduct(p, spec))
      .sort((a, b) => scoreGamingProduct(b) - scoreGamingProduct(a));

    let kept = 0;
    let discountedKept = 0;

    for (const raw of filtered) {
      if (kept >= spec.limit) break;
      const pid = String(raw.product_id);
      const sig = buildTitleSignature(raw);
      if (seenIds.has(pid) || seenSignatures.has(sig)) continue;

      seenIds.add(pid);
      seenSignatures.add(sig);

      const normalized = normalizeAliExpressApiProduct(raw, {
        countries: ['global'],
        dealType: 'api-gaming'
      });

      const discPct = parseNumeric(normalized.Discount);
      if (discPct > 0) discountedKept++;
      kept++;

      curated.push({
        family: spec.family,
        dbProduct: {
          id: `api-gaming-${normalized.ProductId}`,
          productId: normalized.ProductId,
          store: 'aliexpress',
          title: normalized['Product Desc'],
          trackingUrl: normalized['Promotion Url'],
          imageUrl: normalized['Image Url'],
          originPrice: normalized['Origin Price'],
          discountPrice: normalized['Discount Price'],
          discount: normalized.Discount,
          currency: normalized.Currency || 'USD',
          category: 'perifericos-gaming',
          categoryLabel: 'Periféricos Gaming',
          countries: ['global'],
          sourceOrigin: 'aliexpress_api_gaming'
        }
      });
    }

    familyStats.push({
      family: spec.family,
      candidates: candidates.length,
      validCandidates: filtered.length,
      kept,
      discountedKept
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

  return { curated: finalCurated, familyStats };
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

  console.log(`Buscando periféricos gaming (${GAMING_SEARCH_SPECS.length} familias)...`);
  const { curated, familyStats } = await curateGamingCatalog({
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

  console.log('\nResumen por familia:');
  for (const s of familyStats) {
    console.log(` - ${s.family}: ${s.kept} seleccionados (${s.discountedKept} con descuento) de ${s.validCandidates} válidos`);
  }
  console.log(`\nTotal curados: ${curated.length}${saveToDb ? ` | Guardados en DB: ${inserted} (errores: ${dbErrors})` : ' (dry-run, usa --to-db para persistir)'}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  main().catch((err) => {
    console.error('Error fatal en sync-gaming-catalog:', err.message);
    process.exit(1);
  });
}
