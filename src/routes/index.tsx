import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Droplets, FlaskConical, Package, Warehouse, Factory, TrendingUp, Zap, Mountain, Hammer, HardHat, Truck, Building2, Landmark, Route as RouteIcon, Cog } from "lucide-react";
import { categoriesQuery, distributorsQuery, productsQuery, statsQuery, websiteQuery, publicFinancialQuery, presentationQuery } from "@/lib/catalog";
import { NepalMap } from "@/components/site/NepalMap";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";
import { FinancialPresentation, DividendPresentation, PeerPresentation, OwnershipPresentation, GrowthPresentation, SlideLibrary } from "@/components/site/PresentationSections";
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
      context.queryClient.ensureQueryData(presentationQuery()),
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
  const cover=pages.find(p=>p.slug==='home-hero');
   const intro=pages.find(p=>p.slug==='home-introduction');
  const primary = cats.filter((c) => c.is_primary);
  const featured = products.filter((p) => p.image_url).slice(0, 6);

  return (
    <>
      <section className="deck-hero site-reveal overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-deck-lime">Nepal-made · Since 2015</p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.04] md:text-7xl">Asian<br/><em>Lubricants.</em><br/>Built for what's next.</h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-navy-foreground/75">ENOL Lubricants. Innovation. We Trust.<br/>From everyday journeys to national infrastructure — manufactured at our own plant in Dhulabari, Jhapa.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="bg-deck-lime text-deck-ink hover:bg-deck-lime/90"><Link to="/products">Explore ENOL <ArrowRight/></Link></Button><Button asChild variant="outline" size="lg" className="border-navy-foreground/40 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"><Link to="/investors">Investor overview <ArrowRight/></Link></Button></div>
          <div className="mt-9 flex flex-wrap gap-5 text-xs text-navy-foreground/75"><span>Company-owned facility</span><span>Automotive & industrial</span><Link to="/dealer" className="text-deck-lime">Become a dealer ↗</Link></div></div>
          <div className="relative pb-2 pr-2"><img src={cover?.hero_image_url??facility.url} alt="Asian Lubricants Company facility in Dhulabari" width={1280} height={864} fetchPriority="high" className="deck-hero-image aspect-[4/3] w-full object-cover"/><div className="relative mt-7 flex justify-between gap-4 border-t border-navy-foreground/25 pt-4 text-xs"><span>01 / Company & facility</span><span className="text-deck-lime">Dhulabari · Jhapa · Nepal</span></div></div>
        </div>
      </section>
      <section className="border-b border-border bg-card"><div className="deck-container flex flex-wrap gap-x-8 gap-y-3 py-5 text-xs font-semibold"><a href="#financial-performance">Financial performance ↗</a><a href="#dividend-plans">Dividend plans ↗</a><a href="#listed-peers">Listed peers ↗</a><a href="#market-growth">Market & growth ↗</a><Link to="/presentation">All 58 slides ↗</Link></div></section>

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
        <img src={facility.url} alt="Asian Lubricants Company facility in Dhulabari, Jhapa" width={1280} height={864} loading="lazy" className="rounded-lg shadow-elegant" />
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Product families</p>
              <h2 className="mt-2 text-4xl font-bold uppercase">Six ranges. One standard.</h2>
            </div>
            <Link to="/products" className="font-semibold text-primary">View full catalogue →</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {primary.map((c, i) => {
              const photo=products.find(p=>p.category?.slug===c.slug&&p.image_url);
              const Icon=[Truck,Cog,Droplets,Cog,FlaskConical,Package][i]??Droplets;
              return <Link key={c.id} to="/products" search={{category:c.slug}} className="group grid grid-cols-[minmax(0,1fr)_100px] items-center gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"><div className="min-w-0"><Icon className="h-7 w-7 text-primary"/><h3 className="mt-4 text-2xl font-bold">{c.name}</h3><p className="mt-2 text-xs text-muted-foreground">{c.pack_range}</p><p className="mt-4 text-xs font-semibold text-primary">Explore range →</p></div>{photo?<img src={photo.image_url??''} alt={photo.name} className="h-36 w-24 object-contain" loading="lazy"/>:<Icon className="h-20 w-20 text-primary/20"/>}</Link>;
            })}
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
          <img src={lab} alt="Quality testing of lubricant samples" width={1280} height={864} loading="lazy" className="rounded-lg shadow-elegant" />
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

      <section className="bg-card py-20 text-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber">Institutional solutions</p>
          <h2 className="mt-2 text-4xl font-bold uppercase">Supplying Nepal's industries</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-9">
            {sectors.map((s) => (
              <div key={s.label} className="rounded-lg border border-border p-4 text-center">
                <s.icon className="mx-auto h-7 w-7 text-amber" />
                <p className="mt-2 text-xs font-medium">{s.label}</p>
              </div>
            ))}
          </div>
          <Link to="/institutional" className="mt-8 inline-flex items-center gap-2 font-semibold text-amber">Bulk & contract supply <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="border-t border-border bg-card py-20"><div className="mx-auto max-w-7xl px-6"><p className="site-kicker">Business segments</p><h2 className="site-section-title mt-3">From daily journeys to national infrastructure.</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{[
        {icon:Cog,title:'Industrial lubricants',text:'Hydropower, cement, steel and manufacturing. Lubricants for machines that keep industry moving.'},
        {icon:Truck,title:'Automotive & commercial',text:'Motorcycles, three-wheelers, tractors and transport fleets. An ENOL range for every working day.'},
        {icon:RouteIcon,title:'Infrastructure & expansion',text:'Road construction, civil projects and urban development. Bitumen trading and transformer oil are proposed growth segments.'}
      ].map(x=><div key={x.title} className="border-t-2 border-primary pt-6"><x.icon className="h-9 w-9 text-primary"/><h3 className="mt-5 text-3xl font-semibold">{x.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{x.text}</p><Button asChild variant="link" className="mt-4 px-0"><Link to="/institutional">Discuss your requirement <ArrowRight/></Link></Button></div>)}</div></div></section>
      <FinancialPresentation/>
      <OwnershipPresentation/>
      <DividendPresentation/>
      <PeerPresentation/>
      <GrowthPresentation detailed/>
      <section className="deck-hero py-16"><div className="deck-container flex flex-wrap items-center justify-between gap-8"><div><p className="text-xs uppercase tracking-widest text-deck-lime">One connected ENOL ecosystem</p><h2 className="mt-4 text-3xl font-bold">Your next chapter starts here.</h2><p className="mt-4 text-sm text-navy-foreground/75">Dealer applications, customer registration and account-linked enquiries.</p></div><div className="flex flex-wrap gap-3"><Button asChild className="bg-deck-lime text-deck-ink hover:bg-deck-lime/90"><Link to="/dealer">Dealer portal <ArrowRight/></Link></Button><Button asChild variant="outline"><Link to="/customer">Customer portal <ArrowRight/></Link></Button></div></div></section>
      <SlideLibrary groups={['company','ownership','products','financials','growth']} title="All 58 slides. One complete story."/>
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
