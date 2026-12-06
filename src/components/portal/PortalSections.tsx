import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Bell, CheckCheck, Megaphone, MessageSquareText } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { markNotificationRead, saveNotificationPreferences, submitPortalEnquiry } from '@/lib/portal.functions';
import type { PortalAnnouncement, PortalEnquiry } from '@/lib/portal';

export function EnquiryList({ enquiries }: { enquiries: PortalEnquiry[] }) {
  return <section className="rounded-lg border border-border bg-card p-6"><div className="flex items-center gap-3"><MessageSquareText className="text-primary"/><h2 className="text-2xl font-semibold">Your enquiries</h2></div><div className="mt-5 space-y-3">{enquiries.map(item => <article key={item.id} className="border-t border-border pt-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold capitalize">{item.enquiry_type}{item.product ? ` · ${item.product.name}` : ''}</p><span className="rounded-full bg-secondary px-3 py-1 text-xs capitalize text-primary">{item.status.replaceAll('_', ' ')}</span></div><p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{item.message}</p><p className="mt-2 text-xs text-muted-foreground">{new Date(item.created_at).toLocaleDateString('en-NP')}</p></article>)}{!enquiries.length && <p className="text-sm text-muted-foreground">No account-linked enquiries yet.</p>}</div></section>;
}

export function AnnouncementList({ announcements }: { announcements: PortalAnnouncement[] }) {
  return <section className="rounded-lg border border-border bg-card p-6"><div className="flex items-center gap-3"><Megaphone className="text-accent"/><h2 className="text-2xl font-semibold">Company announcements</h2></div><div className="mt-5 space-y-4">{announcements.map(item => <article key={item.id} className="border-t border-border pt-4"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{item.body}</p></article>)}{!announcements.length && <p className="text-sm text-muted-foreground">No announcements for your account.</p>}</div></section>;
}

export function PortalEnquiryForm({ products = [] }: { products?: { id: string; name: string }[] }) {
  const submit = useServerFn(submitPortalEnquiry);
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setBusy(true);
    try {
      await submit({ data: { enquiry_type: String(values.get('enquiry_type')) as 'contact' | 'quotation' | 'dealer', product_id: String(values.get('product_id') ?? ''), message: String(values.get('message') ?? '') } });
      form.reset();
      await qc.invalidateQueries();
      toast.success('Enquiry sent. Its status will appear here.');
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Enquiry could not be sent'); }
    finally { setBusy(false); }
  }
  return <form onSubmit={onSubmit} className="rounded-lg border border-border bg-card p-6"><h2 className="text-2xl font-semibold">Ask our team</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="portal-enquiry-type">Enquiry type</Label><select id="portal-enquiry-type" name="enquiry_type" className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="contact">Product support</option><option value="quotation">Request a quotation</option><option value="dealer">Dealership question</option></select></div><div className="space-y-2"><Label htmlFor="portal-product">Product (optional)</Label><select id="portal-product" name="product_id" className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="">General enquiry</option>{products.map(product => <option key={product.id} value={product.id}>{product.name}</option>)}</select></div><div className="space-y-2 sm:col-span-2"><Label htmlFor="portal-message">How can we help?</Label><Textarea id="portal-message" name="message" required minLength={2} maxLength={2000} rows={4}/></div></div><Button type="submit" className="mt-4" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</Button></form>;
}

type Notification = { id: string; title: string; body: string; kind: string; read_at: string | null; created_at: string };
type Preferences = { enquiry_updates: boolean; dealer_updates: boolean; announcements: boolean };
export function NotificationCentre({ notifications, preferences }: { notifications: Notification[]; preferences: Preferences | null }) {
  const mark = useServerFn(markNotificationRead);
  const save = useServerFn(saveNotificationPreferences);
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const unread = notifications.filter(item => !item.read_at).length;
  async function markAll() { setBusy(true); try { await mark({ data: {} }); await qc.invalidateQueries({ queryKey: ['notifications'] }); } catch { toast.error('Notifications could not be updated'); } finally { setBusy(false); } }
  async function updatePreferences(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true);
    try { await save({ data: { enquiry_updates: values.has('enquiry_updates'), dealer_updates: values.has('dealer_updates'), announcements: values.has('announcements') } }); await qc.invalidateQueries({ queryKey: ['notifications'] }); toast.success('Notification preferences saved'); }
    catch { toast.error('Preferences could not be saved'); }
    finally { setBusy(false); }
  }
  return <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]"><section className="rounded-lg border border-border bg-card p-6"><div className="flex items-center justify-between gap-4"><div><p className="text-sm text-muted-foreground">{unread} unread</p><h2 className="text-2xl font-semibold">Notifications</h2></div><Button variant="outline" disabled={busy || !unread} onClick={markAll}><CheckCheck/>Mark all read</Button></div><div className="mt-5 space-y-3">{notifications.map(item => <article key={item.id} className={`border-t border-border pt-4 ${item.read_at ? 'opacity-70' : ''}`}><div className="flex gap-3"><Bell className="mt-1 h-4 w-4 shrink-0 text-primary"/><div><h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-1 text-sm text-muted-foreground">{item.body}</p><p className="mt-2 text-xs text-muted-foreground">{new Date(item.created_at).toLocaleString('en-NP')}</p></div></div></article>)}{!notifications.length && <p className="text-sm text-muted-foreground">You have no notifications.</p>}</div></section><form onSubmit={updatePreferences} className="h-fit rounded-lg border border-border bg-card p-6"><h2 className="text-2xl font-semibold">Preferences</h2><p className="mt-2 text-sm text-muted-foreground">Choose which in-app updates you receive.</p><div className="mt-5 space-y-4 text-sm">{([{ key: 'enquiry_updates', label: 'Enquiry status updates' }, { key: 'dealer_updates', label: 'Dealer application updates' }, { key: 'announcements', label: 'Company announcements' }] as const).map(item => <label key={item.key} className="flex items-center gap-3"><Input type="checkbox" name={item.key} defaultChecked={preferences?.[item.key] ?? true} className="h-4 w-4"/>{item.label}</label>)}</div><Button className="mt-6" disabled={busy} type="submit">Save preferences</Button></form></div>;
}
