-- Tabela de views
CREATE TABLE IF NOT EXISTS public.page_views (
  id TEXT PRIMARY KEY DEFAULT 'main',
  count BIGINT NOT NULL DEFAULT 0
);

-- Habilitar RLS
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

-- Permitir leitura publica
CREATE POLICY "allow_public_read" ON public.page_views
  FOR SELECT USING (true);

-- Bloquear escrita direta
CREATE POLICY "deny_public_update" ON public.page_views
  FOR UPDATE USING (false);

CREATE POLICY "deny_public_insert" ON public.page_views
  FOR INSERT WITH CHECK (false);

CREATE POLICY "deny_public_delete" ON public.page_views
  FOR DELETE USING (false);

-- Valor inicial de 234 views
INSERT INTO public.page_views (id, count) VALUES ('main', 234)
ON CONFLICT (id) DO NOTHING;

-- Funcao para incrementar views (SECURITY DEFINER para bypassar RLS)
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
