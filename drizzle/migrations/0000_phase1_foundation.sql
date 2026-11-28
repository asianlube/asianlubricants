
CREATE TYPE public.app_role AS ENUM ('super_admin','admin','sales_manager','warehouse_manager','finance_manager','production_manager','marketing_manager','dealer','customer','institutional','investor');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
CREATE OR REPLACE FUNCTION public.is_staff(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id
    AND role IN ('super_admin','admin','sales_manager','warehouse_manager','finance_manager','production_manager','marketing_manager'))
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
REVOKE EXECUTE ON FUNCTION public.is_staff(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_staff(uuid) TO authenticated, service_role;

CREATE POLICY "Users see own roles, admins see all" ON public.user_roles FOR SELECT TO authenticated
USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()),'super_admin')));

CREATE OR REPLACE FUNCTION public.can_manage_content(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id
    AND role IN ('super_admin','admin','marketing_manager'))
$$;
REVOKE EXECUTE ON FUNCTION public.can_manage_content(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.can_manage_content(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.touch_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- Categories
CREATE TABLE public.product_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  pack_range text,
  sort_order int NOT NULL DEFAULT 0,
  is_primary boolean NOT NULL DEFAULT true,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.product_categories TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.product_categories TO authenticated;
GRANT ALL ON public.product_categories TO service_role;
ALTER TABLE public.product_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads published categories" ON public.product_categories FOR SELECT TO anon USING (is_published);
CREATE POLICY "Auth reads categories" ON public.product_categories FOR SELECT TO authenticated
USING (is_published OR (select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Content managers insert categories" ON public.product_categories FOR INSERT TO authenticated WITH CHECK ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Content managers update categories" ON public.product_categories FOR UPDATE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Content managers delete categories" ON public.product_categories FOR DELETE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE TRIGGER trg_cat_upd BEFORE UPDATE ON public.product_categories FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Products (public info only; prices in separate table)
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.product_categories(id),
  slug text NOT NULL UNIQUE,
  sku text NOT NULL UNIQUE,
  name text NOT NULL,
  brand text NOT NULL DEFAULT 'ENOL',
  description text,
  viscosity_grade text,
  api_classification text,
  jaso_classification text,
  standards text,
  pack_sizes text[] NOT NULL DEFAULT '{}',
  image_url text,
  is_featured boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT true,
  availability text NOT NULL DEFAULT 'available',
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_idx ON public.products(category_id);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads published products" ON public.products FOR SELECT TO anon USING (is_published AND deleted_at IS NULL);
CREATE POLICY "Auth reads products" ON public.products FOR SELECT TO authenticated
USING ((is_published AND deleted_at IS NULL) OR (select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Content managers insert products" ON public.products FOR INSERT TO authenticated WITH CHECK ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Content managers update products" ON public.products FOR UPDATE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Content managers delete products" ON public.products FOR DELETE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE TRIGGER trg_prod_upd BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Prices (versioned, confidential)
CREATE TABLE public.product_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id),
  pack_size text NOT NULL,
  dealer_price numeric(14,2),
  wholesale_price numeric(14,2),
  retail_price numeric(14,2),
  vat_rate numeric(5,2) NOT NULL DEFAULT 13.00,
  currency text NOT NULL DEFAULT 'NPR',
  effective_from timestamptz NOT NULL DEFAULT now(),
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX product_prices_product_idx ON public.product_prices(product_id, effective_from DESC);
GRANT SELECT, INSERT ON public.product_prices TO authenticated;
GRANT ALL ON public.product_prices TO service_role;
ALTER TABLE public.product_prices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff and dealers read prices" ON public.product_prices FOR SELECT TO authenticated
USING ((select public.is_staff((select auth.uid()))) OR (select public.has_role((select auth.uid()),'dealer')));
CREATE POLICY "Admins add prices" ON public.product_prices FOR INSERT TO authenticated
WITH CHECK ((select public.has_role((select auth.uid()),'super_admin')) OR (select public.has_role((select auth.uid()),'admin')));

-- Distributors
CREATE TABLE public.distributors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city text NOT NULL,
  region text,
  address text,
  phone text,
  email text,
  latitude numeric(9,6) NOT NULL,
  longitude numeric(9,6) NOT NULL,
  is_hub boolean NOT NULL DEFAULT true,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.distributors TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.distributors TO authenticated;
GRANT ALL ON public.distributors TO service_role;
ALTER TABLE public.distributors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads active distributors" ON public.distributors FOR SELECT TO anon USING (status = 'active');
CREATE POLICY "Auth reads distributors" ON public.distributors FOR SELECT TO authenticated USING (status = 'active' OR (select public.is_staff((select auth.uid()))));
CREATE POLICY "Admins insert distributors" ON public.distributors FOR INSERT TO authenticated WITH CHECK ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins update distributors" ON public.distributors FOR UPDATE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins delete distributors" ON public.distributors FOR DELETE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE TRIGGER trg_dist_upd BEFORE UPDATE ON public.distributors FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Site stats
CREATE TABLE public.site_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  label text NOT NULL,
  value text NOT NULL,
  suffix text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_stats TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_stats TO authenticated;
GRANT ALL ON public.site_stats TO service_role;
ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads stats" ON public.site_stats FOR SELECT TO anon USING (is_published);
CREATE POLICY "Auth reads stats" ON public.site_stats FOR SELECT TO authenticated USING (is_published OR (select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins insert stats" ON public.site_stats FOR INSERT TO authenticated WITH CHECK ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins update stats" ON public.site_stats FOR UPDATE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins delete stats" ON public.site_stats FOR DELETE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));

-- Milestones
CREATE TABLE public.corporate_milestones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  milestone_date date NOT NULL,
  description text,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.corporate_milestones TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.corporate_milestones TO authenticated;
GRANT ALL ON public.corporate_milestones TO service_role;
ALTER TABLE public.corporate_milestones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads milestones" ON public.corporate_milestones FOR SELECT TO anon USING (is_published);
CREATE POLICY "Auth reads milestones" ON public.corporate_milestones FOR SELECT TO authenticated USING (is_published OR (select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins insert milestones" ON public.corporate_milestones FOR INSERT TO authenticated WITH CHECK ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins update milestones" ON public.corporate_milestones FOR UPDATE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));
CREATE POLICY "Admins delete milestones" ON public.corporate_milestones FOR DELETE TO authenticated USING ((select public.can_manage_content((select auth.uid()))));

-- Enquiries / leads
CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type text NOT NULL DEFAULT 'contact',
  full_name text NOT NULL,
  company text,
  email text,
  phone text NOT NULL,
  district text,
  segment text,
  product_id uuid REFERENCES public.products(id),
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT enquiry_type_chk CHECK (enquiry_type IN ('contact','quotation','dealer','institutional','investor')),
  CONSTRAINT enquiry_name_len CHECK (char_length(full_name) BETWEEN 2 AND 120),
  CONSTRAINT enquiry_phone_len CHECK (char_length(phone) BETWEEN 6 AND 20),
  CONSTRAINT enquiry_msg_len CHECK (message IS NULL OR char_length(message) <= 2000)
);
CREATE INDEX enquiries_created_idx ON public.enquiries(created_at DESC);
CREATE INDEX enquiries_product_idx ON public.enquiries(product_id);
GRANT INSERT ON public.enquiries TO anon;
GRANT SELECT, INSERT, UPDATE ON public.enquiries TO authenticated;
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone submits enquiries (anon)" ON public.enquiries FOR INSERT TO anon WITH CHECK (status = 'new');
CREATE POLICY "Anyone submits enquiries (auth)" ON public.enquiries FOR INSERT TO authenticated WITH CHECK (status = 'new' OR (select public.is_staff((select auth.uid()))));
CREATE POLICY "Staff read enquiries" ON public.enquiries FOR SELECT TO authenticated USING ((select public.is_staff((select auth.uid()))));
CREATE POLICY "Staff update enquiries" ON public.enquiries FOR UPDATE TO authenticated USING ((select public.is_staff((select auth.uid()))));

-- SEED
INSERT INTO public.product_categories (slug,name,description,pack_range,sort_order,is_primary) VALUES
('engine-oil','Engine Oil','Engine oils for cars, trucks, tractors and heavy equipment.','1L – 200L',1,true),
('two-three-wheeler-oil','Two & Three-Wheeler Oil','Oils for motorcycles, scooters and three-wheelers.','0.8L – 2L',2,true),
('hydraulic-oil','Hydraulic Oil','Hydraulic fluids for industrial and mobile equipment.','1L – 200L',3,true),
('gear-oil','Gear Oil','Gear and transmission oils for automotive and industrial use.','1L – 200L',4,true),
('brake-fluid-coolant','Brake Fluid & Coolant','Brake fluids, shocker oil and coolant.','180ml – 1L',5,true),
('grease','Grease','Greases for automotive and industrial lubrication.','200g – 180kg',6,true),
('transformer-oil','Transformer Oil','Transformer oil manufacturing and distribution.',NULL,7,false),
('industrial-oils','Industrial Oils','Oils for industrial machinery.',NULL,8,false),
('bitumen','Bitumen','Bitumen trading for road and construction projects.',NULL,9,false),
('specialized-fluids','Specialized Industrial Fluids','Specialized functional fluids.',NULL,10,false);

INSERT INTO public.products (category_id, slug, sku, name, pack_sizes, is_featured)
SELECT c.id, p.slug, p.sku, p.name, p.packs, p.feat FROM (VALUES
('engine-oil','turbo-power','ENOL-EO-001','Turbo Power', ARRAY['1L','5L','20L','200L'], true),
('engine-oil','ultra-tech','ENOL-EO-002','Ultra Tech', ARRAY['1L','5L','20L','200L'], false),
('engine-oil','trac-tech','ENOL-EO-003','Trac-Tech', ARRAY['1L','5L','20L','200L'], false),
('engine-oil','field-marshal','ENOL-EO-004','Field Marshal', ARRAY['1L','5L','20L','200L'], false),
('engine-oil','petro-boost','ENOL-EO-005','Petro Boost', ARRAY['1L','5L','20L','200L'], false),
('two-three-wheeler-oil','city-prime','ENOL-2W-001','City Prime', ARRAY['0.8L','1L','2L'], true),
('two-three-wheeler-oil','synth-plus','ENOL-2W-002','Synth Plus', ARRAY['0.8L','1L','2L'], false),
('two-three-wheeler-oil','city-max','ENOL-2W-003','City Max', ARRAY['0.8L','1L','2L'], false),
('two-three-wheeler-oil','city-smart','ENOL-2W-004','City Smart', ARRAY['0.8L','1L','2L'], false),
('two-three-wheeler-oil','super-4t','ENOL-2W-005','Super 4T', ARRAY['0.8L','1L','2L'], false),
('two-three-wheeler-oil','supreme-4t','ENOL-2W-006','Supreme 4T', ARRAY['0.8L','1L','2L'], false),
('two-three-wheeler-oil','tempo-oil','ENOL-2W-007','Tempo Oil', ARRAY['1L','2L'], false),
('hydraulic-oil','hydro-power','ENOL-HY-001','Hydro Power', ARRAY['1L','5L','20L','200L'], true),
('hydraulic-oil','hydro-oil-32-68','ENOL-HY-002','Hydro Oil 32/68', ARRAY['1L','5L','20L','200L'], false),
('hydraulic-oil','universal-68','ENOL-HY-003','Universal 68', ARRAY['1L','5L','20L','200L'], false),
('gear-oil','hi-tech','ENOL-GO-001','Hi-Tech', ARRAY['1L','5L','20L','200L'], true),
('gear-oil','gear-protect','ENOL-GO-002','Gear Protect', ARRAY['1L','5L','20L','200L'], false),
('gear-oil','gear-max','ENOL-GO-003','Gear Max', ARRAY['1L','5L','20L','200L'], false),
('gear-oil','dexron-ii-iii','ENOL-GO-004','Dexron II/III', ARRAY['1L','5L','20L','200L'], false),
('gear-oil','utto','ENOL-GO-005','UTTO', ARRAY['1L','5L','20L','200L'], false),
('brake-fluid-coolant','brake-fluid-dot-3','ENOL-BF-001','Brake Fluid DOT-3', ARRAY['180ml','500ml','1L'], false),
('brake-fluid-coolant','brake-fluid-dot-4','ENOL-BF-002','Brake Fluid DOT-4', ARRAY['180ml','500ml','1L'], true),
('brake-fluid-coolant','shocker-oil','ENOL-BF-003','Shocker Oil', ARRAY['180ml','500ml','1L'], false),
('brake-fluid-coolant','coolant','ENOL-BF-004','Coolant', ARRAY['500ml','1L'], false),
('grease','run-grease','ENOL-GR-001','Run Grease', ARRAY['200g','500g','1kg','18kg','180kg'], false),
('grease','life-grease','ENOL-GR-002','Life Grease', ARRAY['200g','500g','1kg','18kg','180kg'], false),
('grease','prime-grease','ENOL-GR-003','Prime Grease', ARRAY['200g','500g','1kg','18kg','180kg'], true),
('grease','boost-grease','ENOL-GR-004','Boost Grease', ARRAY['200g','500g','1kg','18kg','180kg'], false),
('grease','smart-grease','ENOL-GR-005','Smart Grease', ARRAY['200g','500g','1kg','18kg','180kg'], false)
) AS p(cat, slug, sku, name, packs, feat) JOIN public.product_categories c ON c.slug = p.cat;

INSERT INTO public.distributors (name, city, region, latitude, longitude) VALUES
('Yougdeep Trade & Distributors','Dhangadhi','Sudurpashchim',28.6833,80.6000),
('Raman Auto Traders','Butwal','Lumbini',27.7006,83.4483),
('Dibya Darshan Enterprise','Bardibas','Madhesh',26.9833,85.8833),
('Mangal Trade Concern','Jhapa','Koshi',26.6500,87.9833),
('Shuvalaxmi Suppliers','Dang','Lumbini',28.0500,82.3000),
('Shubhashree Trading','Narayanghat','Bagmati',27.7000,84.4300),
('Padhmashree Enterprises','Biratnagar','Koshi',26.4525,87.2718);

INSERT INTO public.site_stats (key,label,value,suffix,sort_order) VALUES
('years','Years of operation','10','+',1),
('oil_capacity','Litres oil blending / year','1.8','M',2),
('grease_capacity','Kg grease / year','600','K',3),
('hubs','Distributor hubs','7',NULL,4),
('categories','Product categories','6',NULL,5),
('products','Products (SKUs)','25','+',6);

INSERT INTO public.corporate_milestones (title, milestone_date) VALUES
('Company registration','2015-05-27'),
('VAT registration','2015-05-28'),
('Income tax registration','2015-05-28'),
('Department of Industry registration','2015-12-31'),
('Trademark registration','2021-11-18');
