-- =========================================================================
-- MIGRACIÓN IDEMPOTENTE: TÍTULOS MULTILINGÜES DE PRODUCTOS (16 IDIOMAS)
-- Fecha: 2026-12-08
-- =========================================================================

ALTER TABLE public.cuponestech_products
  ADD COLUMN IF NOT EXISTS title_i18n JSONB NOT NULL DEFAULT '{}'::jsonb;
