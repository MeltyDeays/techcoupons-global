/**
 * CALCULADORA DE CARRITO Y SUGERENCIA DE PRODUCTO RELLENO (R3)
 * -------------------------------------------------------------------------
 * Funciones puras para calcular el mejor cupón aplicable al monto del carrito,
 * el monto faltante para alcanzar el siguiente tramo de descuento (ej. SSUS14 -> SSUS26)
 * y 1–2 productos económicos del catálogo activo para completar el mínimo.
 */
import { resolveLocalizedProductTitle } from './manualCatalog.js';

export function parseNumericPrice(raw) {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }
  const str = String(raw || '').trim();
  if (!str) return null;
  // Normaliza separadores de miles ("1,299.00" o "1.299,00")
  const match = str.match(/[\d,.]+/);
  if (!match) return null;
  let token = match[0];
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(token)) {
    token = token.replace(/,/g, '');
  } else if (/^\d+,\d{1,2}$/.test(token)) {
    token = token.replace(',', '.');
  } else {
    token = token.replace(/,/g, '');
  }
  const num = Number(token);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function computeCouponDiscount(coupon, amount) {
  if (!coupon || coupon.couponScope === 'campaign') return 0;
  const val = Number(coupon.discountValue || 0);
  const minSpend = Number(coupon.minSpend || 0);
  if (!Number.isFinite(val) || val <= 0 || !Number.isFinite(amount) || amount < minSpend) {
    return 0;
  }
  if (coupon.discountType === 'percent') {
    const raw = (amount * val) / 100;
    const cap = Number(coupon.maxDiscount || 0);
    const capped = cap > 0 ? Math.min(raw, cap) : raw;
    return Number(Math.min(amount, capped).toFixed(2));
  }
  return Number(Math.min(amount, val).toFixed(2));
}

export function calculateCartSavings({ cartAmount, coupons = [], currencyCode = 'USD' } = {}) {
  const amount = Number(cartAmount);
  const validAmount = Number.isFinite(amount) && amount > 0 ? Number(amount.toFixed(2)) : 0;

  const cartCoupons = (Array.isArray(coupons) ? coupons : []).filter(
    (c) => c && c.couponScope !== 'campaign' && Number(c.discountValue) > 0
  );

  const upperCurr = String(currencyCode || '').toUpperCase();
  const sameCurrency = upperCurr
    ? cartCoupons.filter((c) => !c.currency || String(c.currency).toUpperCase() === upperCurr)
    : [];
  const pool = sameCurrency.length > 0 ? sameCurrency : cartCoupons;

  if (validAmount <= 0) {
    const lowestTier = [...pool].sort((a, b) => Number(a.minSpend || 0) - Number(b.minSpend || 0))[0] || null;
    return {
      valid: false,
      cartAmount: 0,
      bestCoupon: null,
      bestDiscount: 0,
      finalTotal: 0,
      nextTier: lowestTier,
      amountNeeded: lowestTier ? Number(lowestTier.minSpend || 0) : 0,
      additionalSavings: lowestTier ? computeCouponDiscount(lowestTier, Math.max(Number(lowestTier.minSpend || 0), 1)) : 0
    };
  }

  let bestCoupon = null;
  let bestDiscount = 0;

  for (const c of pool) {
    const d = computeCouponDiscount(c, validAmount);
    if (
      d > bestDiscount ||
      (d > 0 && d === bestDiscount && Number(c.minSpend || 0) < Number(bestCoupon?.minSpend || Infinity))
    ) {
      bestDiscount = d;
      bestCoupon = c;
    }
  }

  let nextTier = null;
  let nextTierSavings = 0;

  const higherCandidates = pool
    .filter((c) => Number(c.minSpend || 0) > validAmount)
    .map((c) => {
      const targetMin = Number(c.minSpend || 0);
      const potentialDiscount = computeCouponDiscount(c, targetMin);
      return {
        coupon: c,
        targetMin,
        gap: Number((targetMin - validAmount).toFixed(2)),
        potentialDiscount
      };
    })
    .filter((item) => item.potentialDiscount > bestDiscount)
    .sort((a, b) => a.gap - b.gap || b.potentialDiscount - a.potentialDiscount);

  if (higherCandidates.length > 0) {
    nextTier = higherCandidates[0].coupon;
    nextTierSavings = higherCandidates[0].potentialDiscount;
  }

  const amountNeeded = nextTier
    ? Number(Math.max(0, Number(nextTier.minSpend || 0) - validAmount).toFixed(2))
    : 0;
  const additionalSavings = nextTier
    ? Number(Math.max(0, nextTierSavings - bestDiscount).toFixed(2))
    : 0;

  return {
    valid: true,
    cartAmount: validAmount,
    bestCoupon,
    bestDiscount,
    finalTotal: Number(Math.max(0, validAmount - bestDiscount).toFixed(2)),
    nextTier,
    amountNeeded,
    additionalSavings
  };
}

export function pickFillerProducts({
  products = [],
  amountNeeded = 0,
  countryIso = 'us',
  lang = 'en',
  limit = 2
} = {}) {
  const iso = String(countryIso || 'us').toLowerCase();
  const maxItems = Math.max(1, Math.min(Number(limit) || 2, 4));
  const gap = Number(amountNeeded) > 0 ? Number(amountNeeded) : 0;

  const candidates = (Array.isArray(products) ? products : [])
    .filter((p) => {
      if (!p || typeof p !== 'object') return false;
      const countries = p.countries;
      if (Array.isArray(countries) && countries.length > 0) {
        const lower = countries.map((c) => String(c).toLowerCase());
        if (!lower.includes(iso) && !lower.includes('global')) return false;
      }
      return Boolean(p['Promotion Url'] || p.trackingUrl || p.tracking_url);
    })
    .map((p) => {
      const priceLabel = p['Discount Price'] || p.discount_price || p['Origin Price'] || p.origin_price || '';
      const numericPrice = parseNumericPrice(priceLabel);
      if (!numericPrice) return null;
      return {
        id: p.ProductId || p.id || p.product_id,
        title: resolveLocalizedProductTitle(p, lang) || p.title || p['Product Desc'] || 'Deal',
        price: numericPrice,
        priceLabel: String(priceLabel),
        originPriceLabel: String(p['Origin Price'] || p.origin_price || ''),
        discount: String(p.Discount || p.discount || ''),
        imageUrl: p['Image Url'] || p.imageUrl || p.image_url || '',
        trackingUrl: p['Promotion Url'] || p.trackingUrl || p.tracking_url || '',
        category: p.category || '',
        store: p.store || 'aliexpress'
      };
    })
    .filter(Boolean);

  if (!candidates.length) return [];

  if (gap > 0) {
    const sweetSpotMax = Math.max(gap * 2.5, gap + 15);
    const ideal = candidates
      .filter((item) => item.price >= gap && item.price <= sweetSpotMax)
      .sort((a, b) => (a.price - gap) - (b.price - gap));

    if (ideal.length >= maxItems) {
      return ideal.slice(0, maxItems);
    }

    const aboveGap = candidates
      .filter((item) => item.price >= gap && !ideal.some((i) => i.id === item.id))
      .sort((a, b) => a.price - b.price);

    const belowGap = candidates
      .filter((item) => item.price < gap)
      .sort((a, b) => b.price - a.price);

    return [...ideal, ...aboveGap, ...belowGap].slice(0, maxItems);
  }

  // Sin brecha faltante: productos económicos (<= $25 o menor precio)
  const budget = candidates
    .slice()
    .sort((a, b) => a.price - b.price);
  return budget.slice(0, maxItems);
}
