import { createFileRoute, Link } from '@tanstack/react-router';
import { useState,useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { pageMeta } from '@/lib/metadata';
export const Route=createFileRoute('/reset-password')({head:()=>pageMeta('Reset password','Set a new password for your ENOL account.'),component:ResetPassword});
function ResetPassword(){const [valid,setValid]=useState(false);const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');const [done,setDone]=useState(false);
 useEffect(()=>{const hash=new URLSearchParams(window.location.hash.slice(1));if(hash.get('type')==='recovery')setValid(true);},[]);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const d=new FormData(e.currentTarget);const password=String(d.get('password'));if(password!==d.get('confirm')){setMessage('Passwords do not match.');return;}setBusy(true);const {error}=await supabase.auth.updateUser({password});setBusy(false);if(error)setMessage(error.message);else setDone(true);}
 return <section className="mx-auto max-w-md px-6 py-20"><h1 className="mb-6 text-4xl font-bold">Set a new password</h1>{done?<p>Password updated. <Link to="/account" className="text-primary underline">Open your account</Link></p>:!valid?<p>Open the recovery link in your email. <Link to="/auth" className="text-primary underline">Request a new link</Link></p>:<form onSubmit={submit} className="space-y-4"><Label htmlFor="new-password">New password</Label><Input id="new-password" name="password" type="password" minLength={8} required/><Label htmlFor="confirm">Confirm password</Label><Input id="confirm" name="confirm" type="password" minLength={8} required/>{message&&<p role="alert" className="text-destructive">{message}</p>}<Button disabled={busy} type="submit">{busy?'Saving…':'Update password'}</Button></form>}</section>;
}
