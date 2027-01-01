ALTER POLICY permissions_read ON public.staff_permissions
  TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'super_admin'::public.app_role)));