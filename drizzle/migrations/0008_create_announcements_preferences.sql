CREATE TABLE public.announcements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 200),
 body text NOT NULL CHECK (char_length(body) BETWEEN 2 AND 10000),
 audience text NOT NULL DEFAULT 'all' CHECK (audience IN ('all','customers','dealers','staff')),
 is_published boolean NOT NULL DEFAULT false,
 published_at timestamptz,
 created_by uuid REFERENCES public.profiles(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.announcements TO authenticated;
GRANT ALL ON public.announcements TO service_role;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY announcement_read ON public.announcements FOR SELECT TO authenticated USING (
 (select public.can_access_module((select auth.uid()),'announcements',false))
 OR (
  is_published AND (
   audience = 'all'
   OR (audience = 'customers' AND EXISTS (SELECT 1 FROM public.customers c WHERE c.user_id = (select auth.uid())))
   OR (audience = 'dealers' AND EXISTS (SELECT 1 FROM public.dealers d WHERE d.user_id = (select auth.uid()) AND d.status = 'active'))
   OR (audience = 'staff' AND (select public.is_staff((select auth.uid()))))
  )
 )
);
CREATE POLICY announcement_insert ON public.announcements FOR INSERT TO authenticated WITH CHECK ((select public.can_access_module((select auth.uid()),'announcements',true)) AND created_by = (select auth.uid()));
CREATE POLICY announcement_update ON public.announcements FOR UPDATE TO authenticated USING ((select public.can_access_module((select auth.uid()),'announcements',true))) WITH CHECK ((select public.can_access_module((select auth.uid()),'announcements',true)));
CREATE TABLE public.notification_preferences (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
 enquiry_updates boolean NOT NULL DEFAULT true,
 dealer_updates boolean NOT NULL DEFAULT true,
 announcements boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.notification_preferences TO authenticated;
GRANT ALL ON public.notification_preferences TO service_role;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY notification_preferences_read ON public.notification_preferences FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY notification_preferences_insert ON public.notification_preferences FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY notification_preferences_update ON public.notification_preferences FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE INDEX announcements_published_idx ON public.announcements (is_published, published_at DESC);
CREATE INDEX announcements_created_by_idx ON public.announcements (created_by);