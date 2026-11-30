import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouter, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { User } from '@supabase/supabase-js';
const SessionContext=createContext<{user:User|null;signOut:()=>Promise<void>}>({user:null,signOut:async()=>{}});
export function SessionProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<User|null>(null);
 const router=useRouter();const navigate=useNavigate();const qc=useQueryClient();
 useEffect(()=>{
  let live=true;
  void supabase.auth.getUser().then(({data})=>{if(live)setUser(data.user)});
  const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
   setUser(session?.user??null);
   if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return;
   // Do not await other auth calls inside the auth listener.
   setTimeout(()=>{void router.invalidate();if(event!=='SIGNED_OUT')void qc.invalidateQueries();},0);
  });
  return ()=>{live=false;subscription.unsubscribe()};
 },[router,qc]);
 async function signOut(){await qc.cancelQueries();qc.clear();await supabase.auth.signOut();await navigate({to:'/auth',replace:true});}
 return <SessionContext.Provider value={{user,signOut}}>{children}</SessionContext.Provider>;
}
export const useSession=()=>useContext(SessionContext);
