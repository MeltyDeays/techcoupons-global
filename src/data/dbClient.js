/**
-- =========================================================================
-- CUPONESTECH GLOBAL - CLIENTE DE BASE DE DATOS SUPABASE / POSTGRESQL
-- =========================================================================
*/
import pg from 'pg';
import { mapDbProductToCatalogDeal, normalizeTitleI18n } from '../utils/manualCatalog.js';
const { Pool } = pg;

let pool = null;
const ensuredPools = new WeakMap();

function getPool() {
  if (!pool && process.env.DATABASE_URL) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: process.env.VERCEL ? 2 : 5,
      idleTimeoutMillis: 10000
    });
  }
  return pool;
}

export function buildActiveCouponsQuery({ store = null, country = 'global', category = null, scope = 'cart', limit = 50 } = {}) {
  const scopeClause = scope === 'all'
    ? "coupon_scope IN ('cart', 'campaign')"
    : scope === 'campaign'
      ? "coupon_scope = 'campaign'"
      : "coupon_scope = 'cart'";
  const conditions = ['valid_from <= NOW()', 'valid_until > NOW()', scopeClause];
  const values = [];
  let idx = 1;

  if (store) {
    conditions.push(`store = $${idx++}`);
    values.push(store);
  }

  if (country && country !== 'global') {
    conditions.push(`('global' = ANY(countries) OR $${idx++} = ANY(countries))`);
    values.push(country.toLowerCase());
  }

  if (category) {
    conditions.push(`(category IS NULL OR category = $${idx++})`);
    values.push(category);
  }

  values.push(limit);
  const sql = `
    SELECT * FROM public.cuponestech_coupons
    WHERE ${conditions.join(' AND ')}
    ORDER BY discount_value DESC
    LIMIT $${idx}
  `;
  return { sql, values };
}

/**
 * Consulta cupones activos (valid_until > NOW()) desde la base de datos
 */
export async function getActiveCouponsFromDB({ store = null, country = 'global', category = null, scope = 'cart', limit = 50 } = {}) {
  const p = getPool();
  if (!p) return [];

  const { sql, values } = buildActiveCouponsQuery({ store, country, category, scope, limit });

  try {
    const res = await p.query(sql, values);
    return res.rows.map(mapRowToCoupon);
  } catch (err) {
    console.error('Error consultando cupones en BD:', err.message);
    return [];
  }
}

/**
 * Inserta o actualiza un cupón verificado en la base de datos
 */
export async function upsertCouponToDB(c) {
  const p = getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  const sql = `
    INSERT INTO public.cuponestech_coupons (
      id, store, code, backup_code, countries, user_type, currency,
      discount_type, discount_value, max_discount, min_spend,
      valid_from, valid_until, channel, source_url, last_verified_at,
      affiliate_url, category, title_es, title_en, notes_es, notes_en,
      coupon_scope, source_origin,
      updated_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7,
      $8, $9, $10, $11,
      $12, $13, $14, $15, $16,
      $17, $18, $19, $20, $21, $22,
      $23, $24,
      NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
      code = EXCLUDED.code,
      backup_code = EXCLUDED.backup_code,
      countries = EXCLUDED.countries,
      user_type = EXCLUDED.user_type,
      currency = EXCLUDED.currency,
      discount_type = EXCLUDED.discount_type,
      discount_value = EXCLUDED.discount_value,
      max_discount = EXCLUDED.max_discount,
      min_spend = EXCLUDED.min_spend,
      valid_from = EXCLUDED.valid_from,
      valid_until = EXCLUDED.valid_until,
      channel = EXCLUDED.channel,
      source_url = EXCLUDED.source_url,
      last_verified_at = EXCLUDED.last_verified_at,
      affiliate_url = EXCLUDED.affiliate_url,
      category = EXCLUDED.category,
      title_es = EXCLUDED.title_es,
      title_en = EXCLUDED.title_en,
      notes_es = EXCLUDED.notes_es,
      notes_en = EXCLUDED.notes_en,
      coupon_scope = EXCLUDED.coupon_scope,
      source_origin = EXCLUDED.source_origin,
      updated_at = NOW()
    RETURNING id;
  `;

  const values = [
    c.id,
    c.store,
    c.code || 'NO-CODE',
    c.backupCode || null,
    Array.isArray(c.countries) ? c.countries : ['global'],
    c.userType || 'all',
    c.currency || 'USD',
    c.discountType || 'fixed',
    c.discountValue || 0,
    c.maxDiscount || null,
    c.minSpend || 0,
    c.validFrom || new Date().toISOString(),
    c.validUntil,
    c.channel || 'both',
    c.sourceUrl || null,
    c.lastVerifiedAt || new Date().toISOString(),
    c.affiliateUrl || null,
    c.category || null,
    typeof c.title === 'object' ? (c.title.es || c.title.en || 'Cupón Oficial') : (c.title || 'Cupón Oficial'),
    typeof c.title === 'object' ? (c.title.en || c.title.es || 'Official Coupon') : (c.title || 'Official Coupon'),
    typeof c.notes === 'object' ? c.notes.es : (c.notes || null),
    typeof c.notes === 'object' ? c.notes.en : (c.notes || null),
    c.couponScope || 'cart',
    c.sourceOrigin || 'admitad'
  ];

  const res = await p.query(sql, values);
  return res.rows[0];
}

