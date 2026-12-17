import React from 'react';
import { useParams, useLocation, Navigate } from 'react-router-dom';
import { getLocaleConfig, LOCALE_MAP, DEFAULT_LOCALE, formatLocalPrice } from '../config/locales.js';
import {
  getSectionText,
  getLocalizedPath,
  getRouteSlugsForLang,
  getLocalizedCountryName
} from '../data/multilingualSections.js';
import Layout from '../components/Layout.jsx';
import SEOHead from '../components/SEOHead.jsx';
import DisplayAdSlot from '../components/DisplayAdSlot.jsx';
import { CouponStackingGuide, CountryFAQ } from '../components/NativeSEOGuide.jsx';
import { BadgeDollarSign, Layers, Truck } from 'lucide-react';

export default function GuidesPage() {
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

      {/* Display Ads estrictamente restringido a páginas editoriales de guías */}
      <DisplayAdSlot placement="guides" localeConfig={localeConfig} />

      <CouponStackingGuide localeConfig={localeConfig} />
      <div className="mt-8 sm:mt-10 w-full max-w-full min-w-0 rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-6 md:p-8 shadow-sm">
        <CountryFAQ localeConfig={localeConfig} />
      </div>
    </Layout>
  );
}
