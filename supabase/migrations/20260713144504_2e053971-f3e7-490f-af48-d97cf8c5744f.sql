CREATE TABLE public.gem_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone text NOT NULL,
  name text,
  dob date,
  birth_time text,
  birth_place text,
  gender text,
  concern text,
  recommendation jsonb,
  chat jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.gem_leads TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gem_leads TO authenticated;
GRANT ALL ON public.gem_leads TO service_role;
ALTER TABLE public.gem_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can create a lead" ON public.gem_leads FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Nobody can read leads via client" ON public.gem_leads FOR SELECT TO anon, authenticated USING (false);