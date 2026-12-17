import React from 'react';
import { ExternalLink, Sparkles, Clock } from 'lucide-react';
import { getSectionText } from '../data/multilingualSections.js';
import { getCouponLabels } from '../data/couponLabelsI18n.js';
import { resolveCouponExpiration } from '../data/couponLifecycle.js';
import { formatExpirationLabel } from './CouponCard.jsx';
import { trackOutboundClick } from '../utils/analytics.js';

export default function CampaignCard({ campaign, localeConfig }) {
  const { dict } = localeConfig;
  const ui = getSectionText(localeConfig.lang);
  const { req: reqLabels, card: cardLabels, campaigns: campLabels } = getCouponLabels(localeConfig.lang);
  const expirationInfo = resolveCouponExpiration(campaign);
  const expirationBadge = formatExpirationLabel(expirationInfo, localeConfig, dict, cardLabels);
  const isTemu = campaign.store === 'temu';
  const showDiscountPill = campaign.discountType === 'percent' && Number(campaign.discountValue) > 1;
  const channelLabel = reqLabels.channel?.[campaign.channel] || reqLabels.channel.both;

  return (
    <article className="group flex w-full max-w-full min-w-0 flex-col justify-between rounded-xl border border-[#DED4C6] border-l-4 border-l-[#B85332] bg-[#FCF9F4] p-3.5 sm:p-4 font-sans shadow-[0_4px_20px_-6px_rgba(31,27,24,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B85332]/70 hover:shadow-[0_12px_26px_-8px_rgba(184,83,50,0.16)]">
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${
              isTemu
                ? 'bg-[#B85332]/12 text-[#9E4224] border-[#B85332]/30'
                : 'bg-[#7A3B24]/12 text-[#6E331D] border-[#7A3B24]/30'
            }`}
          >
            {isTemu ? ui.storeBadgeTemu : ui.storeBadgeAli}
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg border border-[#3D6352]/25 bg-[#3D6352]/10 px-2 py-0.5 text-[10px] font-bold text-[#2A573F]">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>{campLabels.noCodeBadge}</span>
          </span>
        </div>

        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          {showDiscountPill && (
            <span className="inline-flex items-center rounded-md bg-[#B85332] px-2 py-0.5 text-[11px] font-black text-[#FCF9F4]">
              {campLabels.upToOff(campaign.discountValue)}
            </span>
          )}
          <span className="inline-flex items-center rounded-md border border-[#D8C8B4] bg-[#F0E9DF] px-2 py-0.5 text-[10px] font-bold text-[#574B40]">
            {channelLabel}
          </span>
          {expirationBadge && (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#D8C8B4] bg-[#F6F2EA] px-2 py-0.5 text-[10px] font-semibold text-[#574B40]">
              <Clock className="h-3 w-3 text-[#B85332] shrink-0" />
              <span>{expirationBadge}</span>
            </span>
          )}
        </div>

        <h3 className="mb-1.5 text-sm sm:text-[15px] font-extrabold leading-snug text-[#1F1B18] group-hover:text-[#B85332] transition-colors line-clamp-2 break-words">
          {campaign.title}
        </h3>

        <p className="mb-3 text-[11px] leading-snug text-[#6E6055]">
          {campLabels.autoDiscountNote}
        </p>
      </div>

      <a
        href={campaign.affiliateLink}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={() =>
          trackOutboundClick({
            locale: localeConfig?.code,
            country: localeConfig?.iso,
            store: campaign.store,
            couponId: campaign.id,
            destinationUrl: campaign.affiliateLink,
            clickType: 'campaign_card_cta',
            sourceSection: 'campaign_card'
          })
        }
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B85332] px-3.5 py-2.5 text-xs font-extrabold text-[#FCF9F4] shadow-xs transition hover:bg-[#9E4224]"
      >
        <span>{campLabels.ctaLabel}</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
      </a>
    </article>
  );
}
