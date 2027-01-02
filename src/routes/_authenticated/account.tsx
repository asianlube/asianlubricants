import { PortalNavigation } from "@/components/portal/PortalNavigation";
import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery,useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { getAccount, updateProfile } from '@/lib/admin.functions';
import { pageMeta } from '@/lib/metadata';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSession } from '@/components/auth/SessionProvider';
import { toast } from 'sonner';
import { useState } from 'react';
const options={queryKey:['account'],queryFn:()=>getAccount()};
export const Route=createFileRoute('/_authenticated/account')({head:()=>pageMeta('My account','Your ENOL profile and assigned company access.'),loader:({context})=>context.queryClient.ensureQueryData(options),component:Account});
function Account(){const {data}=useSuspenseQuery(options);const save=useServerFn(updateProfile);const qc=useQueryClient();const {signOut}=useSession();const [busy,setBusy]=useState(false);const staff=data.allowed.length>0&&!data.suspended;
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);const d=new FormData(e.currentTarget);try{await save({data:{full_name:String(d.get('name')),phone:String(d.get('phone'))}});await qc.invalidateQueries({queryKey:['account']});toast.success('Profile saved');}catch{toast.error('Profile could not be saved')}finally{setBusy(false)}}
 return <><PortalNavigation/><section className="mx-auto max-w-3xl px-6 py-16"><p className="text-sm font-semibold uppercase text-accent">ENOL account</p><h1 className="mt-2 text-4xl font-bold">Welcome, {data.profile?.full_name || 'partner'}</h1><p className="mt-3 text-muted-foreground">{data.profile?.email}</p><div className="mt-5 flex gap-3">{staff?<Button asChild><Link to="/admin">Open company workspace</Link></Button>:<p className="text-sm text-muted-foreground">{data.suspended?'Your account has been suspended. Contact management.':'Your account is registered. Open a portal below to register as a customer or apply for dealership. Staff access requires management approval.'}</p>}<Button onClick={signOut} variant="outline">Sign out</Button></div><form className="mt-10 space-y-4" onSubmit={submit}><Label htmlFor="profile-name">Full name</Label><Input id="profile-name" name="name" defaultValue={data.profile?.full_name??''} required minLength={2}/><Label htmlFor="profile-phone">Phone</Label><Input id="profile-phone" name="phone" defaultValue={data.profile?.phone??''}/><Button type="submit" disabled={busy}>{busy?'Saving…':'Save profile'}</Button></form></section></>;
}
