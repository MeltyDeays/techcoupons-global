/**
 * CONFIGURACIÓN CENTRAL DE MONETIZACIÓN Y ENLACES DE AFILIADO
 * -----------------------------------------------------------
 * Mantén este archivo con campos vacíos ("") mientras completas el registro
 * o durante la revisión inicial si aún no tienes tus deep-links de Admitad / AliExpress Portals.
 * Mientras estén vacíos, la plataforma funcionará en modo "Catálogo Editorial Limpio"
 * apuntando a las páginas oficiales sin IDs inventados.
 */
function readPublicEnv(key) {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    return String(import.meta.env[key]).trim();
  }
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return String(process.env[key]).trim();
  }
  return '';
}

export const AFFILIATE_CONFIG = {
  // 1. Dominio real obtenido con GitHub Student Developer Pack (ej. "https://cuponestech.tech")
  siteDomain: 'https://cuponestech.tech',

  // 2. Correo de contacto visible en páginas legales (/privacy, /impressum, /contact)
  contactEmail: 'contacto@cuponestech.tech',

  // 2b. Titular legal y datos de operador para Privacy Policy & Impressum
  legalOperator: {
    name: 'Evertz David López Torrez',
    platformName: 'CuponesTech',
    addressLine1: 'Del Barrio Padre Miguel 1C. Oeste, 2C. Sur',
    city: 'Juigalpa, Chontales',
    postalCode: '55000',
    country: 'Nicaragua',
    email: 'contacto@cuponestech.tech',
    phone: '+505 5843 8412',
    phoneHref: '+50558438412',
    website: 'https://cuponestech.tech',
    lastUpdated: '2026-12-08'
  },

  // 3. Red intermediaria CPA para Temu (ej. Admitad / Takeads / Impact)
  // Se lee automáticamente desde VITE_TEMU_BASE_TRACKING_URL en .env / Vercel (sin secretos en código)
  temuBaseTrackingUrl: readPublicEnv('VITE_TEMU_BASE_TRACKING_URL'),

  // 4. AliExpress Portals / Admitad AliExpress
  // Enlace oficial generado y firmado vía AliExpress Open Platform API (Tracking ID: default)
  aliexpressBaseTrackingUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN',

  // 5. Campaña Estacional Activa en Barra Lateral (reemplaza 11.11 fijo; configurable vía VITE_*)
  activeCampaignBanner: {
    active: true,
    store: 'aliexpress',
    targetUrl: readPublicEnv('VITE_ALIEXPRESS_CAMPAIGN_BANNER_URL') || 'https://s.click.aliexpress.com/e/_c3mBZjPN',
    imageUrl: readPublicEnv('VITE_ALIEXPRESS_CAMPAIGN_BANNER_IMG')
  },

  // 6. Banners laterales (<aside>) — Si active: false, se ocultan automáticamente
  sidebarBanners: {
    active: true,
    temuBannerUrl: readPublicEnv('VITE_TEMU_BANNER_URL'),
    aliexpressBannerUrl: readPublicEnv('VITE_ALIEXPRESS_CAMPAIGN_BANNER_URL') || 'https://s.click.aliexpress.com/e/_c3mBZjPN'
  }
};
