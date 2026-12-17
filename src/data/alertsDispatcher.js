/**
 * MOTOR DE ALERTAS AUTOMÁTICAS MULTI-CANAL (R4: Telegram, WhatsApp y Email)
 * -------------------------------------------------------------------------
 * Detecta nuevos códigos promocionales y bajadas de precio en productos gaming/tech,
 * deduplica contra `public.cuponestech_alerts_log` y despacha a los canales
 * cuyas variables de entorno estén configuradas (en caso contrario opera en STANDBY).
 */
import {
  getRecentCouponsForAlertsFromDB,
  getPriceDropProductsForAlertsFromDB,
  getSentAlertKeysFromDB,
  insertAlertLogToDB
} from './dbClient.js';
import { parseNumericPrice } from '../utils/cartCalculator.js';

export function getAlertsChannelConfig(env = process.env) {
  const telegramToken = String(env.TELEGRAM_BOT_TOKEN || '').trim();
  const telegramChatId = String(env.TELEGRAM_CHAT_ID || '').trim();

  const waProvider = String(env.WHATSAPP_API_PROVIDER || '').trim().toLowerCase();
  const waToken = String(env.WHATSAPP_ACCESS_TOKEN || '').trim();
  const waPhoneId = String(env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const waTo = String(env.WHATSAPP_RECIPIENT_TO || '').trim();
  const waWebhook = String(env.WHATSAPP_WEBHOOK_URL || '').trim();
  const waWebhookSecret = String(env.WHATSAPP_WEBHOOK_SECRET || '').trim();

  const emailProvider = String(env.ALERT_EMAIL_PROVIDER || '').trim().toLowerCase();
  const resendKey = String(env.RESEND_API_KEY || '').trim();
  const emailFrom = String(env.ALERT_EMAIL_FROM || '').trim();
  const emailTo = String(env.ALERT_EMAIL_TO || '').trim();
  const emailWebhook = String(env.ALERT_WEBHOOK_URL || '').trim();
  const emailWebhookSecret = String(env.ALERT_WEBHOOK_SECRET || '').trim();

  const telegramEnabled = Boolean(telegramToken && telegramChatId);
  const whatsappMode = (waProvider === 'meta_cloud' || (!waProvider && waToken && waPhoneId && waTo))
    ? (waToken && waPhoneId && waTo ? 'meta_cloud' : null)
    : (waWebhook ? 'webhook' : null);
  const emailMode = (emailProvider === 'resend' || (!emailProvider && resendKey && emailFrom && emailTo))
    ? (resendKey && emailFrom && emailTo ? 'resend' : null)
    : (emailWebhook ? 'webhook' : null);

  return {
    telegram: {
      enabled: telegramEnabled,
      token: telegramToken,
      chatId: telegramChatId
    },
    whatsapp: {
      enabled: Boolean(whatsappMode),
      mode: whatsappMode,
      accessToken: waToken,
      phoneNumberId: waPhoneId,
      recipientTo: waTo,
      webhookUrl: waWebhook,
      webhookSecret: waWebhookSecret
    },
    email: {
      enabled: Boolean(emailMode),
      mode: emailMode,
      resendApiKey: resendKey,
      from: emailFrom,
      to: emailTo,
      webhookUrl: emailWebhook,
      webhookSecret: emailWebhookSecret
    }
  };
}

export function detectPriceDropProducts(rows = [], { minDropPercent = 5 } = {}) {
  const drops = [];
  for (const row of Array.isArray(rows) ? rows : []) {
    const curr = parseNumericPrice(row?.discount_price || row?.discountPrice);
    const prev = parseNumericPrice(row?.previous_discount_price || row?.previousDiscountPrice);
    if (!curr || !prev || prev <= curr) continue;
    const dropPct = Number((((prev - curr) / prev) * 100).toFixed(1));
    if (dropPct >= minDropPercent) {
      drops.push({
        ...row,
        previousPriceNum: prev,
        currentPriceNum: curr,
        dropPct
      });
    }
  }
  return drops;
}

export function buildAlertItems({ coupons = [], priceDrops = [], maxItems = 8 } = {}) {
  const items = [];
  const cap = Math.max(1, Math.min(Number(maxItems) || 8, 25));

  for (const c of Array.isArray(coupons) ? coupons : []) {
    if (!c?.id || !c?.code) continue;
    const validKey = String(c.validUntil || '').slice(0, 10) || 'active';
    items.push({
      alertKey: `coupon_new:${c.id}:${validKey}`,
      alertType: 'coupon_new',
      entityId: String(c.id),
      store: c.store || 'aliexpress',
      code: c.code,
      title: typeof c.title === 'object' ? (c.title.es || c.title.en || c.code) : String(c.title || c.code),
      summary: `${c.store?.toUpperCase() || 'ALIEXPRESS'} · Código ${c.code} (${c.discountType === 'percent' ? `${c.discountValue}%` : `${c.currency || 'USD'} ${c.discountValue}`} OFF, mín. ${c.currency || 'USD'} ${c.minSpend || 0})`,
      url: c.affiliateUrl || 'https://cuponestech.tech'
    });
  }

  for (const p of Array.isArray(priceDrops) ? priceDrops : []) {
    if (!p?.id) continue;
    const currLabel = String(p.discount_price || p.discountPrice || p.currentPriceNum || '');
    const prevLabel = String(p.previous_discount_price || p.previousDiscountPrice || p.previousPriceNum || '');
    const title = p.title_i18n?.es || p.title_i18n?.en || p.title || p.id;
    items.push({
      alertKey: `price_drop:${p.id}:${currLabel}`,
      alertType: 'price_drop',
      entityId: String(p.id),
      store: p.store || 'aliexpress',
      title,
      summary: `BAJADA -${p.dropPct}% · ${title} (${prevLabel} → ${currLabel})`,
      url: p.tracking_url || p.trackingUrl || 'https://cuponestech.tech'
    });
  }

  return items.slice(0, cap);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatAlertDigest(items = [], siteDomain = 'https://cuponestech.tech') {
  const lines = [
    'CuponesTech — Alertas de Cupones y Bajadas de Precio Gaming/Tech',
    ''
  ];
  const htmlItems = [];

  for (const item of items) {
    lines.push(`• ${item.summary}`);
    lines.push(`  ${item.url}`);
    htmlItems.push(
      `<li><strong>${escapeHtml(item.summary)}</strong><br/><a href="${escapeHtml(item.url)}">${escapeHtml(item.url)}</a></li>`
    );
  }
  lines.push('', `Ver todos los códigos activos: ${siteDomain}`);

  return {
    subject: `[CuponesTech] ${items.length} nuevas alertas de cupones / precios`,
    text: lines.join('\n'),
    html: `<h2>CuponesTech — Alertas Activas</h2><ul>${htmlItems.join('')}</ul><p><a href="${escapeHtml(siteDomain)}">Ir a CuponesTech</a></p>`
  };
}

export async function sendTelegramAlert({ token, chatId, text, fetchImpl = fetch }) {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const resp = await fetchImpl(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: false
    })
  });
  return { ok: Boolean(resp?.ok), status: resp?.status || 0 };
}

