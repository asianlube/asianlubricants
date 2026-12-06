import { z } from 'zod';

const text = (max: number) => z.string().trim().max(max);
const required = (min: number, max: number) => z.string().trim().min(min).max(max);
const optional = (max: number) => z.union([z.literal(''), text(max)]).transform(v => v || null);
const email = z.string().trim().email().max(200);
const phone = required(6, 20).regex(/^[0-9+() -]+$/, 'Enter a valid phone number');

export const dealerApplicationSchema = z.object({
  business_name: required(2, 160),
  registration_number: optional(120),
  pan_vat: optional(120),
  contact_person: required(2, 120),
  phone,
  email,
  address: required(2, 500),
  province: required(2, 100),
  district: required(2, 100),
  city: required(2, 100),
  territory: required(2, 160),
});

export const customerSchema = z.object({
  full_name: required(2, 120),
  mobile: phone,
  email,
  address: required(2, 500),
  province: required(2, 100),
  district: required(2, 100),
  municipality: required(2, 100),
  business_name: optional(160),
  pan_vat: optional(120),
});

export const portalEnquirySchema = z.object({
  enquiry_type: z.enum(['contact', 'quotation', 'dealer']),
  product_id: z.union([z.literal(''), z.string().uuid()]).transform(v => v || null),
  message: required(2, 2000),
});

export const notificationPreferenceSchema = z.object({
  enquiry_updates: z.boolean(),
  dealer_updates: z.boolean(),
  announcements: z.boolean(),
});

export type PortalEnquiry = {
  id: string;
  enquiry_type: string;
  message: string | null;
  status: string;
  created_at: string;
  product: { name: string; slug: string } | null;
};

export type PortalAnnouncement = {
  id: string;
  title: string;
  body: string;
  audience: string;
  published_at: string | null;
};
