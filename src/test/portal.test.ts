import { describe,it,expect } from 'vitest';
import { customerSchema,dealerApplicationSchema,portalEnquirySchema,notificationPreferenceSchema } from '@/lib/portal';
import {canAccess,schemas} from '@/lib/admin-config';
const customer={full_name:'ENOL Test Customer',mobile:'9800000000',email:'qa@example.test',address:'Test address',province:'Koshi',district:'Jhapa',municipality:'Mechinagar',business_name:'',pan_vat:''};
describe('Portal rules',()=>{
 it('allows customer registration without optional business details',()=>expect(customerSchema.parse(customer).business_name).toBeNull());
 it('requires a requested territory for dealer applications',()=>expect(dealerApplicationSchema.safeParse({business_name:'Test business',contact_person:'Test Person',phone:'9800000000',email:'qa@example.test',address:'Test',province:'Koshi',district:'Jhapa',city:'Dhulabari',registration_number:'',pan_vat:'',territory:''}).success).toBe(false));
 it('allows general enquiries without a product',()=>expect(portalEnquirySchema.parse({enquiry_type:'contact',product_id:'',message:'Please contact me'}).product_id).toBeNull());
 it('rejects invalid enquiry product identifiers',()=>expect(portalEnquirySchema.safeParse({enquiry_type:'contact',product_id:'not-a-product',message:'Please contact me'}).success).toBe(false));
 it('accepts disabled update preferences',()=>expect(notificationPreferenceSchema.parse({enquiry_updates:false,dealer_updates:false,announcements:false}).announcements).toBe(false));
 it('dealers cannot approve their own applications',()=>expect(canAccess(['dealer'],'dealer_applications')).toBe(false));
 it('sales managers can review dealer applications',()=>expect(canAccess(['sales_manager'],'dealer_applications')).toBe(true));
 it('customers cannot publish announcements',()=>expect(canAccess(['customer'],'announcements')).toBe(false));
 it('restricts announcement audiences',()=>expect(schemas.announcements.safeParse({title:'Test announcement',body:'Test message',audience:'public',is_published:true}).success).toBe(false));
});
