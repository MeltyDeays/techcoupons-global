import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import {
  getLocaleConfig,
  LOCALE_MAP,
  DEFAULT_LOCALE,
  detectBrowserLocale,
  formatLocalPrice,
  CATEGORY_SLUGS,
  buildRouteSeoMeta
} from './config/locales.js';
import { getCouponsForLocale, getCampaignsForLocale } from './data/couponsGenerator.js';
import { getCouponLabels } from './data/couponLabelsI18n.js';
import { getLegalDocument } from './data/legalContent.js';
import {
  getSectionText,
  getLocalizedPath,
  getLocalizedCategoryPath,
  resolveCanonicalCategory,
  getRouteSlugsForLang,
  getLocalizedCountryName
} from './data/multilingualSections.js';
import { AFFILIATE_CONFIG } from './config/affiliateConfig.js';
import Layout from './components/Layout.jsx';
import SEOHead from './components/SEOHead.jsx';
import CouponCard from './components/CouponCard.jsx';
import CampaignCard from './components/CampaignCard.jsx';
import HotDealsGrid from './components/HotDealsGrid.jsx';
import { CouponStackingGuide, CountryFAQ } from './components/NativeSEOGuide.jsx';
import EventCountdownBanner from './components/EventCountdownBanner.jsx';
import { isNewUserCoupon } from './data/couponLifecycle.js';
import {
  Search,
  Info,
  Copy,
  Check,
  Gamepad2,
  BadgeDollarSign,
  Layers,
  Truck,
  HelpCircle,
  LayoutGrid,
  Monitor,
  Home,
  Wifi,
  Smartphone,
  ExternalLink,
  ShieldCheck,
  X,
  Shirt,
  Sparkles,
  Wrench,
  Puzzle,
  Bike,
  PawPrint,
  Baby,
  TicketPercent,
  Users
} from 'lucide-react';

const CATEGORY_ICONS = {
  'moda-ropa': Shirt,
  'smart-home': Home,
  'belleza-cuidado': Sparkles,
  'tech-gadgets': Monitor,
  'accesorios-moviles': Smartphone,
  'perifericos-gaming': Gamepad2,
  'herramientas-autos': Wrench,
  'juguetes-hobbies': Puzzle,
  'deportes-outdoor': Bike,
  'mascotas': PawPrint,
  'bebes-oficina': Baby,
  'redes-wifi': Wifi
};

export function RootRedirect() {
  const suggested = detectBrowserLocale();
  return <Navigate to={`/${suggested}`} replace />;
}

