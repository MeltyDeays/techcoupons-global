/**
 * INGESTIÓN DE CUPONES OFICIALES (Admitad / AliExpress Portals / Temu)
 * -------------------------------------------------------------------
 * Script de infraestructura preparado para cuando se obtengan las credenciales
 * o el feed oficial de las redes de afiliados.
 *
 * Uso:
 *   node scripts/ingest-coupons.js --source=manual --file=./coupons-input.json
 *   node scripts/ingest-coupons.js --source=admitad --file=./admitad-response.json
 *   node scripts/ingest-coupons.js --source=aliexpress --file=./ali-response.json
 *
 * Valida cada entrada con `validateCoupon` antes de emitir el código para `verifiedCoupons.js`.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { validateCoupon } from '../src/data/verifiedCoupons.js';
import { parseAliExpressPromoCodeInfo } from '../src/data/affiliateClients.js';
import { AFFILIATE_CONFIG } from '../src/config/affiliateConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function isGlobalRegion(r) {
  const norm = String(r || '').toLowerCase().trim();
  return norm === '' || norm === '*' || norm === 'global' || norm === 'all' || norm === 'ww';
}

function safeIsoDate(raw, fallback = '') {
  const val = String(raw ?? '').trim();
  if (!val || /^none$/i.test(val)) return fallback;
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? fallback : d.toISOString();
}

function normalizeCountryIso(code) {
  const c = String(code || '').toLowerCase().trim();
  if (!c) return '';
  if (c === 'uk') return 'gb';
  if (c === 'srb') return 'rs';
  return c;
}

function currencyFromSymbol(sym, prefix = '') {
  const p = String(prefix || '').toUpperCase();
  if (sym === '£') return 'GBP';
  if (sym === '€') return 'EUR';
  if (p === 'CA') return 'CAD';
  if (p === 'AU') return 'AUD';
  if (p === 'MX') return 'MXN';
  return 'USD';
}

function parseAdmitadOfferTerms(name, item) {
  const cleanName = String(name || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  const cleanedNoCommas = cleanName.replace(/,/g, '');

  // 1. Rango invertido (ej. "HUKD5: £15-£5", "$20-$5", "€50-€8")
  const mRange = cleanedNoCommas.match(/([£$€])\s*(\d+(?:\.\d+)?)\s*[-–—]\s*[£$€]?\s*(\d+(?:\.\d+)?)/);
  if (mRange) {
    return {
      currency: currencyFromSymbol(mRange[1]),
      discountType: 'fixed',
      discountValue: Number(mRange[3]),
      minSpend: Number(mRange[2])
    };
  }

  // 2. Formato código ISO explícito (ej. "31 GBP off on orders over 245 GBP")
  const mIso = cleanedNoCommas.match(/(\d+(?:\.\d+)?)\s*(GBP|EUR|USD|MXN|CAD|AUD|BRL|JPY)\s*off\s*(?:on\s*)?orders?\s*over\s*(\d+(?:\.\d+)?)/i);
  if (mIso) {
    return {
      currency: mIso[2].toUpperCase(),
      discountType: 'fixed',
      discountValue: Number(mIso[1]),
      minSpend: Number(mIso[3])
    };
  }

  // 3. Formato símbolo estándar (ej. "Get $51 off orders over $460", "Get $12 off on orders over $80")
  const mSym = cleanedNoCommas.match(/(?:get\s+)?(US|CA|AU|MX)?\s*([£$€])\s*(\d+(?:\.\d+)?)\s*(?:off|de descuento)?\s*(?:on\s*)?(?:orders?\s*over|en compras mínimas de|over)\s*(?:US|CA|AU|MX)?\s*[£$€]?\s*(\d+(?:\.\d+)?)/i);
  if (mSym) {
    return {
      currency: currencyFromSymbol(mSym[2], mSym[1]),
      discountType: 'fixed',
      discountValue: Number(mSym[3]),
      minSpend: Number(mSym[4])
    };
  }

  // 4. Formato europeo (ej. "10€ de remise dès 80€", "10 € de descuento ... 80 €")
  const mEu = cleanedNoCommas.match(/(\d+(?:\.\d+)?)\s*€\s*(?:de remise|de descuento|off).*?(?:dès|desde|over)\s*(\d+(?:\.\d+)?)\s*€/i);
  if (mEu) {
    return {
      currency: 'EUR',
      discountType: 'fixed',
      discountValue: Number(mEu[1]),
      minSpend: Number(mEu[2])
    };
  }

  // 5. Respaldo estructurado (payloads normalizados o campo discount/discount_value)
  const rawDisc = item.discount_value ?? item.discount;
  let discountType = item.discount_type === 'percent' ? 'percent' : 'fixed';
  let discountValue = 0;

  if (typeof rawDisc === 'number') {
    discountValue = rawDisc;
  } else if (rawDisc != null) {
    const rawStr = String(rawDisc).trim();
    if (rawStr.includes('%')) {
      discountType = 'percent';
    }
    const num = Number(rawStr.replace(/[^\d.]/g, ''));
    if (Number.isFinite(num)) discountValue = num;
  }

  return {
    currency: String(item.currency || 'USD').toUpperCase(),
    discountType,
    discountValue,
    minSpend: Number(item.min_spend || item.order_amount || 0)
  };
}

function resolveAdmitadCountries(item) {
  const desc = String(item.description || '');
  const exclMatch = desc.match(/Excluded countries:\s*([A-Za-z,\s]+)/i);
  const excludedSet = new Set(
    (exclMatch?.[1] || '')
      .split(',')
      .map(normalizeCountryIso)
      .filter((c) => /^[a-z]{2}$/.test(c))
  );

  if (!Array.isArray(item.regions) || item.regions.length === 0) {
    return ['global'];
  }

  const hasGlobalToken = item.regions.some(isGlobalRegion);
  if (hasGlobalToken && excludedSet.size === 0) {
    return ['global'];
  }

  const normalized = [...new Set(item.regions.map(normalizeCountryIso).filter(Boolean))]
    .filter((c) => !isGlobalRegion(c) && !excludedSet.has(c));

  if (normalized.length === 0) return ['global'];
  // Si vienen ~200+ países sin exclusiones, tratar como global para mantener consultas rápidas
  if (excludedSet.size === 0 && normalized.length >= 180) return ['global'];
  return normalized;
}

export function normalizeAdmitad(item) {
  // Mapeo estándar de objeto cupón devuelto por API /coupons/ de Admitad
  const validUntil = safeIsoDate(item.date_end, '');
  const validFrom = safeIsoDate(item.date_start, new Date().toISOString());

  const campaignName = String(item.campaign?.name || item.advcampaign_name || '');
  const store = campaignName.toLowerCase().includes('temu') ? 'temu' : 'aliexpress';

  const code = String(item.promocode || '').trim();
  const isNoCodePlaceholder = /^(not[\s_]?required|не\s*нужен)$/i.test(code);
  const isCartCode = item.species !== 'action' && !isNoCodePlaceholder && /^[A-Za-z0-9_-]{4,20}$/.test(code);
  const couponScope = isCartCode ? 'cart' : 'campaign';

  const countries = resolveAdmitadCountries(item);
  const { currency, discountType, discountValue, minSpend } = parseAdmitadOfferTerms(item.name || item.title, item);

  const cleanName = String(item.name || item.title || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  const desc = String(item.description || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  const haystack = `${cleanName} ${desc} ${code}`.toLowerCase();

  const isNew = item.customer_type === 'new' ||
    /\b(new user|nuevo usuario|nuevos usuarios|primera compra|first order|newus|hukd)\b/.test(haystack);
  const isAppOnly = /\b(app only|solo app|en la aplicación|sólo disponible en la app)\b/.test(haystack);

  const rawAdmitadLink = item.goto_link || item.gotolink || item.promolink || '';
  const sourceUrl = /^https?:\/\//i.test(rawAdmitadLink) ? rawAdmitadLink : 'https://www.admitad.com';
  const affiliateUrl = store === 'aliexpress'
    ? (AFFILIATE_CONFIG.aliexpressBaseTrackingUrl || rawAdmitadLink)
    : (AFFILIATE_CONFIG.temuBaseTrackingUrl || rawAdmitadLink);

  const prefix = store === 'temu' ? 'temu' : 'ali';
  const id = `${prefix}-${(code || 'campaign').toLowerCase()}-${item.id || code || 'item'}`;

  const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : `${currency} `;
  const titleDiscount = discountType === 'percent' ? `${discountValue}%` : `${symbol}${discountValue}`;
  const defaultTitleEs = minSpend > 0
    ? `Descuento de ${titleDiscount} en compras desde ${symbol}${minSpend}${code && isCartCode ? ` — Código ${code}` : ''}`
    : (cleanName || 'Cupón Oficial Verificado');
  const defaultTitleEn = minSpend > 0
    ? `${titleDiscount} off orders over ${symbol}${minSpend}${code && isCartCode ? ` — Code ${code}` : ''}`
    : (item.name_en || cleanName || 'Verified Official Coupon');

  return {
    id,
    store,
    code,
    couponScope,
    sourceOrigin: 'admitad',
    countries,
    userType: isNew ? 'new' : 'all',
    currency,
    discountType,
    discountValue,
    maxDiscount: null,
    minSpend,
    validFrom,
    validUntil,
    channel: isAppOnly ? 'app' : 'both',
    sourceUrl,
    lastVerifiedAt: new Date().toISOString(),
    affiliateUrl,
    category: null,
    title: {
      es: defaultTitleEs,
      en: defaultTitleEn
    },
    notes: desc ? { es: desc, en: desc } : undefined
  };
}

function normalizeAliExpressPortals(item) {
  // Mapeo estándar de promo_code_info de AliExpress Affiliate API
  const parsed = parseAliExpressPromoCodeInfo(item, item.currency || 'USD');
  const promoCode = parsed?.code || item.promo_code || item.code || item.coupon_code || '';
  const countryField = item.countries || item.country || item.country_code || item.regions || '';

  let countries = ['global'];
  if (countryField) {
    if (typeof countryField === 'string') {
      const parts = countryField.split(/[,;\/]/).map((c) => c.toLowerCase().trim()).filter(Boolean);
      countries = parts.some(isGlobalRegion) ? ['global'] : parts;
    } else if (Array.isArray(countryField) && countryField.length > 0) {
      countries = countryField.some(isGlobalRegion)
        ? ['global']
        : [...new Set(countryField.map((c) => String(c).toLowerCase().trim()).filter(Boolean))];
    }
  }

  const validFrom = item.code_availabletime_start
    ? new Date(item.code_availabletime_start).toISOString()
    : new Date().toISOString();
  const validUntil = item.code_availabletime_end
    ? new Date(item.code_availabletime_end).toISOString()
    : '';

  const discountVal = parsed?.numericValue > 0
    ? parsed.numericValue
    : Number(item.code_amount || item.discount || 0);
  const minSpendVal = parsed?.numericMinSpend >= 0
    ? parsed.numericMinSpend
    : Number(item.code_mini_spend || item.min_spend || 0);
  const currency = parsed?.currency || item.currency || 'USD';
  const productTitle = String(item.product_title || '').trim();
  const productSuffix = productTitle ? ` — ${productTitle.slice(0, 70)}` : '';

  return {
    id: `ali-${item.product_id || promoCode}-${promoCode}`.toLowerCase(),
    store: 'aliexpress',
    code: String(promoCode).trim(),
    countries: countries.length ? countries : ['global'],
    userType: item.is_new_user ? 'new' : 'all',
    currency,
    discountType: 'fixed',
    discountValue: discountVal,
    maxDiscount: null,
    minSpend: minSpendVal,
    validFrom,
    validUntil,
    channel: item.channel === 'app' ? 'app' : 'both',
    sourceUrl: item.code_promotionurl || 'https://portals.aliexpress.com',
    lastVerifiedAt: new Date().toISOString(),
    affiliateUrl: item.code_promotionurl || '',
    category: item.category || null,
    title: {
      es: `Descuento de ${currency} ${discountVal} en pedido mín. ${currency} ${minSpendVal}${productSuffix}`,
      en: `${currency} ${discountVal} off orders over ${currency} ${minSpendVal}${productSuffix}`
    },
    ...(productTitle
      ? {
          notes: {
            es: `Cupón específico de vendedor/producto aplicable al artículo: ${productTitle}`,
            en: `Seller/product-specific promo code valid for item: ${productTitle}`
          }
        }
      : {})
  };
}

export function parseAndValidateFeed(rawItems, source = 'manual', options = {}) {
  const normalized = rawItems.map((item) => {
    if (source === 'admitad') return normalizeAdmitad(item);
    if (source === 'aliexpress') return normalizeAliExpressPortals(item);
    return item;
  });

  const now = options.now || new Date();
  const allowUpcoming = Boolean(options.allowUpcoming);
  const valid = [];
  const invalid = [];

  for (const c of normalized) {
    const errs = validateCoupon(c, now, { allowUpcoming });
    if (errs.length === 0) {
      valid.push(c);
    } else {
      invalid.push({ coupon: c, errors: errs });
    }
  }

  return { valid, invalid };
}

// Ejecución CLI si se llama directamente
if (process.argv[1] && process.argv[1].endsWith('ingest-coupons.js')) {
  const args = process.argv.slice(2);
  const fileArg = args.find((a) => a.startsWith('--file='));
  const sourceArg = args.find((a) => a.startsWith('--source='));

  if (!fileArg) {
    console.log('Uso: node scripts/ingest-coupons.js --file=./path-to-feed.json [--source=admitad|aliexpress|manual]');
    process.exit(0);
  }

  const filePath = path.resolve(process.cwd(), fileArg.replace('--file=', ''));
  const source = sourceArg ? sourceArg.replace('--source=', '') : 'manual';

  if (!fs.existsSync(filePath)) {
    console.error(`Archivo no encontrado: ${filePath}`);
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const list = Array.isArray(raw) ? raw : (raw.coupons || raw.items || raw.results || raw.promos || []);
  const { valid, invalid } = parseAndValidateFeed(list, source);

  console.log(`\n--- RESULTADO DE INGESTIÓN (${source}) ---`);
  console.log(`Total leídos: ${list.length}`);
  console.log(`Válidos y publicables: ${valid.length}`);
  console.log(`Inválidos / rechazados: ${invalid.length}`);

  if (invalid.length > 0) {
    console.log('\nPrimeros rechazos:');
    invalid.slice(0, 5).forEach((inv) => {
      console.log(` - Código "${inv.coupon?.code || 'sin-código'}": falló en [${inv.errors.join(', ')}]`);
    });
  }

  if (valid.length > 0) {
    console.log('\nEjemplo de salida de cupón normalizado:');
    console.log(JSON.stringify(valid.slice(0, 2), null, 2));

    if (args.includes('--to-db')) {
      const { upsertCouponToDB } = await import('../src/data/dbClient.js');
      let count = 0;
      for (const c of valid) {
        try {
          await upsertCouponToDB(c);
          count++;
        } catch (e) {
          console.error(`Error guardando ${c.id}:`, e.message);
        }
      }
      console.log(`\n[DB] ¡${count} cupones válidos insertados/actualizados en public.cuponestech_coupons!`);
    }
  }
}
