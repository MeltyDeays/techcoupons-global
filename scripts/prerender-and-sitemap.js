import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LOCALES,
  BASE_DOMAIN,
  DEFAULT_LOCALE,
  CATEGORY_SLUGS,
  buildStructuredData,
  buildRouteSeoMeta,
  formatLocalPrice,
  getCatalogDealsForMarket,
  resolveRouteSeoPolicy,
  getRouteSuffixForLocale
} from '../src/config/locales.js';
import { INDEXNOW_KEY } from '../src/utils/indexnow.js';
import { getCouponsForLocale, getCampaignsForLocale } from '../src/data/couponsGenerator.js';
import {
  getRouteSlugsForLang,
  getLocalizedCategoryPath,
  getSectionText,
  getLocalizedCountryName
} from '../src/data/multilingualSections.js';
import { resolveLocalizedProductTitle } from '../src/utils/manualCatalog.js';
import { getLegalDocument } from '../src/data/legalContent.js';
import { BASE_COMPARISONS } from '../src/data/comparisonsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getAllRouteDescriptors() {
  const routes = [
    { type: 'home', storeFilter: null },
    { type: 'temu', storeFilter: 'temu' },
    { type: 'aliexpress', storeFilter: 'aliexpress' },
    { type: 'dynamics', storeFilter: null },
    { type: 'guides', storeFilter: null },
    { type: 'privacy', storeFilter: null },
    { type: 'impressum', storeFilter: null },
    { type: 'terms', storeFilter: null },
    { type: 'about', storeFilter: null },
    { type: 'contact', storeFilter: null },
    { type: 'faq', storeFilter: null }
  ];

  CATEGORY_SLUGS.forEach((slug) => {
    routes.push({ type: 'category', storeFilter: null, slug });
    routes.push({ type: 'category', storeFilter: 'temu', slug });
    routes.push({ type: 'category', storeFilter: 'aliexpress', slug });
  });

  return routes;
}

