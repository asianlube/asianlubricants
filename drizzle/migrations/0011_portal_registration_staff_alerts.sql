CREATE OR REPLACE FUNCTION public.register_customer(
 _full_name text,
 _mobile text,
 _email text,
 _address text,
 _province text,
 _district text,
 _municipality text,
 _business_name text,
 _pan_vat text
)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE v_id uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT public.account_active(auth.uid()) THEN RAISE EXCEPTION 'Active account required'; END IF;
 INSERT INTO public.user_roles (user_id,role) VALUES (auth.uid(),'customer') ON CONFLICT DO NOTHING;
 INSERT INTO public.customers (user_id,full_name,mobile,email,address,province,district,municipality,business_name,pan_vat)
 VALUES (auth.uid(),_full_name,_mobile,_email,_address,_province,_district,_municipality,_business_name,_pan_vat)
 ON CONFLICT (user_id) DO UPDATE SET full_name=EXCLUDED.full_name,mobile=EXCLUDED.mobile,email=EXCLUDED.email,address=EXCLUDED.address,province=EXCLUDED.province,district=EXCLUDED.district,municipality=EXCLUDED.municipality,business_name=EXCLUDED.business_name,pan_vat=EXCLUDED.pan_vat,updated_at=now()
 RETURNING id INTO v_id;
 RETURN v_id;
END $$;
REVOKE ALL ON FUNCTION public.register_customer(text,text,text,text,text,text,text,text,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.register_customer(text,text,text,text,text,text,text,text,text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.notify_staff_dealer_application()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
 INSERT INTO public.notifications (user_id,title,body,kind,link)
 SELECT r.user_id,'New dealer application',NEW.business_name || ' submitted a dealer application for ' || NEW.territory || '.','dealer','/admin/dealer_applications'
 FROM public.user_roles r
 WHERE public.can_access_module(r.user_id,'dealer_applications',true)
 AND NOT EXISTS (SELECT 1 FROM public.notification_preferences p WHERE p.user_id=r.user_id AND NOT p.dealer_updates);
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.notify_staff_dealer_application() FROM public, anon;
CREATE TRIGGER dealer_application_staff_alert AFTER INSERT ON public.dealer_applications FOR EACH ROW EXECUTE FUNCTION public.notify_staff_dealer_application();

CREATE OR REPLACE FUNCTION public.notify_staff_enquiry()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
 IF NEW.status = 'new' THEN
  INSERT INTO public.notifications (user_id,title,body,kind,link)
  SELECT r.user_id,'New ' || NEW.enquiry_type || ' enquiry',NEW.full_name || ' submitted an enquiry' || COALESCE(' from ' || NEW.district,'') || '.','enquiry','/admin/enquiries'
  FROM public.user_roles r
  WHERE public.can_access_module(r.user_id,'enquiries',true)
  AND NOT EXISTS (SELECT 1 FROM public.notification_preferences p WHERE p.user_id=r.user_id AND NOT p.enquiry_updates);
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.notify_staff_enquiry() FROM public, anon;
CREATE TRIGGER enquiry_staff_alert AFTER INSERT ON public.enquiries FOR EACH ROW EXECUTE FUNCTION public.notify_staff_enquiry();