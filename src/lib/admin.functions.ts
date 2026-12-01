import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { canAccess, modules, schemas } from './admin-config';

export const getAccount = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
 const activation=await context.supabase.rpc('activate_approved_admin');
 if(activation.error)throw new Error('Account verification failed');
 const [profile,roles] = await Promise.all([context.supabase.from('profiles').select('full_name,phone,email').eq('id',context.userId).maybeSingle(),context.supabase.from('user_roles').select('role').eq('user_id',context.userId)]);
 if(profile.error || roles.error) throw new Error('Account could not load');
 return {id:context.userId,profile:profile.data,roles:roles.data.map(r=>r.role)};
});
export const listAdmin = createServerFn({method:'GET'}).middleware([requireSupabaseAuth])
.inputValidator((v)=>z.object({module:z.enum(modules),page:z.number().int().min(0).max(5000),q:z.string().max(120).default('')}).parse(v))
.handler(async ({context,data})=>{
 const {data:roles,error}=await context.supabase.from('user_roles').select('role').eq('user_id',context.userId);
 if(error || !canAccess(roles?.map(r=>r.role)??[],data.module)) throw new Error('Access denied');
 // Fixed table allowlist; never take column names or SQL from the caller.
 const {config}=await import('./admin-config');
 const c=config[data.module];
 let query=context.supabase.from(data.module).select('*',{count:'exact'}).order(data.module==='site_stats'?'sort_order':'created_at',{ascending:data.module==='site_stats'});
 if(data.q && !['user_roles'].includes(data.module)) query=query.ilike(c.search,`%${data.q.replace(/[%_]/g,'')}%`);
 const result=await query.range(data.page*20,data.page*20+19);
 if(result.error) throw new Error('Records could not load');
 return {rowsJson:JSON.stringify(result.data),count:result.count??0};
});
export const saveAdmin = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
.inputValidator(v=>z.object({module:z.enum(modules),id:z.string().uuid().optional(),valuesJson:z.string().max(50000)}).parse(v))
.handler(async ({context,data})=>{
 const db=context.supabase;
 const r=await db.from('user_roles').select('role').eq('user_id',context.userId);
 if(r.error || !canAccess(r.data?.map(x=>x.role)??[],data.module)) throw new Error('Access denied');
 let error;
 switch(data.module){
 case 'products':{const v=schemas.products.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('products').update(v).eq('id',data.id):await db.from('products').insert(v));break;}
 case 'product_categories':{const v=schemas.product_categories.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('product_categories').update(v).eq('id',data.id):await db.from('product_categories').insert(v));break;}
 case 'product_prices':{const v=schemas.product_prices.parse(JSON.parse(data.valuesJson));({error}=await db.from('product_prices').insert({...v,created_by:context.userId}));break;}
 case 'distributors':{const v=schemas.distributors.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('distributors').update(v).eq('id',data.id):await db.from('distributors').insert(v));break;}
 case 'site_stats':{const v=schemas.site_stats.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('site_stats').update(v).eq('id',data.id):await db.from('site_stats').insert(v));break;}
 case 'website_pages':{const v=schemas.website_pages.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('website_pages').update(v).eq('id',data.id):await db.from('website_pages').insert(v));break;}
 case 'enquiries':{if(!data.id)throw new Error('Enquiries cannot be created here');const v=schemas.enquiries.parse(JSON.parse(data.valuesJson));({error}=await db.from('enquiries').update(v).eq('id',data.id));break;}
 case 'user_roles':{const v=schemas.user_roles.parse(JSON.parse(data.valuesJson));({error}=await db.from('user_roles').insert(v));break;}
 default:throw new Error('Read-only records');
 }
 if(error) throw new Error('Could not save. Check unique codes and required values.');
 return {saved:true};
});
export const removeAdmin = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
.inputValidator(v=>z.object({module:z.enum(modules),id:z.string().uuid()}).parse(v))
.handler(async ({context,data})=>{
 const r=await context.supabase.from('user_roles').select('role').eq('user_id',context.userId);
 if(r.error || !canAccess(r.data?.map(x=>x.role)??[],data.module))throw new Error('Access denied');
 if(['product_prices','enquiries','profiles','audit_logs'].includes(data.module))throw new Error('Permanent records cannot be deleted');
 const result=data.module==='products'?await context.supabase.from('products').update({deleted_at:new Date().toISOString(),is_published:false}).eq('id',data.id):await context.supabase.from(data.module).delete().eq('id',data.id).select('id');
 if(result.error)throw new Error('Record could not be removed');
 return {saved:true};
});
export const updateProfile = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
.inputValidator(v=>z.object({full_name:z.string().trim().min(2).max(120),phone:z.string().trim().max(20)}).parse(v))
.handler(async ({context,data})=>{
 const {error}=await context.supabase.from('profiles').upsert({id:context.userId,...data});
 if(error)throw new Error('Profile could not be saved');
 return {saved:true};
});