function buildStaticBodyMarkup(localeConfig, route, coupons, options = {}) {
  const { dict } = localeConfig;
  const ui = getSectionText(localeConfig.lang);
  const displayCountry = getLocalizedCountryName(localeConfig, localeConfig.lang);
  const slugs = getRouteSlugsForLang(localeConfig.lang);
  const isCatalogRoute = ['home', 'temu', 'aliexpress', 'category'].includes(route.type);
  const faqMeta = buildRouteSeoMeta(localeConfig, { type: 'faq' });
  const faqHeading = faqMeta.title.replace(/\s*\|\s*CuponesTech$/, '');

  let heading = dict.heroTitle;
  let subtitle = dict.heroSubtitle;
  if (route.type === 'temu') heading = `Temu — ${dict.heroTitle}`;
  if (route.type === 'aliexpress') heading = `AliExpress — ${dict.heroTitle}`;
  if (route.type === 'dynamics') {
    heading = ui.dynamics.title(displayCountry);
    subtitle = ui.dynamics.subtitle;
  }
  if (route.type === 'guides') {
    const ex20 = formatLocalPrice(20, localeConfig);
    const ex15 = formatLocalPrice(15, localeConfig);
    const ex5 = formatLocalPrice(5, localeConfig);
    heading = ui.guides.title(displayCountry);
    subtitle = ui.guides.subtitle(ex20, ex15, ex5);
  }
  if (route.type === 'comparisons') {
    heading = `${ui.navComparisons || 'Comparisons'} — ${displayCountry} (${localeConfig.currencyCode})`;
    subtitle = localeConfig.lang === 'es'
      ? 'Comparativas de periféricos gaming y hardware bajo $50 USD con cupones aplicables hoy.'
      : 'Gaming & hardware comparisons under $50 USD stackable with active cart coupons.';
  }
  if (route.type === 'category') {
    const catName = dict.categories[route.slug] || route.slug;
    heading = `${catName} — ${displayCountry} (${localeConfig.currencyCode})`;
  }
  if (['privacy', 'impressum', 'terms', 'about', 'contact', 'faq'].includes(route.type)) {
    const structuredMetaDoc = getLegalDocument(route.type, localeConfig);
    const map = {
      privacy: structuredMetaDoc?.title || dict.legal.privacyTitle,
      impressum: structuredMetaDoc?.title || dict.legal.impressumTitle || 'Impressum',
      terms: structuredMetaDoc?.title || dict.legal.termsTitle,
      about: structuredMetaDoc?.title || dict.legal.aboutTitle,
      contact: structuredMetaDoc?.title || dict.legal.contactTitle,
      faq: faqHeading
    };
    heading = route.type === 'faq' ? map.faq : `${map[route.type]} — ${displayCountry}`;
    if (route.type === 'faq') {
      subtitle = faqMeta.description;
    } else if (structuredMetaDoc) {
      subtitle = structuredMetaDoc.subtitle;
    } else {
      const legalMeta = buildRouteSeoMeta(localeConfig, { type: route.type });
      subtitle = legalMeta.description;
    }
  }

  const couponCardsHtml = coupons
    .map(
      (c) => {
        const maskedCode = c.code && c.code.length > 4 ? `${c.code.slice(0, 4)}••••` : `${String(c.code || '').slice(0, 2)}•••`;
        return `
      <article class="coupon-static-card">
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.discountLabel)} — ${escapeHtml(dict.minSpend)}: <strong>${escapeHtml(c.minSpendLabel)}</strong></p>
        <ul>${c.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
        <p>${escapeHtml(ui.promoCodeLabel)} <code>${escapeHtml(maskedCode)}</code> (${escapeHtml(c.verifiedLabel)})</p>
        <a href="${escapeHtml(c.affiliateLink)}" rel="noopener sponsored">${escapeHtml(dict.btnGoStore)}</a>
      </article>`;
      }
    )
    .join('\n');

  const emptyCouponsHtml = `
      <div class="no-coupons-banner">
        <p>${escapeHtml(ui.noActiveCartCoupons)}</p>
        <p>${escapeHtml(ui.exploreProductDeals(displayCountry))}</p>
        <div class="no-coupons-actions">
          <a href="#catalogo-ofertas" class="btn-no-coupons-primary">${escapeHtml(ui.viewProductDealsBtn)}</a>
        </div>
      </div>`;

  let dealsBlock = '';
  if (isCatalogRoute && route.type !== 'temu' && route.storeFilter !== 'temu') {
    const staticDeals = getCatalogDealsForMarket(localeConfig, {
      categorySlug: route.type === 'category' ? route.slug : null,
      limit: 16,
      liveDeals: options?.liveDeals || null
    });
    if (staticDeals.length > 0) {
      const dealsCards = staticDeals
        .map((d) => {
          const localizedTitle = resolveLocalizedProductTitle(d, localeConfig.lang);
          const codeEndMs = d['Code End Time'] ? new Date(d['Code End Time']).getTime() : NaN;
          const activeCode = d['Code Name'] && (!codeEndMs || Number.isNaN(codeEndMs) || codeEndMs >= Date.now())
            ? d['Code Name']
            : '';
          return `
        <article class="deal-static-card">
          <img src="${escapeHtml(d['Image Url'])}" alt="${escapeHtml(localizedTitle)}" loading="lazy" />
          <h3>${escapeHtml(localizedTitle)}</h3>
          <p>${escapeHtml(d['Discount Price'] || '')}${d['Origin Price'] ? ` <s>${escapeHtml(d['Origin Price'])}</s>` : ''}${d.Discount ? ` (${escapeHtml(d.Discount)} OFF)` : ''}</p>
          <p class="deal-badge">${escapeHtml(localeConfig.lang === 'es' ? 'Oferta de producto, sin código' : 'Product deal, no code required')}</p>
          <a href="${escapeHtml(d['Promotion Url'] || 'https://s.click.aliexpress.com/e/_c3mBZjPN')}" rel="noopener sponsored">${escapeHtml(dict.btnGoStore)}</a>
        </article>`;
        })
        .join('\n');
      dealsBlock = `
        <section class="catalog-deals-list">
          <h2>${escapeHtml(heading)}</h2>
          ${dealsCards}
        </section>`;
    }
  }

  const faqsHtml = (dict.faqs || [])
    .map(
      (f) => `
      <div class="faq-item">
        <h4>${escapeHtml(f.q)}</h4>
        <p>${escapeHtml(f.a)}</p>
      </div>`
    )
    .join('\n');

  const guideBlock = `
        <section class="coupon-stacking-guide">
          <h2>${escapeHtml(dict.seoGuideTitle)}</h2>
          <h3>${escapeHtml(dict.seoSection1Title)}</h3>
          <p>${escapeHtml(dict.seoSection1Body)}</p>
          <h3>${escapeHtml(dict.seoSection2Title)}</h3>
          <p>${escapeHtml(dict.seoSection2Body)}</p>
        </section>`;

  const faqBlock = `
        <section class="country-faq">
          <h2>${escapeHtml(faqHeading)}</h2>
          <div class="faqs">
            ${faqsHtml}
          </div>
        </section>`;

  let sectionContent = '';
  if (isCatalogRoute) {
    sectionContent = `${dealsBlock}\n${guideBlock}\n${faqBlock}`;
  } else if (route.type === 'dynamics') {
    const dynCards = (ui.dynamics.items || [])
      .map(
        (item) => `
        <article class="dynamic-static-card">
          <span>${escapeHtml(item.store)} — ${escapeHtml(item.badge)}</span>
          <h2>${escapeHtml(item.title)}</h2>
          <p>${escapeHtml(item.howItWorks)}</p>
          <p>${escapeHtml(ui.dynamics.typeInSearch)} <code>${escapeHtml(item.code)}</code></p>
        </article>`
      )
      .join('\n');
    sectionContent = `
        <section class="dynamics-list">
          ${dynCards}
        </section>
        ${faqBlock}`;
  } else if (route.type === 'guides') {
    const ex20 = formatLocalPrice(20, localeConfig);
    const ex15 = formatLocalPrice(15, localeConfig);
    const ex5 = formatLocalPrice(5, localeConfig);
    const g = ui.guides;
    const stepsHtml = g.steps(ex20, ex15, ex5)
      .map(
        (s) => `
          <div class="guide-step">
            <span>${escapeHtml(s.step)}</span>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.desc)}</p>
          </div>`
      )
      .join('\n');
    const bulletsHtml = (g.g2Bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join('\n');
    sectionContent = `
        <section class="guides-articles">
          <article class="guide-article">
            <h2>${escapeHtml(g.g1Title)}</h2>
            <p>${escapeHtml(g.g1Sub)}</p>
            <p>${escapeHtml(g.g1Desc(localeConfig.currencyCode))}</p>
            ${stepsHtml}
          </article>
          <article class="guide-article">
            <h2>${escapeHtml(g.g2Title)}</h2>
            <p>${escapeHtml(g.g2Sub(displayCountry))}</p>
            <p>${escapeHtml(g.g2Desc)}</p>
            <ul>${bulletsHtml}</ul>
          </article>
          <article class="guide-article">
            <h2>${escapeHtml(g.g3Title)}</h2>
            <p>${escapeHtml(g.g3Sub)}</p>
            <p>${escapeHtml(g.g3Desc(displayCountry))}</p>
          </article>
        </section>
        ${guideBlock}
        ${faqBlock}`;
  } else if (route.type === 'comparisons') {
    const isEs = localeConfig.lang === 'es';
    const compCardsHtml = BASE_COMPARISONS.map((c) => `
        <article class="comparison-card">
          <h2>${escapeHtml(isEs ? c.titleEs : c.titleEn)}</h2>
          <p>${escapeHtml(isEs ? c.summaryEs : c.summaryEn)}</p>
          <ul>${c.picks.map((p) => `<li><strong>${escapeHtml(p.model)}</strong> (${escapeHtml(p.priceRange)}) — ${escapeHtml(isEs ? p.bestForEs : p.bestForEn)}</li>`).join('')}</ul>
        </article>`).join('\n');
    sectionContent = `<section class="comparisons-list">${compCardsHtml}</section>\n${faqBlock}`;
  } else if (route.type === 'faq') {
    sectionContent = `${faqBlock}\n${guideBlock}`;
  } else if (['privacy', 'impressum', 'terms', 'about', 'contact'].includes(route.type)) {
    const structuredDoc = getLegalDocument(route.type, localeConfig);
    if (structuredDoc) {
      const sectionsHtml = structuredDoc.sections
        .map((sec) => {
          const parasHtml = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('\n          ');
          const bulletsHtml = sec.bullets?.length
            ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            : '';
          return `
        <section class="legal-section">
          <h2>${escapeHtml(sec.heading)}</h2>
          ${parasHtml}
          ${bulletsHtml}
        </section>`;
        })
        .join('\n');
      sectionContent = `
        <article class="legal-content">
          <p class="legal-updated">${escapeHtml(structuredDoc.subtitle)}</p>
          <p><strong>${escapeHtml(structuredDoc.uiLabels.updated)} ${escapeHtml(structuredDoc.lastUpdated)}</strong></p>
          <div class="legal-operator">
            <h2>${escapeHtml(structuredDoc.operatorCardTitle)}</h2>
            <p><strong>${escapeHtml(structuredDoc.operator.name)}</strong> — ${escapeHtml(structuredDoc.operator.platformName)}</p>
            <p>${escapeHtml(structuredDoc.operator.fullAddress)}</p>
            <p>${escapeHtml(structuredDoc.uiLabels.email)} <a href="mailto:${escapeHtml(structuredDoc.operator.email)}">${escapeHtml(structuredDoc.operator.email)}</a> | ${escapeHtml(structuredDoc.uiLabels.phone)} <a href="tel:${escapeHtml(structuredDoc.operator.phoneHref)}">${escapeHtml(structuredDoc.operator.phone)}</a></p>
          </div>
          ${sectionsHtml}
          <div class="legal-meta">
            <p><strong>${escapeHtml(ui.regionLabel)}</strong> ${escapeHtml(displayCountry)} (${escapeHtml(localeConfig.code.toUpperCase())})</p>
            <p><strong>${escapeHtml(ui.currencyLabel)}</strong> ${escapeHtml(localeConfig.currencyCode)} (${escapeHtml(localeConfig.currency)})</p>
            <p><strong>${escapeHtml(ui.cpaComplianceLabel)}</strong> ${escapeHtml(ui.cpaComplianceText)}</p>
            <p>${escapeHtml(dict.disclosure)}</p>
          </div>
        </article>
        ${faqBlock}`;
    } else {
      const bodyMap = {
        terms: dict.legal?.termsBody,
        about: dict.legal?.aboutBody,
        contact: dict.legal?.contactBody
      };
      sectionContent = `
        <article class="legal-content">
          <p>${escapeHtml(bodyMap[route.type] || '')}</p>
          <div class="legal-meta">
            <p><strong>${escapeHtml(ui.regionLabel)}</strong> ${escapeHtml(displayCountry)} (${escapeHtml(localeConfig.code.toUpperCase())})</p>
            <p><strong>${escapeHtml(ui.currencyLabel)}</strong> ${escapeHtml(localeConfig.currencyCode)} (${escapeHtml(localeConfig.currency)})</p>
            <p><strong>${escapeHtml(ui.cpaComplianceLabel)}</strong> ${escapeHtml(ui.cpaComplianceText)}</p>
            <p>${escapeHtml(dict.disclosure)}</p>
          </div>
        </article>
        ${faqBlock}`;
    }
  }

  const categoriesNavHtml = CATEGORY_SLUGS.map((catSlug) => {
    const effectiveStore = route.storeFilter === 'temu' ? 'temu' : 'all';
    const catPath = getLocalizedCategoryPath(localeConfig, effectiveStore, catSlug);
    const catLabel = dict.categories?.[catSlug] || catSlug;
    return `<a href="${escapeHtml(catPath)}">${escapeHtml(catLabel)}</a>`;
  }).join(' |\n          ');

  const hasTemuInCountry = (localeConfig.stores || ['temu', 'aliexpress']).includes('temu');

  const regionsLinksHtml = LOCALES.map(
    (loc) => `<a href="/${loc.code}">${escapeHtml(getLocalizedCountryName(loc, localeConfig.lang))} (${loc.currencyCode})</a>`
  ).join(' |\n          ');

  return `
    <div class="ssg-prerendered-shell" dir="${localeConfig.rtl ? 'rtl' : 'ltr'}">
      <header>
        <nav>
          <a href="/${localeConfig.code}">${escapeHtml(ui.navAll)}</a> |
          ${hasTemuInCountry ? `<a href="/${localeConfig.code}/temu">${escapeHtml(ui.navTemu)}</a> |\n          ` : ''}<a href="/${localeConfig.code}/${slugs.dynamics}">${escapeHtml(ui.navDynamics)}</a> |
          <a href="/${localeConfig.code}/${slugs.guides}">${escapeHtml(ui.navGuides)}</a> |
          <a href="/${localeConfig.code}/${slugs.comparisons || 'comparisons'}">${escapeHtml(ui.navComparisons || 'Comparisons')}</a>
        </nav>
        <nav class="categories-nav">
          ${categoriesNavHtml}
        </nav>
      </header>
      <main>
        <h1>${escapeHtml(heading)}</h1>
        <p>${escapeHtml(subtitle)}</p>
        ${isCatalogRoute ? `<section class="coupons-list">\n          ${couponCardsHtml || emptyCouponsHtml}\n        </section>` : ''}
        ${sectionContent}
        <section class="regions-directory">
          <h2>${escapeHtml(ui.regionsCountLabel ? ui.regionsCountLabel(LOCALES.length) : `${LOCALES.length} regions`)}</h2>
          <nav>
            ${regionsLinksHtml}
          </nav>
        </section>
      </main>
      <footer>
        <p>${escapeHtml(dict.disclosure)}</p>
        <a href="/${localeConfig.code}/${slugs.faq || 'faq'}">${escapeHtml(ui.navFaq || 'FAQ')}</a> |
        <a href="/${localeConfig.code}/${slugs.privacy}">${escapeHtml(dict.legal.privacyTitle)}</a> |
        <a href="/${localeConfig.code}/${slugs.impressum || 'impressum'}">${escapeHtml(dict.legal.impressumTitle || 'Impressum')}</a> |
        <a href="/${localeConfig.code}/${slugs.terms}">${escapeHtml(dict.legal.termsTitle)}</a> |
        <a href="/${localeConfig.code}/${slugs.about}">${escapeHtml(dict.legal.aboutTitle)}</a> |
        <a href="/${localeConfig.code}/${slugs.contact}">${escapeHtml(dict.legal.contactTitle)}</a>
      </footer>
    </div>
  `;
}

function getRouteSeoMeta(routeType) {
  if (routeType === 'home') return { rank: 1, priority: '1.0', changefreq: 'daily' };
  if (routeType === 'temu' || routeType === 'aliexpress') return { rank: 2, priority: '0.9', changefreq: 'daily' };
  if (routeType === 'category') return { rank: 3, priority: '0.8', changefreq: 'daily' };
  if (['dynamics', 'guides', 'faq'].includes(routeType)) return { rank: 4, priority: '0.7', changefreq: 'weekly' };
  return { rank: 5, priority: '0.3', changefreq: 'monthly' };
}

function buildLocalizedHtml(
  templateHtml,
  localeConfig,
  route,
  coupons,
  policyOrCanonicalUrl,
  defaultLocObj = LOCALES.find((l) => l.code === DEFAULT_LOCALE) || LOCALES[0],
  options = {}
) {
  const isPolicyObj = Boolean(
    policyOrCanonicalUrl && typeof policyOrCanonicalUrl === 'object' && 'robotsContent' in policyOrCanonicalUrl
  );
  const policy = isPolicyObj
    ? policyOrCanonicalUrl
    : resolveRouteSeoPolicy(localeConfig, route, {
        coupons,
        offersCount: options.offersCount || 0,
        isRoot: Boolean(options.isRoot) || policyOrCanonicalUrl === `${BASE_DOMAIN}/`,
        indexableLocales: options.indexableLocales || null
      });

  const canonicalUrl = policy.canonicalUrl;
  const seoMeta = buildRouteSeoMeta(localeConfig, route);
  const pageTitle = seoMeta.title;
  const pageDesc = seoMeta.description;

  const hreflangTags = policy.emitHreflang
    ? policy.hreflangLocales
        .map((loc) => {
          const altSuffix = getRouteSuffixForLocale(route, loc);
          return `<link rel="alternate" hreflang="${loc.code}" href="${BASE_DOMAIN}/${loc.code}${altSuffix}" data-dynamic-hreflang="true" />`;
        })
        .join('\n    ')
    : '';

  const xDefaultTag = policy.emitHreflang && policy.xDefaultHref
    ? `<link rel="alternate" hreflang="x-default" href="${policy.xDefaultHref}" data-dynamic-hreflang="true" />`
    : '';
  const canonicalTag = `<link rel="canonical" href="${canonicalUrl}" />`;
  const keywordsTag = `<meta name="keywords" content="${escapeHtml(seoMeta.keywords)}" data-dynamic-meta="true" />`;
  const robotsTag = `<meta name="robots" content="${policy.robotsContent}" />`;

  const ogTags = [
    `<meta property="og:type" content="website" data-dynamic-og="true" />`,
    `<meta property="og:site_name" content="CuponesTech" data-dynamic-og="true" />`,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}" data-dynamic-og="true" />`,
    `<meta property="og:description" content="${escapeHtml(pageDesc)}" data-dynamic-og="true" />`,
    `<meta property="og:url" content="${canonicalUrl}" data-dynamic-og="true" />`,
    `<meta property="og:image" content="${BASE_DOMAIN}/favicon-192x192.png" data-dynamic-og="true" />`,
    `<meta property="og:locale" content="${escapeHtml(seoMeta.ogLocale)}" data-dynamic-og="true" />`,
    `<meta name="twitter:card" content="summary" data-dynamic-og="true" />`,
    `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" data-dynamic-og="true" />`,
    `<meta name="twitter:description" content="${escapeHtml(pageDesc)}" data-dynamic-og="true" />`
  ].join('\n    ');

  const schemas = buildStructuredData(localeConfig, coupons, canonicalUrl, route, [], {
    liveDeals: options?.liveDeals || null
  });
  const schemaScripts = schemas
    .map((s) => `<script type="application/ld+json" data-dynamic-schema="true">${JSON.stringify(s)}</script>`)
    .join('\n    ');

  const isCatalogRoute = ['home', 'temu', 'aliexpress', 'category'].includes(route.type);
  const ssrStateScript = isCatalogRoute
    ? `<script id="ssg-coupons-data">window.__SSR_COUPONS__=${JSON.stringify({
        locale: localeConfig.code,
        storeFilter: route.storeFilter || null,
        categoryFilter: route.type === 'category' ? route.slug : null,
        coupons,
        campaigns: options?.campaigns || [],
        ...(policy.emitHreflang ? { indexableLocales: policy.hreflangLocales.map((l) => l.code) } : {})
      }).replace(/</g, '\\u003c')};</script>`
    : '';

  const headInjection = [canonicalTag, robotsTag, keywordsTag, ogTags, hreflangTags, xDefaultTag, schemaScripts, ssrStateScript]
    .filter(Boolean)
    .join('\n    ');
  const staticBody = buildStaticBodyMarkup(localeConfig, route, coupons, options);

  return templateHtml
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${localeConfig.code}" dir="${localeConfig.rtl ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(pageDesc)}" />`
    )
    .replace('<!--SEO_HEAD_INJECT-->', headInjection)
    .replace('<!--SSG_CONTENT_INJECT-->', staticBody);
}

