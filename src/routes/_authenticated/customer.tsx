import { createFileRoute,Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getCustomerPortal } from '@/lib/portal.functions';
import { pageMeta } from '@/lib/metadata';
import { PortalHero } from '@/components/portal/PortalHero';
import { CustomerRegistrationForm } from '@/components/portal/RegistrationForms';
import { PortalNavigation,PortalProducts } from '@/components/portal/PortalNavigation';
import { AnnouncementList,EnquiryList,PortalEnquiryForm } from '@/components/portal/PortalSections';
import { Button } from '@/components/ui/button';
const options={queryKey:['customer-portal'],queryFn:()=>getCustomerPortal()};
export const Route=createFileRoute('/_authenticated/customer')({head:()=>pageMeta('Customer portal','Register with ENOL, browse products and track your account-linked enquiries.'),loader:({context})=>context.queryClient.ensureQueryData(options),errorComponent:()=> <p className="p-10">Your customer portal could not load. Your account may be inactive; please contact management.</p>,notFoundComponent:()=> <p className="p-10">Customer portal not found.</p>,component:Customer});
function Customer(){const {data}=useSuspenseQuery(options);return <><PortalHero eyebrow="ENOL customer workspace" title="Customer portal" description="Your details, product support and quotation enquiries in one place."><Button asChild variant="outline"><Link to="/dealer-network">Find a distributor →</Link></Button></PortalHero><PortalNavigation/><div className="mx-auto max-w-7xl space-y-6 px-6 pb-16"><CustomerRegistrationForm customer={data.customer}/><div className="grid gap-6 lg:grid-cols-2"><EnquiryList enquiries={data.enquiries}/><AnnouncementList announcements={data.announcements}/></div><PortalEnquiryForm products={data.products}/><PortalProducts products={data.products}/><p className="text-sm text-muted-foreground">Ordering, delivery tracking and invoices are not enabled yet. Use an enquiry to request supply or support.</p></div></>}
