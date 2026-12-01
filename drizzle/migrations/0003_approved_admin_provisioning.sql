CREATE TABLE public.admin_bootstrap (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text NOT NULL UNIQUE, consumed_at timestamptz);
GRANT ALL ON public.admin_bootstrap TO service_role;
ALTER TABLE public.admin_bootstrap ENABLE ROW LEVEL SECURITY;
INSERT INTO public.admin_bootstrap(email) VALUES ('letter.shivaji@gmail.com');
CREATE OR REPLACE FUNCTION public.activate_approved_admin() RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_id uuid := auth.uid(); v_email text; v_confirmed timestamptz;
BEGIN
IF v_id IS NULL THEN RETURN false; END IF;
SELECT lower(email),email_confirmed_at INTO v_email,v_confirmed FROM auth.users WHERE id=v_id;
IF v_confirmed IS NULL THEN RETURN false; END IF;
PERFORM pg_advisory_xact_lock(4242);
IF EXISTS(SELECT 1 FROM public.user_roles WHERE role='super_admin') THEN RETURN false; END IF;
IF NOT EXISTS(SELECT 1 FROM public.admin_bootstrap WHERE email=v_email AND consumed_at IS NULL) THEN RETURN false; END IF;
INSERT INTO public.user_roles(user_id,role) VALUES(v_id,'super_admin');
UPDATE public.admin_bootstrap SET consumed_at=now() WHERE email=v_email;
RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.activate_approved_admin() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.activate_approved_admin() TO authenticated;
-- Backfill accounts registered before profiles were introduced.
INSERT INTO public.profiles(id,full_name,email) SELECT id,coalesce(raw_user_meta_data->>'full_name',raw_user_meta_data->>'name'),email FROM auth.users ON CONFLICT(id) DO NOTHING;