function buildSitemapXml(sitemapRecords, todayIso = new Date().toISOString().split('T')[0]) {
  const sorted = [...sitemapRecords].sort((a, b) => a.rank - b.rank);
  const urlEntries = sorted.map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>
`;
}

function buildSitemapIndexXml(todayIso = new Date().toISOString().split('T')[0]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_DOMAIN}/sitemap.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
</sitemapindex>
`;
}

function buildRobotsTxt() {
  return [
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Yandex',
    'Allow: /',
    '',
    'User-agent: bingbot',
    'Allow: /',
    '',
    'User-agent: DuckDuckBot',
    'Allow: /',
    '',
    'User-agent: Slurp',
    'Allow: /',
    '',
    'User-agent: Baiduspider',
    'Allow: /',
    '',
    'User-agent: Applebot',
    'Allow: /',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${BASE_DOMAIN}/sitemap-index.xml`,
    ''
  ].join('\n');
}

function evaluateRoutesWithPolicies(routes, { dbCoupons = [], offersCountForRoute = () => 0 } = {}) {
  return routes.map((route) => {
    const storeFilter = route.storeFilter || null;
    const categoryFilter = route.type === 'category' ? route.slug : null;
    const isCatalogRoute = ['home', 'temu', 'aliexpress', 'category'].includes(route.type);

    const preliminary = LOCALES.map((localeConfig) => {
      const coupons = isCatalogRoute
        ? getCouponsForLocale(
            localeConfig.code,
            { storeFilter, categoryFilter },
            { coupons: dbCoupons }
          )
        : [];
      const campaigns = isCatalogRoute
        ? getCampaignsForLocale(
            localeConfig.code,
            { storeFilter },
            { coupons: dbCoupons }
          )
        : [];
      const offersCount = Number(offersCountForRoute(localeConfig, route)) || 0;
      const policy = resolveRouteSeoPolicy(localeConfig, route, { coupons, offersCount });
      return { localeConfig, coupons, campaigns, offersCount, isIndexable: policy.isIndexable };
    });

    const indexableLocales = preliminary
      .filter((item) => item.isIndexable)
      .map((item) => item.localeConfig.code);

    const entries = preliminary.map(({ localeConfig, coupons, campaigns, offersCount }) => ({
      localeConfig,
      coupons,
      campaigns,
      offersCount,
      policy: resolveRouteSeoPolicy(localeConfig, route, {
        coupons,
        offersCount,
        indexableLocales
      })
    }));

    return { route, indexableLocales, entries };
  });
}

async function runPrerenderAndSitemap() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`dist directory not found at ${DIST_DIR}. Run "vite build" first.`);
  }

  // Load .env if present
  const envPath = path.join(ROOT_DIR, '.env');
  if (fs.existsSync(envPath)) {
    const envLines = fs.readFileSync(envPath, 'utf-8').split('\n');
    for (const l of envLines) {
      const parts = l.trim().split('=');
      const k = parts[0];
      const v = parts.slice(1).join('=');
      if (k && !k.startsWith('#') && !process.env[k]) {
        process.env[k] = v.replace(/^['"]|['"]$/g, '');
      }
    }
  }

  let dbCoupons = [];
  let dbProducts = [];
  if (process.env.DATABASE_URL) {
    try {
      const { getActiveCouponsFromDB, getActiveProductsFromDB } = await import('../src/data/dbClient.js');
      [dbCoupons, dbProducts] = await Promise.all([
        getActiveCouponsFromDB({ limit: 1000, scope: 'all' }),
        getActiveProductsFromDB({ limit: 500 })
      ]);
      console.log(`[SSG] Conectado a Supabase: ${dbCoupons.length} cupones activos y ${dbProducts.length} productos activos cargados para prerenderizado.`);
    } catch (e) {
      console.warn('[SSG] Fallo consultando Supabase, usando fallback local:', e.message);
      dbCoupons = [];
      dbProducts = [];
    }
  }

  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
  const routes = getAllRouteDescriptors();
  const todayIso = new Date().toISOString().split('T')[0];
  const defaultLocObj = LOCALES.find((l) => l.code === DEFAULT_LOCALE) || LOCALES[0];

  const evaluatedRoutes = evaluateRoutesWithPolicies(routes, { dbCoupons });
  const sitemapRecords = [
    {
      loc: `${BASE_DOMAIN}/`,
      rank: 0,
      priority: '1.0',
      changefreq: 'daily'
    }
  ];

  let generatedCount = 0;

  for (const { route, entries } of evaluatedRoutes) {
    // Consolidated AliExpress routes are 301-redirected in vercel.json; do not prerender static HTML in dist/
    if (route.type === 'aliexpress' || route.storeFilter === 'aliexpress') {
      continue;
    }
    const routeMeta = getRouteSeoMeta(route.type);
    for (const { localeConfig, coupons, campaigns, policy } of entries) {
      const routeSuffix = getRouteSuffixForLocale(route, localeConfig);
      const localizedHtml = buildLocalizedHtml(templateHtml, localeConfig, route, coupons, policy, defaultLocObj, {
        liveDeals: dbProducts,
        campaigns
      });

      const relativeFolder = path.join(localeConfig.code, routeSuffix.replace(/^\//, ''));
      const targetFolder = path.join(DIST_DIR, relativeFolder);
      fs.mkdirSync(targetFolder, { recursive: true });
      fs.writeFileSync(path.join(targetFolder, 'index.html'), localizedHtml, 'utf-8');
      generatedCount++;

      if (policy.includeInSitemap) {
        sitemapRecords.push({
          loc: policy.canonicalUrl,
          ...routeMeta
        });
      }
    }
  }

  // Prerender root index.html so https://cuponestech.tech/ serves full static SEO links & schema
  const rootCoupons = getCouponsForLocale(
    defaultLocObj.code,
    { storeFilter: null, categoryFilter: null },
    { coupons: dbCoupons }
  );
  const rootCampaigns = getCampaignsForLocale(
    defaultLocObj.code,
    { storeFilter: null },
    { coupons: dbCoupons }
  );
  const rootPolicy = resolveRouteSeoPolicy(
    defaultLocObj,
    { type: 'home', storeFilter: null },
    { coupons: rootCoupons, offersCount: 0, isRoot: true, indexableLocales: LOCALES.map((l) => l.code) }
  );
  const rootHtml = buildLocalizedHtml(
    templateHtml,
    defaultLocObj,
    { type: 'home', storeFilter: null },
    rootCoupons,
    rootPolicy,
    defaultLocObj,
    { liveDeals: dbProducts, campaigns: rootCampaigns }
  );
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), rootHtml, 'utf-8');
  generatedCount++;

  // Prerender direct root legal routes (/privacy-policy, /privacy, /impressum, /terms, /about, /contact)
  const rootLegalPages = [
    { dir: 'privacy-policy', type: 'privacy' },
    { dir: 'privacy', type: 'privacy' },
    { dir: 'impressum', type: 'impressum' },
    { dir: 'terms', type: 'terms' },
    { dir: 'about', type: 'about' },
    { dir: 'contact', type: 'contact' }
  ];
  for (const { dir, type } of rootLegalPages) {
    const legalRoute = { type, storeFilter: null };
    const legalPolicy = resolveRouteSeoPolicy(defaultLocObj, legalRoute);
    const legalHtml = buildLocalizedHtml(templateHtml, defaultLocObj, legalRoute, [], legalPolicy, defaultLocObj, {
      liveDeals: dbProducts
    });
    const outDir = path.join(DIST_DIR, dir);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), legalHtml, 'utf-8');
    generatedCount++;
  }

  const sitemapXml = buildSitemapXml(sitemapRecords, todayIso);
  const sitemapIndexXml = buildSitemapIndexXml(todayIso);
  const robotsTxt = buildRobotsTxt();

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');

  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  fs.writeFileSync(path.join(PUBLIC_DIR, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf-8');

  console.log(`[SSG + Sitemap] Generated ${generatedCount} static HTML pages across ${LOCALES.length} locales (${sitemapRecords.length} URLs in sitemap.xml + IndexNow key).`);
}

export {
  getAllRouteDescriptors,
  getRouteSuffixForLocale,
  buildStaticBodyMarkup,
  buildLocalizedHtml,
  buildSitemapXml,
  buildSitemapIndexXml,
  buildRobotsTxt,
  evaluateRoutesWithPolicies,
  runPrerenderAndSitemap
};

const isMainModule = Boolean(
  process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === __filename.toLowerCase()
);

if (isMainModule) {
  runPrerenderAndSitemap()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[SSG Error]', err);
      process.exit(1);
    });
}
