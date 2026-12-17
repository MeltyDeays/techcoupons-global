# Guía de Activación: Analítica, Alertas y Multi-Monetización (CuponesTech)

Este documento enumera todas las **altas externas, credenciales, migraciones SQL y pasos de despliegue** que requieren intervención y autorización explícita del propietario del proyecto. Ningún secreto se almacena en el código fuente.

---

## 1. Migración SQL pendiente en Supabase (`topninggrkofemwvhddr.supabase.co`)

Archivo listo para revisar y ejecutar manualmente en el **SQL Editor** de Supabase:

- `scripts/migrations/20261217_outbound_clicks_and_alerts.sql`

Contenido que aplica:
1. Agrega `previous_discount_price VARCHAR(40)` a `public.cuponestech_products` para detectar bajadas de precio.
2. Crea `public.cuponestech_outbound_clicks` (R1) con índices y políticas RLS.
3. Crea `public.cuponestech_alerts_log` (R4) para deduplicación de alertas enviadas.

> **Estado actual:** No ejecutada automáticamente (espera revisión y autorización).

---

## 2. Analítica Frontend (R1)

El módulo `src/utils/analytics.js` soporta hasta 3 proveedores simultáneos o individuales configurando variables públicas `VITE_*` en Vercel:

| Proveedor | Alta / Plataforma | Variables de entorno |
|---|---|---|
| Google Analytics 4 | Google Analytics (Data Stream Web) | `VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` |
| Umami Analytics | Umami Cloud o instancia propia | `VITE_UMAMI_WEBSITE_ID=...` y opcional `VITE_UMAMI_SCRIPT_URL` |
| Vercel Web Analytics | Vercel Dashboard → Analytics | `VITE_VERCEL_ANALYTICS_ENABLED=true` |

Los clics salientes también se registran en `POST /api/track-click` hacia Supabase (y pueden consultarse vía `GET /api/track-click` con `ADMIN_SECRET`).

---

## 3. Canal Propio de Alertas (R4: Telegram, WhatsApp y Email)

El despachador (`src/data/alertsDispatcher.js`) y el endpoint `GET/POST /api/send-alerts` permanecen en modo `STANDBY` hasta configurar al menos un canal:

### A. Telegram (Recomendado para inicio inmediato)
1. Crear bot con `@BotFather` (`/newbot`) → obtener `TELEGRAM_BOT_TOKEN`.
2. Crear canal o grupo público/privado, añadir el bot como administrador y obtener su ID (`@userinfobot` o `getUpdates`) → `TELEGRAM_CHAT_ID`.

### B. WhatsApp
- **Opción 1 (Meta Cloud API oficial):**
  - Alta en Meta for Developers → WhatsApp Business Cloud API.
  - Configurar: `WHATSAPP_API_PROVIDER=meta_cloud`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_RECIPIENT_TO`.
- **Opción 2 (Webhook propio / Evolution API / Twilio Bridge):**
  - Configurar: `WHATSAPP_API_PROVIDER=webhook`, `WHATSAPP_WEBHOOK_URL` y opcionalmente `WHATSAPP_WEBHOOK_SECRET`.

### C. Email
- **Opción 1 (Resend):**
  - Crear cuenta en [resend.com](https://resend.com), verificar dominio `cuponestech.tech` y generar API key.
  - Configurar: `ALERT_EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `ALERT_EMAIL_FROM=alertas@cuponestech.tech`, `ALERT_EMAIL_TO`.
- **Opción 2 (Webhook / Make / Zapier / n8n):**
  - Configurar: `ALERT_EMAIL_PROVIDER=webhook`, `ALERT_WEBHOOK_URL` y opcionalmente `ALERT_WEBHOOK_SECRET`.

### Prueba manual y automatización
```bash
# Simulación sin envíos ni escritura en BD:
node --env-file=.env scripts/send-alerts.js --dry-run

# Despacho real local:
node --env-file=.env scripts/send-alerts.js

# Endpoint HTTP (protegido por CRON_SECRET o ADMIN_SECRET):
# GET /api/send-alerts?dryRun=1 con header Authorization: Bearer <CRON_SECRET>
```

---

## 4. Multi-Monetización, Afiliados y Display Ads (R5)

### A. Afiliados Digitales / Gaming / VPN
Dar de alta enlaces de referido/afiliado en sus programas oficiales (o vía Impact / CJ / Admitad / PartnerStack) y asignar las URLs públicas en Vercel:
- `VITE_PARTNER_ENEBA_URL`
- `VITE_PARTNER_KINGUIN_URL`
- `VITE_PARTNER_G2A_URL`
- `VITE_PARTNER_CDKEYS_URL`
- `VITE_PARTNER_NORDVPN_URL`
- `VITE_PARTNER_SURFSHARK_URL`

### B. Cashback Stacking (Integrado en Guía de Apilamiento)
Solicitar enlace de referido/partner y configurar:
- `VITE_CASHBACK_RAKUTEN_URL`
- `VITE_CASHBACK_TOPCASHBACK_URL`
- `VITE_CASHBACK_LETYSHOPS_URL`

### C. Tiendas Físicas Adicionales
Solicitar aprobación en Admitad / Amazon Associates / Mercado Libre Afiliados y configurar:
- `VITE_STORE_BANGGOOD_URL` (Admitad)
- `VITE_STORE_GEEKBUYING_URL` (Admitad)
- `VITE_STORE_DHGATE_URL` (Admitad)
- `VITE_STORE_SHEIN_URL` (Admitad)
- `VITE_STORE_AMAZON_ONELINK_URL` (Amazon Associates OneLink)
- `VITE_STORE_MERCADOLIBRE_URL` (Mercado Libre Afiliados)

### D. Publicidad Display (Solo Guías y FAQ)
`src/components/DisplayAdSlot.jsx` bloquea renderizado fuera de `guides` y `faq` (nunca cerca de botones de copiar cupón). Para activarlo:
- **AdSense:** `VITE_DISPLAY_ADS_PROVIDER=adsense`, `VITE_ADSENSE_CLIENT_ID=ca-pub-...`, `VITE_ADSENSE_SLOT_GUIDE=...`
- **Journey (Mediavine):** `VITE_DISPLAY_ADS_PROVIDER=journey`, `VITE_JOURNEY_SITE_ID=...`
- **Ezoic:** `VITE_DISPLAY_ADS_PROVIDER=ezoic`, `VITE_EZOIC_SITE_ID=...`

### E. Campaña Estacional Lateral y Featured Deals
- Campaña lateral vigente (reemplaza 11.11 fijo): `VITE_ALIEXPRESS_CAMPAIGN_BANNER_URL`, `VITE_ALIEXPRESS_CAMPAIGN_BANNER_IMG` (opcional).
- Ofertas patrocinadas (`GameSir`, `Attack Shark`, `Aula`, `VXE`): `VITE_ENABLE_FEATURED_DEALS=true` y opcionalmente `VITE_FEATURED_DEAL_JSON`.

---

## 5. Checklist de Revisión y Despliegue (Autorización Manual)

1. Revisar `git status` y `git diff` en local.
2. Aplicar `scripts/migrations/20261217_outbound_clicks_and_alerts.sql` en Supabase SQL Editor.
3. Cargar variables deseadas en Vercel (`Project Settings -> Environment Variables`).
4. Autorizar `git commit`, `git push` y despliegue en Vercel (`vercel --prod` o push a rama principal).