/**
 * Elimina cupones vencidos y, opcionalmente, filas de un origen/scope que ya no
 * vienen en el feed activo (solo si keepIds es no vacío para evitar borrados por fallo).
 */
export async function pruneCouponsInDB(
  { sourceOrigin = null, couponScope = null, keepIds = null } = {},
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) return { deletedExpired: 0, deletedRemoved: 0, totalDeleted: 0 };

  const expiredRes = await p.query(
    `DELETE FROM public.cuponestech_coupons
     WHERE valid_until <= NOW()
     RETURNING id`
  );
  const deletedExpired = expiredRes.rowCount || expiredRes.rows?.length || 0;

  let deletedRemoved = 0;
  if (sourceOrigin && couponScope && Array.isArray(keepIds) && keepIds.length > 0) {
    const removedRes = await p.query(
      `DELETE FROM public.cuponestech_coupons
       WHERE source_origin = $1
         AND coupon_scope = $2
         AND NOT (id = ANY($3::text[]))
       RETURNING id`,
      [sourceOrigin, couponScope, keepIds]
    );
    deletedRemoved = removedRes.rowCount || removedRes.rows?.length || 0;
  }

  return { deletedExpired, deletedRemoved, totalDeleted: deletedExpired + deletedRemoved };
}

/**
 * Mapea fila SQL al objeto Coupon esperado por el frontend
 */
function mapRowToCoupon(r) {
  return {
    id: r.id,
    store: r.store,
    code: r.code,
    backupCode: r.backup_code,
    countries: r.countries,
    userType: r.user_type,
    currency: r.currency,
    discountType: r.discount_type,
    discountValue: Number(r.discount_value),
    maxDiscount: r.max_discount ? Number(r.max_discount) : null,
    minSpend: Number(r.min_spend),
    validFrom: r.valid_from ? new Date(r.valid_from).toISOString() : '',
    validUntil: r.valid_until ? new Date(r.valid_until).toISOString() : '',
    channel: r.channel,
    sourceUrl: r.source_url,
    lastVerifiedAt: r.last_verified_at ? new Date(r.last_verified_at).toISOString() : '',
    affiliateUrl: r.affiliate_url,
    category: r.category,
    couponScope: r.coupon_scope,
    sourceOrigin: r.source_origin,
    title: { es: r.title_es, en: r.title_en || r.title_es },
    notes: r.notes_es || r.notes_en ? { es: r.notes_es, en: r.notes_en } : undefined
  };
}

/**
 * Garantiza de forma idempotente y cacheada por pool que existan las tablas de productos y categorías.
 */
