import { SlideLibrary, GrowthPresentation } from "@/components/site/PresentationSections";
import { presentationQuery } from "@/lib/catalog";
import bitumen from '@/assets/bitumen-concept.jpg.asset.json';
import transformer from '@/assets/transformer-oil-concept.jpg.asset.json';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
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
  loader:({context})=>Promise.all([context.queryClient.ensureQueryData(websiteQuery()),context.queryClient.ensureQueryData(presentationQuery())]),
  component: Institutional,
});

const sectors = [
  { icon: Zap, label: "Hydropower", text: "Hydraulic oils and greases for power-generation equipment. Transformer oil is a proposed expansion." },
  { icon: Mountain, label: "Cement factories", text: "Gear oils and greases for heavy plant." },
  { icon: Hammer, label: "Steel industries", text: "Industrial oils for continuous operation." },
  { icon: HardHat, label: "Construction", text: "Engine and hydraulic oils for earthmovers." },
  { icon: Truck, label: "Transport fleets", text: "Diesel engine oils and coolants." },
  { icon: Building2, label: "Logistics operators", text: "Scheduled supply for vehicle fleets." },
  { icon: Cog, label: "Manufacturing", text: "Machine and hydraulic lubrication." },
  { icon: RouteIcon, label: "Road contractors", text: "Engine and hydraulic lubricants; bitumen trading is a proposed expansion." },
  { icon: Landmark, label: "Government procurement", text: "Tender and institutional supply." },
];

function Institutional() {
  const {data:pages}=useSuspenseQuery(websiteQuery());
  return (
    <>
      <PageHero eyebrow="Institutional solutions" title="ENOL Institutional Supply" intro="Quotation-based supply, contract pricing and recurring delivery for organisations across Nepal." />
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {sectors.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-card p-6">
            <s.icon className="h-8 w-8 text-accent" />
            <h3 className="mt-3 text-2xl font-bold uppercase">{s.label}</h3>
            <p className="text-sm text-muted-foreground">{s.text}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-16">{pages.filter(p=>p.slug.startsWith('institutional-')).map(p=><div key={p.slug} className="border-t border-border py-8"><h2 className="text-3xl font-bold">{p.title}</h2><p className="mt-3 max-w-4xl text-muted-foreground">{p.body}</p></div>)}</section>
      <section className="bg-secondary py-16"><div className="mx-auto max-w-7xl px-6"><p className="site-kicker">Proposed new ventures</p><h2 className="site-section-title mt-3">The next chapter of ENOL.</h2><div className="mt-8 grid gap-8 md:grid-cols-2">{[{image:transformer.url,title:'Transformer oil',text:'A proposed insulating-oil manufacturing line for substations, hydropower and power infrastructure. Technical standards and launch availability remain subject to verification.'},{image:bitumen.url,title:'Bitumen trading',text:'A proposed traded-product segment for highway construction, civil projects and urban development. Discuss project requirements and future supply opportunities with our team.'}].map(x=><article key={x.title} className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-5 rounded-lg border border-border bg-card p-5"><img src={x.image} alt={`${x.title} concept from company pitch deck`} loading="lazy" className="h-40 w-28 object-contain"/><div className="min-w-0"><p className="text-xs text-accent">Proposed expansion · Deck concept</p><h3 className="mt-2 text-3xl font-semibold">{x.title}</h3><p className="mt-3 text-sm text-muted-foreground">{x.text}</p><Button asChild variant="link" className="mt-3 px-0"><Link to="/contact" search={{type:'institutional'}}>Discuss a project →</Link></Button></div></article>)}</div></div></section>
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="mb-4 text-3xl font-bold uppercase">Request a bulk quotation</h2>
        <EnquiryForm defaultType="institutional" />
      </section>
      <GrowthPresentation detailed/><SlideLibrary groups={["growth"]}/>
    </>
  );
}
