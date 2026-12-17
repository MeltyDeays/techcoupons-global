import React from 'react';
import { ExternalLink, Sparkles, Clock } from 'lucide-react';
import { getSectionText } from '../data/multilingualSections.js';
import { getCouponLabels } from '../data/couponLabelsI18n.js';
import { resolveCouponExpiration } from '../data/couponLifecycle.js';
import { formatExpirationLabel } from './CouponCard.jsx';
import { trackOutboundClick } from '../utils/analytics.js';

export default function CampaignCard({ campaign, localeConfig, featured = false }) {
  const { dict } = localeConfig;
  const ui = getSectionText(localeConfig.lang);
  const { req: reqLabels, card: cardLabels, campaigns: campLabels } = getCouponLabels(localeConfig.lang);
  const expirationInfo = resolveCouponExpiration(campaign);
  const isEvergreen = Boolean(campaign.isEvergreen);
  const expirationBadge = isEvergreen
    ? (campLabels.evergreenBadge || 'Ongoing offer')
    : formatExpirationLabel(expirationInfo, localeConfig, dict, cardLabels);
  const isTemu = campaign.store === 'temu';
  const showDiscountPill = campaign.discountType === 'percent' && Number(campaign.discountValue) >= 10;
  const channelLabel = reqLabels.channel?.[campaign.channel] || reqLabels.channel.both;
  const summaryText = campaign.appliesToText && campaign.appliesToText.length >= 12
    ? campaign.appliesToText
    : campLabels.autoDiscountNote;
  const isHero = featured && !isEvergreen;

  return (
    <article
      className={`group flex w-full max-w-full min-w-0 flex-col justify-between rounded-xl font-sans transition-all duration-200 hover:-translate-y-0.5 ${
        isHero
          ? 'sm:col-span-2 lg:col-span-3 border-2 border-[#B85332] bg-gradient-to-r from-[#1F1B18] via-[#2F211B] to-[#4A2315] p-4 sm:p-5 text-[#FCF9F4] shadow-[0_10px_28px_-10px_rgba(184,83,50,0.45)]'
          : 'border border-[#DED4C6] border-l-4 border-l-[#B85332] bg-[#FCF9F4] p-3.5 sm:p-4 shadow-[0_4px_20px_-6px_rgba(31,27,24,0.06)] hover:border-[#B85332]/70 hover:shadow-[0_12px_26px_-8px_rgba(184,83,50,0.16)]'
      }`}
    >
      <div className={isHero ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0' : 'min-w-0'}>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {isHero && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#B85332] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#FCF9F4]">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span>{campLabels.featuredBadge || 'Featured Event'}</span>
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${
                  isHero
                    ? 'bg-[#FCF9F4]/10 text-[#FCF9F4] border-[#FCF9F4]/25'
                    : isTemu
                      ? 'bg-[#B85332]/12 text-[#9E4224] border-[#B85332]/30'
                      : 'bg-[#7A3B24]/12 text-[#6E331D] border-[#7A3B24]/30'
                }`}
              >
                {isTemu ? ui.storeBadgeTemu : ui.storeBadgeAli}
              </span>
            </div>

            {!isHero && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#3D6352]/25 bg-[#3D6352]/10 px-2 py-0.5 text-[10px] font-bold text-[#2A573F]">
                <Sparkles className="h-3 w-3 shrink-0" />
                <span>{campLabels.noCodeBadge}</span>
              </span>
            )}
          </div>

          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            {showDiscountPill && (
              <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-black ${
                isHero ? 'bg-[#E0A838] text-[#1F1B18]' : 'bg-[#B85332] text-[#FCF9F4]'
              }`}>
                {campLabels.upToOff(campaign.discountValue)}
              </span>
            )}
            <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold ${
              isHero
                ? 'border-[#FCF9F4]/20 bg-[#FCF9F4]/10 text-[#F6F2EA]'
                : 'border-[#D8C8B4] bg-[#F0E9DF] text-[#574B40]'
            }`}>
              {channelLabel}
            </span>
            {expirationBadge && (
              <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                isHero
                  ? 'border-[#E0A838]/40 bg-[#E0A838]/15 text-[#FDE68A]'
                  : 'border-[#D8C8B4] bg-[#F6F2EA] text-[#574B40]'
              }`}>
                <Clock className={`h-3 w-3 shrink-0 ${isHero ? 'text-[#E0A838]' : 'text-[#B85332]'}`} />
                <span>{expirationBadge}</span>
              </span>
            )}
          </div>

          <h3 className={`mb-1.5 font-extrabold leading-snug line-clamp-2 break-words ${
            isHero
              ? 'text-base sm:text-xl text-[#FCF9F4]'
              : 'text-sm sm:text-[15px] text-[#1F1B18] group-hover:text-[#B85332] transition-colors'
          }`}>
            {campaign.title}
          </h3>

          <p className={`${isHero ? 'mb-0 text-xs text-[#E7DDD0]' : 'mb-3 text-[11px] text-[#6E6055]'} leading-snug line-clamp-2`}>
            {summaryText}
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
              sourceSection: isHero ? 'campaign_featured' : 'campaign_card'
            })
          }
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-extrabold shadow-xs transition shrink-0 ${
            isHero
              ? 'w-full sm:w-auto bg-[#B85332] px-5 py-3 text-xs sm:text-sm text-[#FCF9F4] hover:bg-[#9E4224]'
              : 'w-full bg-[#B85332] px-3.5 py-2.5 text-xs text-[#FCF9F4] hover:bg-[#9E4224]'
          }`}
        >
          <span>{campLabels.ctaLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
}
