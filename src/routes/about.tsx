import { SlideLibrary } from "@/components/site/PresentationSections";
import { presentationQuery } from "@/lib/catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero } from "@/components/site/PageHero";
import { milestonesQuery, statsQuery, websiteQuery } from "@/lib/catalog";
import facility from "@/assets/company-facility.jpg.asset.json";
import chairman from "@/assets/hari-koirala.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Asian Lubricants Company — ENOL Lubricants" },
      { name: "description", content: "Nepal-based manufacturer of ENOL automotive and industrial lubricants since 2015." },
      { property: "og:title", content: "About Asian Lubricants Company — ENOL Lubricants" },
      { property: "og:description", content: "Nepal-based manufacturer of ENOL automotive and industrial lubricants since 2015." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(presentationQuery()),context.queryClient.ensureQueryData(milestonesQuery()), context.queryClient.ensureQueryData(statsQuery()),context.queryClient.ensureQueryData(websiteQuery())]),
  component: About,
});

function About() {
  const { data: ms } = useSuspenseQuery(milestonesQuery());
  const {data:pages}=useSuspenseQuery(websiteQuery());
  const leader=pages.find(p=>p.slug==='about-leadership');
  const { data: stats } = useSuspenseQuery(statsQuery());
  return (
    <>
      <PageHero eyebrow="About us" title="Asian Lubricants Company" intro="Manufacturer, packager and distributor of ENOL Lubricants — Dhulabari, Jhapa, Nepal." />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
        <div className="space-y-4 text-muted-foreground">
          <p>Asian Lubricants Company Pvt. Ltd. was established on 27 May 2015 (13 Jestha 2072). We blend and package automotive and industrial lubricants, manufacture grease, and distribute specialised fluids. Transformer oil and bitumen trading are proposed expansion segments.</p>
          <p>Our flagship brand ENOL — "Innovation. We Trust." — reaches customers across Nepal through regional distributor hubs, retailers and direct institutional supply.</p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {stats.slice(0, 3).map((s) => (
              <div key={s.key}><p className="font-display text-3xl font-bold text-primary">{s.value}{s.suffix}</p><p className="text-xs">{s.label}</p></div>
            ))}
          </div>
        </div>
        <img src={facility.url} alt="Asian Lubricants Company gate in Dhulabari" width={1280} height={864} loading="lazy" className="rounded-xl shadow-elegant" />
      </section>
      {leader&&<section className="mx-auto grid max-w-5xl gap-8 px-6 pb-16 md:grid-cols-[240px_1fr] md:items-center"><img src={chairman.url} alt="Hari Prasad Koirala, Chairman" width={300} height={300} loading="lazy" className="w-60 rounded-lg object-contain"/><div><p className="text-sm uppercase text-accent">Leadership</p><h2 className="text-4xl font-bold">{leader.title}</h2><p className="mt-4 text-muted-foreground">{leader.body}</p></div></section>}
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-4xl font-bold uppercase">Milestones</h2>
          <ol className="mt-8 border-l-2 border-accent">
            {ms.map((m) => (
              <li key={m.id} className="relative pb-8 pl-6">
                <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-accent" />
                <p className="text-sm font-semibold text-accent">{new Date(m.milestone_date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                <p className="text-lg font-semibold">{m.title}</p>
              </li>
            ))}
          </ol>
          <Link to="/investors" className="font-semibold text-primary">Investor relations →</Link>
        </div>
      </section>
      <SlideLibrary groups={["company"]}/>
    </>
  );
}
