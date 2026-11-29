
ALTER TABLE public.products ADD COLUMN gallery text[] NOT NULL DEFAULT '{}';

UPDATE public.products SET
  image_url = '/__l5e/assets-v1/9e2625d3-1bc6-4866-ab35-5acb7f86b8ae/city-max-bottle.jpeg',
  gallery = ARRAY['/__l5e/assets-v1/91ddf39e-ef87-4d70-8f21-aabd55f6127c/city-max-poster.jpg'],
  viscosity_grade = 'SAE 20W-40', api_classification = 'API SL', jaso_classification = 'JASO MA2',
  description = '4T motor oil for motorcycles, made for Nepali roads.',
  pack_sizes = ARRAY['800ml','900ml','1L'], is_featured = true
WHERE slug = 'city-max';

UPDATE public.products SET
  image_url = '/__l5e/assets-v1/44d32b5d-7fca-40b9-b0df-3085fa14d9bf/synth-plus-bottle.png',
  gallery = ARRAY['/__l5e/assets-v1/25138bf3-6a0e-4d15-aea0-295b3d9bb01c/synth-plus-poster.jpg','/__l5e/assets-v1/65c76008-d208-46c4-9833-6ab6e947f4e5/synth-plus-poster-nepali.png'],
  viscosity_grade = 'SAE 10W-30', api_classification = 'API SM', jaso_classification = 'JASO MA2',
  description = 'Scooter engine oil for modern 4-stroke scooters.',
  pack_sizes = ARRAY['800ml','900ml','1L']
WHERE slug = 'synth-plus';

UPDATE public.products SET
  image_url = '/__l5e/assets-v1/39724669-bfab-4cff-b276-3ee5f3f9d659/turbo-power-poster.jpg',
  gallery = ARRAY['/__l5e/assets-v1/39724669-bfab-4cff-b276-3ee5f3f9d659/turbo-power-poster.jpg'],
  viscosity_grade = 'SAE 15W-40', api_classification = 'API CH-4',
  description = 'High performance diesel engine oil for trucks, buses, pickups, tractors, generators and construction equipment.'
WHERE slug = 'turbo-power';

-- Profiles
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  email text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own or super admin reads profiles" ON public.profiles FOR SELECT TO authenticated
USING (id = (select auth.uid()) OR (select public.has_role((select auth.uid()),'super_admin')));
CREATE POLICY "Own profile insert" ON public.profiles FOR INSERT TO authenticated WITH CHECK (id = (select auth.uid()));
CREATE POLICY "Own profile update" ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));
CREATE TRIGGER trg_prof_upd BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'), NEW.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Roles management by super admin
GRANT INSERT, DELETE ON public.user_roles TO authenticated;
CREATE POLICY "Super admins grant roles" ON public.user_roles FOR INSERT TO authenticated
WITH CHECK ((select public.has_role((select auth.uid()),'super_admin')));
CREATE POLICY "Super admins remove roles" ON public.user_roles FOR DELETE TO authenticated
USING ((select public.has_role((select auth.uid()),'super_admin')) AND user_id <> (select auth.uid()));

CREATE OR REPLACE FUNCTION public.claim_first_admin() RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN RETURN false; END IF;
  PERFORM pg_advisory_xact_lock(4242);
  IF EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'super_admin') THEN RETURN false; END IF;
  INSERT INTO public.user_roles (user_id, role) VALUES (uid, 'super_admin');
  RETURN true;
END $$;
REVOKE EXECUTE ON FUNCTION public.claim_first_admin() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.claim_first_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_exists() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'super_admin')
$$;
REVOKE EXECUTE ON FUNCTION public.admin_exists() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_exists() TO authenticated;

-- Audit log
CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid,
  table_name text NOT NULL,
  record_id text,
  action text NOT NULL,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_logs_created_idx ON public.audit_logs(created_at DESC);
GRANT SELECT ON public.audit_logs TO authenticated;
GRANT ALL ON public.audit_logs TO service_role;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Super admins read audit" ON public.audit_logs FOR SELECT TO authenticated
USING ((select public.has_role((select auth.uid()),'super_admin')));

CREATE OR REPLACE FUNCTION public.audit_trigger() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.audit_logs (actor_id, table_name, record_id, action, old_data, new_data)
  VALUES (auth.uid(), TG_TABLE_NAME,
    COALESCE((CASE WHEN TG_OP='DELETE' THEN OLD.id ELSE NEW.id END)::text, NULL),
    TG_OP,
    CASE WHEN TG_OP IN ('UPDATE','DELETE') THEN to_jsonb(OLD) END,
    CASE WHEN TG_OP IN ('INSERT','UPDATE') THEN to_jsonb(NEW) END);
  RETURN COALESCE(NEW, OLD);
END $$;
CREATE TRIGGER audit_products AFTER INSERT OR UPDATE OR DELETE ON public.products FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER audit_prices AFTER INSERT OR UPDATE OR DELETE ON public.product_prices FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER audit_roles AFTER INSERT OR UPDATE OR DELETE ON public.user_roles FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER audit_distributors AFTER INSERT OR UPDATE OR DELETE ON public.distributors FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER audit_stats AFTER INSERT OR UPDATE OR DELETE ON public.site_stats FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
