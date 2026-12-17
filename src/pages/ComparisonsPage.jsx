import React from 'react';
import { useParams, useLocation, Navigate, Link } from 'react-router-dom';
import { getLocaleConfig, LOCALE_MAP, DEFAULT_LOCALE } from '../config/locales.js';
import {
  getSectionText,
  getLocalizedPath,
  getRouteSlugsForLang,
  getLocalizedCountryName
} from '../data/multilingualSections.js';
import { getMonetizationConfig } from '../config/monetizationConfig.js';
import { BASE_COMPARISONS } from '../data/comparisonsData.js';
import { trackOutboundClick } from '../utils/analytics.js';
import Layout from '../components/Layout.jsx';
import SEOHead from '../components/SEOHead.jsx';
import FeaturedDealSlot from '../components/FeaturedDealSlot.jsx';
import { Scale, ExternalLink, Gamepad2, Store, ShieldCheck } from 'lucide-react';

export default function ComparisonsPage() {
  const { locale } = useParams();
  const location = useLocation();
  if (!LOCALE_MAP[(locale || '').toLowerCase()]) {
    return <Navigate to={`/${DEFAULT_LOCALE}`} replace />;
  }

  const localeConfig = getLocaleConfig(locale);
  const canonicalPath = getLocalizedPath(localeConfig, 'comparisons');
  if (location.pathname.toLowerCase() !== canonicalPath.toLowerCase()) {
    return <Navigate to={canonicalPath} replace />;
  }

  const isEs = localeConfig.lang === 'es';
  const ui = getSectionText(localeConfig.lang);
  const routeSlugs = getRouteSlugsForLang(localeConfig.lang);
  const displayCountry = getLocalizedCountryName(localeConfig, localeConfig.lang);
  const monetization = getMonetizationConfig();
  const activeDigitalPartners = monetization.digitalPartners.filter(
    (p) => p.configured && /^https?:\/\//i.test(p.url)
  );
  const activePhysicalStores = monetization.physicalStores.filter(
    (st) => st.configured && /^https?:\/\//i.test(st.url)
  );
  const showDigitalPartners = Boolean(monetization.flags.digitalPartners && activeDigitalPartners.length > 0);
  const showPhysicalStores = Boolean(monetization.flags.multiStore && activePhysicalStores.length > 0);

  const heroTitle = (() => {
    if (showDigitalPartners && showPhysicalStores) {
      return isEs
        ? `Comparativas de Periféricos, Tiendas y Claves Digitales (${displayCountry})`
        : `Hardware Comparisons, Multi-Store & Digital Deals (${displayCountry})`;
    }
    if (showDigitalPartners) {
      return isEs
        ? `Comparativas de Periféricos Gaming y Claves Digitales (${displayCountry})`
        : `Gaming Peripherals & Digital Partner Comparisons (${displayCountry})`;
    }
    if (showPhysicalStores) {
      return isEs
        ? `Comparativas de Periféricos y Tiendas Verificadas (${displayCountry})`
        : `Hardware Comparisons & Verified Store Deals (${displayCountry})`;
    }
    return isEs
      ? `Comparativas de Periféricos Gaming y Hardware < $50 (${displayCountry})`
      : `Gaming Peripherals & Hardware Comparisons < $50 (${displayCountry})`;
  })();

  const heroDescription = (() => {
    if (showDigitalPartners && showPhysicalStores) {
      return isEs
        ? 'Guías rápidas de compra bajo $50 USD combinables con los cupones de carrito activos hoy, tiendas alternativas y partners digitales.'
        : 'Curated hardware buying guides under $50 USD designed to stack with today’s verified cart coupons, multi-store deals, and digital partners.';
    }
    if (showDigitalPartners) {
      return isEs
        ? 'Guías rápidas de hardware bajo $50 USD combinables con los cupones de carrito activos hoy, enlaces verificados y partners digitales.'
        : 'Curated hardware buying guides under $50 USD designed to stack with today’s active cart coupons, verified links, and digital partners.';
    }
    if (showPhysicalStores) {
      return isEs
        ? 'Guías rápidas de hardware bajo $50 USD combinables con los cupones de carrito activos hoy, enlaces verificados y tiendas alternativas.'
        : 'Curated hardware buying guides under $50 USD designed to stack with today’s active cart coupons, verified links, and multi-store deals.';
    }
    return isEs
      ? 'Guías rápidas de compra en hardware y periféricos gaming bajo $50 USD combinables con los cupones de carrito activos hoy y enlaces verificados.'
      : 'Curated gaming peripherals and hardware buying guides under $50 USD designed to stack with today’s active cart coupons and verified links.';
  })();

  return (
    <Layout localeConfig={localeConfig} activeSection="comparisons">
      <SEOHead
        localeConfig={localeConfig}
        route={{ type: 'comparisons', storeFilter: null, slug: null }}
        routeSuffix={`/${routeSlugs.comparisons || 'comparisons'}`}
        coupons={[]}
      />

      <section className="mb-6 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="mb-2.5 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-[#B85332]/12 border border-[#B85332]/30 px-2.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#B85332]">
          <Scale className="h-3.5 w-3.5 shrink-0" />
          <span>{isEs ? 'COMPARATIVAS HARDWARE & GAMING < $50' : 'HARDWARE & GAMING COMPARISONS < $50'}</span>
        </div>

        <h1 className="mb-2 text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1F1B18] break-words">
          {heroTitle}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-[#574B40] leading-relaxed break-words">
          {heroDescription}
        </p>

        <div className="mt-4">
          <Link
            to={`/${localeConfig.code}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#B85332] px-4 py-2 text-xs font-extrabold text-[#FCF9F4] hover:bg-[#9E4224] transition"
          >
            <span>{isEs ? 'Ver cupones activos de hoy →' : "View today's active coupons →"}</span>
          </Link>
        </div>
      </section>

      <FeaturedDealSlot localeConfig={localeConfig} limit={2} />

      {/* Comparativas base < $50 */}
      <div className="space-y-5 mb-8">
        {BASE_COMPARISONS.map((comp) => (
          <article
            key={comp.id}
            className="rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 shadow-sm"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#1F1B18]">
                {isEs ? comp.titleEs : comp.titleEn}
              </h2>
              <span className="rounded-lg border border-[#D8C8B4] bg-[#F6F2EA] px-2.5 py-0.5 text-[10px] font-bold text-[#6E6055]">
                {comp.updatedAt}
              </span>
            </div>
            <p className="mb-4 text-xs sm:text-sm text-[#574B40] leading-relaxed">
              {isEs ? comp.summaryEs : comp.summaryEn}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {comp.picks.map((pick) => (
                <div
                  key={pick.model}
                  className="flex flex-col justify-between rounded-xl border border-[#D8C8B4] bg-[#F6F2EA] p-4"
                >
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="rounded bg-[#1F1B18] px-2 py-0.5 text-[10px] font-extrabold text-[#FCF9F4]">
                        {pick.brand}
                      </span>
                      <span className="font-mono text-xs font-extrabold text-[#B85332]">
                        {pick.priceRange}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#1F1B18]">{pick.model}</h3>
                    <p className="mt-1 text-[11px] font-semibold text-[#3D6352]">
                      {pick.sensor} · {pick.weight}
                    </p>
                    <p className="mt-1.5 text-xs text-[#574B40]">
                      {isEs ? pick.bestForEs : pick.bestForEn}
                    </p>
                  </div>

                  <a
                    href={pick.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={() =>
                      trackOutboundClick({
                        locale: localeConfig.code,
                        country: localeConfig.iso,
                        store: pick.store,
                        productId: pick.model,
                        destinationUrl: pick.url,
                        clickType: 'comparison_pick_cta',
                        sourceSection: 'comparisons_page'
                      })
                    }
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B85332] px-3 py-2 text-xs font-extrabold text-[#FCF9F4] hover:bg-[#9E4224] transition"
                  >
                    <span>{isEs ? 'Ver precio actual' : 'Check current price'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Afiliados Digitales / Gaming / VPN */}
      {showDigitalPartners && (
        <section className="mb-8 rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-[#B85332]" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#1F1B18]">
              {isEs ? 'Claves Digitales, Gaming y VPN Recomendadas' : 'Digital Gaming Keys & Privacy VPN Partners'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeDigitalPartners.map((partner) => (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() =>
                  trackOutboundClick({
                    locale: localeConfig.code,
                    country: localeConfig.iso,
                    store: partner.id,
                    destinationUrl: partner.url,
                    clickType: 'digital_partner_click',
                    sourceSection: 'comparisons_digital_partners'
                  })
                }
                className="group flex flex-col justify-between rounded-xl border border-[#D8C8B4] bg-[#F6F2EA] p-3.5 hover:border-[#B85332] transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-extrabold text-[#1F1B18] group-hover:text-[#B85332]">
                      {partner.name}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#6E6055]" />
                  </div>
                  <p className="text-[11px] text-[#574B40]">
                    {isEs ? partner.descriptionEs : partner.descriptionEn}
                  </p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase text-[#B85332]">
                  <ShieldCheck className="h-3 w-3" />
                  {isEs ? 'Ir a la tienda →' : 'Visit partner →'}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Otras tiendas físicas (Admitad, Amazon OneLink, Mercado Libre) */}
      {showPhysicalStores && (
        <section className="rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Store className="h-5 w-5 text-[#3D6352]" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#1F1B18]">
              {isEs ? 'Tiendas Globales y Regionales Verificadas' : 'Verified Global & Regional Stores'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activePhysicalStores.map((st) => (
              <a
                key={st.id}
                href={st.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() =>
                  trackOutboundClick({
                    locale: localeConfig.code,
                    country: localeConfig.iso,
                    store: st.id,
                    destinationUrl: st.url,
                    clickType: 'multi_store_click',
                    sourceSection: 'comparisons_multi_store'
                  })
                }
                className="group flex flex-col justify-between rounded-xl border border-[#D8C8B4] bg-[#F6F2EA] p-3.5 hover:border-[#3D6352] transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-extrabold text-[#1F1B18] group-hover:text-[#3D6352]">
                      {st.name}
                    </span>
                    <span className="rounded bg-[#E5DAC9] px-1.5 py-0.5 text-[9px] font-bold text-[#574B40]">
                      {st.network}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#574B40]">
                    {isEs ? st.noteEs : st.noteEn}
                  </p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase text-[#3D6352]">
                  <span>{ui.navAll || 'Open'}</span>
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </Layout>
  );
}
