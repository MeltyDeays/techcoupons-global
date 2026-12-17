import { AFFILIATE_CONFIG } from '../config/affiliateConfig.js';

export const BASE_DOMAIN = AFFILIATE_CONFIG.siteDomain;

export const CATEGORY_SLUGS = [
  'moda-ropa',
  'smart-home',
  'belleza-cuidado',
  'tech-gadgets',
  'accesorios-moviles',
  'perifericos-gaming',
  'herramientas-autos',
  'juguetes-hobbies',
  'deportes-outdoor',
  'mascotas',
  'bebes-oficina'
];

export const LANGUAGE_PACKS = {
  en: {
    navHome: 'All Deals',
    navTemu: 'Temu Codes',
    navAli: 'AliExpress Deals',
    navCategories: 'Categories',
    disclosure: 'Affiliate Disclosure: We earn a commission on qualifying purchases via verified partner links (Admitad / AliExpress Portals) at no extra cost to you.',
    heroBadge: 'VERIFIED PROMO CODES FOR ALL CATEGORIES',
    heroTitle: 'Official Promo Codes & Store Discounts for {country}',
    heroSubtitle: 'Verified checkout coupons for clothing, shoes, home & kitchen, beauty, tools, toys, pets, and electronics in {currency}.',
    btnGetCode: 'Reveal & Copy Code',
    btnCopied: 'Code Copied!',
    btnGoStore: 'Go to Official Store',
    minSpend: 'Min. spend',
    verifiedBadge: 'Verified: Nov 2026',
    expiresLabel: 'Valid thru Dec 2026',
    exclusiveTag: 'APP & WEB CODE',
    secretSearchTag: 'SECRET SEARCH KEY',
    modalTitle: 'Code Copied to Clipboard!',
    modalSteps: [
      'Your promo code has been copied automatically.',
      'Paste it in the Promo Code box at checkout before completing payment.',
      'Minimum order value applies in local currency ({currency}).'
    ],
    sidebarTitle: 'Partner Picks',
    sidebarSponsor: 'Sponsored Direct Offer',
    categories: {
      'moda-ropa': 'Clothing, Shoes & Fashion',
      'smart-home': 'Home, Kitchen & Decor',
      'belleza-cuidado': 'Beauty, Makeup & Care',
      'tech-gadgets': 'Tech, Computers & Electronics',
      'accesorios-moviles': 'Phones, Earbuds & Chargers',
      'perifericos-gaming': 'Gaming & Consoles',
      'herramientas-autos': 'Tools, Car & Moto',
      'juguetes-hobbies': 'Toys, Drones & Hobbies',
      'deportes-outdoor': 'Sports, Gym & Outdoors',
      'mascotas': 'Pets (Dogs & Cats)',
      'bebes-oficina': 'Baby, Kids & Stationery',
      'redes-wifi': 'Wi-Fi & Networking'
    },
    seoGuideTitle: 'Complete Guide: How to Stack Temu & AliExpress Coupons in {country} (2026)',
    seoSection1Title: '1. How to Apply Hidden Search Codes & Stack Cart Discounts',
    seoSection1Body: 'Shoppers in {country} can maximize hardware savings by combining store-wide promo codes with seller-specific vouchers. On Temu, typing secret trigger keywords like credit777, wincredit, or box777 directly into the app search bar unlocks localized coupon bundles worth up to 100 {currency}. On AliExpress, always combine Choice Day promo codes with automatic Spend & Save thresholds before finalizing checkout. Every code listed on this portal is manually audited for regional validity and SafeSearch compliance.',
    seoSection2Title: '2. Local Shipping Methods, Delivery Times & Free Shipping Thresholds in {country}',
    seoSection2Body: 'Orders shipped to {country} benefit from consolidated air freight and local last-mile couriers. Standard delivery takes 5 to 9 business days with real-time customs clearance included. Free standard shipping activates automatically once your cart reaches the regional minimum threshold in {currency}, while Express DHL/FedEx upgrades remain available for high-ticket peripherals and mini PCs.',
    tableHeaders: ['Store', 'Shipping Method', 'Estimated Delivery', 'Free Shipping Threshold'],
    faqs: [
      {
        q: 'Why does a Temu secret search code only work in the mobile app?',
        a: 'Campaigns such as credit777 and wincredit are tied to device telemetry in {country}. Enter the keyword in the main search bar within 24 hours of installing or opening the app to claim the bundle.'
      },
      {
        q: 'Can I combine AliExpress promo codes with seller coupons in {currency}?',
        a: 'Yes. AliExpress allows stacking one platform-wide promo code, one store coupon, and Coins discounts simultaneously on the same checkout screen.'
      },
      {
        q: 'Are customs duties included for orders delivered to {country}?',
        a: 'Most Choice and Direct items include pre-calculated VAT/import taxes at checkout so you do not pay surprise courier fees upon delivery.'
      },
      {
        q: 'How often are these hardware promo codes verified?',
        a: 'Our automated verification engine tests voucher limits every 6 hours across all 23 supported regions.'
      }
    ],
    legal: {
      privacyTitle: 'Privacy Policy & Cookie Compliance',
      privacyBody: 'We respect your privacy. This platform operates without invasive tracking scripts or forced redirects. Outbound affiliate links use standard rel="noopener noreferrer sponsored" attributes via official CPA networks (Admitad and AliExpress Portals).',
      termsTitle: 'Terms of Service & Coupon Usage',
      termsBody: 'All promotional codes, bundles, and discounts are subject to merchant availability and regional cart rules in {country}. We do not process payments directly.',
      aboutTitle: 'About Our Global Verification Platform',
      aboutBody: 'We are an independent hardware and consumer electronics deal aggregator indexing verified discounts across 23 international markets.',
      contactTitle: 'Contact & Partner Inquiries',
      contactBody: 'For CPA compliance inquiries, merchant partnerships, or broken code reports, reach our editorial engineering desk at compliance@tudominio.xyz.'
    }
  },
  es: {
    navHome: 'Todas las Ofertas',
    navTemu: 'Cupones Temu',
    navAli: 'Ofertas AliExpress',
    navCategories: 'Categorías',
    disclosure: 'Aviso de Afiliados: Obtenemos una comisión por compras elegibles mediante enlaces verificados (Admitad / AliExpress Portals) sin costo adicional para ti.',
    heroBadge: 'CUPONES VERIFICADOS PARA TODAS LAS CATEGORÍAS',
    heroTitle: 'Códigos Promocionales y Descuentos Oficiales para {country}',
    heroSubtitle: 'Cupones verificados para ropa, calzado, hogar, belleza, herramientas, juguetes, mascotas y tecnología en {currency}.',
    btnGetCode: 'Ver y Copiar Código',
    btnCopied: '¡Código Copiado!',
    btnGoStore: 'Ir a la Tienda Oficial',
    minSpend: 'Compra mín.',
    verifiedBadge: 'Verificado: Nov 2026',
    expiresLabel: 'Válido hasta Dic 2026',
    exclusiveTag: 'CÓDIGO WEB Y APP',
    secretSearchTag: 'CLAVE SECRETA EN BUSCADOR',
    modalTitle: '¡Código Copiado al Portapapeles!',
    modalSteps: [
      'El código promocional se copió automáticamente.',
      'Pégalo en la casilla de Código Promocional antes de pagar tu pedido.',
      'Aplica el monto mínimo indicado en tu moneda local ({currency}).'
    ],
    sidebarTitle: 'Ofertas Destacadas',
    sidebarSponsor: 'Oferta Patrocinada Directa',
    categories: {
      'moda-ropa': 'Ropa, Calzado y Moda',
      'smart-home': 'Hogar, Cocina y Muebles',
      'belleza-cuidado': 'Belleza, Maquillaje y Salud',
      'tech-gadgets': 'Tecnología y Computadoras',
      'accesorios-moviles': 'Celulares, Audífonos y Carga',
      'perifericos-gaming': 'Videojuegos y Consolas',
      'herramientas-autos': 'Herramientas, Autos y Motos',
      'juguetes-hobbies': 'Juguetes, Drones y Hobbies',
      'deportes-outdoor': 'Deportes, Gym y Aire Libre',
      'mascotas': 'Mascotas (Perros y Gatos)',
      'bebes-oficina': 'Bebés, Niños y Papelería',
      'redes-wifi': 'Wi-Fi y Redes'
    },
    seoGuideTitle: 'Guía Completa: Cómo Apilar Cupones de Temu y AliExpress en {country} (2026)',
    seoSection1Title: '1. Cómo Aplicar Códigos Ocultos de Búsqueda y Acumular Descuentos',
    seoSection1Body: 'Los compradores en {country} pueden maximizar su ahorro en hardware combinando códigos generales con cupones de vendedor. En Temu, escribir comandos secretos como credit777, wincredit o box777 directamente en el buscador de la aplicación desbloquea paquetes de cupones valorados en moneda local ({currency}). En AliExpress, combina siempre los códigos de Choice Day con los descuentos automáticos de "Gasta y Ahorra" antes de pagar. Además, si compras desde Latinoamérica o mediante casillero internacional en Miami (ES-US), puedes aprovechar precios en USD libres de recargos locales.',
    seoSection2Title: '2. Métodos de Envío Locales, Tiempos de Entrega y Uso de Casilleros en Miami',
    seoSection2Body: 'Los pedidos enviados a {country} cuentan con logística aérea consolidada y entrega de última milla certificada. El envío estándar demora entre 6 y 12 días hábiles. Si utilizas un casillero en Miami (freight forwarder en Florida con código postal 33166/33122) para consolidar periféricos gaming o routers de alto valor, selecciona la región ES-US o EN-US para obtener envío gratis dentro de EE. UU. en 4 a 6 días y reducir costos aduaneros.',
    tableHeaders: ['Tienda', 'Método de Envío', 'Tiempo Estimado', 'Umbral de Envío Gratis'],
    faqs: [
      {
        q: '¿Cómo funcionan los códigos secretos de búsqueda en Temu como credit777?',
        a: 'A diferencia de un cupón tradicional de carrito, debes escribir la palabra clave exacta en la barra superior de búsqueda de la app de Temu en {country} para abrir la ruleta o paquete de recompensas.'
      },
      {
        q: '¿Conviene enviar directo a {country} o usar casillero en Miami?',
        a: 'Para pedidos menores al umbral libre de impuestos de {country}, el envío directo de Temu y AliExpress Standard Shipping es más económico. Para compras mayores o hardware pesado, un casillero en Miami optimiza el flete por libra.'
      },
      {
        q: '¿Se pueden acumular cupones de AliExpress con monedas y cupones de tienda?',
        a: 'Sí. El sistema de pago permite aplicar simultáneamente un código promocional global, un cupón del vendedor y el descuento automático de Monedas en {currency}.'
      },
      {
        q: '¿Cada cuánto se actualizan estos códigos para {country}?',
        a: 'Nuestro equipo verifica el stock de usos de cada cupón diariamente para garantizar compatibilidad con las campañas vigentes de Admitad y AliExpress Portals.'
      }
    ],
    legal: {
      privacyTitle: 'Política de Privacidad y Protección de Datos',
      privacyBody: 'Operamos bajo estricto cumplimiento de privacidad sin scripts invasivos ni redirecciones forzadas. Los enlaces de salida utilizan atributos estándar rel="noopener noreferrer sponsored" hacia redes oficiales.',
      termsTitle: 'Términos de Servicio y Uso de Cupones',
      termsBody: 'Todos los códigos y promociones están sujetos a disponibilidad del comercio y reglas de carrito en {country}. No procesamos pagos ni datos bancarios.',
      aboutTitle: 'Sobre Nuestra Plataforma Global de Cupones',
      aboutBody: 'Somos un índice técnico especializado en hardware, periféricos y electrónica de consumo con cobertura verificada en 23 mercados internacionales.',
      contactTitle: 'Contacto y Soporte de Afiliación',
      contactBody: 'Para auditorías de redes CPA, alianzas comerciales o reporte de cupones expirados, escríbenos a compliance@tudominio.xyz.'
    }
  }
};

