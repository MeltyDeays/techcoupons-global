import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import {
  getLocaleConfig,
  LOCALE_MAP,
  DEFAULT_LOCALE,
  detectBrowserLocale,
  CATEGORY_SLUGS
} from './config/locales.js';
import { getCouponsForLocale, getCampaignsForLocale } from './data/couponsGenerator.js';
import { getCouponLabels } from './data/couponLabelsI18n.js';
import {
  getSectionText,
  getLocalizedCategoryPath,
  resolveCanonicalCategory,
  getLocalizedCountryName
} from './data/multilingualSections.js';
import Layout from './components/Layout.jsx';
import SEOHead from './components/SEOHead.jsx';
import CouponCard from './components/CouponCard.jsx';
import CampaignCard from './components/CampaignCard.jsx';
import HotDealsGrid from './components/HotDealsGrid.jsx';
import EventCountdownBanner from './components/EventCountdownBanner.jsx';
import CartSavingsCalculator from './components/CartSavingsCalculator.jsx';
import FeaturedDealSlot from './components/FeaturedDealSlot.jsx';
import { isNewUserCoupon } from './data/couponLifecycle.js';
import {
  Search,
  Info,
  Gamepad2,
  LayoutGrid,
  Monitor,
  Home,
  Wifi,
  Smartphone,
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

  const coupons = liveCoupons !== null
    ? liveCoupons
    : getCouponsForLocale(localeConfig.code, {
        storeFilter,
        categoryFilter
      });

  const campaigns = liveCampaigns !== null
    ? liveCampaigns
    : getCampaignsForLocale(localeConfig.code, { storeFilter });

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

      {/* R3: Calculadora de carrito y sugerencia de producto relleno */}
      {!isTemuOnly && <CartSavingsCalculator localeConfig={localeConfig} coupons={coupons} />}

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
            {campaigns.map((campaign, idx) => (
              <CampaignCard key={campaign.id} campaign={campaign} localeConfig={localeConfig} featured={idx === 0 && !campaign.isEvergreen} />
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

      {/* Automatic Event Calendar & Live Countdown Banner + Direct Affiliate CTA */}
      <EventCountdownBanner
        localeConfig={localeConfig}
        storeFilter={storeFilter}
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

      {!isTemuOnly && (
        <FeaturedDealSlot localeConfig={localeConfig} categoryFilter={categoryFilter} limit={2} />
      )}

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
