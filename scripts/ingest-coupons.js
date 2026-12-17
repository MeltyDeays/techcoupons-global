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
import { stripPromoCodeFromText } from '../src/data/couponLabelsI18n.js';
import { parseAliExpressPromoCodeInfo, generateAliExpressTrackingLink } from '../src/data/affiliateClients.js';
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
  // Admitad devuelve fechas sin zona horaria; fijar UTC evita desfases entre runner y máquina local.
  const normalized = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(val)
    ? `${val.replace(' ', 'T')}Z`
    : val;
  const d = new Date(normalized);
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

  // 2b. Yen con sufijo (ej. "Get 560円 off orders over 4,800円")
  const mYen = cleanedNoCommas.match(/(\d+(?:\.\d+)?)\s*円\s*off\s*(?:on\s*)?orders?\s*over\s*(\d+(?:\.\d+)?)\s*円/i);
  if (mYen) {
    return {
      currency: 'JPY',
      discountType: 'fixed',
      discountValue: Number(mYen[1]),
      minSpend: Number(mYen[2])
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

  // 4b. Importe con símbolo sufijo en cualquier idioma (ej. "39€ Rabatt ab 345€", "55€ korting op bestellingen van meer dan 460€")
  const mSuffix = cleanedNoCommas.match(/(\d+(?:\.\d+)?)\s*([€£$])[^\d€£$]{1,60}?(\d+(?:\.\d+)?)\s*[€£$]/);
  if (mSuffix && Number(mSuffix[1]) < Number(mSuffix[3])) {
    return {
      currency: currencyFromSymbol(mSuffix[2]),
      discountType: 'fixed',
      discountValue: Number(mSuffix[1]),
      minSpend: Number(mSuffix[3])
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
  const exclMatch = desc.match(/(?:Excluded\s+countries|excluding(?:\s+ship\s+to)?)\s*[:：]\s*([A-Za-z,\s]+)/i);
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

const CAMPAIGN_TTL_MS = 14 * 24 * 60 * 60 * 1000;
const ADMITAD_TRACKING_PARAMS = [
  'tracelog', 'rowan_id1', 'rowan_msg_id', 'ck',
  'aff_fcid', 'aff_fsk', 'aff_platform', 'aff_trace_key', 'sk', 'dp', 'af',
  'afref', 'cv', 'spm', 'terminal_id', 'gatewayAdapt', 'commercial_type',
  'hc_1214_tag', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'
];
const REGIONAL_ALI_ROOT_HOSTS = new Set([
  'es.aliexpress.com', 'fr.aliexpress.com', 'pt.aliexpress.com', 'de.aliexpress.com',
  'it.aliexpress.com', 'nl.aliexpress.com', 'pl.aliexpress.com', 'ja.aliexpress.com',
  'ko.aliexpress.com', 'tr.aliexpress.com', 'ar.aliexpress.com', 'he.aliexpress.com'
]);

function sanitizeAliExpressUrl(rawTarget) {
  try {
    const u = new URL(rawTarget);
    if (!/(\.|^)aliexpress\.(com|us|ru)$/i.test(u.hostname)) return null;
    if (u.pathname.includes('/error/404') || u.pathname.includes('/s/error/')) return null;
    for (const param of ADMITAD_TRACKING_PARAMS) {
      u.searchParams.delete(param);
    }
    if (u.pathname === '/' && u.search === '' && REGIONAL_ALI_ROOT_HOSTS.has(u.hostname.toLowerCase())) {
      return 'https://www.aliexpress.com/';
    }
    return u.toString();
  } catch {
    return null;
  }
}

/**
 * Sigue redirecciones de Admitad/afiliado hasta la landing real de AliExpress y limpia params ajenos.
 * Extrae `dl_target_url` de `s.click.aliexpress.com/deep_link.htm` antes de que AliExpress devuelva 404 anti-bot a SSR.
 */
export async function resolveCleanAliExpressLandingUrl(rawUrl, fetchImpl = fetch) {
  let current = String(rawUrl || '').trim();
  if (!/^https?:\/\//i.test(current)) return null;
  try {
    for (let hop = 0; hop < 4; hop++) {
      const res = await fetchImpl(current, {
        redirect: 'manual',
        headers: { 'user-agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(8000)
      });
      if (!res) return null;

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers?.get?.('location');
        if (!loc) return null;
        const nextUrl = new URL(loc, current);
        const dlTarget = nextUrl.searchParams.get('dl_target_url');
        if (dlTarget) {
          return sanitizeAliExpressUrl(dlTarget);
        }
        if (/(\.|^)aliexpress\.(com|us|ru)$/i.test(nextUrl.hostname) && !nextUrl.hostname.startsWith('s.click.')) {
          return sanitizeAliExpressUrl(nextUrl.toString());
        }
        current = nextUrl.toString();
        continue;
      }

      if (!res.ok || res.status >= 400 || !res.url) return null;
      return sanitizeAliExpressUrl(res.url);
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Resuelve destinos reales y firma enlaces directos de AliExpress Portals para campañas sin código.
 */
export async function enrichCampaignsWithPortalsLinks(
  campaigns,
  {
    appKey,
    appSecret,
    trackingId = 'default',
    fetchImpl = fetch,
    generateLinkImpl = generateAliExpressTrackingLink,
    concurrency = 4
  } = {}
) {
  const list = Array.isArray(campaigns) ? campaigns.filter((c) => c?.couponScope === 'campaign') : [];
  if (list.length === 0) return [];

  const nonAli = [];
  const aliCandidates = [];
  for (const c of list) {
    if (c.store === 'aliexpress') {
      aliCandidates.push(c);
    } else if (c.sourceUrl) {
      nonAli.push(c);
    }
  }

  const resolvedAli = new Array(aliCandidates.length);
  let cursor = 0;
  const workerCount = Math.max(1, Math.min(concurrency, aliCandidates.length || 1));

  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (cursor < aliCandidates.length) {
        const idx = cursor++;
        const c = aliCandidates[idx];
        const cleanUrl = await resolveCleanAliExpressLandingUrl(c.sourceUrl, fetchImpl);
        if (!cleanUrl) {
          resolvedAli[idx] = null;
          continue;
        }
        resolvedAli[idx] = { coupon: c, cleanUrl };
      }
    })
  );

  const deduped = [];
  const seenKeys = new Set();
  for (const item of resolvedAli) {
    if (!item) continue;
    const { coupon, cleanUrl } = item;
    const countriesKey = [...(coupon.countries || ['global'])].sort().join(',');
    const key = `${coupon.store}:${cleanUrl}:${countriesKey}:${coupon.channel || 'both'}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    deduped.push({ coupon, cleanUrl });
  }

  const enrichedAli = [];
  for (const { coupon, cleanUrl } of deduped) {
    let portalsLink = '';
    if (appKey && appSecret) {
      try {
        portalsLink = await generateLinkImpl({ targetUrl: cleanUrl, appKey, appSecret, trackingId });
      } catch {
        portalsLink = '';
      }
    }
    // Solo se publica con enlace firmado de Portals; generateAliExpressTrackingLink devuelve la URL original si falla.
    const isSigned = typeof portalsLink === 'string' && /^https:\/\/s\.click\.aliexpress\.com\//i.test(portalsLink);
    if (!isSigned) continue;

    enrichedAli.push({
      ...coupon,
      sourceUrl: cleanUrl,
      affiliateUrl: portalsLink,
      sourceOrigin: 'aliexpress_portal'
    });
  }

  return [...enrichedAli, ...nonAli];
}

function sanitizeCampaignTitle(raw) {
  let t = String(raw || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return '';
  t = t
    .replace(/\s*[-–—]\s*p[aá]gina\s+de\s+destino\s+para\s+promocionar(?:\s+(?:app|pc|web))?/gi, '')
    .replace(/\s*[-–—]\s*toujours\s+allum[eé]/gi, '')
    .replace(/\s+landing\s+page\b/gi, '')
    .replace(/\s*\b(pc|app)\s+landing\b/gi, '')
    .replace(/\s+s[oó]lo\s+disponible\s+en\s+la\s+app\s+de\s+aliexpress\.?/gi, '')
    .replace(/\s*\b1\.\s*/g, ' ')
    .replace(/;\s*2\..*$/i, '')
    .replace(/\s+\b(?:PC|APP|WEB)\b$/i, '')
    .replace(/^[¡!]+|[!]+$/g, '')
    .replace(/\s*[-–—:|]+\s*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  // Convertir títulos completamente en MAYÚSCULAS (ej. "US WAREHOUSE PRODUCTS") a formato legible.
  const letters = t.replace(/[^A-Za-zÀ-ÿ]/g, '');
  if (letters.length >= 6 && letters === letters.toUpperCase()) {
    t = t.toLowerCase().replace(/(^|\s|[|/&-])([a-zà-ÿ])/g, (_, sep, ch) => sep + ch.toUpperCase())
      .replace(/\b(Us|Uk|Eu|Br|Es|Mx|Vip|App)\b/g, (m) => m.toUpperCase());
  }
  return t;
}

function sanitizeCampaignNotes(raw) {
  let n = String(raw || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!n) return '';
  n = n
    .replace(/^<[A-Z]{2,3}>\s*/g, '')
    .replace(/MAIS DETALHES NO LINK:\s*https?:\/\/\S+/gi, '')
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/\b(promo(?:tion|syon)?\s*(?:code|kodu)\s*(?:is\s*)?(?:not\s+required|gerekmez))\b\.?/gi, '')
    .replace(/\bcanpeon\s+europeo\s+de\s+vendas\b.*/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s\-–—:|.]+|[\s\-–—:|]+$/g, '')
    .trim();
  return n.length > 160 ? `${n.slice(0, 157).trim()}...` : n;
}

export function normalizeAdmitad(item) {
  // Mapeo estándar de objeto cupón devuelto por API /coupons/ de Admitad
  const validFrom = safeIsoDate(item.date_start, new Date().toISOString());

  const campaignName = String(item.campaign?.name || item.advcampaign_name || '');
  const store = campaignName.toLowerCase().includes('temu') ? 'temu' : 'aliexpress';

  const rawCode = String(item.promocode || '').trim();
  const isNoCodePlaceholder = /^(not[\s_]?required|не\s*нужен)$/i.test(rawCode);
  const isCartCode = item.species !== 'action' && !isNoCodePlaceholder && /^[A-Za-z0-9_-]{4,20}$/.test(rawCode);
  const couponScope = isCartCode ? 'cart' : 'campaign';

  let countries = resolveAdmitadCountries(item);
  let { currency, discountType, discountValue, minSpend } = parseAdmitadOfferTerms(item.name || item.title, item);

  const cleanName = String(item.name || item.title || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  const desc = String(item.description || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  const haystack = `${cleanName} ${desc} ${rawCode}`.toLowerCase();

  let validUntil = safeIsoDate(item.date_end, '');
  let code = rawCode;

  if (couponScope === 'campaign') {
    if (/^home\s*page\s*\(smart\s*links\)$/i.test(cleanName)) {
      validUntil = '';
    } else if (!validUntil) {
      validUntil = new Date(Date.now() + CAMPAIGN_TTL_MS).toISOString();
    }
    code = 'NO-CODE';

    if (countries.length === 1 && countries[0] === 'global') {
      if (/do brasil|vendedores locais/i.test(cleanName)) {
        countries = ['br'];
      } else if (/indirimler|süper indirim/i.test(cleanName)) {
        countries = ['tr'];
      } else if (/artículos por|sólo disponible en la app|solo disponible en la app/i.test(cleanName)) {
        countries = ['es'];
      } else if (/[а-яё]{4,}/i.test(cleanName)) {
        countries = ['ru', 'kz', 'by'];
      }
    }

    // Evitar que campañas en español/EUR (ej. 5,99€ o Trendyol Europa) se muestren en US.
    if (countries.includes('us') && countries.includes('es') && (/€|\bEUR\b|art[ií]culos\s+por|super\s+ofertas|para\s+promocionar|campe[oó]n\s+europeo|canpeon\s+europeo/i.test(`${cleanName} ${desc}`))) {
      countries = countries.filter((c) => c !== 'us');
    }

    // En campañas, solo aceptar % cuando viene explícitamente con '%' (evita parsear "5,99€" como 5%).
    const rawDiscStr = String(item.discount_value ?? item.discount ?? '');
    const explicitPctMatch = rawDiscStr.match(/(\d+(?:\.\d+)?)\s*%/) || cleanName.match(/(\d+(?:\.\d+)?)\s*%/);
    if (explicitPctMatch) {
      discountType = 'percent';
      discountValue = Number(explicitPctMatch[1]);
    } else {
      discountType = 'percent';
      discountValue = 1;
    }
  }

  const isNew = item.customer_type === 'new' ||
    /\b(new user|nuevo usuario|nuevos usuarios|primera compra|first order|newus|hukd)\b/.test(haystack);

  let channel = 'both';
  if (couponScope === 'campaign') {
    if (/\b(app only|solo app|sólo disponible en la app|en la app|app landing|\bapp\b)\b/i.test(haystack)) {
      channel = 'app';
    } else if (/\b(pc landing|\bpc\b)\b/i.test(haystack)) {
      channel = 'web';
    }
  } else if (/\b(app only|solo app|en la aplicación|sólo disponible en la app)\b/.test(haystack)) {
    channel = 'app';
  }

  const rawAdmitadLink = item.goto_link || item.gotolink || item.promolink || '';
  const sourceUrl = /^https?:\/\//i.test(rawAdmitadLink) ? rawAdmitadLink : 'https://www.admitad.com';
  const affiliateUrl = store === 'aliexpress'
    ? (AFFILIATE_CONFIG.aliexpressBaseTrackingUrl || rawAdmitadLink)
    : (AFFILIATE_CONFIG.temuBaseTrackingUrl || rawAdmitadLink);

  const prefix = store === 'temu' ? 'temu' : 'ali';
  const id = `${prefix}-${(isCartCode ? rawCode : 'campaign').toLowerCase()}-${item.id || rawCode || 'item'}`;

  const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : currency === 'JPY' ? '¥' : `${currency} `;
  const titleDiscount = discountType === 'percent' ? `${discountValue}%` : `${symbol}${discountValue}`;
  const cleanCampTitle = couponScope === 'campaign' ? sanitizeCampaignTitle(cleanName) : '';
  const cleanCampNotes = couponScope === 'campaign' ? sanitizeCampaignNotes(desc) : desc;
  const defaultTitleEs = couponScope === 'campaign'
    ? (cleanCampTitle || 'Campaña Oficial AliExpress')
    : minSpend > 0
      ? `Descuento de ${titleDiscount} en compras desde ${symbol}${minSpend}`
      : (stripPromoCodeFromText(cleanName, rawCode) || 'Cupón Oficial Verificado');
  const defaultTitleEn = couponScope === 'campaign'
    ? (sanitizeCampaignTitle(item.name_en || '') || cleanCampTitle || 'Official AliExpress Campaign')
    : minSpend > 0
      ? `${titleDiscount} off orders over ${symbol}${minSpend}`
      : (stripPromoCodeFromText(item.name_en || cleanName, rawCode) || 'Verified Official Coupon');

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
    channel,
    sourceUrl,
    lastVerifiedAt: new Date().toISOString(),
    affiliateUrl,
    category: null,
    title: {
      es: defaultTitleEs,
      en: defaultTitleEn
    },
    notes: cleanCampNotes ? { es: cleanCampNotes, en: cleanCampNotes } : undefined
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

  if (source === 'admitad') {
    // Descarta duplicados exactos (mismo store/código/países) y el duplicado 'global' cuando existe versión con exclusiones.
    const restrictedCodes = new Set(
      valid
        .filter((c) => c.couponScope === 'cart' && c.code && !c.countries?.includes('global'))
        .map((c) => `${c.store}:${c.code.toUpperCase()}`)
    );
    const seen = new Set();
    const seenCampaigns = new Map();
    const deduped = [];
    for (const c of valid) {
      if (c.couponScope === 'campaign') {
        const titleKey = String(c.title?.es || c.title?.en || '').toLowerCase().replace(/[^a-z0-9à-ÿа-яё]+/gi, ' ').trim().slice(0, 40);
        const countriesKey = [...(c.countries || [])].sort().join(',');
        const campKey = `${c.store}:${countriesKey}:${titleKey}`;
        const prevIdx = seenCampaigns.get(campKey);
        if (prevIdx === undefined) {
          seenCampaigns.set(campKey, deduped.length);
          deduped.push(c);
        } else {
          const prev = deduped[prevIdx];
          const currScore = (c.channel === 'both' ? 100 : 0) + Number(c.discountValue || 0);
          const prevScore = (prev.channel === 'both' ? 100 : 0) + Number(prev.discountValue || 0);
          if (currScore > prevScore) deduped[prevIdx] = c;
        }
        continue;
      }
      if (c.couponScope !== 'cart' || !c.code) {
        deduped.push(c);
        continue;
      }
      const codeKey = `${c.store}:${c.code.toUpperCase()}`;
      if (c.countries?.includes('global') && restrictedCodes.has(codeKey)) continue;
      const exactKey = `${codeKey}:${[...(c.countries || [])].sort().join(',')}`;
      if (seen.has(exactKey)) continue;
      seen.add(exactKey);
      deduped.push(c);
    }
    return { valid: deduped, invalid };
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
