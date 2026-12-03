import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { detectMedia } from './media-validation';

export const uploadMedia=createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
 .inputValidator(v=>z.object({title:z.string().trim().min(2).max(120),base64:z.string().max(28000000),mime:z.enum(['image/jpeg','image/png','image/webp','application/pdf'])}).parse(v))
 .handler(async({context,data})=>{
  const access=await context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:'media_assets',_write:true});
  if(!access.data)throw new Error('Upload access required');
  const bytes=Uint8Array.from(atob(data.base64),c=>c.charCodeAt(0));
  if(!bytes.length || bytes.length>20*1024*1024 || detectMedia(bytes)!==data.mime)throw new Error('Invalid file. Use JPEG, PNG, WebP or PDF, up to 20 MB.');
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const extension=data.mime==='application/pdf'?'pdf':data.mime.split('/')[1];
  const path=`${context.userId}/${crypto.randomUUID()}.${extension}`;
  const uploaded=await supabaseAdmin.storage.from('company-documents').upload(path,bytes,{contentType:data.mime,upsert:false});
  if(uploaded.error)throw new Error('File upload failed');
  const row=await context.supabase.from('media_assets').insert({title:data.title,file_path:path,mime_type:data.mime,size_bytes:bytes.length,created_by:context.userId,is_published:false}).select('id').single();
  if(row.error){await supabaseAdmin.storage.from('company-documents').remove([path]);throw new Error('File record failed');}
  return {id:row.data.id};
 });
export const openMedia=createServerFn({method:'GET'}).middleware([requireSupabaseAuth])
 .inputValidator(v=>z.object({id:z.string().uuid()}).parse(v))
 .handler(async({context,data})=>{
  const access=await context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:'media_assets',_write:false});
  if(!access.data)throw new Error('Document access required');
  const row=await context.supabase.from('media_assets').select('file_path').eq('id',data.id).single();
  if(row.error)throw new Error('File unavailable');
  const signed=await context.supabase.storage.from('company-documents').createSignedUrl(row.data.file_path,60);
  if(signed.error)throw new Error('File unavailable');
  return {url:signed.data.signedUrl};
 });