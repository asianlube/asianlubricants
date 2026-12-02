import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm, type EnquiryType } from "@/components/site/EnquiryForm";

const allowed = ["contact", "quotation", "dealer", "institutional", "investor"];

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { type?: string } =>
    typeof s["type"] === "string" ? { type: s["type"] } : {},
  head: () => ({
    meta: [
      { title: "Contact ENOL Lubricants — Quotes, Dealership & Support" },
      { name: "description", content: "Contact Asian Lubricants Company in Dhulabari, Jhapa for quotations, dealership and support." },
      { property: "og:title", content: "Contact ENOL Lubricants" },
      { property: "og:description", content: "Quotations, dealership enquiries and customer support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { type } = Route.useSearch();
  const t = (type && allowed.includes(type) ? type : "contact") as EnquiryType;
  return (
    <>
      <PageHero eyebrow="Contact us" title="Talk to our team" intro="Quotations, dealership applications, bulk supply and product support." />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="space-y-6">
          <div className="flex gap-3"><MapPin className="h-5 w-5 text-accent" /><div><p className="font-semibold">Head office & plant</p><p className="text-muted-foreground">Dhulabari, Jhapa, Koshi Province, Nepal</p></div></div>
          <div className="flex gap-3"><Phone className="h-5 w-5 text-accent" /><div><p className="font-semibold">Phone</p><p className="text-muted-foreground">+977 9842431779 | 01 4516555</p></div></div>
          <div className="flex gap-3"><Mail className="h-5 w-5 text-accent" /><div><p className="font-semibold">Email</p><p className="text-muted-foreground">Contact our administrative team</p></div></div>
          <div className="rounded-xl bg-secondary p-5 text-sm text-muted-foreground">Dealer and customer portals are coming in the next phase. Until then, use this form and our team will set up your account.</div>
        </div>
        <EnquiryForm key={t} defaultType={t} />
      </div>
    </>
  );
}
