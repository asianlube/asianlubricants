import type { ReactNode } from 'react';

export function PortalHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return <section className="border-b border-border bg-secondary"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10"><div><p className="site-kicker">{eyebrow}</p><h1 className="site-section-title mt-2">{title}</h1><p className="mt-3 max-w-2xl text-muted-foreground">{description}</p></div>{children}</div></section>;
}
