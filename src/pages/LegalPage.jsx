import React from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import { getLocaleConfig, LOCALE_MAP, DEFAULT_LOCALE, buildRouteSeoMeta } from '../config/locales.js';
import { getLegalDocument } from '../data/legalContent.js';
import {
  getSectionText,
  getLocalizedPath,
  getRouteSlugsForLang,
  getLocalizedCountryName
} from '../data/multilingualSections.js';
import Layout from '../components/Layout.jsx';
import SEOHead from '../components/SEOHead.jsx';
import DisplayAdSlot from '../components/DisplayAdSlot.jsx';
import { CountryFAQ } from '../components/NativeSEOGuide.jsx';

export default function LegalPage({ type, isRootLegal = false }) {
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
            <DisplayAdSlot placement="faq" localeConfig={localeConfig} />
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
