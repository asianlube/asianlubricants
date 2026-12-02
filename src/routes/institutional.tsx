import { useSuspenseQuery } from "@tanstack/react-query";
import { websiteQuery } from "@/lib/catalog";
import { createFileRoute } from "@tanstack/react-router";
import { Zap, Mountain, Hammer, HardHat, Truck, Building2, Cog, Route as RouteIcon, Landmark } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/institutional")({
  head: () => ({
    meta: [
      { title: "Institutional & B2B Lubricant Supply — ENOL" },
      { name: "description", content: "Bulk lubricant supply for hydropower, cement, steel, construction, fleets and government procurement in Nepal." },
      { property: "og:title", content: "Institutional & B2B Lubricant Supply — ENOL" },
      { property: "og:description", content: "Bulk lubricant supply for hydropower, cement, steel, construction, fleets and government procurement in Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader:({context})=>context.queryClient.ensureQueryData(websiteQuery()),
  component: Institutional,
});

const sectors = [
  { icon: Zap, label: "Hydropower", text: "Turbine, hydraulic and transformer oils." },
  { icon: Mountain, label: "Cement factories", text: "Gear oils and greases for heavy plant." },
  { icon: Hammer, label: "Steel industries", text: "Industrial oils for continuous operation." },
  { icon: HardHat, label: "Construction", text: "Engine and hydraulic oils for earthmovers." },
  { icon: Truck, label: "Transport fleets", text: "Diesel engine oils and coolants." },
  { icon: Building2, label: "Logistics operators", text: "Scheduled supply for vehicle fleets." },
  { icon: Cog, label: "Manufacturing", text: "Machine and hydraulic lubrication." },
  { icon: RouteIcon, label: "Road contractors", text: "Lubricants plus bitumen supply." },
  { icon: Landmark, label: "Government procurement", text: "Tender and institutional supply." },
];

function Institutional() {
  const {data:pages}=useSuspenseQuery(websiteQuery());
  return (
    <>
      <PageHero eyebrow="Institutional solutions" title="Bulk & contract supply" intro="Quotation-based supply, contract pricing and recurring delivery for organisations across Nepal." />
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {sectors.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-6">
            <s.icon className="h-8 w-8 text-accent" />
            <h3 className="mt-3 text-2xl font-bold uppercase">{s.label}</h3>
            <p className="text-sm text-muted-foreground">{s.text}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-16">{pages.filter(p=>p.slug.startsWith('institutional-')).map(p=><div key={p.slug} className="border-t border-border py-8"><h2 className="text-3xl font-bold">{p.title}</h2><p className="mt-3 max-w-4xl text-muted-foreground">{p.body}</p></div>)}</section>
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="mb-4 text-3xl font-bold uppercase">Request a bulk quotation</h2>
        <EnquiryForm defaultType="institutional" />
      </section>
    </>
  );
}
