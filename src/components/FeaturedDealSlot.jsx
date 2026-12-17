import React from 'react';
import { Sparkles, ExternalLink, Award } from 'lucide-react';
import { getMonetizationConfig } from '../config/monetizationConfig.js';
import { trackOutboundClick } from '../utils/analytics.js';

export default function FeaturedDealSlot({ localeConfig, categoryFilter = null, limit = 2 }) {
  const cfg = getMonetizationConfig();
  if (!cfg.flags.featuredDeals || !cfg.featuredDeals.length) return null;

  const isEs = localeConfig?.lang === 'es';
  const matching = categoryFilter
    ? cfg.featuredDeals.filter((d) => !d.category || d.category === categoryFilter)
    : cfg.featuredDeals;
  const deals = (matching.length > 0 ? matching : cfg.featuredDeals).slice(0, limit);

  if (!deals.length) return null;

  return (
    <section
      aria-label={isEs ? 'Ofertas Destacadas Patrocinadas' : 'Sponsored Featured Deals'}
      className="mb-5 sm:mb-6 w-full max-w-full min-w-0 rounded-2xl border border-[#D4A359]/60 bg-gradient-to-r from-[#FFFDF7] via-[#F8F2E6] to-[#FCF9F4] p-4 sm:p-5 shadow-sm"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-[#B85332] shrink-0" />
          <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1F1B18]">
            {isEs ? 'Selección Destacada de Marcas (Patrocinado)' : 'Featured Brand Picks (Sponsored)'}
          </h2>
        </div>
        <span className="rounded-md border border-[#D8C8B4] bg-[#F6F2EA] px-2 py-0.5 text-[10px] font-bold text-[#6E6055]">
          {isEs ? 'Espacio Patrocinado' : 'Sponsored Placement'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#DED4C6] bg-[#FCF9F4] p-3.5 shadow-2xs"
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#B85332]/12 border border-[#B85332]/30 px-2 py-0.5 text-[10px] font-extrabold text-[#9E4224]">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span>{deal.brand}</span>
                </span>
                <span className="text-[10px] font-bold text-[#6E6055]">
                  {isEs ? deal.badgeEs : deal.badgeEn}
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#1F1B18] leading-snug">
                {isEs ? deal.titleEs : deal.titleEn}
              </h3>
              <p className="mt-1 text-[11px] text-[#574B40]">
                {isEs ? deal.highlightEs : deal.highlightEn}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#E5DAC9] pt-2.5">
              <span className="font-mono text-xs font-extrabold text-[#B85332]">
                {deal.priceLabel}
              </span>
              <a
                href={deal.targetUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() =>
                  trackOutboundClick({
                    locale: localeConfig?.code,
                    country: localeConfig?.iso,
                    store: deal.store || 'aliexpress',
                    productId: deal.id,
                    destinationUrl: deal.targetUrl,
                    clickType: 'featured_deal_cta',
                    sourceSection: 'featured_deal_slot'
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F1B18] px-3 py-1.5 text-[11px] font-extrabold text-[#FCF9F4] hover:bg-[#B85332] transition"
              >
                <span>{isEs ? 'Ver oferta' : 'View offer'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
