import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getNotifications } from '@/lib/portal.functions';
import { pageMeta } from '@/lib/metadata';
import { PortalHero } from '@/components/portal/PortalHero';
import { PortalNavigation } from '@/components/portal/PortalNavigation';
import { NotificationCentre } from '@/components/portal/PortalSections';
const options={queryKey:['notifications'],queryFn:()=>getNotifications()};
export const Route=createFileRoute('/_authenticated/notifications')({head:()=>pageMeta('Notifications','Your ENOL account notifications and preferences.'),loader:({context})=>context.queryClient.ensureQueryData(options),errorComponent:()=> <p className="p-10">Notifications could not load. Please refresh or contact management.</p>,notFoundComponent:()=> <p className="p-10">Notifications not found.</p>,component:Notifications});
function Notifications(){const {data}=useSuspenseQuery(options);return <><PortalHero eyebrow="Account updates" title="Notification centre" description="Application decisions, enquiry status changes and company announcements."/><PortalNavigation/><div className="mx-auto max-w-7xl px-6 pb-16"><NotificationCentre notifications={data.notifications} preferences={data.preferences}/></div></>}
