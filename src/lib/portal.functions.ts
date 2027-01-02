import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { customerSchema, dealerApplicationSchema, notificationPreferenceSchema, portalEnquirySchema } from './portal';

async function requireActive(context: { supabase: SupabaseClient<Database>; userId: string }) {
  const { data, error } = await context.supabase.rpc('account_active', { _user_id: context.userId });
  if (error || data !== true) throw new Error('Your account is not active');
}

export const getDealerPortal = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  await requireActive(context);
  const [application, dealer, products, enquiries, announcements] = await Promise.all([
    context.supabase.from('dealer_applications').select('*').eq('user_id', context.userId).maybeSingle(),
    context.supabase.from('dealers').select('*').eq('user_id', context.userId).maybeSingle(),
    context.supabase.from('products').select('id,name,slug,pack_sizes,availability,image_url').eq('is_published', true).is('deleted_at', null).order('name').limit(100),
    context.supabase.from('enquiries').select('id,enquiry_type,message,status,created_at,product:products(name,slug)').eq('user_id', context.userId).order('created_at', { ascending: false }).limit(20),
    context.supabase.from('announcements').select('id,title,body,audience,published_at').eq('is_published', true).in('audience', ['all','dealers']).order('published_at', { ascending: false }).limit(6),
  ]);
  for (const result of [application, dealer, products, enquiries, announcements]) if (result.error) throw new Error('Dealer portal could not load');
  return { application: application.data, dealer: dealer.data, products: products.data ?? [], enquiries: enquiries.data ?? [], announcements: announcements.data ?? [] };
});

export const submitDealerApplication = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => dealerApplicationSchema.parse(v))
  .handler(async ({ context, data }) => {
    await requireActive(context);
    const { error } = await context.supabase.from('dealer_applications').insert({ ...data, user_id: context.userId });
    if (error) throw new Error(error.code === '23505' ? 'An application already exists for this account' : 'Application could not be submitted');
    return { saved: true };
  });

export const getCustomerPortal = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  await requireActive(context);
  const [customer, products, enquiries, announcements] = await Promise.all([
    context.supabase.from('customers').select('*').eq('user_id', context.userId).maybeSingle(),
    context.supabase.from('products').select('id,name,slug,pack_sizes,availability,image_url').eq('is_published', true).is('deleted_at', null).order('name').limit(100),
    context.supabase.from('enquiries').select('id,enquiry_type,message,status,created_at,product:products(name,slug)').eq('user_id', context.userId).order('created_at', { ascending: false }).limit(20),
    context.supabase.from('announcements').select('id,title,body,audience,published_at').eq('is_published', true).in('audience', ['all','customers']).order('published_at', { ascending: false }).limit(6),
  ]);
  for (const result of [customer, products, enquiries, announcements]) if (result.error) throw new Error('Customer portal could not load');
  return { customer: customer.data, products: products.data ?? [], enquiries: enquiries.data ?? [], announcements: announcements.data ?? [] };
});

export const saveCustomerRegistration = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => customerSchema.parse(v))
  .handler(async ({ context, data }) => {
    await requireActive(context);
    const { error } = await context.supabase.rpc('register_customer', {
      _full_name: data.full_name,
      _mobile: data.mobile,
      _email: data.email,
      _address: data.address,
      _province: data.province,
      _district: data.district,
      _municipality: data.municipality,
      _business_name: data.business_name ?? '',
      _pan_vat: data.pan_vat ?? '',
    });
    if (error) throw new Error('Customer registration could not be saved');
    return { saved: true };
  });

export const submitPortalEnquiry = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => portalEnquirySchema.parse(v))
  .handler(async ({ context, data }) => {
    await requireActive(context);
    const { data: profile, error: profileError } = await context.supabase.from('profiles').select('full_name,phone,email').eq('id', context.userId).single();
    if (profileError || !profile) throw new Error('Complete your account profile first');
    const { error } = await context.supabase.from('enquiries').insert({
      user_id: context.userId,
      enquiry_type: data.enquiry_type,
      product_id: data.product_id,
      message: data.message,
      full_name: profile.full_name ?? 'ENOL account holder',
      phone: profile.phone ?? 'Not provided',
      email: profile.email,
      status: 'new',
    });
    if (error) throw new Error('Enquiry could not be submitted');
    return { saved: true };
  });

export const getNotifications = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  await requireActive(context);
  const [notifications, preferences] = await Promise.all([
    context.supabase.from('notifications').select('id,title,body,kind,link,read_at,created_at').eq('user_id', context.userId).order('created_at', { ascending: false }).limit(30),
    context.supabase.from('notification_preferences').select('enquiry_updates,dealer_updates,announcements').eq('user_id', context.userId).maybeSingle(),
  ]);
  if (notifications.error || preferences.error) throw new Error('Notifications could not load');
  return { notifications: notifications.data, preferences: preferences.data };
});

export const markNotificationRead = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => z.object({ id: z.string().uuid().optional() }).parse(v))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.rpc('mark_notifications_read', data.id ? { _id: data.id } : {});
    if (error) throw new Error('Notification could not be updated');
    return { saved: true };
  });

export const saveNotificationPreferences = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => notificationPreferenceSchema.parse(v))
  .handler(async ({ context, data }) => {
    await requireActive(context);
    const { error } = await context.supabase.from('notification_preferences').upsert({ ...data, user_id: context.userId, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
    if (error) throw new Error('Notification preferences could not be saved');
    return { saved: true };
  });
