import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { modules, schemas } from './admin-config';

export const getAccount = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
 const activation=await context.supabase.rpc('activate_approved_admin');
 if(activation.error)throw new Error('Account verification failed');
 const [profile,roles] = await Promise.all([context.supabase.from('profiles').select('full_name,phone,email').eq('id',context.userId).maybeSingle(),context.supabase.from('user_roles').select('role').eq('user_id',context.userId)]);
 if(profile.error || roles.error) throw new Error('Account could not load');
 const active=await context.supabase.rpc('account_active',{_user_id:context.userId});
 const permissions=await Promise.all(modules.map(async m=>{const [read,write]=await Promise.all([context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:m,_write:false}),context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:m,_write:true})]);return {module:m,read:read.data===true,write:write.data===true};}));
 return {id:context.userId,profile:profile.data,roles:roles.data.map(r=>r.role),suspended:active.data!==true,allowed:permissions.filter(p=>p.read).map(p=>p.module),writable:permissions.filter(p=>p.write).map(p=>p.module)};
});
export const listAdmin = createServerFn({method:'GET'}).middleware([requireSupabaseAuth])
.inputValidator((v)=>z.object({module:z.enum(modules),page:z.number().int().min(0).max(5000),q:z.string().max(120).default('')}).parse(v))
.handler(async ({context,data})=>{
 const access=await context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:data.module,_write:false});
 if(access.error || !access.data) throw new Error('Access denied');
 // Fixed table allowlist; never take column names or SQL from the caller.
 const {config}=await import('./admin-config');
 const c=config[data.module];
 let query=context.supabase.from(data.module).select('*',{count:'exact'}).order(data.module==='site_stats'?'sort_order':data.module==='account_controls'?'updated_at':'created_at',{ascending:data.module==='site_stats'});
 if(data.q && !['user_roles'].includes(data.module)) query=query.ilike(c.search,`%${data.q.replace(/[%_]/g,'')}%`);
 const result=await query.range(data.page*20,data.page*20+19);
 if(result.error) throw new Error('Records could not load');
 return {rowsJson:JSON.stringify(result.data),count:result.count??0};
});
export const saveAdmin = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
.inputValidator(v=>z.object({module:z.enum(modules),id:z.string().uuid().optional(),valuesJson:z.string().max(50000)}).parse(v))
.handler(async ({context,data})=>{
 const db=context.supabase;
 const access=await db.rpc('can_access_module',{_user_id:context.userId,_module:data.module,_write:true});
 if(access.error || !access.data) throw new Error('Access denied');
 let error;
 switch(data.module){
 case 'products':{const v=schemas.products.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('products').update(v).eq('id',data.id):await db.from('products').insert(v));break;}
 case 'product_categories':{const v=schemas.product_categories.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('product_categories').update(v).eq('id',data.id):await db.from('product_categories').insert(v));break;}
 case 'product_prices':{const v=schemas.product_prices.parse(JSON.parse(data.valuesJson));({error}=await db.from('product_prices').insert({...v,created_by:context.userId}));break;}
 case 'distributors':{const v=schemas.distributors.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('distributors').update(v).eq('id',data.id):await db.from('distributors').insert(v));break;}
 case 'site_stats':{const v=schemas.site_stats.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('site_stats').update(v).eq('id',data.id):await db.from('site_stats').insert(v));break;}
 case 'website_pages':{const v=schemas.website_pages.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('website_pages').update(v).eq('id',data.id):await db.from('website_pages').insert(v));break;}
 case 'financial_reports':{const v=schemas.financial_reports.parse(JSON.parse(data.valuesJson));if(data.id){({error}=await db.from('financial_reports').update(v).eq('id',data.id));}else{({error}=await db.from('financial_reports').insert(v));}break;}
 case 'staff_permissions':{const v=schemas.staff_permissions.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('staff_permissions').update(v).eq('id',data.id):await db.from('staff_permissions').insert(v));break;}
 case 'account_controls':{const v=schemas.account_controls.parse(JSON.parse(data.valuesJson));({error}=await db.from('account_controls').upsert({...v,updated_at:new Date().toISOString()},{onConflict:'user_id'}));break;}
 case 'media_assets':{if(!data.id)throw new Error('Upload a file first');const v=schemas.media_assets.parse(JSON.parse(data.valuesJson));({error}=await db.from('media_assets').update(v).eq('id',data.id));break;}
 case 'enquiries':{if(!data.id)throw new Error('Enquiries cannot be created here');const v=schemas.enquiries.parse(JSON.parse(data.valuesJson));({error}=await db.from('enquiries').update(v).eq('id',data.id));break;}
 case 'dealer_applications':{if(!data.id)throw new Error('Applications must be submitted through the dealer portal');const v=schemas.dealer_applications.parse(JSON.parse(data.valuesJson));({error}=await db.from('dealer_applications').update(v).eq('id',data.id));break;}
 case 'announcements':{const v=schemas.announcements.parse(JSON.parse(data.valuesJson));({error}=data.id?await db.from('announcements').update(v).eq('id',data.id):await db.from('announcements').insert({...v,created_by:context.userId}));break;}
 case 'user_roles':{const v=schemas.user_roles.parse(JSON.parse(data.valuesJson));({error}=await db.from('user_roles').insert(v));break;}
 default:throw new Error('Read-only records');
 }
 if(error) throw new Error('Could not save. Check unique codes and required values.');
 return {saved:true};
});
export const removeAdmin = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
.inputValidator(v=>z.object({module:z.enum(modules),id:z.string().uuid()}).parse(v))
.handler(async ({context,data})=>{
 const access=await context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:data.module,_write:true});
 if(access.error || !access.data)throw new Error('Access denied');
 if(['product_prices','enquiries','profiles','audit_logs','financial_reports','account_controls','media_assets','dealer_applications','customers','announcements'].includes(data.module))throw new Error('Permanent records cannot be deleted');
 const result=data.module==='products'?await context.supabase.from('products').update({deleted_at:new Date().toISOString(),is_published:false}).eq('id',data.id):await context.supabase.from(data.module).delete().eq('id',data.id).select('id');
 if(result.error)throw new Error('Record could not be removed');
 return {saved:true};
});
export const updateProfile = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
.inputValidator(v=>z.object({full_name:z.string().trim().min(2).max(120),phone:z.string().trim().max(20)}).parse(v))
.handler(async ({context,data})=>{
 const active=await context.supabase.rpc('account_active',{_user_id:context.userId});if(!active.data)throw new Error('Account suspended');
 const {error}=await context.supabase.from('profiles').upsert({id:context.userId,...data});
 if(error)throw new Error('Profile could not be saved');
 return {saved:true};
});

export const getOverview=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const access=await context.supabase.rpc('account_active',{_user_id:context.userId});if(!access.data)throw new Error('Account suspended');
 const allowed=await Promise.all(['products','distributors','enquiries','financial_reports'].map(async m=>{const a=await context.supabase.rpc('can_access_module',{_user_id:context.userId,_module:m,_write:false});return a.data===true;}));
 const counts=await Promise.all(['products','distributors','enquiries','financial_reports'].map(async(m,i)=>{if(!allowed[i])return null;const r=await context.supabase.from(m as 'products').select('id',{count:'exact',head:true});if(r.error)throw new Error('Overview unavailable');return r.count??0;}));
 const recent=allowed[2]?await context.supabase.from('enquiries').select('id,full_name,enquiry_type,status,created_at').order('created_at',{ascending:false}).limit(6):{data:[]};
 const categories=allowed[0]?await context.supabase.from('product_categories').select('name,products(count)').eq('is_published',true).order('sort_order').limit(12):{data:[]};
 const review=allowed[3]?await context.supabase.from('financial_reports').select('status',{count:'exact',head:true}).eq('status','draft'):{count:null};
 return {counts,recent:recent.data??[],categories:categories.data??[],drafts:review.count};
});
