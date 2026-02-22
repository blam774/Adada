-- ============================================================
-- SQL COMPLETO PARA SUPABASE
-- Cole tudo isso no SQL Editor do Supabase e execute
-- ============================================================

-- ============================
-- 1. TABELA DE VIEWS (caso nao exista ainda)
-- ============================
CREATE TABLE IF NOT EXISTS public.page_views (
  id TEXT PRIMARY KEY DEFAULT 'main',
  count BIGINT NOT NULL DEFAULT 0
);

ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

-- Policies de views (ignora se ja existirem)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'page_views' AND policyname = 'allow_public_read') THEN
    CREATE POLICY "allow_public_read" ON public.page_views FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'page_views' AND policyname = 'deny_public_update') THEN
    CREATE POLICY "deny_public_update" ON public.page_views FOR UPDATE USING (false);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'page_views' AND policyname = 'deny_public_insert') THEN
    CREATE POLICY "deny_public_insert" ON public.page_views FOR INSERT WITH CHECK (false);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'page_views' AND policyname = 'deny_public_delete') THEN
    CREATE POLICY "deny_public_delete" ON public.page_views FOR DELETE USING (false);
  END IF;
END $$;

-- Valor inicial spoofado (mude o 234 para o numero que quiser)
-- Se ja existir, nao sobrescreve. Para mudar, use o UPDATE abaixo.
INSERT INTO public.page_views (id, count) VALUES ('main', 234)
ON CONFLICT (id) DO NOTHING;

-- Para spoofar/mudar o numero de views inicial, descomente e mude o valor:
-- UPDATE public.page_views SET count = 1000 WHERE id = 'main';

-- Funcao para incrementar views (SECURITY DEFINER bypassa RLS)
CREATE OR REPLACE FUNCTION public.increment_views()
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count BIGINT;
BEGIN
  UPDATE page_views SET count = count + 1 WHERE id = 'main'
  RETURNING count INTO new_count;
  RETURN new_count;
END;
$$;

-- ============================
-- 2. TABELA DE COMENTARIOS
-- ============================
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nick TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index para ordenar por data
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON public.comments (created_at DESC);

ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Qualquer um pode ler comentarios
CREATE POLICY "allow_public_read_comments" ON public.comments
  FOR SELECT USING (true);

-- Qualquer um pode inserir comentarios (anonimo)
CREATE POLICY "allow_public_insert_comments" ON public.comments
  FOR INSERT WITH CHECK (true);

-- Ninguem pode editar ou deletar comentarios (so via dashboard do Supabase)
CREATE POLICY "deny_public_update_comments" ON public.comments
  FOR UPDATE USING (false);

CREATE POLICY "deny_public_delete_comments" ON public.comments
  FOR DELETE USING (false);
