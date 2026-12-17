const COUPON_I18N = {
  en: {
    req: {
      country: (list) => `Account & shipping in: ${list}`,
      globalCountry: 'Valid in all supported countries (Global)',
      userType: {
        all: 'Valid for all users',
        new: 'New accounts only (first order)',
        existing: 'Existing customers only'
      },
      minSpend: (v) => `Minimum ${v} on items (excl. shipping & tax)`,
      noMin: 'No minimum spend',
      channel: { app: 'App only', web: 'Website only', both: 'App & website' },
      validUntil: (d) => `Valid until ${d}`,
      maxDiscount: (v) => `Max discount ${v}`,
      once: 'One code per order',
      verified: (d) => `Verified on ${d}`,
      verifiedAutoSync: (d) => `Auto-synced on ${d}`,
      off: 'off',
      titleWithMin: (disc, min, code) => `${disc} off orders over ${min}${code ? ` — Code ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} off${code ? ` — Code ${code}` : ''}`
    },
    card: {
      expired: 'Expired',
      evergreen: 'Evergreen Voucher',
      thruDate: (d) => `Thru ${d}`,
      expiresInDays: (n) => `Expires in ${n} days`,
      expiresTomorrow: 'Expires tomorrow',
      expiresTodayHours: (h) => `Expires today (${h}h)`,
      expiresToday: 'Expires today',
      newAccountsBanner: '🌟 New Accounts Only (First Order)',
      newUserTag: 'New User',
      allShoppersBanner: '👥 Valid for All Shoppers',
      allAccountsTag: 'All Accounts',
      welcomeTag: 'Welcome',
      universalTag: 'Universal',
      modalNewTitle: '⚠️ NOTICE: Exclusive for New Accounts',
      modalNewBody:
        'This coupon is strictly restricted to your first order. If you previously made a purchase on this account, the store checkout will reject it.',
      modalAllTitle: '✓ Universal Coupon (New & Existing Accounts)',
      modalAllBody: 'You can apply this coupon at checkout whether you are a new or returning customer.'
    },
    section: {
      sectionHeading: 'Verified & Welcome Coupons',
      activeLabel: 'active',
      filterAccountLabel: 'Filter by account type:',
      filterAll: 'All',
      filterRegular: '👥 All Shoppers',
      filterNew: '🌟 New Users Only',
      jumpToCouponsBtn: (n) => `View ${n} active coupons ↓`,
      searchDealsPlaceholder: 'Search products (GameSir, Aula F75, UGREEN, mouse, keyboards...) or coupons'
    }
  },
  es: {
    req: {
      country: (list) => `Cuenta y envío en: ${list}`,
      globalCountry: 'Válido para todos los países admitidos (Global)',
      userType: {
        all: 'Válido para todos los usuarios',
        new: 'Solo cuentas nuevas (primera compra)',
        existing: 'Solo cuentas con compras previas'
      },
      minSpend: (v) => `Compra mínima ${v} en productos (sin envío ni impuestos)`,
      noMin: 'Sin compra mínima',
      channel: { app: 'Solo en la app', web: 'Solo en la web', both: 'App y web' },
      validUntil: (d) => `Válido hasta ${d}`,
      maxDiscount: (v) => `Descuento máximo ${v}`,
      once: 'Un código por pedido',
      verified: (d) => `Verificado el ${d}`,
      verifiedAutoSync: (d) => `Sincronizado auto. el ${d}`,
      off: 'de descuento',
      titleWithMin: (disc, min, code) => `Descuento de ${disc} en compras desde ${min}${code ? ` — Código ${code}` : ''}`,
      titleNoMin: (disc, code) => `Descuento de ${disc}${code ? ` — Código ${code}` : ''}`
    },
    card: {
      expired: 'Expirado',
      evergreen: 'Cupón Permanente',
      thruDate: (d) => `Hasta ${d}`,
      expiresInDays: (n) => `Expira en ${n} días`,
      expiresTomorrow: 'Expira mañana',
      expiresTodayHours: (h) => `Expira hoy (${h}h)`,
      expiresToday: 'Expira hoy',
      newAccountsBanner: '🌟 Solo Nuevos Usuarios (1ª Compra)',
      newUserTag: 'Cuenta Nueva',
      allShoppersBanner: '👥 Válido para Todos los Usuarios',
      allAccountsTag: 'Sin Restricción',
      welcomeTag: 'Bienvenida',
      universalTag: 'Universal',
      modalNewTitle: '⚠️ ATENCIÓN: Cupón Exclusivo para Cuentas Nuevas',
      modalNewBody:
        'Este código solo se aplica si es tu primera compra con la cuenta. Si ya has comprado antes, el sistema de la tienda lo rechazará como no elegible.',
      modalAllTitle: '✓ Cupón Universal (Cuentas Nuevas y Existentes)',
      modalAllBody: 'Puedes aplicar este cupón directamente en el carrito sin restricción de ser nuevo usuario.'
    },
    section: {
      sectionHeading: 'Cupones Verificados y de Bienvenida',
      activeLabel: 'activos',
      filterAccountLabel: 'Filtrar por tipo de cuenta:',
      filterAll: 'Todos',
      filterRegular: '👥 Para Todos',
      filterNew: '🌟 Nuevos Usuarios',
      jumpToCouponsBtn: (n) => `Ver ${n} cupones activos ↓`,
      searchDealsPlaceholder: 'Buscar productos (GameSir, Aula F75, UGREEN, mouse, teclados...) o cupones'
    }
  }
};

const CAMPAIGN_I18N = {
  en: {
    heading: 'Direct Campaigns & Promo Pages (No Code Needed)',
    subtitle: 'Click to open the official promo page directly — discount applies automatically.',
    activeLabel: 'active',
    noCodeBadge: 'No code required',
    ctaLabel: 'Open Campaign Offer',
    autoDiscountNote: 'Discount applied automatically on promo page',
    upToOff: (pct) => `Up to -${pct}%`,
    evergreenBadge: 'Ongoing offer',
    featuredBadge: 'Featured Event'
  },
  es: {
    heading: 'Campañas y Promociones Directas (Sin Código)',
    subtitle: 'Haz clic para ir directo a la página oficial de la oferta — el descuento se aplica solo.',
    activeLabel: 'activas',
    noCodeBadge: 'Sin código',
    ctaLabel: 'Ir a la Campaña',
    autoDiscountNote: 'Descuento aplicado automáticamente en la página',
    upToOff: (pct) => `Hasta -${pct}%`,
    evergreenBadge: 'Oferta activa',
    featuredBadge: 'Evento Destacado'
  }
};

export function registerExtraCouponLabels(extraCoupon, extraCampaign) {
  Object.assign(COUPON_I18N, extraCoupon || {});
  Object.assign(CAMPAIGN_I18N, extraCampaign || {});
}

if (typeof window === 'undefined') {
  const m = await import('./extraCouponLabels.js');
  registerExtraCouponLabels(m.EXTRA_COUPON_I18N, m.EXTRA_CAMPAIGN_I18N);
}

export function getCouponLabels(lang = 'en') {
  const base = COUPON_I18N[lang] || COUPON_I18N.en;
  return {
    ...base,
    campaigns: CAMPAIGN_I18N[lang] || CAMPAIGN_I18N.en
  };
}

export function stripPromoCodeFromText(text, code) {
  const raw = String(text || '').trim();
  const cleanCode = String(code || '').trim();
  if (!raw || !cleanCode || cleanCode === 'NO-CODE') return raw;
  const esc = cleanCode.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let cleaned = raw
    .replace(new RegExp(`\\s*[—–\\-|:]\\s*(?:c[oó]digo|code)\\s*:?\\s*${esc}\\b`, 'gi'), '')
    .replace(new RegExp(`\\(\\s*(?:c[oó]digo|code)?\\s*:?\\s*${esc}\\s*\\)`, 'gi'), '')
    .replace(new RegExp(`\\b(?:c[oó]digo|code)\\s*:?\\s*${esc}\\b`, 'gi'), '');
  if (cleanCode.length >= 4) {
    cleaned = cleaned.replace(new RegExp(`\\b${esc}\\b`, 'gi'), '');
  }
  return cleaned
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s—–\-:|]+|[\s—–\-:|]+$/g, '')
    .trim();
}

export function formatLocalizedCouponTitle(c, localeConfig, discountStr, minSpendStr) {
  const lang = localeConfig?.lang || 'en';
  if (c?.couponScope === 'campaign') {
    const campTitle = c?.title && typeof c.title === 'object'
      ? (c.title[lang] || c.title.en || c.title.es)
      : '';
    if (typeof campTitle === 'string' && campTitle.trim()) {
      return campTitle;
    }
  }
  if (c?.title && typeof c.title === 'object' && typeof c.title[lang] === 'string' && c.title[lang].trim()) {
    const sanitized = stripPromoCodeFromText(c.title[lang], c.code);
    if (sanitized) return sanitized;
  }
  const { req } = getCouponLabels(lang);
  const baseDiscount = c?.discountType === 'percent' ? `${c.discountValue}%` : discountStr;
  if (Number(c?.minSpend) > 0 && minSpendStr) {
    return req.titleWithMin(baseDiscount, minSpendStr, '');
  }
  return req.titleNoMin(baseDiscount, '');
}

