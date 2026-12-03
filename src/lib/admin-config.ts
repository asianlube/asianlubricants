import { z } from 'zod';
export const roles = ['super_admin','admin','sales_manager','warehouse_manager','finance_manager','production_manager','marketing_manager','dealer','customer','institutional','investor'] as const;
export type Role = typeof roles[number];
export const modules = ['products','product_categories','product_prices','distributors','site_stats','enquiries','website_pages','profiles','user_roles','audit_logs','financial_reports','staff_permissions','account_controls','media_assets'] as const;
export type Module = typeof modules[number];
export type Field = { key: string; label: string; kind?: 'text' | 'textarea' | 'number' | 'checkbox' | 'array' | 'select' | 'datetime-local'; required?: boolean; options?: string[] };
export type ModuleConfig = { label: string; search: string; columns: string[]; fields: Field[]; readOnly?: boolean; noCreate?: boolean; noDelete?: boolean };
const f = (key: string, label: string, kind: Field['kind'] = 'text', required = false): Field => ({key,label,kind,required});
export const config: Record<Module,ModuleConfig> = {
 products: {label:'Products',search:'name',columns:['name','sku','is_published','availability'],fields:[f('name','Product name','text',true),f('sku','SKU','text',true),f('slug','URL slug','text',true),f('category_id','Category','select',true),f('description','Description','textarea'),f('pack_sizes','Pack sizes (comma-separated)','array'),f('image_url','Product image URL'),f('gallery','Gallery image URLs (comma-separated)','array'),f('viscosity_grade','Verified viscosity grade'),f('api_classification','Verified API classification'),f('jaso_classification','Verified JASO classification'),f('standards','Verified standards'),f('availability','Availability'),f('is_featured','Featured','checkbox'),f('is_published','Publish','checkbox')]},
 product_categories:{label:'Categories',search:'name',columns:['name','slug','pack_range','is_published'],fields:[f('name','Category name','text',true),f('slug','URL slug','text',true),f('description','Description','textarea'),f('pack_range','Pack range'),f('sort_order','Display order','number'),f('is_primary','Primary family','checkbox'),f('is_published','Publish','checkbox')]},
 product_prices:{label:'Price versions',search:'pack_size',columns:['product_id','pack_size','dealer_price','effective_from'],noDelete:true,fields:[f('product_id','Product','select',true),f('pack_size','Pack size','text',true),f('dealer_price','Dealer price (NPR)','number'),f('wholesale_price','Wholesale price (NPR)','number'),f('retail_price','Suggested retail price (NPR)','number'),f('vat_rate','VAT (%)','number',true),f('effective_from','Effective from','datetime-local',true)]},
 distributors:{label:'Distributors',search:'name',columns:['name','city','region','status'],fields:[f('name','Business name','text',true),f('city','City','text',true),f('region','Province / region'),f('address','Address'),f('phone','Phone'),f('email','Email'),f('latitude','Latitude','number',true),f('longitude','Longitude','number',true),{key:'status',label:'Status',kind:'select',options:['active','inactive']}]},
 site_stats:{label:'Website statistics',search:'label',columns:['label','value','suffix','is_published'],fields:[f('key','Statistic key','text',true),f('label','Label','text',true),f('value','Display value','text',true),f('suffix','Suffix'),f('sort_order','Display order','number'),f('is_published','Publish','checkbox')]},
 enquiries:{label:'Enquiries',search:'full_name',columns:['full_name','enquiry_type','phone','status'],noCreate:true,noDelete:true,fields:[{key:'status',label:'Follow-up status',kind:'select',options:['new','contacted','quoted','converted','closed']}]},
 website_pages:{label:'Website content',search:'title',columns:['title','slug','is_published','updated_at'],fields:[f('slug','Section URL slug','text',true),f('title','Title','text',true),f('body','Content','textarea',true),f('hero_image_url','Cover image URL'),f('meta_description','Search description','textarea'),{key:'page_type',label:'Content type',kind:'select',options:['section','page']},f('is_published','Publish','checkbox')]},
 profiles:{label:'People',search:'full_name',columns:['full_name','email','phone','created_at'],fields:[],readOnly:true},
 user_roles:{label:'Access roles',search:'role',columns:['user_id','role','created_at'],fields:[f('user_id','Person','select',true),{key:'role',label:'Role',kind:'select',options:[...roles],required:true}]},
 financial_reports:{label:'Financial review',search:'title',columns:['title','segment','fiscal_year','amount','status','is_published'],noDelete:true,fields:[f('title','Record title','text',true),f('segment','Segment','text',true),f('fiscal_year','Fiscal year'),f('amount','Amount (NPR)','number'),f('metric','Metric'),f('source_page','Deck page','number'),f('notes','Source notes / discrepancies','textarea'),{key:'status',label:'Approval status',kind:'select',options:['draft','approved']},f('is_published','Publish approved information','checkbox')]},
 staff_permissions:{label:'Staff permissions',search:'module',columns:['role','module','can_read','can_write'],fields:[{key:'role',label:'Staff role',kind:'select',options:roles.filter(r=>!['super_admin','dealer','customer','institutional','investor'].includes(r))},{key:'module',label:'Section',kind:'select',options:['products','product_categories','product_prices','distributors','site_stats','enquiries','website_pages','financial_reports','media_assets']},f('can_read','Read access','checkbox'),f('can_write','Edit access','checkbox')]},
 account_controls:{label:'Account status',search:'reason',columns:['user_id','suspended','reason','updated_at'],noDelete:true,fields:[f('user_id','Person','select',true),f('suspended','Suspend account','checkbox'),f('reason','Reason','textarea')]},
 media_assets:{label:'Media & documents',search:'title',columns:['title','mime_type','size_bytes','is_published'],noCreate:true,noDelete:true,fields:[f('title','Title','text',true),f('is_published','Publish image','checkbox')]},
 audit_logs:{label:'Audit history',search:'table_name',columns:['table_name','action','actor_id','created_at'],fields:[],readOnly:true},
};
export function canAccess(roleList: string[], module: Module): boolean {
 if (roleList.includes('super_admin')) return true;
 if (['profiles','user_roles','audit_logs','staff_permissions','account_controls','financial_reports'].includes(module)) return false;
 if (roleList.includes('admin')) return true;
 if (module === 'enquiries') return roleList.some(r=>['sales_manager','marketing_manager'].includes(r));
 return roleList.includes('marketing_manager') && ['products','product_categories','distributors','site_stats','website_pages','media_assets'].includes(module);
}
const text = z.string().trim().max(2000);
const nullable = text.nullable().default(null);
const imageUrl = z.string().max(1000).refine(v=>v==='' || v.startsWith('/__l5e/assets-v1/') || /^\/api\/public\/media\/[a-f0-9-]{36}$/.test(v) || /^https:\/\//.test(v),'Use a secure image URL');
const url = imageUrl.nullable().default(null);
const arr = z.array(z.string().max(1000)).max(30);
const money = z.coerce.number().min(0).max(999999999).nullable().default(null);
export const schemas = {
 products:z.object({name:text.min(2),sku:text.min(1),slug:z.string().regex(/^[a-z0-9-]+$/),category_id:z.string().uuid(),description:nullable,pack_sizes:arr,image_url:url,gallery:z.array(imageUrl).max(10),viscosity_grade:nullable,api_classification:nullable,jaso_classification:nullable,standards:nullable,availability:text.default('available'),is_featured:z.boolean(),is_published:z.boolean()}),
 product_categories:z.object({name:text.min(2),slug:z.string().regex(/^[a-z0-9-]+$/),description:nullable,pack_range:nullable,sort_order:z.coerce.number().int().min(0),is_primary:z.boolean(),is_published:z.boolean()}),
 product_prices:z.object({product_id:z.string().uuid(),pack_size:text.min(1),dealer_price:money,wholesale_price:money,retail_price:money,vat_rate:z.coerce.number().min(0).max(100),effective_from:z.string().datetime({offset:true})}),
 distributors:z.object({name:text.min(2),city:text.min(2),region:nullable,address:nullable,phone:nullable,email:z.union([z.literal(''),z.string().email()]).nullable().default(null),latitude:z.coerce.number().min(-90).max(90),longitude:z.coerce.number().min(-180).max(180),status:z.enum(['active','inactive'])}),
 site_stats:z.object({key:text.min(1),label:text.min(2),value:text.min(1),suffix:nullable,sort_order:z.coerce.number().int().min(0),is_published:z.boolean()}),
 enquiries:z.object({status:z.enum(['new','contacted','quoted','converted','closed'])}),
 website_pages:z.object({slug:z.string().regex(/^[a-z0-9-]+$/),title:text.min(2),body:z.string().max(20000),hero_image_url:url,meta_description:nullable,page_type:z.enum(['section','page']).default('section'),is_published:z.boolean()}),
 financial_reports:z.object({title:text.min(2),segment:text.min(2),fiscal_year:nullable,amount:money,metric:nullable,source_page:z.coerce.number().int().min(1).max(1000).nullable().default(null),notes:z.string().max(20000).nullable().default(null),status:z.enum(['draft','approved']),is_published:z.boolean()}).refine(v=>!v.is_published||v.status==='approved','Approval required before publication'),
 staff_permissions:z.object({role:z.enum(roles).refine(r=>!['super_admin','dealer','customer','institutional','investor'].includes(r)),module:z.enum(['products','product_categories','product_prices','distributors','site_stats','enquiries','website_pages','financial_reports','media_assets']),can_read:z.boolean(),can_write:z.boolean()}).refine(v=>!v.can_write||v.can_read,'Edit requires read access'),
 account_controls:z.object({user_id:z.string().uuid(),suspended:z.boolean(),reason:nullable}),
 media_assets:z.object({title:text.min(2),is_published:z.boolean()}),
 user_roles:z.object({user_id:z.string().uuid(),role:z.enum(roles)}),
};
