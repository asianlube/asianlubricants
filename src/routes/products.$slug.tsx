import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { productQuery } from "@/lib/catalog";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!p) throw notFound();
    return { name: p.name, category: p.category?.name ?? "" };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — ENOL ${loaderData.category}` },
          { name: "description", content: `ENOL ${loaderData.name}: ${loaderData.category} by Asian Lubricants Company, Nepal.` },
          { property: "og:title", content: `ENOL ${loaderData.name}` },
          { property: "og:description", content: `${loaderData.category} from ENOL Lubricants.` },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Product — ENOL" }, { name: "robots", content: "noindex" }],
  }),
  errorComponent: () => <div className="mx-auto max-w-3xl px-6 py-24 text-center">This product couldn't load. <Link to="/products" className="text-primary underline">Back to catalogue</Link></div>,
  notFoundComponent: () => <div className="mx-auto max-w-3xl px-6 py-24 text-center">Product not found. <Link to="/products" className="text-primary underline">Back to catalogue</Link></div>,
  component: ProductPage,
});

function Spec({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border py-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value || "Pending verification"}</span>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: p } = useSuspenseQuery(productQuery(slug));
  if (!p) return null;
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link to="/products" className="text-sm text-muted-foreground hover:text-primary">← All products</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl bg-brand shadow-elegant">
          {p.image_url ? <img src={p.image_url} alt={p.name} className="h-full w-full rounded-lg bg-card object-contain p-4" /> : <span className="font-display text-6xl font-bold uppercase text-primary-foreground">{p.name}</span>}
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">{p.category?.name}</p>
          <h1 className="text-5xl font-bold uppercase">{p.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{p.brand} · {p.sku}</p>
          <p className="mt-4 text-muted-foreground">{p.description || "Detailed product description will be published after technical verification."}</p>
          <div className="mt-6">
            <p className="text-sm font-semibold">Available packs</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.pack_sizes.map((s) => <span key={s} className="rounded-md border border-border bg-card px-3 py-1 text-sm">{s}</span>)}
            </div>
          </div>
          <div className="mt-6">
            <Spec label="Viscosity grade" value={p.viscosity_grade} />
            <Spec label="API classification" value={p.api_classification} />
            <Spec label="JASO classification" value={p.jaso_classification} />
            <Spec label="Standards" value={p.standards} />
            <Spec label="Availability" value={p.availability} />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Technical datasheets and safety data sheets are published once verified by our quality team.</p>
        </div>
      </div>
      {p.gallery.length>0 && <section className="mt-12"><h2 className="mb-6 text-3xl font-bold">Product gallery</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{p.gallery.map((url,i)=><img key={url} src={url} alt={`${p.name} product poster ${i+1}`} width={768} height={1152} loading="lazy" className="h-auto w-full rounded-lg border border-border object-contain"/>)}</div></section>}
      <div className="mt-16 max-w-2xl">
        <h2 className="mb-4 text-3xl font-bold uppercase">Enquire about {p.name}</h2>
        <EnquiryForm defaultType="quotation" productId={p.id} />
      </div>
    </div>
  );
}
