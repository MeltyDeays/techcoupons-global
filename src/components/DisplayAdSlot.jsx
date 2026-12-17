import React, { useEffect } from 'react';
import { getMonetizationConfig } from '../config/monetizationConfig.js';

export const ALLOWED_DISPLAY_AD_PLACEMENTS = ['guides', 'faq'];

export function isDisplayAdPlacementAllowed(placement) {
  return ALLOWED_DISPLAY_AD_PLACEMENTS.includes(String(placement || '').toLowerCase());
}

/**
 * Ranura de publicidad Display (Google AdSense / Journey / Ezoic).
 * REGLA ESTRICTA (R5): Solo se renderiza en páginas editoriales de guías o FAQ,
 * NUNCA junto al botón de copiar cupón ni en tarjetas de cupón.
 */
export default function DisplayAdSlot({ placement = '', localeConfig }) {
  const allowed = isDisplayAdPlacementAllowed(placement);
  const { displayAds } = getMonetizationConfig();
  const provider = displayAds.provider;

  const isConfigured = Boolean(
    (provider === 'adsense' && displayAds.adsenseClientId && displayAds.adsenseSlotGuide) ||
    (provider === 'ezoic' && displayAds.ezoicSiteId) ||
    (provider === 'journey' && displayAds.journeySiteId)
  );

  useEffect(() => {
    if (!allowed || !isConfigured || typeof document === 'undefined') return;

    if (provider === 'adsense' && !document.getElementById('ct-adsense-script')) {
      const s = document.createElement('script');
      s.id = 'ct-adsense-script';
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(displayAds.adsenseClientId)}`;
      document.head.appendChild(s);
    }

    if (provider === 'adsense' && typeof window !== 'undefined') {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ignore duplicate push
      }
    }
  }, [allowed, isConfigured, provider, displayAds.adsenseClientId]);

  if (!allowed || !isConfigured) {
    return null;
  }

  const isEs = localeConfig?.lang === 'es';

  return (
    <aside
      aria-label={isEs ? 'Publicidad editorial' : 'Editorial advertisement'}
      data-ad-placement={placement}
      data-ad-provider={provider}
      className="my-6 rounded-2xl border border-[#DED4C6] bg-[#F6F2EA] p-4 text-center"
    >
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-[#7A6B5E]">
        {isEs ? 'Publicidad' : 'Advertisement'}
      </span>

      {provider === 'adsense' && (
        <ins
          className="adsbygoogle block"
          style={{ display: 'block' }}
          data-ad-client={displayAds.adsenseClientId}
          data-ad-slot={displayAds.adsenseSlotGuide}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      )}

      {provider === 'ezoic' && (
        <div id={`ezoic-pub-ad-placeholder-${displayAds.ezoicSiteId}`} className="min-h-[90px]" />
      )}

      {provider === 'journey' && (
        <div id={`journey-ad-${displayAds.journeySiteId}`} className="min-h-[90px]" />
      )}
    </aside>
  );
}
