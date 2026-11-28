export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="bg-brand text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold uppercase md:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">{intro}</p>}
      </div>
    </section>
  );
}
