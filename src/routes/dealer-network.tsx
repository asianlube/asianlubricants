import { SlideLibrary } from "@/components/site/PresentationSections";
import { presentationQuery } from "@/lib/catalog";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero } from "@/components/site/PageHero";
import { NepalMap } from "@/components/site/NepalMap";
import { distributorsQuery } from "@/lib/catalog";

export const Route = createFileRoute("/dealer-network")({
  head: () => ({
    meta: [
      { title: "Dealer Network — Find an ENOL Distributor in Nepal" },
      { name: "description", content: "ENOL regional distributor hubs in Dhangadhi, Butwal, Bardibas, Jhapa, Dang, Narayanghat and Biratnagar." },
      { property: "og:title", content: "Dealer Network — Find an ENOL Distributor in Nepal" },
      { property: "og:description", content: "ENOL regional distributor hubs in Dhangadhi, Butwal, Bardibas, Jhapa, Dang, Narayanghat and Biratnagar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(distributorsQuery()),context.queryClient.ensureQueryData(presentationQuery())]),
  component: Dealers,
});

function Dealers() {
  const { data } = useSuspenseQuery(distributorsQuery());
  return (
    <>
      <PageHero eyebrow="Dealer network" title="Find an authorised distributor" intro="Our regional hubs supply dealers, retailers and workshops across Nepal." />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <NepalMap distributors={data.map((d) => ({ ...d, latitude: Number(d.latitude), longitude: Number(d.longitude) }))} />
      </section>
      <section className="bg-navy py-16 text-navy-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-4xl font-bold uppercase">Become an ENOL dealer</h2>
            <p className="mt-2 text-navy-foreground/75">Grow your business with a trusted Nepali lubricant brand.</p>
          </div>
          <Link to="/dealer" className="rounded-md bg-accent px-6 py-3 font-semibold text-accent-foreground">Apply now</Link>
        </div>
      </section>
      <SlideLibrary groups={["company"]}/>
    </>
  );
}
