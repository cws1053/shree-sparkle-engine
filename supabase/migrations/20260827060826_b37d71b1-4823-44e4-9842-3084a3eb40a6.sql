CREATE TABLE public.kundli_orders (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_no text NOT NULL UNIQUE,
  channel text NOT NULL DEFAULT 'online',
  tier text NOT NULL,
  amount integer NOT NULL,
  full_name text NOT NULL,
  gender text,
  dob date NOT NULL,
  birth_time text,
  birth_place text,
  phone text NOT NULL,
  email text,
  payment_mode text,
  payment_status text NOT NULL DEFAULT 'pending',
  razorpay_order_id text,
  razorpay_payment_id text,
  store_id text,
  operator_name text,
  report jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.kundli_orders TO service_role;
ALTER TABLE public.kundli_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No client read of kundli orders" ON public.kundli_orders FOR SELECT TO anon, authenticated USING (false);

CREATE INDEX kundli_orders_created_at_idx ON public.kundli_orders (created_at DESC);
CREATE INDEX kundli_orders_phone_idx ON public.kundli_orders (phone);