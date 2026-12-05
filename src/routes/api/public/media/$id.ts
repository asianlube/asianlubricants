import { createFileRoute } from '@tanstack/react-router';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';

export const Route=createFileRoute('/api/public/media/$id')({server:{handlers:{GET:async({params})=>{
 const id=z.string().uuid().safeParse(params.id);
 if(!id.success)return new Response('Not found',{status:404});
 const url=process.env['SUPABASE_URL'];
 const key=process.env['SUPABASE_PUBLISHABLE_KEY']??process.env['SUPABASE_ANON_KEY'];
 if(!url||!key)return new Response('Unavailable',{status:503});
 const db=createClient<Database>(url,key,{auth:{persistSession:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
 const row=await db.from('media_assets').select('file_path,mime_type').eq('id',id.data).eq('is_published',true).neq('mime_type','application/pdf').maybeSingle();
 if(row.error||!row.data)return new Response('Not found',{status:404});
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const file=await supabaseAdmin.storage.from('company-documents').download(row.data.file_path);
 if(file.error)return new Response('Not found',{status:404});
 return new Response(file.data,{headers:{'Content-Type':row.data.mime_type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'}});
}}}});