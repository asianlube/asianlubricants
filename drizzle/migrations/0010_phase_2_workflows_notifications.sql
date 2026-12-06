CREATE OR REPLACE FUNCTION public.can_access_module(_user_id uuid, _module text, _write boolean DEFAULT false)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.account_active(_user_id) AND EXISTS(SELECT 1 FROM public.user_roles r LEFT JOIN public.staff_permissions p ON p.role=r.role AND p.module=_module WHERE r.user_id=_user_id AND (r.role='super_admin' OR CASE WHEN p.id IS NOT NULL THEN CASE WHEN _write THEN p.can_write ELSE p.can_read END ELSE (r.role='admin' AND _module NOT IN ('profiles','user_roles','audit_logs','staff_permissions','account_controls','financial_reports')) OR (r.role IN ('sales_manager','marketing_manager') AND _module='enquiries') OR (r.role='sales_manager' AND _module IN ('dealer_applications','customers')) OR (r.role='marketing_manager' AND _module IN ('products','product_categories','distributors','site_stats','website_pages','media_assets','announcements')) END)) $$;

CREATE OR REPLACE FUNCTION public.process_dealer_application()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
 IF NEW.status IS DISTINCT FROM OLD.status THEN
  NEW.reviewed_by := auth.uid();
  NEW.reviewed_at := now();
  NEW.updated_at := now();
  IF NEW.status = 'approved' THEN
   INSERT INTO public.dealers (application_id,user_id,business_name,registration_number,pan_vat,contact_person,phone,email,address,province,district,city,territory,status,approved_by,approved_at)
   VALUES (NEW.id,NEW.user_id,NEW.business_name,NEW.registration_number,NEW.pan_vat,NEW.contact_person,NEW.phone,NEW.email,NEW.address,NEW.province,NEW.district,NEW.city,NEW.territory,'active',auth.uid(),now())
   ON CONFLICT (user_id) DO UPDATE SET application_id=EXCLUDED.application_id,business_name=EXCLUDED.business_name,registration_number=EXCLUDED.registration_number,pan_vat=EXCLUDED.pan_vat,contact_person=EXCLUDED.contact_person,phone=EXCLUDED.phone,email=EXCLUDED.email,address=EXCLUDED.address,province=EXCLUDED.province,district=EXCLUDED.district,city=EXCLUDED.city,territory=EXCLUDED.territory,status='active',approved_by=EXCLUDED.approved_by,approved_at=now(),updated_at=now();
   INSERT INTO public.user_roles (user_id,role) VALUES (NEW.user_id,'dealer') ON CONFLICT DO NOTHING;
  ELSIF NEW.status IN ('rejected','suspended') THEN
   UPDATE public.dealers SET status='inactive',updated_at=now() WHERE user_id=NEW.user_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.notification_preferences p WHERE p.user_id=NEW.user_id AND NOT p.dealer_updates) THEN
   INSERT INTO public.notifications (user_id,title,body,kind,link) VALUES (NEW.user_id,'Dealer application ' || NEW.status,CASE WHEN NEW.status='approved' THEN 'Your dealer access is now active. Open your dealer portal to view your business profile and catalogue.' WHEN NEW.status='rejected' THEN 'Your dealer application was not approved. Open your dealer portal to view the review notes.' ELSE 'Your dealer application status is now ' || NEW.status || '.' END,'dealer','/dealer');
  END IF;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.process_dealer_application() FROM public, anon;
CREATE TRIGGER dealer_application_process BEFORE UPDATE ON public.dealer_applications FOR EACH ROW EXECUTE FUNCTION public.process_dealer_application();

CREATE OR REPLACE FUNCTION public.notify_enquiry_update()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
 IF NEW.user_id IS NOT NULL AND NEW.status IS DISTINCT FROM OLD.status AND NOT EXISTS (SELECT 1 FROM public.notification_preferences p WHERE p.user_id=NEW.user_id AND NOT p.enquiry_updates) THEN
  INSERT INTO public.notifications (user_id,title,body,kind,link) VALUES (NEW.user_id,'Enquiry status updated','Your ' || NEW.enquiry_type || ' enquiry is now ' || REPLACE(NEW.status,'_',' ') || '.','enquiry','/account');
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.notify_enquiry_update() FROM public, anon;
CREATE TRIGGER enquiry_owner_notification AFTER UPDATE ON public.enquiries FOR EACH ROW EXECUTE FUNCTION public.notify_enquiry_update();

CREATE OR REPLACE FUNCTION public.prepare_announcement()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
 NEW.updated_at := now();
 IF NEW.is_published AND (TG_OP = 'INSERT' OR OLD.is_published IS NOT TRUE) THEN NEW.published_at := now(); END IF;
 IF NOT NEW.is_published THEN NEW.published_at := NULL; END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.prepare_announcement() FROM public, anon;
CREATE TRIGGER announcement_prepare BEFORE INSERT OR UPDATE ON public.announcements FOR EACH ROW EXECUTE FUNCTION public.prepare_announcement();

CREATE OR REPLACE FUNCTION public.notify_announcement()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
 IF NEW.is_published AND (TG_OP = 'INSERT' OR OLD.is_published IS NOT TRUE) THEN
  INSERT INTO public.notifications (user_id,title,body,kind,link,announcement_id)
  SELECT recipients.user_id,NEW.title,NEW.body,'announcement','/account',NEW.id
  FROM (
   SELECT user_id FROM public.customers WHERE NEW.audience IN ('all','customers')
   UNION
   SELECT user_id FROM public.dealers WHERE status='active' AND NEW.audience IN ('all','dealers')
   UNION
   SELECT user_id FROM public.user_roles WHERE role IN ('super_admin','admin','sales_manager','warehouse_manager','finance_manager','production_manager','marketing_manager') AND NEW.audience IN ('all','staff')
  ) recipients
  WHERE NOT EXISTS (SELECT 1 FROM public.notification_preferences p WHERE p.user_id=recipients.user_id AND NOT p.announcements)
  ON CONFLICT DO NOTHING;
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.notify_announcement() FROM public, anon;
CREATE TRIGGER announcement_notify AFTER INSERT OR UPDATE ON public.announcements FOR EACH ROW EXECUTE FUNCTION public.notify_announcement();

CREATE OR REPLACE FUNCTION public.mark_notifications_read(_id uuid DEFAULT NULL)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE changed integer;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
 UPDATE public.notifications SET read_at=now() WHERE user_id=auth.uid() AND read_at IS NULL AND (_id IS NULL OR id=_id);
 GET DIAGNOSTICS changed = ROW_COUNT;
 RETURN changed;
END $$;
REVOKE ALL ON FUNCTION public.mark_notifications_read(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.mark_notifications_read(uuid) TO authenticated, service_role;

CREATE TRIGGER customer_touch BEFORE UPDATE ON public.customers FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER dealer_application_audit AFTER INSERT OR UPDATE ON public.dealer_applications FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER dealer_audit AFTER INSERT OR UPDATE ON public.dealers FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER customer_audit AFTER INSERT OR UPDATE ON public.customers FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();
CREATE TRIGGER announcement_audit AFTER INSERT OR UPDATE ON public.announcements FOR EACH ROW EXECUTE FUNCTION public.audit_trigger();