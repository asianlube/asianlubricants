import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { FinancialPresentation, DividendPresentation, PeerPresentation, OwnershipPresentation, SlideLibrary } from "@/components/site/PresentationSections";
import { milestonesQuery, presentationQuery } from "@/lib/catalog";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Investor Relations — Asian Lubricants Company" },
      { name: "description", content: "Company profile, milestones and investor enquiries for Asian Lubricants Company Pvt. Ltd." },
      { property: "og:title", content: "Investor Relations — Asian Lubricants Company" },
      { property: "og:description", content: "Company profile, milestones and investor enquiries for Asian Lubricants Company Pvt. Ltd." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(milestonesQuery()),context.queryClient.ensureQueryData(presentationQuery())]),
  component: Investors,
});

function Investors() {
  const { data: ms } = useSuspenseQuery(milestonesQuery());
  return (
    <>
      <PageHero eyebrow="Investor relations" title="Asian Lubricants · Investor relations" intro="Corporate milestones and growth plans, including expansion into transformer oil and bitumen." />
      <FinancialPresentation detailed/><OwnershipPresentation/><DividendPresentation detailed/><PeerPresentation/><SlideLibrary groups={["ownership","financials"]} title="Ownership, financials & capital markets"/>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold uppercase">Registration milestones</h2>
          <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
            {ms.map((m) => (
              <li key={m.id} className="flex justify-between gap-4 px-5 py-3 text-sm">
                <span className="font-medium">{m.title}</span>
                <span className="text-muted-foreground">{new Date(m.milestone_date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3 rounded-xl bg-secondary p-5 text-sm text-muted-foreground">
            <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
            The final presentation is published with management approval. Asian Lubricants is private and not listed. Proposed capital issues and dividends need the relevant approvals. This page makes no offer of shares or promise of returns.
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-3xl font-bold uppercase">Investment enquiry</h2>
          <EnquiryForm defaultType="investor" />
        </div>
      </section>
    </>
  );
}
