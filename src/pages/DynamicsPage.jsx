import React, { useState } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import { getLocaleConfig, LOCALE_MAP, DEFAULT_LOCALE } from '../config/locales.js';
import {
  getSectionText,
  getLocalizedPath,
  getRouteSlugsForLang,
  getLocalizedCountryName
} from '../data/multilingualSections.js';
import { AFFILIATE_CONFIG } from '../config/affiliateConfig.js';
import { trackOutboundClick } from '../utils/analytics.js';
import Layout from '../components/Layout.jsx';
import SEOHead from '../components/SEOHead.jsx';
import {
  Info,
  Copy,
  Check,
  Gamepad2,
  ExternalLink,
  ShieldCheck,
  X
} from 'lucide-react';

export default function DynamicsPage() {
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
              onClick={() => {
                trackOutboundClick({
                  locale: localeConfig.code,
                  country: localeConfig.iso,
                  store: selectedDynamic.storeKey || 'aliexpress',
                  couponCode: selectedDynamic.code,
                  destinationUrl: selectedDynamic.storeKey === 'aliexpress' ? aliUrl : temuUrl,
                  clickType: 'dynamic_modal_cta',
                  sourceSection: 'dynamics_page'
                });
                setSelectedDynamic(null);
              }}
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
