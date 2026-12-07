# Guía Verificada: Afiliados de Temu desde Nicaragua e Integración en CuponesTech

## 1. Disponibilidad real del programa de afiliados de Temu desde Nicaragua

### A. Programa Directo de Temu (Temu Affiliate & Influencer Program)
- **Registro y tráfico:** El portal directo de Temu permite crear cuenta desde múltiples países, pero **Nicaragua no figura como mercado de envío directo oficial de Temu** (en `src/config/locales.js`, `es-ni` tiene `stores: ['aliexpress']`).
- **Condición de comisión:** Las comisiones de Temu se acreditan únicamente cuando el usuario final instala la app o realiza una compra válida en un **país donde Temu opera con envío local** (EE. UU., México, España, Colombia, Chile, Perú, Brasil, Reino Unido, Alemania, etc.).
- **Limitación operativa y de cobro:** El portal directo suele liquidar mediante **PayPal** o transferencias locales restringidas a bancos de mercados soportados, lo cual dificulta retirar fondos directamente hacia bancos nicaragüenses (BAC, Lafise, Banpro).

### B. Redes CPA recomendadas para operar desde Nicaragua

| Red CPA | Acepta publishers de Nicaragua | Campañas Temu disponibles | Compatibilidad con `ProyectoAfiliados` | Método de cobro recomendado |
| :--- | :--- | :--- | :--- | :--- |
| **Admitad** *(Principal)* | Sí (alta internacional global) | Campañas Temu regionales (US, LATAM, EU, WW según disponibilidad vigente) | **Nativa** (`fetchAdmitadActiveCoupons`, OAuth2 + XML) | **Payoneer** (USD) / SWIFT |
| **Takeads** *(ecosistema Admitad)* | Sí | Enlaces de comercio electrónico multipaís vía API/script | Compatible vía `TEMU_AFFILIATE_SOURCE=takeads` | Payoneer / Wire |
| **Impact.com** | Sí (sujeto a revisión de dominio) | Programas regionales Temu (US, UK, EU, LATAM) | Compatible vía `TEMU_BASE_TRACKING_URL` | Payoneer (Global Payment Service) / Wire |
| **CJ Affiliate / Awin** | Variable según programa regional | Temu US / EU (exigen tráfico mayoritario del país destino) | Compatible vía `TEMU_BASE_TRACKING_URL` | Payoneer / SWIFT |

**Recomendación técnica:** Usar **Admitad** como red primaria para `cuponestech.tech`, ya que el repositorio ya cuenta con cliente OAuth2 (`getAdmitadAccessToken` + `fetchAdmitadActiveCoupons` en `src/data/affiliateClients.js`) y soporte de ingesta automática en `api/sync-coupons.js`. Además, la misma cuenta de Admitad permite complementar campañas de AliExpress y Temu bajo un mismo saldo y umbral de retiro.

---

## 2. Métodos de cobro válidos desde Nicaragua

1. **Payoneer (Método principal recomendado)**
   - Admitad soporta retiro nativo en **USD hacia Payoneer** sin requerir cuenta bancaria estadounidense previa.
   - Una vez acreditado el saldo en Payoneer, puedes:
     - Utilizar la tarjeta **Payoneer Mastercard** en comercios o cajeros ATM en Nicaragua.
     - Solicitar transferencia internacional (**SWIFT**) hacia cuenta en dólares en bancos locales (BAC Credomatic, Lafise, Banpro), validando previamente comisiones de banco intermediario y respaldo de origen de fondos.
2. **Transferencia Bancaria Internacional (SWIFT / Wire)**
   - Disponible en Admitad e Impact para montos acumulados mayores (conviene agrupar retiros para diluir el costo fijo de giro SWIFT, típicamente USD $15–$35).
3. **PayPal (Limitación importante en Nicaragua)**
   - En Nicaragua, PayPal **permite recibir pagos**, pero **no permite retirar directamente hacia bancos locales nicaragüenses**.
   - **Advertencia:** No se recomienda vincular la cuenta receptora virtual de Payoneer a PayPal como banco de EE. UU. debido a alto riesgo de bloqueo o limitación permanente por políticas de cumplimiento. Si por alguna campaña directa recibieras saldo en PayPal, la ruta habitual de liquidez en Nicaragua es mediante plataformas P2P reguladas (ej. **Airtm**) asumiendo su spread cambiario. Por ello, prioriza **Admitad + Payoneer directo**.

---

