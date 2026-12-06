CREATE TABLE public.dealers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 application_id uuid UNIQUE REFERENCES public.dealer_applications(id),
 user_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
 business_name text NOT NULL,
 registration_number text,
 pan_vat text,
 contact_person text NOT NULL,
 phone text NOT NULL,
 email text NOT NULL,
 address text NOT NULL,
 province text NOT NULL,
 district text NOT NULL,
 city text NOT NULL,
 territory text NOT NULL,
 status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
 approved_by uuid REFERENCES public.profiles(id),
 approved_at timestamptz NOT NULL DEFAULT now(),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.dealers TO authenticated;
GRANT ALL ON public.dealers TO service_role;
ALTER TABLE public.dealers ENABLE ROW LEVEL SECURITY;
CREATE POLICY dealer_read ON public.dealers FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.can_access_module((select auth.uid()),'dealer_applications',false)));
CREATE TABLE public.customers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
 full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
 mobile text NOT NULL CHECK (char_length(mobile) BETWEEN 6 AND 20),
 email text NOT NULL,
 address text NOT NULL CHECK (char_length(address) <= 500),
 province text NOT NULL,
 district text NOT NULL,
 municipality text NOT NULL,
 business_name text,
 pan_vat text,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.customers TO authenticated;
GRANT ALL ON public.customers TO service_role;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY customer_read ON public.customers FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.can_access_module((select auth.uid()),'customers',false)));
CREATE POLICY customer_insert ON public.customers FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()) AND (select public.account_active((select auth.uid()))));
CREATE POLICY customer_update ON public.customers FOR UPDATE TO authenticated USING (user_id = (select auth.uid()) AND (select public.account_active((select auth.uid())))) WITH CHECK (user_id = (select auth.uid()) AND (select public.account_active((select auth.uid()))));
CREATE INDEX dealer_applications_reviewed_by_idx ON public.dealer_applications (reviewed_by);
CREATE INDEX dealer_applications_staff_status_idx ON public.dealer_applications (status, created_at DESC);
CREATE INDEX dealers_status_idx ON public.dealers (status);
CREATE INDEX dealers_application_id_idx ON public.dealers (application_id);
CREATE INDEX dealers_approved_by_idx ON public.dealers (approved_by);
CREATE INDEX customers_staff_name_idx ON public.customers (full_name);