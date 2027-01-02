import { createFileRoute } from '@tanstack/react-router';
import { presentationQuery } from '@/lib/catalog';
import { pageMeta } from '@/lib/metadata';
import { SlideLibrary } from '@/components/site/PresentationSections';
export const Route=createFileRoute('/presentation')({head:()=>pageMeta('Final investor presentation','All 58 slides from the management-approved Asian Lubricants presentation, with source visuals and financial disclosures.'),loader:({context})=>context.queryClient.ensureQueryData(presentationQuery()),errorComponent:()=> <p className="p-10">The presentation could not load. Please refresh to try again.</p>,notFoundComponent:()=> <p className="p-10">Presentation not found.</p>,component:()=> <SlideLibrary groups={['company','ownership','products','financials','growth']} title="The complete investor presentation"/>});