## 3. Guía paso a paso: Alta en Admitad e integración en `ProyectoAfiliados`

### Paso 1: Alta de `cuponestech.tech` en Admitad y método de pago
1. Crea o inicia sesión en tu cuenta de publisher en **Admitad** (`publishers.admitad.com`).
2. Agrega el espacio publicitario (**Ad Space**):
   - Tipo: *Coupon / Cashback / Deal Website*.
   - URL: `https://cuponestech.tech`.
   - Países objetivo principales: `en-us`, `es-mx`, `es-es`, `es-co`, `es-cl`, `pt-br`, etc. (países donde Temu opera con envío directo).
   - Nota editorial para aprobación: indicar tráfico orgánico SEO multilingüe (66 mercados) y cumplimiento `rel="noopener sponsored"`.
3. En **Finance / Payment Details**, registra tu cuenta **Payoneer (USD)** como método de retiro predeterminado.
4. Busca la campaña de **Temu** disponible en el catálogo de Admitad y solicita unión (**Apply**). Anota el **Campaign ID** una vez aprobada y obtén tu enlace base de tracking (deeplink).

### Paso 2: Obtener credenciales API de Admitad (sin exponer secretos en Git)
1. En Admitad: **Settings -> API and Applications -> Get Credentials**.
2. Copia `client_id`, `client_secret` y tu `website_id` (ID del espacio `cuponestech.tech`).
3. Configura las variables de entorno en tu `.env` local (gitignored) y en **Vercel -> Project Settings -> Environment Variables**:

```env
# Admitad OAuth2 + Campaña Temu
ADMITAD_CLIENT_ID=<tu_client_id>
ADMITAD_CLIENT_SECRET=<tu_client_secret>
ADMITAD_WEBSITE_ID=<tu_website_id>
ADMITAD_TEMU_CAMPAIGN_ID=<id_campana_temu_en_admitad>

# Adaptador Temu (servidor)
TEMU_AFFILIATE_SOURCE=admitad
TEMU_BASE_TRACKING_URL=<tu_deeplink_base_admitad_para_temu>

# Opcional: URLs públicas de tracking/banner para frontend Vite (CERO secretos aquí)
VITE_TEMU_BASE_TRACKING_URL=<tu_deeplink_base_admitad_para_temu>
VITE_TEMU_BANNER_URL=<tu_url_de_banner_temu>
```

> **Regla de seguridad:** Nunca escribas `ADMITAD_CLIENT_SECRET`, `TEMU_API_KEY` ni `TEMU_API_SECRET` en archivos `.js`/`.jsx` ni con prefijo `VITE_`.

### Paso 3: Activación automática en el código y política SEO (`noindex` -> `index`)
El repositorio ya queda preparado en tres capas:
1. **Configuración cliente (`src/config/affiliateConfig.js`):** Lee `VITE_TEMU_BASE_TRACKING_URL` y `VITE_TEMU_BANNER_URL` de forma segura sin valores quemados.
2. **Adaptador de red (`src/data/affiliateClients.js` -> `getTemuIntegrationConfig` & `fetchTemuAffiliateOffers`):**
   - Sin variables configuradas: devuelve `status: 'STANDBY'`.
   - Con `ADMITAD_TEMU_CAMPAIGN_ID` + credenciales Admitad (o credenciales directas): pasa a `READY` / `CONNECTED` y filtra cupones vigentes de Temu.
3. **Sincronización y SEO automático (`api/sync-coupons.js` + `src/config/locales.js`):**
   - `api/sync-coupons.js` reporta `results.temu` y valida cupones con `parseAndValidateFeed(..., { allowUpcoming: true })` guardándolos en PostgreSQL (`cuponestech_coupons`) cuando hay inventario real.
   - `resolveRouteSeoPolicy` mantiene `/:locale/temu` en `noindex, follow` mientras el inventario de Temu esté vacío (`coupons.length === 0 && offersCount === 0`) y también en mercados sin envío directo de Temu (como `es-ni`).
   - En cuanto exista inventario real activo de Temu para mercados compatibles (`en-us`, `es-mx`, `es-es`, etc.), el siguiente build SSG (`npm run build`) e `api/sync-coupons.js` habilitarán `index, follow`, `hreflang`, `sitemap.xml` e `IndexNow` únicamente para esos mercados con stock real, manteniendo a Nicaragua (`es-ni`) transparente con la guía de casillero en Miami y ofertas activas de AliExpress.
