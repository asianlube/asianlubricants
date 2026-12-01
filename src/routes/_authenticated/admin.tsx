import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { LayoutDashboard,Package,Tags,MapPin,BarChart3,Inbox,FileText,Users,Shield,History,LogOut } from 'lucide-react';
import { getAccount } from '@/lib/admin.functions';
import { config,modules,canAccess } from '@/lib/admin-config';
import { useSession } from '@/components/auth/SessionProvider';
import { Button } from '@/components/ui/button';
const icons=[Package,Tags,Tags,MapPin,BarChart3,Inbox,FileText,Users,Shield,History];
const account={queryKey:['account'],queryFn:()=>getAccount()};
export const Route=createFileRoute('/_authenticated/admin')({loader:({context})=>context.queryClient.ensureQueryData(account),component:AdminLayout});
function AdminLayout(){const {data}=useSuspenseQuery(account);const {signOut}=useSession();const allowed=modules.filter(m=>canAccess(data.roles,m));if(!allowed.length)return <section className="mx-auto max-w-xl px-6 py-20"><h1 className="text-3xl font-bold">Company access required</h1><p className="mt-3 text-muted-foreground">Management must assign a staff role before you can enter this workspace.</p><Button asChild className="mt-6"><Link to="/account">Back to account</Link></Button></section>;
 return <div className="flex min-h-[75vh] flex-col lg:flex-row"><aside className="shrink-0 bg-sidebar text-sidebar-foreground lg:w-60"><div className="p-6"><p className="text-xs uppercase text-amber">Company workspace</p><h2 className="text-2xl font-bold">ENOL Management</h2></div><nav className="flex gap-1 overflow-x-auto p-3 lg:flex-col"><Button asChild variant="ghost" className="justify-start text-sidebar-foreground"><Link to="/admin"><LayoutDashboard/>Overview</Link></Button>{allowed.map(m=>{const Icon=icons[modules.indexOf(m)]??Package;return <Button key={m} asChild variant="ghost" className="justify-start text-sidebar-foreground"><Link to="/admin/$module" params={{module:m}} search={{q:"",page:0}} activeProps={{className:'bg-sidebar-accent'}}><Icon/>{config[m].label}</Link></Button>})}</nav><div className="hidden p-5 lg:block"><p className="mb-3 truncate text-sm">{data.profile?.full_name??'Staff'}</p><Button onClick={signOut} variant="outline" className="text-foreground"><LogOut/>Sign out</Button></div></aside><div className="min-w-0 flex-1 bg-background"><Outlet/></div></div>;
}
