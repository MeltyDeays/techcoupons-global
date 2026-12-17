import React, { useState, useMemo, useEffect } from 'react';
import { Calculator, Copy, Check, ExternalLink, Sparkles, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { calculateCartSavings, pickFillerProducts } from '../utils/cartCalculator.js';
import { copyTextSafe } from '../utils/clipboard.js';
import { trackOutboundClick } from '../utils/analytics.js';

function formatMoney(value, localeConfig) {
  const num = Number(value || 0);
  try {
    return new Intl.NumberFormat(localeConfig?.code || 'en-US', {
      style: 'currency',
      currency: localeConfig?.currencyCode || 'USD',
      maximumFractionDigits: 2
    }).format(num);
  } catch {
    return `${localeConfig?.currency || '$'}${num.toFixed(2)}`;
  }
}

export default function CartSavingsCalculator({ localeConfig, coupons = [] }) {
  const isEs = localeConfig?.lang === 'es';
  const [cartInput, setCartInput] = useState('45');
  const [copiedCode, setCopiedCode] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let active = true;
    fetch('/api/products?limit=250')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const numericAmount = Number(String(cartInput).replace(/[^0-9.]/g, '')) || 0;

  const result = useMemo(
    () =>
      calculateCartSavings({
        cartAmount: numericAmount,
        coupons,
        currencyCode: localeConfig?.currencyCode || 'USD'
      }),
    [numericAmount, coupons, localeConfig?.currencyCode]
  );

  const fillers = useMemo(
    () =>
      pickFillerProducts({
        products,
        amountNeeded: result.amountNeeded,
        countryIso: localeConfig?.iso || 'us',
        lang: localeConfig?.lang || 'en',
        limit: 2
      }),
    [products, result.amountNeeded, localeConfig?.iso, localeConfig?.lang]
  );

  const presets = [25, 45, 75, 110, 160];

  const handleCopyBestCode = async () => {
    if (!result.bestCoupon?.code) return;
    await copyTextSafe(result.bestCoupon.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 3000);
    if (result.bestCoupon.affiliateLink) {
      trackOutboundClick({
        locale: localeConfig?.code,
        country: localeConfig?.iso,
        store: result.bestCoupon.store,
        couponId: result.bestCoupon.id,
        couponCode: result.bestCoupon.code,
        destinationUrl: result.bestCoupon.affiliateLink,
        clickType: 'calculator_coupon_copy',
        sourceSection: 'cart_calculator'
      });
    }
  };

  if (!coupons.length && !products.length) return null;

  return (
    <section
      id="calculadora-carrito"
      aria-label={isEs ? 'Calculadora de Ahorro en Carrito' : 'Cart Savings Calculator'}
      className="mb-5 sm:mb-6 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-[#DED4C6] bg-[#FCF9F4] p-4 sm:p-5 shadow-sm"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DAC9] pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3D6352] text-[#FCF9F4] shrink-0">
            <Calculator className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-extrabold text-[#1F1B18] truncate">
              {isEs ? 'Calculadora de Carrito & Producto Relleno' : 'Cart Savings Calculator & Smart Filler'}
            </h2>
            <p className="text-[11px] sm:text-xs text-[#6E6055] truncate">
              {isEs
                ? 'Ingresa el total de tu carrito para ver tu cupón exacto y cuánto falta para el siguiente tramo.'
                : 'Enter your cart total to reveal the best coupon and how much is left for the next discount tier.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {presets.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setCartInput(String(amt))}
              className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                numericAmount === amt
                  ? 'border-[#B85332] bg-[#B85332] text-[#FCF9F4]'
                  : 'border-[#D8C8B4] bg-[#F6F2EA] text-[#574B40] hover:border-[#B85332]'
              }`}
            >
              {localeConfig?.currency || '$'}{amt}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Input + Best Coupon Summary */}
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <label htmlFor="cart-amount-input" className="text-xs font-extrabold text-[#1F1B18] shrink-0">
              {isEs ? `Monto del carrito (${localeConfig?.currencyCode || 'USD'}):` : `Cart total (${localeConfig?.currencyCode || 'USD'}):`}
            </label>
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-[#6E6055]">
                {localeConfig?.currency || '$'}
              </span>
              <input
                id="cart-amount-input"
                type="number"
                min="0"
                step="1"
                value={cartInput}
                onChange={(e) => setCartInput(e.target.value)}
                className="w-full rounded-xl border border-[#C7B6A2] bg-[#F6F2EA] pl-10 pr-3 py-2 font-mono text-sm font-extrabold text-[#1F1B18] focus:border-[#B85332] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#D8C8B4] bg-[#F6F2EA] p-3.5 space-y-2.5">
            {result.bestCoupon ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#3D6352]">
                    {isEs ? 'Cupón óptimo aplicable ahora' : 'Best coupon for your cart'}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <code className="rounded-lg border border-dashed border-[#B85332] bg-[#FCF9F4] px-2.5 py-1 font-mono text-sm font-black text-[#B85332]">
                      {result.bestCoupon.code}
                    </code>
                    <span className="text-xs font-extrabold text-[#1F1B18]">
                      -{formatMoney(result.bestDiscount, localeConfig)}
                    </span>
                    <span className="text-[11px] font-semibold text-[#6E6055]">
                      → {isEs ? 'Total final:' : 'Final:'}{' '}
                      <strong className="text-[#3D6352]">{formatMoney(result.finalTotal, localeConfig)}</strong>
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyBestCode}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#B85332] px-3 py-2 text-xs font-extrabold text-[#FCF9F4] hover:bg-[#9E4224] transition shrink-0"
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedCode ? (isEs ? 'Copiado' : 'Copied') : (isEs ? 'Copiar código' : 'Copy code')}</span>
                </button>
              </div>
            ) : (
              <p className="text-xs font-semibold text-[#574B40]">
                {isEs
                  ? 'Tu carrito aún no alcanza el monto mínimo del primer cupón activo.'
                  : 'Your cart has not reached the minimum spend for the first active coupon yet.'}
              </p>
            )}

            {result.nextTier && result.amountNeeded > 0 && (
              <div className="flex items-start gap-2 rounded-lg border border-[#D4A359]/60 bg-[#FEF3C7]/60 px-3 py-2 text-xs text-[#78350F]">
                <Sparkles className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" />
                <span>
                  {isEs ? (
                    <>
                      Te faltan <strong>{formatMoney(result.amountNeeded, localeConfig)}</strong> para desbloquear el código{' '}
                      <code className="font-mono font-extrabold">{result.nextTier.code}</code> y ahorrar{' '}
                      <strong>{formatMoney(result.additionalSavings, localeConfig)}</strong> adicionales.
                    </>
                  ) : (
                    <>
                      Add <strong>{formatMoney(result.amountNeeded, localeConfig)}</strong> more to unlock{' '}
                      <code className="font-mono font-extrabold">{result.nextTier.code}</code> and save an extra{' '}
                      <strong>{formatMoney(result.additionalSavings, localeConfig)}</strong>.
                    </>
                  )}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Filler Product Suggestions */}
        <div className="lg:col-span-5 space-y-2 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#B85332]">
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span>
              {result.amountNeeded > 0
                ? (isEs ? 'Productos relleno recomendados' : 'Suggested filler items')
                : (isEs ? 'Complementos económicos activos' : 'Budget catalog add-ons')}
            </span>
          </div>

          {fillers.length === 0 ? (
            <p className="rounded-xl border border-[#E5DAC9] bg-[#F6F2EA] p-3 text-xs text-[#6E6055]">
              {isEs
                ? 'Explora las ofertas económicas en el catálogo inferior para completar tu compra.'
                : 'Browse budget deals in the catalog below to reach your next discount tier.'}
            </p>
          ) : (
            <div className="space-y-2">
              {fillers.map((item) => (
                <a
                  key={item.id}
                  href={item.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  onClick={() =>
                    trackOutboundClick({
                      locale: localeConfig?.code,
                      country: localeConfig?.iso,
                      store: item.store,
                      productId: item.id,
                      destinationUrl: item.trackingUrl,
                      clickType: 'filler_product_click',
                      sourceSection: 'cart_calculator'
                    })
                  }
                  className="group flex items-center gap-2.5 rounded-xl border border-[#DED4C6] bg-[#F6F2EA] p-2.5 hover:border-[#B85332] transition"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-12 w-12 rounded-lg object-cover shrink-0 border border-[#E5DAC9]"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#1F1B18] line-clamp-1 group-hover:text-[#B85332]">
                      {item.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px]">
                      <span className="font-extrabold text-[#B85332]">{item.priceLabel}</span>
                      {item.discount && (
                        <span className="rounded bg-[#B85332]/15 px-1.5 py-0.2 text-[10px] font-bold text-[#9E4224]">
                          -{item.discount}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#1F1B18] px-2.5 py-1.5 text-[10px] font-extrabold text-[#FCF9F4] group-hover:bg-[#B85332] transition shrink-0">
                    <span>{isEs ? 'Añadir' : 'View'}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
