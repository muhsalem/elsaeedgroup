CREATE TABLE public.shopping_ai_access_state (
  model text PRIMARY KEY,
  blocked boolean NOT NULL DEFAULT true,
  message text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.shopping_ai_access_state TO service_role;
REVOKE ALL ON public.shopping_ai_access_state FROM anon, authenticated;
ALTER TABLE public.shopping_ai_access_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service manages shopping AI access" ON public.shopping_ai_access_state FOR ALL TO service_role USING (true) WITH CHECK (true);