export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      account_controls: {
        Row: {
          id: string
          reason: string | null
          suspended: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          reason?: string | null
          suspended?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          reason?: string | null
          suspended?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_controls_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_bootstrap: {
        Row: {
          consumed_at: string | null
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          email: string
          id?: string
        }
        Update: {
          consumed_at?: string | null
          email?: string
          id?: string
        }
        Relationships: []
      }
      announcements: {
        Row: {
          audience: string
          body: string
          created_at: string
          created_by: string | null
          id: string
          is_published: boolean
          published_at: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_published?: boolean
          published_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_published?: boolean
          published_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      corporate_milestones: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          milestone_date: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          milestone_date: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          milestone_date?: string
          title?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          address: string
          business_name: string | null
          created_at: string
          district: string
          email: string
          full_name: string
          id: string
          mobile: string
          municipality: string
          pan_vat: string | null
          province: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          business_name?: string | null
          created_at?: string
          district: string
          email: string
          full_name: string
          id?: string
          mobile: string
          municipality: string
          pan_vat?: string | null
          province: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          business_name?: string | null
          created_at?: string
          district?: string
          email?: string
          full_name?: string
          id?: string
          mobile?: string
          municipality?: string
          pan_vat?: string | null
          province?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_applications: {
        Row: {
          address: string
          business_name: string
          city: string
          contact_person: string
          created_at: string
          district: string
          email: string
          id: string
          pan_vat: string | null
          phone: string
          province: string
          registration_number: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          territory: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          business_name: string
          city: string
          contact_person: string
          created_at?: string
          district: string
          email: string
          id?: string
          pan_vat?: string | null
          phone: string
          province: string
          registration_number?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          territory: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          business_name?: string
          city?: string
          contact_person?: string
          created_at?: string
          district?: string
          email?: string
          id?: string
          pan_vat?: string | null
          phone?: string
          province?: string
          registration_number?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          territory?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dealer_applications_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dealers: {
        Row: {
          address: string
          application_id: string | null
          approved_at: string
          approved_by: string | null
          business_name: string
          city: string
          contact_person: string
          created_at: string
          district: string
          email: string
          id: string
          pan_vat: string | null
          phone: string
          province: string
          registration_number: string | null
          status: string
          territory: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          application_id?: string | null
          approved_at?: string
          approved_by?: string | null
          business_name: string
          city: string
          contact_person: string
          created_at?: string
          district: string
          email: string
          id?: string
          pan_vat?: string | null
          phone: string
          province: string
          registration_number?: string | null
          status?: string
          territory: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          application_id?: string | null
          approved_at?: string
          approved_by?: string | null
          business_name?: string
          city?: string
          contact_person?: string
          created_at?: string
          district?: string
          email?: string
          id?: string
          pan_vat?: string | null
          phone?: string
          province?: string
          registration_number?: string | null
          status?: string
          territory?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dealers_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: true
            referencedRelation: "dealer_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealers_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      distributors: {
        Row: {
          address: string | null
          city: string
          created_at: string
          email: string | null
          id: string
          is_hub: boolean
          latitude: number
          longitude: number
          name: string
          phone: string | null
          region: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city: string
          created_at?: string
          email?: string | null
          id?: string
          is_hub?: boolean
          latitude: number
          longitude: number
          name: string
          phone?: string | null
          region?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string
          created_at?: string
          email?: string | null
          id?: string
          is_hub?: boolean
          latitude?: number
          longitude?: number
          name?: string
          phone?: string | null
          region?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          company: string | null
          created_at: string
          district: string | null
          email: string | null
          enquiry_type: string
          full_name: string
          id: string
          message: string | null
          phone: string
          product_id: string | null
          segment: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          district?: string | null
          email?: string | null
          enquiry_type?: string
          full_name: string
          id?: string
          message?: string | null
          phone: string
          product_id?: string | null
          segment?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          district?: string | null
          email?: string | null
          enquiry_type?: string
          full_name?: string
          id?: string
          message?: string | null
          phone?: string
          product_id?: string | null
          segment?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "enquiries_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enquiries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_reports: {
        Row: {
          amount: number | null
          approved_at: string | null
          approved_by: string | null
          created_at: string
          fiscal_year: string | null
          id: string
          is_published: boolean
          metric: string | null
          notes: string | null
          segment: string
          source_page: number | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          fiscal_year?: string | null
          id?: string
          is_published?: boolean
          metric?: string | null
          notes?: string | null
          segment: string
          source_page?: number | null
          status?: string
          title: string
        }
        Update: {
          amount?: number | null
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          fiscal_year?: string | null
          id?: string
          is_published?: boolean
          metric?: string | null
          notes?: string | null
          segment?: string
          source_page?: number | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      media_assets: {
        Row: {
          created_at: string
          created_by: string
          file_path: string
          id: string
          is_published: boolean
          mime_type: string
          size_bytes: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          file_path: string
          id?: string
          is_published?: boolean
          mime_type: string
          size_bytes: number
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          file_path?: string
          id?: string
          is_published?: boolean
          mime_type?: string
          size_bytes?: number
          title?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          announcements: boolean
          created_at: string
          dealer_updates: boolean
          enquiry_updates: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          announcements?: boolean
          created_at?: string
          dealer_updates?: boolean
          enquiry_updates?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          announcements?: boolean
          created_at?: string
          dealer_updates?: boolean
          enquiry_updates?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          announcement_id: string | null
          body: string
          created_at: string
          id: string
          kind: string
          link: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          announcement_id?: string | null
          body: string
          created_at?: string
          id?: string
          kind: string
          link?: string | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          announcement_id?: string | null
          body?: string
          created_at?: string
          id?: string
          kind?: string
          link?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_announcement_id_fkey"
            columns: ["announcement_id"]
            isOneToOne: false
            referencedRelation: "announcements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      presentation_releases: {
        Row: {
          approval_basis: string
          approved_on: string
          created_at: string
          id: string
          is_published: boolean
          payload: NonNullable<Json>
          slug: string
          source_filename: string
          title: string
        }
        ComputedFields: never
        Insert: {
          approval_basis: string
          approved_on: string
          created_at?: string
          id?: string
          is_published?: boolean
          payload: NonNullable<Json>
          slug: string
          source_filename: string
          title: string
        }
        Update: {
          approval_basis?: string
          approved_on?: string
          created_at?: string
          id?: string
          is_published?: boolean
          payload?: NonNullable<Json>
          slug?: string
          source_filename?: string
          title?: string
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_primary: boolean
          is_published: boolean
          name: string
          pack_range: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_primary?: boolean
          is_published?: boolean
          name: string
          pack_range?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_primary?: boolean
          is_published?: boolean
          name?: string
          pack_range?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      product_prices: {
        Row: {
          created_at: string
          created_by: string | null
          currency: string
          dealer_price: number | null
          effective_from: string
          id: string
          pack_size: string
          product_id: string
          retail_price: number | null
          vat_rate: number
          wholesale_price: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency?: string
          dealer_price?: number | null
          effective_from?: string
          id?: string
          pack_size: string
          product_id: string
          retail_price?: number | null
          vat_rate?: number
          wholesale_price?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency?: string
          dealer_price?: number | null
          effective_from?: string
          id?: string
          pack_size?: string
          product_id?: string
          retail_price?: number | null
          vat_rate?: number
          wholesale_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          api_classification: string | null
          availability: string
          brand: string
          category_id: string
          created_at: string
          deleted_at: string | null
          description: string | null
          gallery: string[]
          id: string
          image_url: string | null
          is_featured: boolean
          is_published: boolean
          jaso_classification: string | null
          name: string
          pack_sizes: string[]
          sku: string
          slug: string
          standards: string | null
          updated_at: string
          viscosity_grade: string | null
        }
        ComputedFields: never
        Insert: {
          api_classification?: string | null
          availability?: string
          brand?: string
          category_id: string
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          gallery?: string[]
          id?: string
          image_url?: string | null
          is_featured?: boolean
          is_published?: boolean
          jaso_classification?: string | null
          name: string
          pack_sizes?: string[]
          sku: string
          slug: string
          standards?: string | null
          updated_at?: string
          viscosity_grade?: string | null
        }
        Update: {
          api_classification?: string | null
          availability?: string
          brand?: string
          category_id?: string
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          gallery?: string[]
          id?: string
          image_url?: string | null
          is_featured?: boolean
          is_published?: boolean
          jaso_classification?: string | null
          name?: string
          pack_sizes?: string[]
          sku?: string
          slug?: string
          standards?: string | null
          updated_at?: string
          viscosity_grade?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_stats: {
        Row: {
          id: string
          is_published: boolean
          key: string
          label: string
          sort_order: number
          suffix: string | null
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_published?: boolean
          key: string
          label: string
          sort_order?: number
          suffix?: string | null
          updated_at?: string
          value: string
        }
        Update: {
          id?: string
          is_published?: boolean
          key?: string
          label?: string
          sort_order?: number
          suffix?: string | null
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      staff_permissions: {
        Row: {
          can_read: boolean
          can_write: boolean
          created_at: string
          id: string
          module: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          can_read?: boolean
          can_write?: boolean
          created_at?: string
          id?: string
          module: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          can_read?: boolean
          can_write?: boolean
          created_at?: string
          id?: string
          module?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      website_pages: {
        Row: {
          body: string
          created_at: string
          hero_image_url: string | null
          id: string
          is_published: boolean
          meta_description: string | null
          page_type: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          hero_image_url?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          page_type?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          hero_image_url?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          page_type?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      account_active: { Args: { _user_id: string }; Returns: boolean }
      activate_approved_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      admin_exists: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_access_module: {
        Args: { _module: string; _user_id: string; _write?: boolean }
        Returns: boolean
      }
      can_manage_content: { Args: { _user_id: string }; Returns: boolean }
      claim_first_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      mark_notifications_read: { Args: { _id?: string }; Returns: number }
      register_customer: {
        Args: {
          _address: string
          _business_name: string
          _district: string
          _email: string
          _full_name: string
          _mobile: string
          _municipality: string
          _pan_vat: string
          _province: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "admin"
        | "sales_manager"
        | "warehouse_manager"
        | "finance_manager"
        | "production_manager"
        | "marketing_manager"
        | "dealer"
        | "customer"
        | "institutional"
        | "investor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "super_admin",
        "admin",
        "sales_manager",
        "warehouse_manager",
        "finance_manager",
        "production_manager",
        "marketing_manager",
        "dealer",
        "customer",
        "institutional",
        "investor",
      ],
    },
  },
} as const