const IMPRESSUM_TITLES = {
  en: 'Impressum (Legal Notice)',
  es: 'Impressum (Aviso Legal)',
  de: 'Impressum',
  fr: 'Impressum (Mentions Légales)',
  pt: 'Impressum (Aviso Legal)',
  it: 'Impressum (Note Legali)',
  nl: 'Impressum (Colofon)',
  pl: 'Impressum (Nota prawna)',
  ru: 'Impressum (Правовая информация)',
  uk: 'Impressum (Правова інформація)',
  ja: 'Impressum（運営者情報・法的表記）',
  ko: 'Impressum (법적 고지)',
  zh: 'Impressum（法律声明）',
  ar: 'Impressum (الإشعار القانوني)',
  he: 'Impressum (הודעה משפטית)',
  tr: 'Impressum (Yasal Bildirim)',
  sv: 'Impressum (Juridisk information)',
  no: 'Impressum (Juridisk informasjon)',
  da: 'Impressum (Juridisk meddelelse)',
  fi: 'Impressum (Oikeudelliset tiedot)',
  el: 'Impressum (Νομική Σημείωση)',
  cs: 'Impressum (Právní údaje)',
  ro: 'Impressum (Mențiuni legale)',
  hu: 'Impressum (Impresszum)',
  th: 'Impressum (ข้อมูลทางกฎหมาย)',
  vi: 'Impressum (Thông báo pháp lý)',
  ms: 'Impressum (Notis Undang-undang)'
};