export async function ensureProductsSchema(poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return false;

  const existing = ensuredPools.get(p);
  if (existing) return existing;

  const promise = (async () => {
    await p.query(`
      CREATE TABLE IF NOT EXISTS public.cuponestech_categories (
        slug VARCHAR(80) PRIMARY KEY,
        label_es TEXT NOT NULL,
        label_en TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS public.cuponestech_products (
        id VARCHAR(120) PRIMARY KEY,
        product_id VARCHAR(80) NOT NULL,
        store VARCHAR(20) NOT NULL DEFAULT 'aliexpress',
        title TEXT NOT NULL,
        title_i18n JSONB NOT NULL DEFAULT '{}'::jsonb,
        tracking_url TEXT NOT NULL,
        image_url TEXT NOT NULL,
        origin_price VARCHAR(40),
        discount_price VARCHAR(40),
        discount VARCHAR(20),
        currency VARCHAR(10) NOT NULL DEFAULT 'USD',
        category VARCHAR(80) NOT NULL,
        category_label VARCHAR(120),
        countries TEXT[] NOT NULL DEFAULT '{"global"}',
        source_origin VARCHAR(40) NOT NULL DEFAULT 'sitestripe_manual',
        is_active BOOLEAN NOT NULL DEFAULT true,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      ALTER TABLE public.cuponestech_products
        ADD COLUMN IF NOT EXISTS title_i18n JSONB NOT NULL DEFAULT '{}'::jsonb;

      ALTER TABLE public.cuponestech_products
        ADD COLUMN IF NOT EXISTS previous_discount_price VARCHAR(40);

      CREATE INDEX IF NOT EXISTS idx_products_active_created
        ON public.cuponestech_products (is_active, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_products_category
        ON public.cuponestech_products (category);
      CREATE INDEX IF NOT EXISTS idx_products_countries
        ON public.cuponestech_products USING GIN (countries);
    `);
    return true;
  })().catch((err) => {
    ensuredPools.delete(p);
    throw err;
  });

  ensuredPools.set(p, promise);
  return promise;
}

export function buildActiveProductsQuery({ category = null, country = null, limit = 100 } = {}) {
  const conditions = ['is_active = true'];
  const values = [];
  let idx = 1;

  if (category) {
    conditions.push(`category = $${idx++}`);
    values.push(category);
  }

  if (country && country !== 'global') {
    conditions.push(`('global' = ANY(countries) OR $${idx++} = ANY(countries))`);
    values.push(country.toLowerCase());
  }

  values.push(limit);
  const sql = `
    SELECT * FROM public.cuponestech_products
    WHERE ${conditions.join(' AND ')}
    ORDER BY created_at DESC
    LIMIT $${idx}
  `;
  return { sql, values };
}

export async function getActiveProductsFromDB(
  { category = null, country = null, limit = 100 } = {},
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) return [];

  try {
    await ensureProductsSchema(p);
    const { sql, values } = buildActiveProductsQuery({ category, country, limit });
    const res = await p.query(sql, values);
    return res.rows.map(mapDbProductToCatalogDeal).filter(Boolean);
  } catch (err) {
    console.error('Error consultando productos manuales en BD:', err.message);
    return [];
  }
}

