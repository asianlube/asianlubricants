CREATE TABLE public.notifications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 title text NOT NULL,
 body text NOT NULL,
 kind text NOT NULL CHECK (kind IN ('enquiry','dealer','announcement')),
 link text,
 announcement_id uuid REFERENCES public.announcements(id) ON DELETE CASCADE,
 read_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY notification_read ON public.notifications FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
ALTER TABLE public.enquiries ADD COLUMN user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL;
COMMENT ON COLUMN public.enquiries.user_id IS 'Optional owner for signed-in enquiry tracking; public guest enquiries remain NULL.';
DROP POLICY enquiry_anon_insert ON public.enquiries;
CREATE POLICY enquiry_anon_insert ON public.enquiries FOR INSERT TO anon WITH CHECK (status = 'new' AND user_id IS NULL);
DROP POLICY enquiry_auth_insert ON public.enquiries;
CREATE POLICY enquiry_auth_insert ON public.enquiries FOR INSERT TO authenticated WITH CHECK ((select public.account_active((select auth.uid()))) AND (status = 'new' OR (select public.can_access_module((select auth.uid()),'enquiries',true))) AND (user_id IS NULL OR user_id = (select auth.uid()) OR (select public.can_access_module((select auth.uid()),'enquiries',true))));
DROP POLICY managed_read ON public.enquiries;
CREATE POLICY managed_read ON public.enquiries FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.can_access_module((select auth.uid()),'enquiries',false)));
CREATE INDEX notifications_user_created_idx ON public.notifications (user_id, created_at DESC);
CREATE UNIQUE INDEX notifications_announcement_user_idx ON public.notifications (announcement_id, user_id) WHERE announcement_id IS NOT NULL;
CREATE INDEX notifications_announcement_id_idx ON public.notifications (announcement_id) WHERE announcement_id IS NOT NULL;
CREATE INDEX enquiries_user_created_idx ON public.enquiries (user_id, created_at DESC);
ALTER TABLE public.staff_permissions DROP CONSTRAINT staff_permissions_module_check;
ALTER TABLE public.staff_permissions ADD CONSTRAINT staff_permissions_module_check CHECK (module IN ('products','product_categories','product_prices','distributors','site_stats','enquiries','website_pages','financial_reports','media_assets','dealer_applications','customers','announcements'));