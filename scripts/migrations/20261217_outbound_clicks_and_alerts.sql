-- =========================================================================
-- MIGRACIÓN 2026-12-17: Tracking de clics salientes, bajadas de precio y alertas
-- Ejecutar manualmente en Supabase SQL Editor tras revisión (NO ejecutar automáticamente).
-- =========================================================================

-- 1. Columna para detectar bajadas de precio en productos activos
ALTER TABLE public.cuponestech_products
  ADD COLUMN IF NOT EXISTS previous_discount_price VARCHAR(40);

-- 2. Tabla de registro de clics salientes (R1)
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

CREATE INDEX IF NOT EXISTS idx_outbound_clicks_coupon_id
  ON public.cuponestech_outbound_clicks (coupon_id)
  WHERE coupon_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_outbound_clicks_product_id
  ON public.cuponestech_outbound_clicks (product_id)
  WHERE product_id IS NOT NULL;

ALTER TABLE public.cuponestech_outbound_clicks ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'cuponestech_outbound_clicks'
      AND policyname = 'Service Write Outbound Clicks'
  ) THEN
    CREATE POLICY "Service Write Outbound Clicks"
      ON public.cuponestech_outbound_clicks
      FOR INSERT
      WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'cuponestech_outbound_clicks'
      AND policyname = 'Admin Read Outbound Clicks'
  ) THEN
    CREATE POLICY "Admin Read Outbound Clicks"
      ON public.cuponestech_outbound_clicks
      FOR SELECT
      USING (auth.role() = 'service_role');
  END IF;
END $$;

-- 3. Tabla de log y deduplicación de alertas (R4: Telegram, WhatsApp, Email)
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

CREATE INDEX IF NOT EXISTS idx_alerts_log_type_entity
  ON public.cuponestech_alerts_log (alert_type, entity_id);

ALTER TABLE public.cuponestech_alerts_log ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'cuponestech_alerts_log'
      AND policyname = 'Admin Full Access Alerts Log'
  ) THEN
    CREATE POLICY "Admin Full Access Alerts Log"
      ON public.cuponestech_alerts_log
      FOR ALL
      USING (auth.role() = 'service_role')
      WITH CHECK (auth.role() = 'service_role');
  END IF;
END $$;
