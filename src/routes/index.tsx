import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Droplets, FlaskConical, Package, Warehouse, Factory, TrendingUp, Zap, Mountain, Hammer, HardHat, Truck, Building2, Landmark, Route as RouteIcon, Cog } from "lucide-react";
import { categoriesQuery, distributorsQuery, productsQuery, statsQuery, websiteQuery } from "@/lib/catalog";
import { NepalMap } from "@/components/site/NepalMap";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import hero from "@/assets/hero-plant.jpg";
import facility from "@/assets/company-facility.jpg.asset.json";
import production from "@/assets/city-max-production.jpg.asset.json";
import lab from "@/assets/quality-lab.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ENOL Lubricants — Innovation. We Trust." },
      { name: "description", content: "Nepal-made engine oils, gear oils, hydraulic oils, brake fluids and greases from Asian Lubricants Company, Dhulabari, Jhapa." },
      { property: "og:title", content: "ENOL Lubricants — Innovation. We Trust." },
      { property: "og:description", content: "Lubricants manufactured in Jhapa and distributed across Nepal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(statsQuery()),
      context.queryClient.ensureQueryData(categoriesQuery()),
      context.queryClient.ensureQueryData(distributorsQuery()),
      context.queryClient.ensureQueryData(productsQuery()),
      context.queryClient.ensureQueryData(websiteQuery()),
    ]),
  component: Home,
});

const capabilities = [
  { icon: Droplets, title: "Oil Blending", text: "Automated blending of automotive and industrial oils." },
  { icon: Factory, title: "Grease Manufacturing", text: "In-house grease production for every application." },
  { icon: Package, title: "Packaging", text: "Packs from 180ml bottles to 200L drums." },
  { icon: FlaskConical, title: "Quality Testing", text: "Batch testing before any product leaves the plant." },
  { icon: Warehouse, title: "Warehousing", text: "Company-owned facility at Dhulabari, Jhapa." },
  { icon: TrendingUp, title: "Expansion Ready", text: "Planned growth into transformer oil and bitumen." },
];

const sectors = [
  { icon: Zap, label: "Hydropower" }, { icon: Mountain, label: "Cement factories" }, { icon: Hammer, label: "Steel industries" },
  { icon: HardHat, label: "Construction" }, { icon: Truck, label: "Transport fleets" }, { icon: Building2, label: "Logistics operators" },
  { icon: Cog, label: "Manufacturing" }, { icon: RouteIcon, label: "Road contractors" }, { icon: Landmark, label: "Government procurement" },
];

