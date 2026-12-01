import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { getAccount } from '@/lib/admin.functions';
import { config, modules,canAccess } from '@/lib/admin-config';
import { pageMeta } from '@/lib/metadata';
export const Route=createFileRoute('/_authenticated/admin/')({head:()=>pageMeta('Management overview','ENOL company catalogue, website and enquiries management.'),component:Overview});
function Overview(){const {data}=useSuspenseQuery({queryKey:['account'],queryFn:()=>getAccount()});return <section className="p-6 md:p-10"><p className="text-xs font-semibold uppercase text-accent">Asian Lubricants Company Pvt. Ltd.</p><h1 className="mt-3 text-4xl font-bold">Company overview</h1><p className="mt-2 text-muted-foreground">{data.profile?.full_name??'Welcome'} · {data.roles.join(', ').replaceAll('_',' ')}</p><div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{modules.filter(m=>canAccess(data.roles,m)).map(m=><Link key={m} to="/admin/$module" params={{module:m}} search={{q:"",page:0}} className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"><h2 className="text-2xl font-bold">{config[m].label}</h2><p className="mt-3 text-sm text-primary">Open records →</p></Link>)}</div></section>}
