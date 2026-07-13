DROP POLICY IF EXISTS "Anyone can create a lead" ON public.gem_leads;
CREATE POLICY "Anyone can create a lead with a phone" ON public.gem_leads
  FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(phone) BETWEEN 7 AND 20 AND phone ~ '^[+0-9 ()-]+$');