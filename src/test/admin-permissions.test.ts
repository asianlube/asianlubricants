import { describe,it,expect } from 'vitest';
import {canAccess,schemas} from '@/lib/admin-config';
describe('Company access controls',()=>{
 it('dealers cannot manage central prices',()=>expect(canAccess(['dealer'],'product_prices')).toBe(false));
 it('customers cannot access dealer pricing',()=>expect(canAccess(['customer'],'product_prices')).toBe(false));
 it('only super admins can manage roles',()=>{expect(canAccess(['admin'],'user_roles')).toBe(false);expect(canAccess(['super_admin'],'user_roles')).toBe(true)});
 it('only super admins can view the full staff permission list',()=>{
  for(const role of ['admin','sales_manager','warehouse_manager','finance_manager','production_manager','marketing_manager','dealer','customer','institutional','investor'] as const) {
   expect(canAccess([role],'staff_permissions')).toBe(false);
  }
  expect(canAccess(['super_admin'],'staff_permissions')).toBe(true);
 });
 it('marketing cannot access audit records',()=>expect(canAccess(['marketing_manager'],'audit_logs')).toBe(false));
 it('sales staff can follow up enquiries but cannot change products',()=>{expect(canAccess(['sales_manager'],'enquiries')).toBe(true);expect(canAccess(['sales_manager'],'products')).toBe(false)});
 it('rejects negative prices',()=>expect(schemas.product_prices.safeParse({product_id:'e7a4cb36-ab74-4324-840b-24fd3d2a33b9',pack_size:'1L',dealer_price:-1,vat_rate:13,effective_from:'2026-12-01T00:00:00Z'}).success).toBe(false));
 it('does not publish draft financial reports',()=>expect(schemas.financial_reports.safeParse({title:'Revenue',segment:'History',status:'draft',is_published:true}).success).toBe(false));
 it('edit permissions require read access',()=>expect(schemas.staff_permissions.safeParse({role:'sales_manager',module:'products',can_read:false,can_write:true}).success).toBe(false));
 it('customers cannot receive staff permission overrides',()=>expect(schemas.staff_permissions.safeParse({role:'customer',module:'products',can_read:true,can_write:true}).success).toBe(false));
 it('finance staff have no financial access without explicit permission',()=>expect(canAccess(['finance_manager'],'financial_reports')).toBe(false));
});
