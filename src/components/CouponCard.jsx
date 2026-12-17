import React, { useState } from 'react';
import { getSectionText } from '../data/multilingualSections.js';
import { getCouponLabels } from '../data/couponLabelsI18n.js';
import { resolveCouponExpiration, isNewUserCoupon } from '../data/couponLifecycle.js';
import { trackOutboundClick } from '../utils/analytics.js';
import {
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Tag,
  X,
  Monitor,
  Gamepad2,
  Home,
  Wifi,
  Smartphone,
  ShoppingCart,
  Eye,
  Shirt,
  Sparkles,
  Wrench,
  Puzzle,
  Bike,
  PawPrint,
  Baby,
  Users,
  UserCheck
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

export function formatExpirationLabel(info, localeConfig, dict, cardLabels) {
  if (!info) return dict?.expiresLabel || '';
  if (info.isExpired) {
    return cardLabels.expired;
  }
  if (!isFinite(info.timeRemainingMs)) {
    return cardLabels.evergreen;
  }

  const days = Math.floor(info.timeRemainingMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((info.timeRemainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 14) {
    try {
      const expDate = new Date(info.expiresAt);
      const formatted = expDate.toLocaleDateString(localeConfig?.code || 'en-US', { month: 'short', day: 'numeric' });
      return cardLabels.thruDate(formatted);
    } catch {
      return dict?.expiresLabel || '';
    }
  }
  if (days > 1) {
    return cardLabels.expiresInDays(days);
  }
  if (days === 1) {
    return cardLabels.expiresTomorrow;
  }
  if (hours > 0) {
    return cardLabels.expiresTodayHours(hours);
  }
  return cardLabels.expiresToday;
}

export default function CouponCard({ coupon, localeConfig }) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const { dict } = localeConfig;
  const ui = getSectionText(localeConfig.lang);
  const { req: reqLabels, card: cardLabels } = getCouponLabels(localeConfig.lang);
  const expirationInfo = resolveCouponExpiration(coupon);
  const expirationBadge = formatExpirationLabel(expirationInfo, localeConfig, dict, cardLabels);

  // Step 1: Copiar código al portapapeles, revelar en tarjeta, abrir tienda oficial en nueva pestaña (inyección de cookie) y mostrar modal explicativo
  const handleRevealAndCopy = async () => {
    // Abrir inmediatamente la tienda oficial en nueva pestaña con tu tracking de afiliado (deposita la cookie de 3 días de AliExpress Portals)
    if (coupon.affiliateLink) {
      trackOutboundClick({
        locale: localeConfig?.code,
        country: localeConfig?.iso,
        store: coupon.store,
        couponId: coupon.id,
        couponCode: coupon.code,
        destinationUrl: coupon.affiliateLink,
        clickType: 'coupon_reveal',
        sourceSection: 'coupon_card'
      });
      try {
        window.open(coupon.affiliateLink, '_blank', 'noopener');
      } catch {
        // Fallback en caso de bloqueo estricto de popups
      }
    }

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(coupon.code);
      }
    } catch {
      // Fallback silent
    }
    setRevealed(true);
    setCopied(true);
    setModalOpen(true);
    setTimeout(() => setCopied(false), 4000);
  };

  const handleCopyPrimaryAgain = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(coupon.code);
      }
    } catch {
      // Fallback silent
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleCopyBackup = async (e) => {
    e.stopPropagation();
    if (!coupon.backupCode) return;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(coupon.backupCode);
      }
    } catch {
      // Fallback silent
    }
    setCopiedBackup(true);
    setTimeout(() => setCopiedBackup(false), 3000);
  };

  const isTemu = coupon.store === 'temu';
  const isNewUser = isNewUserCoupon(coupon);
  const CategoryIcon = CATEGORY_ICONS[coupon.category] || Tag;
  const shortCatLabel = ui.catShort?.[coupon.category] || coupon.categoryLabel;
  const maskedCode =
    coupon.code.length > 4 ? `${coupon.code.slice(0, 4)}••••` : `${coupon.code.slice(0, 2)}•••`;

  return (
    <>
      <article
        className={`group relative flex w-full max-w-full min-w-0 overflow-hidden flex-col justify-between rounded-xl font-sans transition-all duration-200 hover:-translate-y-0.5 p-3.5 sm:p-4 ${
          isNewUser
            ? 'border-2 border-[#E0A838] bg-gradient-to-b from-[#FFFDF7] to-[#FCF9F4] shadow-[0_4px_20px_-6px_rgba(217,119,6,0.14)] hover:border-[#D97706] hover:shadow-[0_12px_26px_-8px_rgba(217,119,6,0.22)] border-l-4 border-l-[#D97706]'
            : 'border border-[#DED4C6] bg-[#FCF9F4] shadow-[0_4px_20px_-6px_rgba(31,27,24,0.06)] hover:border-[#3D6352]/60 hover:shadow-[0_12px_26px_-8px_rgba(61,99,82,0.14)] border-l-4 border-l-[#3D6352]'
        }`}
      >
        <div className="min-w-0">
          {/* Prominent Eligibility Banner: New Accounts vs All Users */}
          {isNewUser ? (
            <div className="mb-2 flex items-center justify-between gap-1.5 rounded-lg bg-gradient-to-r from-[#FEF3C7] via-[#FDE68A]/70 to-[#FEF3C7] border border-[#F59E0B]/50 px-2 py-0.5 text-[10px] font-black text-[#92400E] shadow-2xs">
              <div className="flex items-center gap-1 min-w-0">
                <Sparkles className="h-3 w-3 text-[#D97706] shrink-0" />
                <span className="uppercase tracking-wider truncate">
                  {cardLabels.newAccountsBanner}
                </span>
              </div>
              <span className="text-[9px] font-extrabold uppercase rounded bg-[#F59E0B]/25 text-[#78350F] px-1.5 py-0.5 shrink-0 border border-[#F59E0B]/30">
                {cardLabels.newUserTag}
              </span>
            </div>
          ) : (
            <div className="mb-2 flex items-center justify-between gap-1.5 rounded-lg bg-[#3D6352]/10 border border-[#3D6352]/25 px-2 py-0.5 text-[10px] font-bold text-[#2A573F]">
              <div className="flex items-center gap-1 min-w-0">
                <Users className="h-3 w-3 text-[#2A573F] shrink-0" />
                <span className="uppercase tracking-wider truncate">
                  {cardLabels.allShoppersBanner}
                </span>
              </div>
              <span className="text-[9px] font-bold rounded bg-[#3D6352]/15 text-[#1F4431] px-1.5 py-0.5 shrink-0 border border-[#3D6352]/20">
                {cardLabels.allAccountsTag}
              </span>
            </div>
          )}

          {/* Top bar: Localized Store Badge + Clean Category Pill */}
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

            {shortCatLabel && (
            <span className="inline-flex min-w-0 max-w-full sm:max-w-[60%] items-center gap-1 rounded-lg bg-[#F0E9DF] border border-[#D8C8B4] px-2 py-0.5 text-[10px] font-bold text-[#574B40] truncate">
              <CategoryIcon className="h-3 w-3 text-[#B85332] shrink-0" />
              <span className="truncate">{shortCatLabel}</span>
            </span>
            )}
          </div>

          {/* Direct Checkout Usage Tag + Eligibility Badge */}
          <div className="mb-2 flex flex-wrap items-center gap-1">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#3D6352]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#3D6352] border border-[#3D6352]/25">
              <ShoppingCart className="h-3 w-3 shrink-0" />
              <span className="break-words">{ui.checkoutBadge}</span>
            </span>
            {coupon.eligibilityText && (
              <span className="inline-flex items-center rounded-md bg-[#B85332]/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#9E4224] border border-[#B85332]/25 break-words">
                {coupon.eligibilityText}
              </span>
            )}
          </div>

          {/* High-Readability Title */}
          <h3 className="mb-1.5 text-sm sm:text-[15px] font-extrabold leading-snug text-[#1F1B18] group-hover:text-[#B85332] transition-colors line-clamp-2 break-words">
            {coupon.title}
          </h3>

          {/* Requisitos reales del cupón */}
          {coupon.requirements?.length > 0 && (
            <ul className="mb-2.5 space-y-0.5 rounded-lg bg-[#F3ECE2] px-2.5 py-1.5 border border-[#E5DAC9]">
              {coupon.requirements.map((r) => {
                const isReqNewUser = r === reqLabels.userType.new || /new accounts?|solo cuentas nuevas|primera compra|first order/i.test(r);
                const isReqAllUsers = r === reqLabels.userType.all || /todos los usuarios|all users|valid for all/i.test(r);
                return (
                  <li
                    key={r}
                    className={`flex items-start gap-1 text-[10px] leading-tight rounded px-1 py-0.5 break-words ${
                      isReqNewUser
                        ? 'font-bold text-[#92400E] bg-[#FEF3C7] border border-[#F59E0B]/35 shadow-2xs'
                        : isReqAllUsers
                        ? 'font-semibold text-[#2A573F] bg-[#3D6352]/8'
                        : 'text-[#574B40]'
                    }`}
                  >
                    {isReqNewUser ? (
                      <Sparkles className="h-3 w-3 mt-0.5 shrink-0 text-[#D97706]" />
                    ) : isReqAllUsers ? (
                      <Users className="h-3 w-3 mt-0.5 shrink-0 text-[#2A573F]" />
                    ) : (
                      <Check className="h-3 w-3 mt-0.5 shrink-0 text-[#3D6352]" />
                    )}
                    <span>{r}</span>
                  </li>
                );
              })}
              {coupon.appliesToText && (
                <li className="text-[10px] font-semibold leading-tight text-[#9E4224] px-1 py-0.5 break-words">• {coupon.appliesToText}</li>
              )}
            </ul>
          )}

          {/* Benefit Summary Box */}
          <div className="mb-2.5 rounded-xl bg-[#F0E9DF] p-2.5 border border-[#DED4C6]">
            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#DED4C6] pb-1.5 mb-1.5">
              <div className="min-w-0">
                <span className="text-[9px] uppercase tracking-wider font-bold text-[#6E6055] block">
                  {ui.directDiscount}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-display text-lg sm:text-xl font-bold text-[#B85332]">
                    {coupon.discountLabel}
                  </span>
                  {isNewUser ? (
                    <span className="inline-flex items-center gap-1 rounded bg-[#FEF3C7] border border-[#F59E0B]/40 px-1.5 py-0.5 text-[9px] font-black text-[#92400E]">
                      <Sparkles className="h-2.5 w-2.5 text-[#D97706]" />
                      {cardLabels.welcomeTag}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-[#3D6352]/12 border border-[#3D6352]/25 px-1.5 py-0.5 text-[9px] font-bold text-[#2A573F]">
                      <Users className="h-2.5 w-2.5 text-[#2A573F]" />
                      {cardLabels.universalTag}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-bold text-[#6E6055] block">
                  {ui.minSpendLabel}:
                </span>
                <span className="font-mono text-xs font-extrabold text-[#1F1B18]">
                  {coupon.minSpendLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-medium text-[#6E6055]">
              <span className="inline-flex items-center gap-1 font-bold text-[#3D6352]">
                <ShieldCheck className="h-3 w-3 shrink-0" />
                {coupon.verifiedLabel || dict.verifiedBadge}
              </span>
              <span>{expirationBadge}</span>
            </div>
          </div>
        </div>

        {/* Code Box & Action Button */}
        <div className="mt-0.5 flex flex-col gap-1.5 min-w-0">
          <div
            onClick={handleRevealAndCopy}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleRevealAndCopy()}
            className="flex flex-wrap cursor-pointer items-center justify-between gap-1.5 rounded-xl border-2 border-dashed border-[#C7B6A2] bg-[#F6F2EA] hover:border-[#B85332] px-2.5 py-1.5 transition min-w-0"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6E6055] shrink-0">
              {ui.promoCodeLabel}
            </span>
            <code className="font-mono text-sm font-extrabold tracking-wider text-[#B85332] select-all break-all">
              {revealed ? coupon.code : maskedCode}
            </code>
          </div>

          {revealed && coupon.backupCode && (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E5DAC9] bg-[#F3ECE2] px-2.5 py-1.5 text-[11px]">
              <span className="text-[#6E6055] font-semibold truncate">
                {ui.backupCodeLabel}{' '}
                <code className="font-mono font-bold text-[#1F1B18] select-all">{coupon.backupCode}</code>
              </span>
              <button
                type="button"
                onClick={handleCopyBackup}
                className="inline-flex items-center gap-1 rounded bg-[#E6DDD0] hover:bg-[#D8C8B4] px-2 py-0.5 text-[10px] font-bold text-[#1F1B18] transition shrink-0"
              >
                {copiedBackup ? (
                  <>
                    <Check className="h-3 w-3 text-[#3D6352]" />
                    <span>{ui.copiedShort}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{ui.copyShort}</span>
                  </>
                )}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleRevealAndCopy}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B85332] px-3 py-2 text-xs font-bold text-[#FCF9F4] shadow-sm transition active:scale-[0.99] hover:bg-[#9E4224]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 stroke-[2.5] shrink-0" />
                <span>{dict.btnCopied}</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 shrink-0" />
                <span>{dict.btnGetCode}</span>
              </>
            )}
          </button>

          <a
            href={coupon.affiliateLink}
            target="_blank"
            rel="noopener sponsored"
            onClick={() =>
              trackOutboundClick({
                locale: localeConfig?.code,
                country: localeConfig?.iso,
                store: coupon.store,
                couponId: coupon.id,
                couponCode: coupon.code,
                destinationUrl: coupon.affiliateLink,
                clickType: 'coupon_store_link',
                sourceSection: 'coupon_card'
              })
            }
            className="inline-flex items-center justify-center gap-1 text-center text-xs font-bold text-[#6E6055] hover:text-[#1F1B18] py-0.5 transition"
          >
            <span>{dict.btnGoStore}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </article>

      {/* Step 2 Modal: Shown FIRST so user sees the code, instructions, and clicks "Go to Official Store" when ready */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/60 p-4 backdrop-blur-sm font-sans"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-[#D8C8B4] bg-[#FCF9F4] p-5 sm:p-6 shadow-2xl text-[#1F1B18]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#7A6B5E] hover:bg-[#ECE5D8] hover:text-[#1F1B18]"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-3 flex items-center gap-2 text-[#3D6352]">
              <ShieldCheck className="h-6 w-6 shrink-0" />
              <h4 className="text-base sm:text-lg font-extrabold text-[#1F1B18] pr-6">{dict.modalTitle}</h4>
            </div>

            <p className="mb-1.5 text-sm font-bold text-[#1F1B18]">{coupon.title}</p>
            {coupon.appliesToText && (
              <p className="mb-3.5 text-xs leading-relaxed text-[#574B40]">{coupon.appliesToText}</p>
            )}

            {/* Clear Account Eligibility Callout Inside Modal */}
            {isNewUser ? (
              <div className="mb-3.5 rounded-xl border border-[#F59E0B]/50 bg-[#FEF3C7] p-3 text-xs text-[#92400E]">
                <div className="flex items-center gap-1.5 font-black text-[#92400E] mb-1">
                  <Sparkles className="h-4 w-4 text-[#D97706] shrink-0" />
                  <span>{cardLabels.modalNewTitle}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#78350F]">
                  {cardLabels.modalNewBody}
                </p>
              </div>
            ) : (
              <div className="mb-3.5 rounded-xl border border-[#3D6352]/30 bg-[#F0F6F2] p-3 text-xs text-[#2A573F]">
                <div className="flex items-center gap-1.5 font-bold text-[#2A573F] mb-1">
                  <Users className="h-4 w-4 text-[#2A573F] shrink-0" />
                  <span>{cardLabels.modalAllTitle}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#1F4431]">
                  {cardLabels.modalAllBody}
                </p>
              </div>
            )}

            {/* Primary Revealed Code + Copy Button */}
            <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border-2 border-dashed border-[#B85332]/60 bg-[#F0E9DF] p-3.5">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E6055]">
                  {ui.promoCodeLabel}
                </span>
                <code className="font-mono text-xl sm:text-2xl font-extrabold tracking-widest text-[#B85332] select-all">
                  {coupon.code}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopyPrimaryAgain}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#B85332] px-3 py-2 text-xs font-bold text-[#FCF9F4] hover:bg-[#9E4224] transition shrink-0"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? ui.copiedShort : ui.copyShort}</span>
              </button>
            </div>

            {/* Backup Code Inside Modal */}
            {coupon.backupCode && (
              <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-[#DED4C6] bg-[#F6F2EA] px-3.5 py-2.5 text-xs">
                <div>
                  <span className="text-[#6E6055] font-semibold">{ui.backupCodeLabel} </span>
                  <code className="font-mono font-extrabold text-[#1F1B18] select-all">
                    {coupon.backupCode}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBackup}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#C7B6A2] bg-[#FCF9F4] hover:bg-[#ECE5D8] px-2.5 py-1 text-[11px] font-bold text-[#1F1B18] transition shrink-0"
                >
                  {copiedBackup ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#3D6352]" />
                      <span>{ui.copiedShort}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{ui.copyShort}</span>
                    </>
                  )}
                </button>
              </div>
            )}

            <ol className="mb-5 space-y-1.5 text-xs leading-relaxed text-[#574B40] list-decimal list-inside bg-[#F6F2EA] rounded-xl p-3 border border-[#E5DAC9]">
              {dict.modalSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>

            {/* Step 2 CTA: Redirects ONLY when the user clicks here */}
            <a
              href={coupon.affiliateLink}
              target="_blank"
              rel="noopener sponsored"
              onClick={() => {
                trackOutboundClick({
                  locale: localeConfig?.code,
                  country: localeConfig?.iso,
                  store: coupon.store,
                  couponId: coupon.id,
                  couponCode: coupon.code,
                  destinationUrl: coupon.affiliateLink,
                  clickType: 'coupon_modal_cta',
                  sourceSection: 'coupon_modal'
                });
                setModalOpen(false);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3D6352] px-5 py-3.5 text-sm font-extrabold text-[#FCF9F4] shadow-md hover:bg-[#2E4D3F] transition"
            >
              <span>{dict.btnGoStore}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