export async function sendWhatsAppAlert({ config, text, items, fetchImpl = fetch }) {
  if (config.mode === 'meta_cloud') {
    const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(config.phoneNumberId)}/messages`;
    const resp = await fetchImpl(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.accessToken}`
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: config.recipientTo,
        type: 'text',
        text: { preview_url: true, body: text }
      })
    });
    return { ok: Boolean(resp?.ok), status: resp?.status || 0, mode: 'meta_cloud' };
  }

  const headers = { 'Content-Type': 'application/json' };
  if (config.webhookSecret) {
    headers['x-webhook-secret'] = config.webhookSecret;
  }
  const resp = await fetchImpl(config.webhookUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ channel: 'whatsapp', text, items })
  });
  return { ok: Boolean(resp?.ok), status: resp?.status || 0, mode: 'webhook' };
}

export async function sendEmailAlert({ config, subject, html, text, items, fetchImpl = fetch }) {
  if (config.mode === 'resend') {
    const toList = config.to.split(',').map((s) => s.trim()).filter(Boolean);
    const resp = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.resendApiKey}`
      },
      body: JSON.stringify({
        from: config.from,
        to: toList,
        subject,
        html,
        text
      })
    });
    return { ok: Boolean(resp?.ok), status: resp?.status || 0, mode: 'resend' };
  }

  const headers = { 'Content-Type': 'application/json' };
  if (config.webhookSecret) {
    headers['x-webhook-secret'] = config.webhookSecret;
  }
  const resp = await fetchImpl(config.webhookUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ channel: 'email', subject, html, text, items })
  });
  return { ok: Boolean(resp?.ok), status: resp?.status || 0, mode: 'webhook' };
}

export async function dispatchAlerts({
  dryRun = false,
  lookbackHours = 48,
  minDropPercent = 5,
  maxItems = 8,
  env = process.env,
  deps = {}
} = {}) {
  const getCoupons = deps.getRecentCouponsForAlertsFromDB || getRecentCouponsForAlertsFromDB;
  const getProducts = deps.getPriceDropProductsForAlertsFromDB || getPriceDropProductsForAlertsFromDB;
  const getSentKeys = deps.getSentAlertKeysFromDB || getSentAlertKeysFromDB;
  const insertLog = deps.insertAlertLogToDB || insertAlertLogToDB;
  const fetchImpl = deps.fetchImpl || fetch;

  const cfg = getAlertsChannelConfig(env);
  const channelSummary = {
    telegram: cfg.telegram.enabled ? 'CONFIGURED' : 'STANDBY',
    whatsapp: cfg.whatsapp.enabled ? `CONFIGURED(${cfg.whatsapp.mode})` : 'STANDBY',
    email: cfg.email.enabled ? `CONFIGURED(${cfg.email.mode})` : 'STANDBY'
  };

  const [coupons, productRows] = await Promise.all([
    getCoupons({ lookbackHours, limit: 20 }),
    getProducts({ categories: ['perifericos-gaming', 'tech-gadgets'], limit: 40 })
  ]);

  const priceDrops = detectPriceDropProducts(productRows, { minDropPercent });
  const candidates = buildAlertItems({ coupons, priceDrops, maxItems });

  if (candidates.length === 0) {
    return {
      status: 'NO_NEW_ALERTS',
      candidates: 0,
      newItems: 0,
      sent: 0,
      channels: channelSummary
    };
  }

  const alreadySent = await getSentKeys(candidates.map((i) => i.alertKey));
  const pendingItems = candidates.filter((i) => !alreadySent.has(i.alertKey));

  if (pendingItems.length === 0) {
    return {
      status: 'NO_NEW_ALERTS',
      candidates: candidates.length,
      newItems: 0,
      sent: 0,
      channels: channelSummary
    };
  }

  const digest = formatAlertDigest(pendingItems, env.SITE_DOMAIN || 'https://cuponestech.tech');
  const anyChannelConfigured = cfg.telegram.enabled || cfg.whatsapp.enabled || cfg.email.enabled;

  if (dryRun) {
    return {
      status: 'DRY_RUN',
      candidates: candidates.length,
      newItems: pendingItems.length,
      sent: 0,
      channels: channelSummary,
      items: pendingItems,
      preview: digest
    };
  }

  if (!anyChannelConfigured) {
    return {
      status: 'STANDBY',
      candidates: candidates.length,
      newItems: pendingItems.length,
      sent: 0,
      channels: channelSummary,
      missingEnv: [
        'TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID',
        'WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID + WHATSAPP_RECIPIENT_TO (or WHATSAPP_WEBHOOK_URL)',
        'RESEND_API_KEY + ALERT_EMAIL_FROM + ALERT_EMAIL_TO (or ALERT_WEBHOOK_URL)'
      ]
    };
  }

  const deliveryResults = {};
  if (cfg.telegram.enabled) {
    deliveryResults.telegram = await sendTelegramAlert({
      token: cfg.telegram.token,
      chatId: cfg.telegram.chatId,
      text: digest.text,
      fetchImpl
    });
  }
  if (cfg.whatsapp.enabled) {
    deliveryResults.whatsapp = await sendWhatsAppAlert({
      config: cfg.whatsapp,
      text: digest.text,
      items: pendingItems,
      fetchImpl
    });
  }
  if (cfg.email.enabled) {
    deliveryResults.email = await sendEmailAlert({
      config: cfg.email,
      subject: digest.subject,
      html: digest.html,
      text: digest.text,
      items: pendingItems,
      fetchImpl
    });
  }

  const anyDelivered = Object.values(deliveryResults).some((r) => r?.ok);
  let logged = 0;
  if (anyDelivered) {
    for (const item of pendingItems) {
      const inserted = await insertLog({
        alertKey: item.alertKey,
        alertType: item.alertType,
        entityId: item.entityId,
        channelResults: deliveryResults,
        payload: { title: item.title, summary: item.summary, url: item.url }
      });
      if (inserted) logged++;
    }
  }

  return {
    status: anyDelivered ? 'SENT' : 'DELIVERY_FAILED',
    candidates: candidates.length,
    newItems: pendingItems.length,
    sent: anyDelivered ? pendingItems.length : 0,
    logged,
    channels: channelSummary,
    deliveryResults
  };
}