function normalizeLanguagePacks(packs, fullCategoriesByLang = null) {
  for (const [langKey, pack] of Object.entries(packs)) {
    if (fullCategoriesByLang?.[langKey]) {
      pack.categories = { ...fullCategoriesByLang[langKey] };
    }
    if (pack.disclosure) {
      pack.disclosure = pack.disclosure.replace(/Admitad \/ AliExpress Portals/g, 'Takeads / Admitad / AliExpress Portals');
    }
    if (pack.legal) {
      if (!pack.legal.impressumTitle) {
        pack.legal.impressumTitle = IMPRESSUM_TITLES[langKey] || 'Impressum';
      }
      if (pack.legal.aboutBody) {
        pack.legal.aboutBody = pack.legal.aboutBody.replace(/\b23\b/g, '66');
      }
      if (pack.legal.contactBody) {
        pack.legal.contactBody = pack.legal.contactBody.replace(
          /compliance@tudominio\.xyz|contacto@cuponestech\.tech/g,
          AFFILIATE_CONFIG.contactEmail
        );
      }
    }
  }
}

normalizeLanguagePacks(LANGUAGE_PACKS);

export function registerExtraLanguagePacks(fullCategoriesByLang, extraNationalPacks, extraCorePacks) {
  Object.assign(LANGUAGE_PACKS, extraCorePacks || {}, extraNationalPacks || {});
  normalizeLanguagePacks(LANGUAGE_PACKS, fullCategoriesByLang);
}

if (typeof window === 'undefined') {
  const [{ FULL_CATEGORIES_BY_LANG, EXTRA_NATIONAL_LANGUAGE_PACKS }, { EXTRA_CORE_LANGUAGE_PACKS }] = await Promise.all([
    import('./extraLanguagesPacks.js'),
    import('./extraDictionariesPacks.js')
  ]);
  registerExtraLanguagePacks(FULL_CATEGORIES_BY_LANG, EXTRA_NATIONAL_LANGUAGE_PACKS, EXTRA_CORE_LANGUAGE_PACKS);
}
