import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const categoriesQuery = () =>
  queryOptions({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("product_categories")
        .select("id, slug, name, description, pack_range, is_primary, sort_order")
        .eq("is_published", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const productsQuery = () =>
  queryOptions({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select(
          "id, slug, sku, name, brand, description, pack_sizes, is_featured, availability, viscosity_grade, api_classification, image_url, category:product_categories(slug, name)",
        )
        .eq("is_published", true).is("deleted_at", null)
        .order("name");
      if (error) throw error;
      return data;
    },
  });

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*, category:product_categories(id, slug, name, pack_range)")
        .eq("slug", slug).eq("is_published", true).is("deleted_at", null)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const distributorsQuery = () =>
  queryOptions({
    queryKey: ["distributors"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("distributors")
        .select("id, name, city, region, address, phone, latitude, longitude")
        .eq("status", "active")
        .order("city");
      if (error) throw error;
      return data;
    },
  });

export const statsQuery = () =>
  queryOptions({
    queryKey: ["site_stats"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_stats")
        .select("key, label, value, suffix")
        .eq("is_published", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const milestonesQuery = () =>
  queryOptions({
    queryKey: ["milestones"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("corporate_milestones")
        .select("id, title, milestone_date, description")
        .eq("is_published", true)
        .order("milestone_date");
      if (error) throw error;
      return data;
    },
  });

export const websiteQuery = () => queryOptions({queryKey:['website-content'],queryFn:async()=>{const {data,error}=await supabase.from('website_pages').select('slug,title,body,hero_image_url,meta_description,page_type').eq('is_published',true);if(error)throw error;return data;}});
export const publicFinancialQuery=()=>queryOptions({queryKey:['approved-financials'],queryFn:async()=>{const {data,error}=await supabase.from('financial_reports').select('id,title,segment,fiscal_year,amount,metric,notes,approved_at').eq('status','approved').eq('is_published',true).order('created_at');if(error)throw error;return data;}});

export const presentationQuery = () => queryOptions({
 queryKey:['final-presentation'], queryFn:async()=>{
  const {data,error}=await supabase.from('presentation_releases').select('title,approved_on,payload').eq('slug','final-2027').eq('is_published',true).single();
  if(error)throw error;
  const {presentationSchema}=await import('./presentation');
  return {...data,payload:presentationSchema.parse(data.payload)};
 }
});