function Home() {
  const { data: stats } = useSuspenseQuery(statsQuery());
  const { data: cats } = useSuspenseQuery(categoriesQuery());
  const { data: dists } = useSuspenseQuery(distributorsQuery());
  const { data: products } = useSuspenseQuery(productsQuery());
  const {data:pages}=useSuspenseQuery(websiteQuery());
  const intro=pages.find(p=>p.slug==='home-introduction');
  const primary = cats.filter((c) => c.is_primary);
  const featured = products.filter((p) => p.image_url).slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy">
        <img src={hero} alt="ENOL oil blending plant" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber">ENOL Lubricants · Made in Nepal</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold uppercase leading-[0.95] text-navy-foreground md:text-7xl">
            Innovation.<br /><span className="text-accent">We Trust.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-navy-foreground/80">
            Engine oils, gear oils, hydraulic fluids and greases — blended, tested and packed at our own plant in Dhulabari, Jhapa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-elegant">Explore Products <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/contact" search={{ type: "dealer" }} className="rounded-md border border-navy-foreground/40 px-6 py-3 font-semibold text-navy-foreground hover:bg-navy-foreground/10">Become a Dealer</Link>
            <Link to="/contact" search={{ type: "quotation" }} className="rounded-md border border-navy-foreground/40 px-6 py-3 font-semibold text-navy-foreground hover:bg-navy-foreground/10">Request a Quotation</Link>
            <Link to="/contact" className="rounded-md px-6 py-3 font-semibold text-amber underline-offset-4 hover:underline">Contact Our Team</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-6">
          {stats.map((s) => (
            <div key={s.key} className="bg-card px-4 py-8 text-center">
              <p className="font-display text-4xl font-bold text-primary">{s.value}<span className="text-accent">{s.suffix}</span></p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Who we are</p>
          <h2 className="mt-2 text-4xl font-bold uppercase">{intro?.title??"Nepal's own lubricant manufacturer"}</h2>
          <p className="mt-4 text-muted-foreground">
            {intro?.body}
          </p>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">Our story <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <img src={facility.url} alt="Asian Lubricants Company facility in Dhulabari, Jhapa" width={1280} height={864} loading="lazy" className="rounded-xl shadow-elegant" />
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Product families</p>
              <h2 className="mt-2 text-4xl font-bold uppercase">Six ranges. One standard.</h2>
            </div>
            <Link to="/products" className="font-semibold text-primary">View full catalogue →</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {primary.map((c, i) => (
              <Link key={c.id} to="/products" search={{ category: c.slug }} className="group relative overflow-hidden rounded-xl bg-brand p-6 text-primary-foreground shadow-elegant transition-transform hover:-translate-y-1">
                <span className="font-display text-6xl font-bold text-primary-foreground/15">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-bold uppercase">{c.name}</h3>
                <p className="mt-2 text-sm text-primary-foreground/75">{c.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-amber">Packs {c.pack_range}</p>
              </Link>
            ))}
          </div>
          {featured.length > 0 && (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => (
                <Link key={p.id} to="/products/$slug" params={{slug:p.slug}} className="rounded-lg border border-border bg-card p-5">
                  <img src={p.image_url??''} alt={p.name} width={400} height={400} loading="lazy" className="h-64 w-full object-contain"/>
                  <h3 className="mt-4 text-2xl font-bold">{p.name}</h3><p className="text-sm text-muted-foreground">{p.category?.name}</p>
                </Link>
              ))}
            </div>
          )}
          <img src={production.url} alt="ENOL City Max packaging line" width={1200} height={600} loading="lazy" className="mt-10 max-h-96 w-full rounded-lg object-cover"/>

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <img src={lab} alt="Quality testing of lubricant samples" width={1280} height={864} loading="lazy" className="rounded-xl shadow-elegant" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Manufacturing</p>
            <h2 className="mt-2 text-4xl font-bold uppercase">Built in Jhapa</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c.title} className="flex gap-3">
                  <c.icon className="h-6 w-6 shrink-0 text-accent" />
                  <div><p className="font-semibold">{c.title}</p><p className="text-sm text-muted-foreground">{c.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Distribution</p>
          <h2 className="mt-2 mb-8 text-4xl font-bold uppercase">{dists.length} regional hubs across Nepal</h2>
          <NepalMap distributors={dists.map((d) => ({ ...d, latitude: Number(d.latitude), longitude: Number(d.longitude) }))} />
        </div>
      </section>

      <section className="bg-navy py-20 text-navy-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber">Institutional solutions</p>
          <h2 className="mt-2 text-4xl font-bold uppercase">Supplying Nepal's industries</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-9">
            {sectors.map((s) => (
              <div key={s.label} className="rounded-lg border border-navy-foreground/15 p-4 text-center">
                <s.icon className="mx-auto h-7 w-7 text-amber" />
                <p className="mt-2 text-xs font-medium">{s.label}</p>
              </div>
            ))}
          </div>
          <Link to="/institutional" className="mt-8 inline-flex items-center gap-2 font-semibold text-amber">Bulk & contract supply <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Business enquiry</p>
          <h2 className="mt-2 text-4xl font-bold uppercase">Let's talk business</h2>
          <p className="mt-4 text-muted-foreground">Request a quotation, apply to become a dealer, or ask about bulk institutional supply. Our sales team replies within one business day.</p>
        </div>
        <EnquiryForm defaultType="quotation" />
      </section>
    </>
  );
}