export function MarketCatalogPage({ storeFilter = null, isRoot = false }) {
  const { locale: paramLocale, slug } = useParams();
  const locale = isRoot ? DEFAULT_LOCALE : paramLocale;
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyEvent1111, setOnlyEvent1111] = useState(false);
  const [userTypeFilter, setUserTypeFilter] = useState('all'); // 'all' | 'regular' | 'new'

  if (!isRoot && !LOCALE_MAP[(locale || '').toLowerCase()]) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }

  const localeConfig = getLocaleConfig(locale);
  const categoryFilter = slug ? resolveCanonicalCategory(slug) : null;

  const getCategoryPath = (catSlug) => {
    if (!catSlug) {
      if (storeFilter === 'temu') return `/${localeConfig.code}/temu`;
      if (storeFilter === 'aliexpress') return `/${localeConfig.code}/aliexpress`;
      return `/${localeConfig.code}`;
    }
    return getLocalizedCategoryPath(localeConfig, storeFilter, catSlug);
  };

  const canonicalCatalogPath = isRoot ? '/' : getCategoryPath(categoryFilter);
  if (!isRoot && location.pathname.toLowerCase() !== canonicalCatalogPath.toLowerCase()) {
    return <Navigate to={canonicalCatalogPath} replace />;
  }

  const { dict } = localeConfig;
  const ui = getSectionText(localeConfig.lang);
  const { section: couponUi, campaigns: campaignUi } = getCouponLabels(localeConfig.lang);
  const displayCountry = getLocalizedCountryName(localeConfig, localeConfig.lang);
  const hasTemuInCountry = (localeConfig.stores || ['temu', 'aliexpress']).includes('temu');

  const ssrMatch =
    typeof window !== 'undefined' &&
    window.__SSR_COUPONS__?.locale === localeConfig.code &&
    (window.__SSR_COUPONS__?.storeFilter || null) === (storeFilter || null) &&
    (window.__SSR_COUPONS__?.categoryFilter || null) === (categoryFilter || null) &&
    Array.isArray(window.__SSR_COUPONS__.coupons);

  const [liveCoupons, setLiveCoupons] = useState(() => (ssrMatch ? window.__SSR_COUPONS__.coupons : null));
  const [liveCampaigns, setLiveCampaigns] = useState(() =>
    ssrMatch && Array.isArray(window.__SSR_COUPONS__.campaigns) ? window.__SSR_COUPONS__.campaigns : null
  );

  useEffect(() => {
    let active = true;
    if (!ssrMatch) {
      setLiveCoupons(null);
      setLiveCampaigns(null);
    }
    const params = new URLSearchParams({
      locale: localeConfig.code,
      ...(storeFilter ? { store: storeFilter } : {}),
      ...(categoryFilter ? { category: categoryFilter } : {})
    });
    fetch(`/api/coupons?${params.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.coupons)) {
          setLiveCoupons(data.coupons);
        }
        if (active && data && Array.isArray(data.campaigns)) {
          setLiveCampaigns(data.campaigns);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [localeConfig.code, storeFilter, categoryFilter, ssrMatch]);

  const baseCoupons = liveCoupons !== null
    ? liveCoupons
    : getCouponsForLocale(localeConfig.code, {
        storeFilter,
        categoryFilter,
        onlyEvent1111
      });

  const campaigns = liveCampaigns !== null
    ? liveCampaigns
    : getCampaignsForLocale(localeConfig.code, { storeFilter });

  const coupons = onlyEvent1111
    ? baseCoupons.filter((c) => c.eventId || c.code?.toLowerCase().includes('11') || c.id?.toLowerCase().includes('11'))
    : baseCoupons;

  const newUserCount = coupons.filter(isNewUserCoupon).length;
  const regularUserCount = coupons.length - newUserCount;

  const filteredCoupons = coupons.filter((c) => {
    if (userTypeFilter === 'new' && !isNewUserCoupon(c)) return false;
    if (userTypeFilter === 'regular' && isNewUserCoupon(c)) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.title.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      (c.appliesToText && c.appliesToText.toLowerCase().includes(q))
    );
  });

  const routeSuffix = isRoot ? '' : canonicalCatalogPath.slice(`/${localeConfig.code}`.length);
  let customHeading = dict.heroTitle;

  const categoryHeadingLabel = categoryFilter
    ? (
        ui.catShort[categoryFilter] ||
        dict.categories[categoryFilter] ||
        categoryFilter
          .split('-')
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ') ||
        categoryFilter
      )
    : '';

  if (storeFilter === 'temu' && categoryFilter) {
    customHeading = `Temu • ${categoryHeadingLabel} (${displayCountry})`;
  } else if (storeFilter === 'aliexpress' && categoryFilter) {
    customHeading = `AliExpress • ${categoryHeadingLabel} (${displayCountry})`;
  } else if (storeFilter === 'temu') {
    customHeading = `Temu — ${dict.heroTitle}`;
  } else if (storeFilter === 'aliexpress') {
    customHeading = `AliExpress — ${dict.heroTitle}`;
  } else if (categoryFilter) {
    customHeading = `${categoryHeadingLabel} — ${displayCountry} (${localeConfig.currencyCode})`;
  }

  const isTemuOnly = storeFilter === 'temu';

  const couponsSection = (
    <section
      id="cupones-verificados"
      aria-label="Verified Checkout Coupons"
      className="w-full max-w-full min-w-0 scroll-mt-20"
    >
      {!isTemuOnly && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2 min-w-0">
            <TicketPercent className="h-4 w-4 text-[#B85332] shrink-0" />
            <h2 className="text-sm sm:text-base font-extrabold text-[#1F1B18] truncate">
              {couponUi.sectionHeading}
            </h2>
          </div>
          <span className="rounded-lg border border-[#D8C8B4] bg-[#F6F2EA] px-2.5 py-0.5 text-[11px] font-bold text-[#574B40]">
            {coupons.length} {couponUi.activeLabel}
          </span>
        </div>
      )}

      {/* Audience / User Type Filter Bar */}
      {coupons.length > 0 && (
        <div className="mb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-3 sm:p-3.5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-[#574B40]">
            <Users className="h-4 w-4 text-[#B85332]" />
            <span>{couponUi.filterAccountLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setUserTypeFilter('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                userTypeFilter === 'all'
                  ? 'bg-[#1F1B18] text-[#FCF9F4] shadow-xs'
                  : 'bg-[#F0E9DF] text-[#574B40] hover:bg-[#E5DAC9] hover:text-[#1F1B18]'
              }`}
            >
              {couponUi.filterAll} ({coupons.length})
            </button>

            <button
              type="button"
              onClick={() => setUserTypeFilter('regular')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition border ${
                userTypeFilter === 'regular'
                  ? 'bg-[#3D6352] text-[#FCF9F4] border-[#3D6352] shadow-xs'
                  : 'bg-[#F0F6F2] text-[#2A573F] border-[#BBDBC6] hover:bg-[#E2EFE6]'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>{couponUi.filterRegular}</span>
              <span className="text-[10px] font-bold opacity-80">({regularUserCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setUserTypeFilter('new')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition border ${
                userTypeFilter === 'new'
                  ? 'bg-[#D97706] text-[#FCF9F4] border-[#D97706] shadow-xs'
                  : 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/50 hover:bg-[#FDE68A]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              <span>{couponUi.filterNew}</span>
              <span className="text-[10px] font-bold opacity-80">({newUserCount})</span>
            </button>
          </div>
        </div>
      )}

      {filteredCoupons.length === 0 ? (
        <div className="rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-6 sm:p-8 text-center">
          <p className="text-base sm:text-lg font-extrabold text-[#1F1B18] mb-1.5">
            {coupons.length === 0 && !(storeFilter === 'temu' && !hasTemuInCountry)
              ? ui.noActiveCartCoupons
              : ui.miamiNotice(displayCountry, localeConfig.currencyCode)}
          </p>
          <p className="text-xs sm:text-sm text-[#6E6055] max-w-xl mx-auto mb-4">
            {ui.exploreProductDeals(displayCountry)}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a
              href="#catalogo-ofertas"
              className="rounded-xl bg-[#B85332] px-4 py-2 text-xs font-bold text-[#FCF9F4] hover:bg-[#9E4224] transition shadow-xs"
            >
              {ui.viewProductDealsBtn}
            </a>
            <Link
              to={ui.usLockerTarget || '/en-us/temu'}
              className="rounded-xl border border-[#B85332] px-4 py-2 text-xs font-bold text-[#B85332] hover:bg-[#B85332]/5 transition"
            >
              {ui.miamiBtn}
            </Link>
          </div>
        </div>
      ) : (
        <div className={`grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${isTemuOnly ? 'xl:grid-cols-3' : 'lg:grid-cols-3'} w-full`}>
          {filteredCoupons.map((coupon) => (
            <CouponCard key={coupon.id} coupon={coupon} localeConfig={localeConfig} />
          ))}
        </div>
      )}

      {!isTemuOnly && campaigns.length > 0 && (
        <section id="campanas-directas" className="mt-8 scroll-mt-20">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] px-4 py-3 shadow-xs">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#B85332] shrink-0" />
                <h3 className="text-sm sm:text-base font-extrabold text-[#1F1B18]">
                  {campaignUi.heading}
                </h3>
              </div>
              <p className="mt-0.5 text-xs text-[#6E6055]">
                {campaignUi.subtitle}
              </p>
            </div>
            <span className="rounded-lg border border-[#D8C8B4] bg-[#F6F2EA] px-2.5 py-0.5 text-[11px] font-bold text-[#574B40] shrink-0">
              {campaigns.length} {campaignUi.activeLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 w-full">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} localeConfig={localeConfig} />
            ))}
          </div>
        </section>
      )}
    </section>
  );

  return (
    <Layout
      localeConfig={localeConfig}
      activeStore={storeFilter}
      activeCategory={categoryFilter}
      activeSection="coupons"
      bottomContent={isTemuOnly ? null : couponsSection}
    >
      <SEOHead
        localeConfig={localeConfig}
        route={{ type: categoryFilter ? 'category' : (storeFilter || 'home'), storeFilter, slug: categoryFilter }}
        routeSuffix={routeSuffix}
        coupons={coupons}
        offersCount={0}
        indexableLocales={ssrMatch && Array.isArray(window.__SSR_COUPONS__?.indexableLocales) ? window.__SSR_COUPONS__.indexableLocales : null}
        isRoot={isRoot}
      />

      {/* Automatic Event Calendar & 11.11 Live Countdown Banner */}
      <EventCountdownBanner
        localeConfig={localeConfig}
        storeFilter={storeFilter}
        onlyEvent1111={onlyEvent1111}
        onToggleEvent1111={() => setOnlyEvent1111((prev) => !prev)}
      />

      {/* Compact, Breathable Hero Section */}
      <section className="mb-4 sm:mb-6 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h1 className="mb-1.5 text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#1F1B18] leading-snug break-words">
              {customHeading}
            </h1>
            <p className="max-w-3xl text-xs sm:text-sm text-[#574B40] leading-relaxed break-words">
              {dict.heroSubtitle}
            </p>
          </div>
          {!isTemuOnly && coupons.length > 0 && (
            <a
              href="#cupones-verificados"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#B85332]/40 bg-[#B85332]/10 px-3 py-1.5 text-xs font-extrabold text-[#B85332] hover:bg-[#B85332]/20 transition"
            >
              <TicketPercent className="h-3.5 w-3.5" />
              <span>
                {couponUi.jumpToCouponsBtn(coupons.length)}
              </span>
            </a>
          )}
        </div>

        {!hasTemuInCountry && (
          <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-[#D4A359]/60 bg-[#F6F2EA] p-3 text-xs text-[#574B40]">
            <div className="flex items-start sm:items-center gap-2 min-w-0">
              <Info className="h-4 w-4 text-[#B85332] shrink-0 mt-0.5 sm:mt-0" />
              <span className="break-words">{ui.miamiNotice(displayCountry, localeConfig.currencyCode)}</span>
            </div>
            <Link
              to={ui.usLockerTarget || '/en-us/temu'}
              className="w-full sm:w-auto text-center shrink-0 rounded-lg bg-[#B85332] px-3 py-1.5 font-bold text-[#FCF9F4] hover:bg-[#9E4224] transition"
            >
              {ui.miamiBtn}
            </Link>
          </div>
        )}

        {/* Integrated Clean Search Bar */}
        <div className="mt-4 relative w-full">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#B85332]/15 text-[#B85332] border border-[#B85332]/20"
          >
            <Search className="h-4 w-4" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              localeConfig.lang === 'es'
                ? couponUi.searchDealsPlaceholder
                : ui.searchPlaceholder(localeConfig.currencyCode)
            }
            className="w-full rounded-xl border border-[#C7B6A2] bg-[#F6F2EA] pl-12 pr-10 py-2.5 text-xs sm:text-sm text-[#1F1B18] placeholder-[#8C7D70] focus:border-[#B85332] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#7A6B5E] hover:bg-[#E6DDD0] hover:text-[#1F1B18] transition"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6B5E]" />
          )}
        </div>
      </section>

      {/* Modern Visual Category Selector (Preserves active store: All, Temu, or AliExpress) */}
      <section aria-label="Categories" className="mb-5 sm:mb-6 w-full max-w-full min-w-0">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          <Link
            to={getCategoryPath(null)}
            className={`flex min-w-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
              !categoryFilter
                ? 'border-[#B85332] bg-[#B85332] text-[#FCF9F4] shadow-sm'
                : 'border-[#DED4C6] bg-[#FCF9F4] text-[#574B40] hover:border-[#B85332] hover:text-[#1F1B18]'
            }`}
          >
            <LayoutGrid className={`h-4 w-4 shrink-0 ${!categoryFilter ? 'text-[#FCF9F4]' : 'text-[#B85332]'}`} />
            <span className="truncate">{ui.allCategoriesChip}</span>
          </Link>

          {CATEGORY_SLUGS.map((catSlug) => {
            const Icon = CATEGORY_ICONS[catSlug] || LayoutGrid;
            const isActive = categoryFilter === catSlug;
            const label = ui.catShort[catSlug] || dict.categories[catSlug];
            return (
              <Link
                key={catSlug}
                to={getCategoryPath(catSlug)}
                className={`flex min-w-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  isActive
                    ? 'border-[#B85332] bg-[#B85332] text-[#FCF9F4] shadow-sm'
                    : 'border-[#DED4C6] bg-[#FCF9F4] text-[#574B40] hover:border-[#B85332] hover:text-[#1F1B18]'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#FCF9F4]' : 'text-[#B85332]'}`} />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {isTemuOnly ? (
        couponsSection
      ) : (
        <HotDealsGrid
          localeConfig={localeConfig}
          storeFilter={storeFilter}
          categoryFilter={categoryFilter}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          showCategoryFilter={false}
          compactGrid={true}
        />
      )}
    </Layout>
  );
}

/**
 * APARTADO EXTRA 1: DINÁMICAS, ACTIVIDADES Y MINIJUEGOS (Disponible en los 66 países y 14 idiomas)
 */
export function DynamicsPage() {
  const { locale } = useParams();
  const location = useLocation();
  const [copiedId, setCopiedId] = useState(null);
  const [selectedDynamic, setSelectedDynamic] = useState(null);

  if (!LOCALE_MAP[(locale || '').toLowerCase()]) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }

  const localeConfig = getLocaleConfig(locale);
  const canonicalPath = getLocalizedPath(localeConfig, 'dynamics');
  if (location.pathname.toLowerCase() !== canonicalPath.toLowerCase()) {
    return <Navigate to={canonicalPath} replace />;
  }

  const { dict } = localeConfig;
  const ui = getSectionText(localeConfig.lang);
  const { section: couponUi } = getCouponLabels(localeConfig.lang);
  const dyn = ui.dynamics;
  const routeSlugs = getRouteSlugsForLang(localeConfig.lang);
  const displayCountry = getLocalizedCountryName(localeConfig, localeConfig.lang);
  const hasTemuInCountry = (localeConfig.stores || ['temu', 'aliexpress']).includes('temu');
  const hasAliInCountry = (localeConfig.stores || ['temu', 'aliexpress']).includes('aliexpress');

  const dynamicHeading =
    !hasTemuInCountry && hasAliInCountry
      ? `Dinámicas y Minijuegos de AliExpress en ${displayCountry}`
      : dyn.title(displayCountry);

  const dynamicItems = [...dyn.items].sort((a, b) => {
    if (!hasTemuInCountry) {
      if (a.storeKey === 'aliexpress' && b.storeKey !== 'aliexpress') return -1;
      if (a.storeKey !== 'aliexpress' && b.storeKey === 'aliexpress') return 1;
    }
    return 0;
  });

  const temuUrl = AFFILIATE_CONFIG.temuBaseTrackingUrl || 'https://www.temu.com';
  const aliUrl = AFFILIATE_CONFIG.aliexpressBaseTrackingUrl || 'https://www.aliexpress.com';

  // Step 1: Copy command & open instruction modal FIRST (no immediate redirect)
  const handleCopyDynamic = async (item) => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(item.code);
    } catch {
      // ignore
    }
    setCopiedId(item.id);
    setSelectedDynamic(item);
    setTimeout(() => setCopiedId(null), 4000);
  };

  return (
    <Layout localeConfig={localeConfig} activeSection="dynamics">
      <SEOHead
        localeConfig={localeConfig}
        route={{ type: 'dynamics', storeFilter: null, slug: null }}
        routeSuffix={`/${routeSlugs.dynamics}`}
        coupons={[]}
      />

      <section className="mb-6 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="mb-2.5 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-[#8F5B1D]/15 border border-[#8F5B1D]/30 px-2.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#7A4D16]">
          <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
          <span className="break-words">{dyn.badge}</span>
        </div>

        <h1 className="mb-2 text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1F1B18] break-words">
          {dynamicHeading}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-[#574B40] leading-relaxed break-words">
          {dyn.subtitle}
        </p>

        {!hasTemuInCountry && (
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-[#D4A359]/60 bg-[#F6F2EA] p-3 text-xs text-[#574B40]">
            <div className="flex items-start sm:items-center gap-2 min-w-0">
              <Info className="h-4 w-4 text-[#B85332] shrink-0 mt-0.5 sm:mt-0" />
              <span className="break-words">
                Temu no realiza envíos directos a {displayCountry}. Los minijuegos y comandos de Temu (como credit777 o box777) requieren configurar la app en región Estados Unidos y comprar con casillero en Miami (USD).
              </span>
            </div>
            <Link
              to={ui.usLockerTarget || '/en-us/temu'}
              className="w-full sm:w-auto text-center shrink-0 rounded-lg bg-[#B85332] px-3 py-1.5 font-bold text-[#FCF9F4] hover:bg-[#9E4224] transition"
            >
              {ui.miamiBtn}
            </Link>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 w-full">
        {dynamicItems.map((item) => {
          const isCopied = copiedId === item.id;
          const isAli = item.storeKey === 'aliexpress';
          const isTemuLockerOnly = item.storeKey === 'temu' && !hasTemuInCountry;
          const badgeText = isTemuLockerOnly ? `CASILLERO MIAMI (USD) • ${item.badge}` : item.badge;
          return (
            <article
              key={item.id}
              className="flex w-full max-w-full min-w-0 overflow-hidden flex-col justify-between rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 shadow-sm"
            >
              <div className="min-w-0">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold border break-words ${
                      isAli
                        ? 'bg-[#7A3B24]/15 border-[#7A3B24]/30 text-[#7A3B24]'
                        : 'bg-[#8F5B1D]/15 border-[#8F5B1D]/30 text-[#7A4D16]'
                    }`}
                  >
                    {badgeText}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#6E6055] uppercase shrink-0">
                    {item.store}
                  </span>
                </div>

                <h2 className="mb-2 text-base sm:text-lg font-extrabold text-[#1F1B18] break-words">
                  {item.title}
                </h2>

                <p className="mb-4 rounded-xl border border-[#E5DAC9] bg-[#F3ECE2] p-3 text-xs leading-relaxed text-[#574B40] break-words">
                  {item.howItWorks}
                </p>
                {isTemuLockerOnly && (
                  <p className="mb-4 -mt-2 text-[11px] font-semibold text-[#8F5B1D] bg-[#F0E9DF] px-2.5 py-1 rounded-lg">
                    ⚠️ Requiere app de Temu en región EE. UU. (Casillero en Miami en USD).
                  </p>
                )}
              </div>

              <div className="space-y-2 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-xl border-2 border-dashed border-[#C7B6A2] bg-[#F6F2EA] px-3 py-2.5 min-w-0">
                  <span className="text-[10px] font-extrabold uppercase text-[#6E6055] shrink-0">
                    {dyn.typeInSearch}
                  </span>
                  <code className="font-mono text-xs sm:text-sm md:text-base font-extrabold text-[#8F5B1D] select-all break-words sm:text-right">
                    {item.code}
                  </code>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyDynamic(item)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-[#FCF9F4] transition ${
                    isAli ? 'bg-[#7A3B24] hover:bg-[#5E2C1A]' : 'bg-[#8F5B1D] hover:bg-[#734815]'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" />
                      <span className="truncate">{dyn.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" />
                      <span className="truncate">{dyn.copyBtn(item.store)}</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {selectedDynamic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/60 p-4 backdrop-blur-sm font-sans"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDynamic(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-[#D8C8B4] bg-[#FCF9F4] p-5 sm:p-6 shadow-2xl text-[#1F1B18]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDynamic(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#7A6B5E] hover:bg-[#ECE5D8] hover:text-[#1F1B18]"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-3 flex items-center gap-2 text-[#3D6352]">
              <ShieldCheck className="h-6 w-6 shrink-0" />
              <h4 className="text-base sm:text-lg font-extrabold text-[#1F1B18] pr-6">
                {dyn.copiedBtn}
              </h4>
            </div>

            <p className="mb-1.5 text-sm font-bold text-[#1F1B18]">{selectedDynamic.title}</p>
            {selectedDynamic.storeKey === 'temu' && !hasTemuInCountry && (
              <p className="mb-3 rounded-lg border border-[#D4A359]/60 bg-[#F0E9DF] p-2.5 text-xs text-[#7A4D16] font-semibold leading-relaxed">
                ⚠️ En {displayCountry}, Temu no envía directo. Para usar este comando, debes configurar la app de Temu en región Estados Unidos y enviar a tu casillero en Miami (USD).
              </p>
            )}
            <p className="mb-4 text-xs leading-relaxed text-[#574B40]">
              {selectedDynamic.howItWorks}
            </p>

            <div className="mb-5 flex items-center justify-between gap-2 rounded-xl border-2 border-dashed border-[#8F5B1D]/60 bg-[#F0E9DF] p-3.5">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E6055]">
                  {dyn.typeInSearch}
                </span>
                <code className="font-mono text-lg sm:text-xl font-extrabold tracking-wider text-[#8F5B1D] select-all">
                  {selectedDynamic.code}
                </code>
              </div>
              <span className="rounded-lg bg-[#3D6352]/15 px-2.5 py-1 text-xs font-bold text-[#3D6352]">
                {ui.copiedShort} ✓
              </span>
            </div>

            <a
              href={selectedDynamic.storeKey === 'aliexpress' ? aliUrl : temuUrl}
              target="_blank"
              rel="noopener sponsored"
              onClick={() => setSelectedDynamic(null)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3D6352] px-5 py-3.5 text-sm font-extrabold text-[#FCF9F4] shadow-md hover:bg-[#2E4D3F] transition"
            >
              <span>{dict.btnGoStore}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </Layout>
  );
}

/**
 * APARTADO EXTRA 2: GUÍAS DE COMPRA Y AJUSTE DE PRECIO 30 DÍAS (Disponible en los 66 países y 14 idiomas)
 */
export function GuidesPage() {
  const { locale } = useParams();
  const location = useLocation();
  if (!LOCALE_MAP[(locale || '').toLowerCase()]) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }

  const localeConfig = getLocaleConfig(locale);
  const canonicalPath = getLocalizedPath(localeConfig, 'guides');
  if (location.pathname.toLowerCase() !== canonicalPath.toLowerCase()) {
    return <Navigate to={canonicalPath} replace />;
  }

  const ui = getSectionText(localeConfig.lang);
  const g = ui.guides;
  const routeSlugs = getRouteSlugsForLang(localeConfig.lang);
  const displayCountry = getLocalizedCountryName(localeConfig, localeConfig.lang);
  const hasTemuInCountry = (localeConfig.stores || ['temu', 'aliexpress']).includes('temu');

  const ex20 = formatLocalPrice(20, localeConfig);
  const ex15 = formatLocalPrice(15, localeConfig);
  const ex5 = formatLocalPrice(5, localeConfig);
  const steps = g.steps(ex20, ex15, ex5);

  return (
    <Layout localeConfig={localeConfig} activeSection="guides">
      <SEOHead
        localeConfig={localeConfig}
        route={{ type: 'guides', storeFilter: null, slug: null }}
        routeSuffix={`/${routeSlugs.guides}`}
        coupons={[]}
      />

      <section className="mb-6 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="mb-2.5 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-[#3D6352]/15 border border-[#3D6352]/30 px-2.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#3D6352]">
          <BadgeDollarSign className="h-3.5 w-3.5 shrink-0" />
          <span className="break-words">{g.badge}</span>
        </div>

        <h1 className="mb-2 text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1F1B18] break-words">
          {g.title(displayCountry)}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-[#574B40] leading-relaxed break-words">
          {g.subtitle(ex20, ex15, ex5)}
        </p>
      </section>

      <div className="space-y-5 w-full max-w-full min-w-0">
        {/* Guide 1: Price Adjustment */}
        <article className="w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
          <div className="mb-3.5 flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#3D6352] text-[#FCF9F4] shrink-0">
              <BadgeDollarSign className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-[#1F1B18] break-words">
                {g.g1Title}
              </h2>
              <p className="text-xs font-semibold text-[#3D6352] break-words">{g.g1Sub}</p>
            </div>
          </div>

          <p className="mb-4 text-xs sm:text-sm leading-relaxed text-[#574B40] break-words">
            {hasTemuInCountry
              ? g.g1Desc(localeConfig.currencyCode)
              : `Todos tus pedidos en Temu realizados mediante Casillero en Miami (EE. UU.) incluyen garantía de precio por 30 días en USD. Si el precio del mismo artículo baja, reclama la diferencia en tres pasos:`}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
            {steps.map((s, idx) => (
              <div key={idx} className="min-w-0 rounded-xl border border-[#E5DAC9] bg-[#F6F2EA] p-3.5 sm:p-4">
                <span className="font-mono text-xs font-extrabold text-[#B85332]">{s.step}</span>
                <h3 className="mt-1 font-extrabold text-sm text-[#1F1B18] break-words">{s.title}</h3>
                <p className="mt-1 text-xs text-[#574B40] leading-relaxed break-words">{s.desc}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Guide 2: How to Stack 3 Discounts on AliExpress */}
        <article className="w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
          <div className="mb-3.5 flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#B85332] text-[#FCF9F4] shrink-0">
              <Layers className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-[#1F1B18] break-words">
                {g.g2Title}
              </h2>
              <p className="text-xs font-semibold text-[#B85332] break-words">
                {g.g2Sub(displayCountry)}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[#574B40] break-words">{g.g2Desc}</p>
          <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#1F1B18] list-disc list-inside break-words">
            {g.g2Bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </article>

        {/* Guide 3: Direct Shipping vs Miami Locker */}
        <article className="w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
          <div className="mb-3.5 flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#7A3B24] text-[#FCF9F4] shrink-0">
              <Truck className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-[#1F1B18] break-words">
                {g.g3Title}
              </h2>
              <p className="text-xs font-semibold text-[#7A3B24] break-words">{g.g3Sub}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[#574B40] break-words">
            {!hasTemuInCountry
              ? `Desde ${displayCountry}, Temu no cuenta con envío directo oficial, por lo que el uso de un Casillero en Miami (Florida ZIP 33166 o 33122) es indispensable para recibir tus compras con flete express en 5 a 8 días hábiles. En AliExpress, el envío directo (AliExpress Standard Shipping) está disponible a través del correo postal local, pero en la mayoría de los casos conviene más usar un casillero en Miami para evitar demoras aduaneras y recibir pedidos con seguimiento garantizado en tiempo récord.`
              : g.g3Desc(displayCountry)}
          </p>
        </article>
      </div>

      {/* Guía Oficial Completa de Compra y Métodos de Envío para el País */}
      <CouponStackingGuide localeConfig={localeConfig} />
      <div className="mt-8 sm:mt-10 w-full max-w-full min-w-0 rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
        <CountryFAQ localeConfig={localeConfig} />
      </div>
    </Layout>
  );
}

export function LegalPage({ type, isRootLegal = false }) {
  const { locale } = useParams();
  const location = useLocation();
  if (!isRootLegal && !LOCALE_MAP[(locale || '').toLowerCase()]) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }
  const localeConfig = getLocaleConfig(isRootLegal ? DEFAULT_LOCALE : locale);
  const canonicalPath = getLocalizedPath(localeConfig, type);
  if (!isRootLegal && location.pathname.toLowerCase() !== canonicalPath.toLowerCase()) {
    return <Navigate to={canonicalPath} replace />;
  }

  const { legal } = localeConfig.dict;
  const ui = getSectionText(localeConfig.lang);
  const routeSlugs = getRouteSlugsForLang(localeConfig.lang);
  const displayCountry = getLocalizedCountryName(localeConfig, localeConfig.lang);

  const isFaq = type === 'faq';
  const faqMeta = buildRouteSeoMeta(localeConfig, { type: 'faq' });
  const structuredDoc = getLegalDocument(type, localeConfig);

  const contentMap = {
    privacy: {
      title: structuredDoc?.title || legal.privacyTitle,
      body: structuredDoc?.subtitle || legal.privacyBody,
      suffix: `/${routeSlugs.privacy}`
    },
    impressum: {
      title: structuredDoc?.title || legal.impressumTitle || 'Impressum',
      body: structuredDoc?.subtitle || '',
      suffix: `/${routeSlugs.impressum || 'impressum'}`
    },
    terms: {
      title: structuredDoc?.title || legal.termsTitle,
      body: structuredDoc?.subtitle || legal.termsBody,
      suffix: `/${routeSlugs.terms}`
    },
    about: {
      title: structuredDoc?.title || legal.aboutTitle,
      body: structuredDoc?.subtitle || legal.aboutBody,
      suffix: `/${routeSlugs.about}`
    },
    contact: {
      title: structuredDoc?.title || legal.contactTitle,
      body: structuredDoc?.subtitle || legal.contactBody,
      suffix: `/${routeSlugs.contact}`
    },
    faq: {
      title: faqMeta.title.replace(/\s*\|\s*CuponesTech$/, ''),
      body: faqMeta.description,
      suffix: `/${routeSlugs.faq || 'faq'}`
    }
  };

  const current = contentMap[type] || contentMap.privacy;
  const crossLinkTo = isRootLegal
    ? (type === 'impressum' ? '/privacy-policy' : '/impressum')
    : getLocalizedPath(localeConfig, type === 'impressum' ? 'privacy' : 'impressum');
  const legalNavLinks = [
    { key: 'privacy', label: legal.privacyTitle, to: isRootLegal ? '/privacy-policy' : getLocalizedPath(localeConfig, 'privacy') },
    { key: 'impressum', label: legal.impressumTitle || 'Impressum', to: isRootLegal ? '/impressum' : getLocalizedPath(localeConfig, 'impressum') },
    { key: 'terms', label: legal.termsTitle, to: isRootLegal ? '/terms' : getLocalizedPath(localeConfig, 'terms') },
    { key: 'about', label: legal.aboutTitle, to: isRootLegal ? '/about' : getLocalizedPath(localeConfig, 'about') },
    { key: 'contact', label: legal.contactTitle, to: isRootLegal ? '/contact' : getLocalizedPath(localeConfig, 'contact') }
  ];

  return (
    <Layout localeConfig={localeConfig} activeSection="legal">
      <SEOHead
        localeConfig={localeConfig}
        route={{ type, storeFilter: null, slug: null }}
        routeSuffix={current.suffix}
        coupons={[]}
        isRoot={false}
      />
      <article className="rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-6 md:p-10 shadow-sm text-[#1F1B18] font-sans">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#1F1B18]">{current.title}</h1>
          {structuredDoc && (
            <span className="rounded-lg border border-[#D8C8B4] bg-[#F6F2EA] px-3 py-1 text-xs font-bold text-[#574B40]">
              {structuredDoc.uiLabels.updated} {structuredDoc.lastUpdated}
            </span>
          )}
        </div>
        <p className="text-sm md:text-base leading-relaxed text-[#574B40] mb-5">{current.body}</p>

        {!isFaq && (
          <nav className="mb-6 flex flex-wrap gap-1.5" aria-label={ui.legalHeader}>
            {legalNavLinks.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                  type === item.key
                    ? 'border-[#B85332] bg-[#B85332] text-[#FCF9F4]'
                    : 'border-[#D8C8B4] bg-[#F6F2EA] text-[#574B40] hover:border-[#B85332] hover:text-[#1F1B18]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        {structuredDoc && (
          <>
            <div className="mb-6 rounded-xl border border-[#D8C8B4] bg-[#F6F2EA] p-4 sm:p-5 text-xs sm:text-sm text-[#1F1B18] space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-sm sm:text-base font-extrabold text-[#B85332]">
                  {structuredDoc.operatorCardTitle}
                </h2>
                <Link
                  to={crossLinkTo}
                  className="text-xs font-bold text-[#B85332] underline hover:text-[#9E4224]"
                >
                  {structuredDoc.crossLinkLabel}
                </Link>
              </div>
              <p><strong>{structuredDoc.operator.name}</strong> — {structuredDoc.operator.platformName}</p>
              <p>{structuredDoc.operator.fullAddress}</p>
              <p>
                {structuredDoc.uiLabels.email}{' '}
                <a href={`mailto:${structuredDoc.operator.email}`} className="font-semibold text-[#B85332] underline">
                  {structuredDoc.operator.email}
                </a>
                {' · '}
                {structuredDoc.uiLabels.phone}{' '}
                <a href={`tel:${structuredDoc.operator.phoneHref}`} className="font-semibold text-[#1F1B18] underline">
                  {structuredDoc.operator.phone}
                </a>
              </p>
            </div>

            <div className="space-y-6 mb-6">
              {structuredDoc.sections.map((section, idx) => (
                <section key={idx} className="border-t border-[#E5DAC9] pt-5 first:border-t-0 first:pt-0">
                  <h2 className="mb-2.5 text-base sm:text-lg font-extrabold text-[#1F1B18]">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="mb-2.5 text-sm leading-relaxed text-[#574B40]">
                      {para}
                    </p>
                  ))}
                  {section.bullets?.length > 0 && (
                    <ul className="mt-2 list-disc list-inside space-y-1.5 text-sm text-[#574B40]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </>
        )}

        {isFaq && (
          <div className="my-6">
            <CountryFAQ localeConfig={localeConfig} />
          </div>
        )}

        <div className="rounded-xl border border-[#D8C8B4] bg-[#F6F2EA] p-4 text-xs text-[#574B40] space-y-2">
          <p><strong>{ui.regionLabel}</strong> {displayCountry} ({localeConfig.code.toUpperCase()})</p>
          <p><strong>{ui.currencyLabel}</strong> {localeConfig.currencyCode} ({localeConfig.currency})</p>
          <p><strong>{ui.cpaComplianceLabel}</strong> {ui.cpaComplianceText}</p>
        </div>
      </article>
    </Layout>
  );
}
