import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const types = ["contact", "quotation", "dealer", "institutional", "investor"] as const;
export type EnquiryType = (typeof types)[number];
const labels: Record<EnquiryType, string> = {
  contact: "General enquiry",
  quotation: "Request a quotation",
  dealer: "Become a dealer",
  institutional: "Institutional / B2B supply",
  investor: "Investor enquiry",
};

const schema = z.object({
  enquiry_type: z.enum(types),
  full_name: z.string().trim().min(2, "Enter your name").max(120),
  company: z.string().trim().max(160).optional(),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email").max(200)]),
  phone: z.string().trim().min(6, "Enter a valid phone").max(20),
  district: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
});

export function EnquiryForm({ defaultType = "contact", productId }: { defaultType?: EnquiryType; productId?: string }) {
  const [type, setType] = useState<EnquiryType>(defaultType);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ ...Object.fromEntries(fd), enquiry_type: type });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setBusy(true);
    const v = parsed.data;
    const { error } = await supabase.from("enquiries").insert({
      enquiry_type: v.enquiry_type,
      full_name: v.full_name,
      company: v.company || null,
      email: v.email || null,
      phone: v.phone,
      district: v.district || null,
      message: v.message || null,
      product_id: productId ?? null,
    });
    setBusy(false);
    if (error) {
      toast.error("We couldn't send your enquiry. Please try again.");
      return;
    }
    setDone(true);
    toast.success("Thank you! Our team will contact you shortly.");
  }

  if (done)
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="font-display text-2xl font-bold text-primary">Enquiry received</p>
        <p className="mt-2 text-muted-foreground">Our team will get back to you within one business day.</p>
        <Button variant="outline" className="mt-4" onClick={() => setDone(false)}>Send another</Button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-elegant">
      <div className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setType(t)}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${t === type ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}
          >
            {labels[t]}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5"><Label htmlFor="full_name">Full name *</Label><Input id="full_name" name="full_name" required /></div>
        <div className="space-y-1.5"><Label htmlFor="company">Company / Organisation</Label><Input id="company" name="company" /></div>
        <div className="space-y-1.5"><Label htmlFor="phone">Mobile number *</Label><Input id="phone" name="phone" type="tel" required /></div>
        <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" /></div>
        <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="district">District</Label><Input id="district" name="district" /></div>
      </div>
      <div className="space-y-1.5"><Label htmlFor="message">Message</Label><Textarea id="message" name="message" rows={4} placeholder="Products, quantities, delivery location…" /></div>
      <Button type="submit" disabled={busy} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
        {busy ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
