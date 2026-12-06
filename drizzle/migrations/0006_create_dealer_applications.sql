CREATE TABLE public.dealer_applications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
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
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','suspended')),
 review_notes text,
 reviewed_by uuid REFERENCES public.profiles(id),
 reviewed_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.dealer_applications TO authenticated;
GRANT ALL ON public.dealer_applications TO service_role;
ALTER TABLE public.dealer_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY dealer_application_read ON public.dealer_applications FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.can_access_module((select auth.uid()),'dealer_applications',false)));
CREATE POLICY dealer_application_insert ON public.dealer_applications FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()) AND status = 'pending' AND reviewed_by IS NULL AND reviewed_at IS NULL AND (select public.account_active((select auth.uid()))));
CREATE POLICY dealer_application_staff_update ON public.dealer_applications FOR UPDATE TO authenticated USING ((select public.can_access_module((select auth.uid()),'dealer_applications',true))) WITH CHECK ((select public.can_access_module((select auth.uid()),'dealer_applications',true)));