import { SlideLibrary } from "@/components/site/PresentationSections";
import { presentationQuery } from "@/lib/catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { categoriesQuery, productsQuery } from "@/lib/catalog";
import { PageHero } from "@/components/site/PageHero";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/products/")({
  validateSearch: (s: Record<string, unknown>): { category?: string | undefined; q?: string | undefined } => ({
    ...(typeof s["category"] === "string" ? { category: s["category"] } : {}),
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "ENOL Product Catalogue — Engine, Gear, Hydraulic Oils & Grease" },
      { name: "description", content: "Browse ENOL engine oils, two-wheeler oils, hydraulic oils, gear oils, brake fluids and greases." },
      { property: "og:title", content: "ENOL Product Catalogue" },
      { property: "og:description", content: "25+ lubricant products across six categories." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([context.queryClient.ensureQueryData(presentationQuery()),context.queryClient.ensureQueryData(productsQuery()), context.queryClient.ensureQueryData(categoriesQuery())]),
  component: Products,
});

function Products() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: products } = useSuspenseQuery(productsQuery());
  const { data: cats } = useSuspenseQuery(categoriesQuery());
  const term = (q ?? "").toLowerCase();
  const list = products.filter(
    (p) => (!category || p.category?.slug === category) && (!term || p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term)),
  );

  return (
    <>
      <PageHero eyebrow="Our products" title="ENOL Catalogue" intro="Automotive and industrial lubricants for every engine, gearbox and machine." />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search products"
            placeholder="Search by name or code"
            className="pl-9"
            value={q ?? ""}
            onChange={(e) => navigate({ to: ".", search: (prev) => ({ ...prev, q: e.target.value || undefined }), replace: true })}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="." search={(prev) => ({ ...prev, category: undefined })} className={`rounded-full border px-4 py-1.5 text-sm ${!category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>All</Link>
          {cats.map((c) => (
            <Link key={c.id} to="." search={(prev) => ({ ...prev, category: c.slug })} className={`rounded-full border px-4 py-1.5 text-sm ${category === c.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{c.name}</Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{list.length} products</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <Link key={p.id} to="/products/$slug" params={{ slug: p.slug }} className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-elegant">
              <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-brand">
                {p.image_url ? <img src={p.image_url} alt={p.name} loading="lazy" className="h-full w-full rounded-lg bg-card object-contain p-3" /> : <span className="font-display text-3xl font-bold uppercase text-primary-foreground/90">{p.name}</span>}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">{p.category?.name}</p>
              <h3 className="text-xl font-bold uppercase">{p.name}</h3>
              <p className="text-xs text-muted-foreground">{p.sku}</p>
              <p className="mt-auto pt-3 text-sm text-muted-foreground">{p.pack_sizes.join(" · ")}</p>
            </Link>
          ))}
        </div>
        {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No products match your search.</p>}
      </div>
      <SlideLibrary groups={["products"]}/>
    </>
  );
}