export async function upsertProductToDB(product, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  await ensureProductsSchema(p);
  const titleI18n = normalizeTitleI18n(product.titleI18n || product.title_i18n);

  const sql = `
    INSERT INTO public.cuponestech_products (
      id, product_id, store, title, tracking_url, image_url,
      origin_price, discount_price, discount, currency,
      category, category_label, countries, source_origin, title_i18n,
      is_active, updated_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6,
      $7, $8, $9, $10,
      $11, $12, $13, $14, $15::jsonb,
      true, NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
      product_id = EXCLUDED.product_id,
      store = EXCLUDED.store,
      title = EXCLUDED.title,
      tracking_url = EXCLUDED.tracking_url,
      image_url = EXCLUDED.image_url,
      origin_price = EXCLUDED.origin_price,
      discount_price = EXCLUDED.discount_price,
      discount = EXCLUDED.discount,
      currency = EXCLUDED.currency,
      category = EXCLUDED.category,
      category_label = EXCLUDED.category_label,
      countries = EXCLUDED.countries,
      source_origin = EXCLUDED.source_origin,
      title_i18n = COALESCE(public.cuponestech_products.title_i18n, '{}'::jsonb) || EXCLUDED.title_i18n,
      is_active = true,
      updated_at = NOW()
    RETURNING *;
  `;

  const values = [
    product.id,
    product.productId || product.id,
    product.store || 'aliexpress',
    product.title,
    product.trackingUrl,
    product.imageUrl,
    product.originPrice || '',
    product.discountPrice || '',
    product.discount || '',
    product.currency || 'USD',
    product.category,
    product.categoryLabel || product.category,
    Array.isArray(product.countries) && product.countries.length ? product.countries : ['global'],
    product.sourceOrigin || 'sitestripe_manual',
    JSON.stringify(titleI18n)
  ];

  const res = await p.query(sql, values);
  return mapDbProductToCatalogDeal(res.rows[0]);
}

export async function deleteProductFromDB(id, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  await ensureProductsSchema(p);
  const res = await p.query(
    `UPDATE public.cuponestech_products
     SET is_active = false, updated_at = NOW()
     WHERE id = $1 OR product_id = $1
     RETURNING id`,
    [String(id)]
  );
  return res.rows[0] || null;
}

export async function getActiveProductsRawFromDB(limit = 500, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return [];

  await ensureProductsSchema(p);
  const res = await p.query(
    `SELECT id, product_id, title, title_i18n, origin_price, discount_price, discount, currency, tracking_url, image_url, source_origin
     FROM public.cuponestech_products
     WHERE is_active = true
     ORDER BY updated_at ASC
     LIMIT $1`,
    [Math.min(Math.max(Number(limit) || 500, 1), 1000)]
  );
  return res.rows;
}

export async function updateProductTitlesInDB(
  { id, titleI18n = {}, title = '' },
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  await ensureProductsSchema(p);
  const cleanMap = normalizeTitleI18n(titleI18n);
  const cleanTitle = String(title || '').trim();
  const res = await p.query(
    `UPDATE public.cuponestech_products
     SET title_i18n = COALESCE(title_i18n, '{}'::jsonb) || $2::jsonb,
         title = CASE WHEN COALESCE(TRIM(title), '') = '' AND NULLIF($3, '') IS NOT NULL THEN $3 ELSE title END,
         updated_at = NOW()
     WHERE id = $1
     RETURNING id, title_i18n`,
    [String(id), JSON.stringify(cleanMap), cleanTitle]
  );
  return res.rows[0] || null;
}

export async function updateProductPricingInDB(
  { id, originPrice, discountPrice, discount, currency, trackingUrl = '', imageUrl = '' },
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  await ensureProductsSchema(p);
  const res = await p.query(
    `UPDATE public.cuponestech_products
     SET previous_discount_price = CASE
           WHEN NULLIF(TRIM($3), '') IS NOT NULL AND discount_price IS DISTINCT FROM $3
           THEN discount_price
           ELSE previous_discount_price
         END,
         origin_price = $2,
         discount_price = $3,
         discount = $4,
         currency = $5,
         tracking_url = COALESCE(NULLIF($6, ''), tracking_url),
         image_url = COALESCE(NULLIF($7, ''), image_url),
         updated_at = NOW()
     WHERE id = $1
     RETURNING id`,
    [
      String(id),
      originPrice || '',
      discountPrice || '',
      discount || '',
      currency || 'USD',
      trackingUrl || '',
      imageUrl || ''
    ]
  );
  return res.rows[0] || null;
}

