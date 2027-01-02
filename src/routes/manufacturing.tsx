import { SlideLibrary, ProductionPresentation } from "@/components/site/PresentationSections";
import { presentationQuery } from "@/lib/catalog";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { statsQuery, websiteQuery } from "@/lib/catalog";
import lab from "@/assets/quality-lab.jpg";
import production from "@/assets/city-max-production.jpg.asset.json";

export const Route = createFileRoute("/manufacturing")({
  head: () => ({
    meta: [
      { title: "Manufacturing & Quality — ENOL Lubricants" },
      { name: "description", content: "Oil blending, grease manufacturing, packaging and batch quality testing at Dhulabari, Jhapa." },
      { property: "og:title", content: "Manufacturing & Quality — ENOL Lubricants" },
      { property: "og:description", content: "Oil blending, grease manufacturing, packaging and batch quality testing at Dhulabari, Jhapa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(presentationQuery()),context.queryClient.ensureQueryData(statsQuery()),context.queryClient.ensureQueryData(websiteQuery())]),
  component: Manufacturing,
});

const steps = ["Production order & recipe check", "Raw materials reserved", "Blending / grease processing", "Quality inspection", "Approved batch to warehouse", "Available for dispatch"];

function Manufacturing() {
  const { data: stats } = useSuspenseQuery(statsQuery());
  const {data:pages}=useSuspenseQuery(websiteQuery());
  const location=pages.find(p=>p.slug==='manufacturing-location');
  const oil = stats.find((s) => s.key === "oil_capacity");
  const grease = stats.find((s) => s.key === "grease_capacity");
  return (
    <>
      <PageHero eyebrow="Manufacturing & quality" title="From base oil to sealed pack" intro="Our company-owned facility in Dhulabari, Jhapa blends oils, manufactures grease and packs every ENOL product." />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-2">
        <div className="rounded-xl bg-brand p-8 text-primary-foreground shadow-elegant">
          <p className="text-sm uppercase tracking-wider text-amber">Oil blending capacity</p>
          <p className="font-display text-6xl font-bold">{oil?.value}{oil?.suffix} L</p><p className="text-primary-foreground/70">per year</p>
        </div>
        <div className="rounded-xl bg-navy p-8 text-navy-foreground shadow-elegant">
          <p className="text-sm uppercase tracking-wider text-amber">Grease manufacturing capacity</p>
          <p className="font-display text-6xl font-bold">{grease?.value}{grease?.suffix} kg</p><p className="text-navy-foreground/70">per year</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 md:grid-cols-2 md:items-center">
        <img src={production.url} alt="City Max product packaging line" width={1920} height={1088} loading="lazy" className="rounded-xl shadow-elegant" />
        <div>
          <h2 className="text-4xl font-bold uppercase">Production workflow</h2>
          <ol className="mt-6 space-y-3">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground">{i + 1}</span>{s}</li>
            ))}
          </ol>
        </div>
      </section>
      {location&&<section className="mx-auto max-w-7xl px-6 pb-16"><h2 className="text-3xl font-bold">{location.title}</h2><p className="mt-4 max-w-4xl text-muted-foreground">{location.body}</p><a href="https://www.google.com/maps?q=26.6710,88.0946" target="_blank" rel="noreferrer" className="mt-4 inline-block text-primary underline">View facility location</a></section>}
      <section id="quality" className="bg-secondary py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-4xl font-bold uppercase">Quality assurance</h2>
            <p className="mt-4 text-muted-foreground">Every batch is inspected before release. Batches that fail inspection are held and never dispatched.</p>
            <ul className="mt-6 space-y-2">
              {["Viscosity", "Appearance", "Density", "Product-specific laboratory tests", "Batch conformity & approval"].map((x) => (
                <li key={x} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-accent" />{x}</li>
              ))}
            </ul>
          </div>
          <img src={lab} alt="Quality laboratory" width={1280} height={864} loading="lazy" className="rounded-xl shadow-elegant" />
        </div>
      </section>
      <ProductionPresentation/><SlideLibrary groups={["financials"]}/>
    </>
  );
}
