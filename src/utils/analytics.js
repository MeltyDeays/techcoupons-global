/**
 * ANALÍTICA CONFIGURABLE + TRACKING DE CLICS SALIENTES (R1)
 * -------------------------------------------------------------------------
 * Soporta GA4, Umami y Vercel Analytics mediante variables públicas VITE_*
 * sin exponer ningún secreto en el bundle del navegador.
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

let initialized = false;

export function getAnalyticsConfig() {
  const ga4Id = readPublicEnv('VITE_GA4_MEASUREMENT_ID');
  const umamiWebsiteId = readPublicEnv('VITE_UMAMI_WEBSITE_ID');
  const umamiScriptUrl = readPublicEnv('VITE_UMAMI_SCRIPT_URL') || 'https://cloud.umami.is/script.js';
  const vercelEnabled = readPublicEnv('VITE_VERCEL_ANALYTICS_ENABLED') === 'true';

  return {
    ga4Id,
    umamiWebsiteId,
    umamiScriptUrl,
    vercelEnabled,
    anyEnabled: Boolean(ga4Id || umamiWebsiteId || vercelEnabled)
  };
}

function appendScriptOnce(id, attrs) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const s = document.createElement('script');
  s.id = id;
  s.async = true;
  for (const [k, v] of Object.entries(attrs)) {
    if (v === true) s.setAttribute(k, '');
    else if (v !== false && v != null) s.setAttribute(k, String(v));
  }
  document.head.appendChild(s);
}

export function initAnalytics() {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return getAnalyticsConfig();
  }
  initialized = true;
  const cfg = getAnalyticsConfig();

  if (cfg.ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4Id, { send_page_view: false });
    appendScriptOnce('ct-ga4-script', {
      src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.ga4Id)}`
    });
  }

  if (cfg.umamiWebsiteId && /^https:\/\//.test(cfg.umamiScriptUrl)) {
    appendScriptOnce('ct-umami-script', {
      defer: true,
      src: cfg.umamiScriptUrl,
      'data-website-id': cfg.umamiWebsiteId
    });
  }

  if (cfg.vercelEnabled) {
    window.va = window.va || function va() {
      (window.vaq = window.vaq || []).push(arguments);
    };
    appendScriptOnce('ct-vercel-analytics-script', {
      defer: true,
      src: '/_vercel/insights/script.js'
    });
  }

  return cfg;
}

export function trackPageView(path, title = '') {
  if (typeof window === 'undefined') return;
  const cfg = getAnalyticsConfig();
  const pagePath = path || `${window.location.pathname}${window.location.search}`;

  try {
    if (cfg.ga4Id && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: pagePath,
        page_title: title || document.title
      });
    }
    if (cfg.umamiWebsiteId && window.umami && typeof window.umami.track === 'function') {
      window.umami.track();
    }
    if (cfg.vercelEnabled && typeof window.va === 'function') {
      window.va('pageview', { path: pagePath });
    }
  } catch {
    // Non-blocking analytics
  }
}

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || !name) return;
  const cfg = getAnalyticsConfig();

  try {
    if (cfg.ga4Id && typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
    if (cfg.umamiWebsiteId && window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, params);
    }
    if (cfg.vercelEnabled && typeof window.va === 'function') {
      window.va('event', { name, data: params });
    }
  } catch {
    // Non-blocking analytics
  }
}

export function buildOutboundClickPayload(input = {}) {
  return {
    locale: String(input.locale || 'en-us').toLowerCase().slice(0, 16),
    country: String(input.country || 'us').toLowerCase().slice(0, 8),
    store: String(input.store || 'aliexpress').toLowerCase().slice(0, 40),
    couponId: input.couponId ? String(input.couponId).slice(0, 120) : null,
    couponCode: input.couponCode ? String(input.couponCode).slice(0, 64) : null,
    productId: input.productId ? String(input.productId).slice(0, 120) : null,
    destinationUrl: String(input.destinationUrl || '').trim().slice(0, 2000),
    clickType: String(input.clickType || 'outbound').slice(0, 40),
    sourceSection: String(input.sourceSection || 'catalog').slice(0, 60),
    referrer: typeof document !== 'undefined' ? (document.referrer || '').slice(0, 500) : (input.referrer || null)
  };
}

export function trackOutboundClick(input = {}, deps = {}) {
  const payload = buildOutboundClickPayload(input);
  if (!/^https?:\/\//i.test(payload.destinationUrl)) {
    return false;
  }

  trackEvent('outbound_click', {
    store: payload.store,
    country: payload.country,
    locale: payload.locale,
    coupon_id: payload.couponId || undefined,
    product_id: payload.productId || undefined,
    click_type: payload.clickType,
    source_section: payload.sourceSection
  });

  if (typeof window === 'undefined' && !deps.fetchImpl && !deps.sendBeaconImpl) {
    return false;
  }

  try {
    const body = JSON.stringify(payload);
    const sendBeacon = deps.sendBeaconImpl || (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function'
      ? (url, data) => navigator.sendBeacon(url, data)
      : null);

    if (sendBeacon && typeof Blob !== 'undefined') {
      const blob = new Blob([body], { type: 'application/json' });
      if (sendBeacon('/api/track-click', blob)) {
        return true;
      }
    }

    const fetchFn = deps.fetchImpl || (typeof fetch === 'function' ? fetch : null);
    if (fetchFn) {
      fetchFn('/api/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true
      }).catch(() => {});
      return true;
    }
  } catch {
    // Non-blocking outbound click tracking
  }
  return false;
}