export async function deactivateProductsByIdsInDB(ids = [], poolOverride = null) {
  if (!Array.isArray(ids) || !ids.length) return [];
  const p = poolOverride || getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  await ensureProductsSchema(p);
  const res = await p.query(
    `UPDATE public.cuponestech_products
     SET is_active = false, updated_at = NOW()
     WHERE id = ANY($1::text[])
     RETURNING id`,
    [ids.map(String)]
  );
  return res.rows.map((r) => r.id);
}

const AUTO_PRODUCT_ORIGINS = [
  'trend_radar_auto',
  'aliexpress_api_curated',
  'aliexpress_api_gaming'
];

export async function pruneStaleAutoProductsInDB(
  { maxPerCategory = 35, staleDaysWithoutDiscount = 14 } = {},
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) return { prunedNoDiscount: 0, prunedOverflow: 0, totalPruned: 0 };

  await ensureProductsSchema(p);
  const maxPerCat = Math.max(5, Number(maxPerCategory) || 35);

  const overflowRes = await p.query(
    `WITH ranked AS (
       SELECT id,
              ROW_NUMBER() OVER (
                PARTITION BY category
                ORDER BY COALESCE(NULLIF(regexp_replace(COALESCE(discount, ''), '[^0-9]', '', 'g'), ''), '0')::int DESC,
                         updated_at DESC
              ) AS rn
       FROM public.cuponestech_products
       WHERE is_active = true
         AND source_origin = ANY($1::text[])
     )
     UPDATE public.cuponestech_products p
     SET is_active = false, updated_at = NOW()
     FROM ranked r
     WHERE p.id = r.id
       AND r.rn > $2
     RETURNING p.id`,
    [AUTO_PRODUCT_ORIGINS, maxPerCat]
  );

  const staleDays = Math.max(1, Number(staleDaysWithoutDiscount) || 14);
  const staleRes = await p.query(
    `UPDATE public.cuponestech_products
     SET is_active = false, updated_at = NOW()
     WHERE is_active = true
       AND source_origin = ANY($1::text[])
       AND updated_at < NOW() - make_interval(days => $2)
       AND COALESCE(NULLIF(regexp_replace(COALESCE(discount, ''), '[^0-9]', '', 'g'), ''), '0')::int <= 0
     RETURNING id`,
    [AUTO_PRODUCT_ORIGINS, staleDays]
  );

  const prunedNoDiscount = staleRes.rowCount || 0;
  const prunedOverflow = overflowRes.rowCount || 0;
  return {
    prunedNoDiscount,
    prunedOverflow,
    totalPruned: prunedNoDiscount + prunedOverflow
  };
}

export async function getCustomCategoriesFromDB(poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return [];

  try {
    await ensureProductsSchema(p);
    const res = await p.query(
      `SELECT slug, label_es, label_en, created_at
       FROM public.cuponestech_categories
       ORDER BY created_at ASC`
    );
    return res.rows.map((r) => ({
      slug: r.slug,
      label: r.label_es,
      labelEs: r.label_es,
      labelEn: r.label_en || r.label_es
    }));
  } catch (err) {
    console.error('Error consultando categorías en BD:', err.message);
    return [];
  }
}

export async function upsertCategoryToDB({ slug, labelEs, labelEn = null }, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) throw new Error('DATABASE_URL no configurada');

  await ensureProductsSchema(p);
  const res = await p.query(
    `INSERT INTO public.cuponestech_categories (slug, label_es, label_en, updated_at)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (slug) DO UPDATE SET
       label_es = EXCLUDED.label_es,
       label_en = COALESCE(EXCLUDED.label_en, public.cuponestech_categories.label_en),
       updated_at = NOW()
     RETURNING slug, label_es, label_en`,
    [slug, labelEs, labelEn || labelEs]
  );
  const row = res.rows[0];
  return row ? { slug: row.slug, label: row.label_es, labelEs: row.label_es, labelEn: row.label_en } : null;
}

const ensuredClickPools = new WeakMap();
const ensuredAlertPools = new WeakMap();

