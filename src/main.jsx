import React, { Suspense, lazy, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { MarketCatalogPage } from './App.jsx';
import { DEFAULT_LOCALE, getLocaleConfig } from './config/locales.js';
import { ROUTE_SLUGS_BY_LANG } from './data/multilingualSections.js';
import { ensureLanguageLoaded, isLanguageLoaded } from './data/i18nLoader.js';
import { initAnalytics, trackPageView } from './utils/analytics.js';
import './index.css';

const DynamicsPage = lazy(() => import('./pages/DynamicsPage.jsx'));
const GuidesPage = lazy(() => import('./pages/GuidesPage.jsx'));
const LegalPage = lazy(() => import('./pages/LegalPage.jsx'));
const ComparisonsPage = lazy(() => import('./pages/ComparisonsPage.jsx'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard.jsx'));

const uniqueSlugs = (key) => [
  ...new Set(Object.values(ROUTE_SLUGS_BY_LANG).map((m) => m[key]).filter(Boolean))
];

const DYNAMICS_SLUGS = uniqueSlugs('dynamics');
const GUIDES_SLUGS = uniqueSlugs('guides');
const COMPARISONS_SLUGS = uniqueSlugs('comparisons');
const PRIVACY_SLUGS = uniqueSlugs('privacy');
const TERMS_SLUGS = uniqueSlugs('terms');
const ABOUT_SLUGS = uniqueSlugs('about');
const CONTACT_SLUGS = uniqueSlugs('contact');
const FAQ_SLUGS = uniqueSlugs('faq').length > 0 ? uniqueSlugs('faq') : ['faq'];
const CATEGORY_WORDS = uniqueSlugs('category');

function PageLoaderFallback() {
  return (
    <div className="min-h-screen bg-[#F6F2EA] flex items-center justify-center p-6 text-xs font-bold text-[#574B40]">
      CuponesTech…
    </div>
  );
}

function LocaleReadyGate({ children }) {
  const { locale } = useParams();
  const localeConfig = getLocaleConfig(locale || DEFAULT_LOCALE);
  const lang = localeConfig?.lang || 'en';
  const loadedNow = isLanguageLoaded(lang);
  const [, setLoadedTick] = useState(0);

  useEffect(() => {
    if (isLanguageLoaded(lang)) return;
    let active = true;
    ensureLanguageLoaded(lang)
      .then(() => {
        if (active) setLoadedTick((n) => n + 1);
      })
      .catch(() => {
        if (active) setLoadedTick((n) => n + 1);
      });
    return () => {
      active = false;
    };
  }, [lang]);

  if (!loadedNow) return <PageLoaderFallback />;
  return children;
}

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <AnalyticsTracker />
      <Suspense fallback={<PageLoaderFallback />}>
        <Routes>
          <Route path="/" element={<MarketCatalogPage storeFilter={null} isRoot={true} />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" isRootLegal={true} />} />
          <Route path="/privacy" element={<LegalPage type="privacy" isRootLegal={true} />} />
          <Route path="/impressum" element={<LegalPage type="impressum" isRootLegal={true} />} />
          <Route path="/terms" element={<LegalPage type="terms" isRootLegal={true} />} />
          <Route path="/about" element={<LegalPage type="about" isRootLegal={true} />} />
          <Route path="/contact" element={<LegalPage type="contact" isRootLegal={true} />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/:locale/admin" element={<LocaleReadyGate><AdminDashboard /></LocaleReadyGate>} />
          <Route path="/:locale" element={<LocaleReadyGate><MarketCatalogPage storeFilter={null} /></LocaleReadyGate>} />
          <Route path="/:locale/temu" element={<LocaleReadyGate><MarketCatalogPage storeFilter="temu" /></LocaleReadyGate>} />
          <Route path="/:locale/aliexpress" element={<LocaleReadyGate><MarketCatalogPage storeFilter="aliexpress" /></LocaleReadyGate>} />

          {CATEGORY_WORDS.map((catWord) => (
            <React.Fragment key={catWord}>
              <Route path={`/:locale/temu/${catWord}/:slug`} element={<LocaleReadyGate><MarketCatalogPage storeFilter="temu" /></LocaleReadyGate>} />
              <Route path={`/:locale/aliexpress/${catWord}/:slug`} element={<LocaleReadyGate><MarketCatalogPage storeFilter="aliexpress" /></LocaleReadyGate>} />
              <Route path={`/:locale/${catWord}/:slug`} element={<LocaleReadyGate><MarketCatalogPage storeFilter={null} /></LocaleReadyGate>} />
            </React.Fragment>
          ))}

          {DYNAMICS_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><DynamicsPage /></LocaleReadyGate>} />
          ))}
          {GUIDES_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><GuidesPage /></LocaleReadyGate>} />
          ))}
          {COMPARISONS_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><ComparisonsPage /></LocaleReadyGate>} />
          ))}
          {PRIVACY_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><LegalPage type="privacy" /></LocaleReadyGate>} />
          ))}
          <Route path="/:locale/privacy-policy" element={<LocaleReadyGate><LegalPage type="privacy" /></LocaleReadyGate>} />
          <Route path="/:locale/impressum" element={<LocaleReadyGate><LegalPage type="impressum" /></LocaleReadyGate>} />
          {TERMS_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><LegalPage type="terms" /></LocaleReadyGate>} />
          ))}
          {ABOUT_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><LegalPage type="about" /></LocaleReadyGate>} />
          ))}
          {CONTACT_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><LegalPage type="contact" /></LocaleReadyGate>} />
          ))}
          {FAQ_SLUGS.map((s) => (
            <Route key={s} path={`/:locale/${s}`} element={<LocaleReadyGate><LegalPage type="faq" /></LocaleReadyGate>} />
          ))}

          <Route path="*" element={<Navigate to={`/${DEFAULT_LOCALE}`} replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);