export async function ensureOutboundClicksSchema(poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return false;
  const existing = ensuredClickPools.get(p);
  if (existing) return existing;

  const promise = (async () => {
    await p.query(`
      CREATE TABLE IF NOT EXISTS public.cuponestech_outbound_clicks (
        id BIGSERIAL PRIMARY KEY,
        locale VARCHAR(16) NOT NULL DEFAULT 'en-us',
        country VARCHAR(8) NOT NULL DEFAULT 'us',
        store VARCHAR(40) NOT NULL DEFAULT 'aliexpress',
        coupon_id VARCHAR(120),
        coupon_code VARCHAR(64),
        product_id VARCHAR(120),
        destination_url TEXT NOT NULL,
        click_type VARCHAR(40) NOT NULL DEFAULT 'outbound',
        source_section VARCHAR(60) NOT NULL DEFAULT 'catalog',
        referrer TEXT,
        user_agent TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_outbound_clicks_created
        ON public.cuponestech_outbound_clicks (created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_outbound_clicks_store_country
        ON public.cuponestech_outbound_clicks (store, country, created_at DESC);
    `);
    return true;
  })().catch((err) => {
    ensuredClickPools.delete(p);
    throw err;
  });
  ensuredClickPools.set(p, promise);
  return promise;
}

export async function insertOutboundClickToDB(click, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return null;
  await ensureOutboundClicksSchema(p);
  const res = await p.query(
    `INSERT INTO public.cuponestech_outbound_clicks (
      locale, country, store, coupon_id, coupon_code, product_id,
      destination_url, click_type, source_section, referrer, user_agent
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING id, created_at`,
    [
      String(click.locale || 'en-us').slice(0, 16),
      String(click.country || 'us').slice(0, 8).toLowerCase(),
      String(click.store || 'aliexpress').slice(0, 40).toLowerCase(),
      click.couponId ? String(click.couponId).slice(0, 120) : null,
      click.couponCode ? String(click.couponCode).slice(0, 64) : null,
      click.productId ? String(click.productId).slice(0, 120) : null,
      String(click.destinationUrl || '').slice(0, 2000),
      String(click.clickType || 'outbound').slice(0, 40),
      String(click.sourceSection || 'catalog').slice(0, 60),
      click.referrer ? String(click.referrer).slice(0, 500) : null,
      click.userAgent ? String(click.userAgent).slice(0, 300) : null
    ]
  );
  return res.rows[0] || null;
}

export async function getOutboundClickStatsFromDB({ days = 7, limit = 25 } = {}, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return { total: 0, byStore: [], topItems: [] };
  await ensureOutboundClicksSchema(p);
  const lookbackDays = Math.min(Math.max(Number(days) || 7, 1), 90);
  const safeLimit = Math.min(Math.max(Number(limit) || 25, 1), 100);

  const [totalRes, byStoreRes, topItemsRes] = await Promise.all([
    p.query(
      `SELECT COUNT(*)::int AS total
       FROM public.cuponestech_outbound_clicks
       WHERE created_at >= NOW() - make_interval(days => $1)`,
      [lookbackDays]
    ),
    p.query(
      `SELECT store, country, click_type, COUNT(*)::int AS clicks
       FROM public.cuponestech_outbound_clicks
       WHERE created_at >= NOW() - make_interval(days => $1)
       GROUP BY store, country, click_type
       ORDER BY clicks DESC
       LIMIT $2`,
      [lookbackDays, safeLimit]
    ),
    p.query(
      `SELECT store, coupon_id, coupon_code, product_id, source_section, COUNT(*)::int AS clicks
       FROM public.cuponestech_outbound_clicks
       WHERE created_at >= NOW() - make_interval(days => $1)
       GROUP BY store, coupon_id, coupon_code, product_id, source_section
       ORDER BY clicks DESC
       LIMIT $2`,
      [lookbackDays, safeLimit]
    )
  ]);

  return {
    total: totalRes.rows[0]?.total || 0,
    byStore: byStoreRes.rows || [],
    topItems: topItemsRes.rows || []
  };
}

export async function ensureAlertsLogSchema(poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return false;
  const existing = ensuredAlertPools.get(p);
  if (existing) return existing;

  const promise = (async () => {
    await p.query(`
      CREATE TABLE IF NOT EXISTS public.cuponestech_alerts_log (
        id BIGSERIAL PRIMARY KEY,
        alert_key VARCHAR(180) NOT NULL UNIQUE,
        alert_type VARCHAR(32) NOT NULL CHECK (alert_type IN ('coupon_new', 'price_drop')),
        entity_id VARCHAR(120) NOT NULL,
        channel_results JSONB NOT NULL DEFAULT '{}'::jsonb,
        payload JSONB NOT NULL DEFAULT '{}'::jsonb,
        sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_alerts_log_sent_at
        ON public.cuponestech_alerts_log (sent_at DESC);
    `);
    return true;
  })().catch((err) => {
    ensuredAlertPools.delete(p);
    throw err;
  });
  ensuredAlertPools.set(p, promise);
  return promise;
}

export async function getRecentCouponsForAlertsFromDB({ lookbackHours = 48, limit = 20 } = {}, poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p) return [];
  const hours = Math.min(Math.max(Number(lookbackHours) || 48, 1), 336);
  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 50);
  const res = await p.query(
    `SELECT * FROM public.cuponestech_coupons
     WHERE valid_from <= NOW()
       AND valid_until > NOW()
       AND coupon_scope = 'cart'
       AND updated_at >= NOW() - make_interval(hours => $1)
     ORDER BY discount_value DESC, updated_at DESC
     LIMIT $2`,
    [hours, safeLimit]
  );
  return res.rows.map(mapRowToCoupon);
}

export async function getPriceDropProductsForAlertsFromDB(
  { categories = ['perifericos-gaming', 'tech-gadgets'], limit = 30 } = {},
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) return [];
  await ensureProductsSchema(p);
  const safeLimit = Math.min(Math.max(Number(limit) || 30, 1), 100);
  const res = await p.query(
    `SELECT id, product_id, store, title, title_i18n, tracking_url, image_url,
            origin_price, discount_price, previous_discount_price, discount,
            currency, category, countries, updated_at
     FROM public.cuponestech_products
     WHERE is_active = true
       AND category = ANY($1::text[])
     ORDER BY updated_at DESC
     LIMIT $2`,
    [Array.isArray(categories) && categories.length ? categories : ['perifericos-gaming', 'tech-gadgets'], safeLimit]
  );
  return res.rows;
}

export async function getSentAlertKeysFromDB(keys = [], poolOverride = null) {
  const p = poolOverride || getPool();
  if (!p || !Array.isArray(keys) || !keys.length) return new Set();
  await ensureAlertsLogSchema(p);
  const res = await p.query(
    `SELECT alert_key FROM public.cuponestech_alerts_log WHERE alert_key = ANY($1::text[])`,
    [keys.map(String)]
  );
  return new Set(res.rows.map((r) => r.alert_key));
}

export async function insertAlertLogToDB(
  { alertKey, alertType, entityId, channelResults = {}, payload = {} },
  poolOverride = null
) {
  const p = poolOverride || getPool();
  if (!p) return null;
  await ensureAlertsLogSchema(p);
  const res = await p.query(
    `INSERT INTO public.cuponestech_alerts_log (
      alert_key, alert_type, entity_id, channel_results, payload
    ) VALUES ($1, $2, $3, $4::jsonb, $5::jsonb)
    ON CONFLICT (alert_key) DO NOTHING
    RETURNING id, alert_key, sent_at`,
    [
      String(alertKey).slice(0, 180),
      String(alertType).slice(0, 32),
      String(entityId).slice(0, 120),
      JSON.stringify(channelResults || {}),
      JSON.stringify(payload || {})
    ]
  );
  return res.rows[0] || null;
}
