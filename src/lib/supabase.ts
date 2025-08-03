import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log('Supabase Config:', {
  url: supabaseUrl ? 'Set' : 'Missing',
  key: supabaseAnonKey ? 'Set' : 'Missing'
});

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables:', {
    VITE_SUPABASE_URL: supabaseUrl,
    VITE_SUPABASE_ANON_KEY: supabaseAnonKey ? '[REDACTED]' : 'Missing'
  });
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Database types (generated from schema)
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          role: 'tenant' | 'owner' | 'admin' | 'vendor';
          property_id: string | null;
          unit_number: string | null;
          phone: string | null;
          permissions: any[] | null;
          verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          role?: 'tenant' | 'owner' | 'admin' | 'vendor';
          property_id?: string | null;
          unit_number?: string | null;
          phone?: string | null;
          permissions?: any[] | null;
          verified?: boolean;
        };
        Update: {
          name?: string;
          role?: 'tenant' | 'owner' | 'admin' | 'vendor';
          property_id?: string | null;
          unit_number?: string | null;
          phone?: string | null;
          permissions?: any[] | null;
          verified?: boolean;
        };
      };
      properties: {
        Row: {
          id: string;
          name: string;
          address: string;
          owner_id: string;
          total_units: number;
          occupied_units: number;
          monthly_revenue: number;
          monthly_expenses: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          name: string;
          address: string;
          owner_id: string;
          total_units?: number;
          occupied_units?: number;
          monthly_revenue?: number;
          monthly_expenses?: number;
        };
        Update: {
          name?: string;
          address?: string;
          total_units?: number;
          occupied_units?: number;
          monthly_revenue?: number;
          monthly_expenses?: number;
        };
      };
      units: {
        Row: {
          id: string;
          property_id: string;
          unit_number: string;
          tenant_id: string | null;
          monthly_rent: number;
          security_deposit: number;
          lease_start: string | null;
          lease_end: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          property_id: string;
          unit_number: string;
          tenant_id?: string | null;
          monthly_rent: number;
          security_deposit?: number;
          lease_start?: string | null;
          lease_end?: string | null;
          status?: string;
        };
        Update: {
          tenant_id?: string | null;
          monthly_rent?: number;
          security_deposit?: number;
          lease_start?: string | null;
          lease_end?: string | null;
          status?: string;
        };
      };
      maintenance_requests: {
        Row: {
          id: string;
          property_id: string;
          unit_id: string | null;
          tenant_id: string;
          assigned_vendor_id: string | null;
          title: string;
          description: string | null;
          category: string;
          priority: 'low' | 'medium' | 'high' | 'emergency';
          status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
          estimated_cost: number | null;
          actual_cost: number | null;
          scheduled_date: string | null;
          completed_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          property_id: string;
          unit_id?: string | null;
          tenant_id: string;
          assigned_vendor_id?: string | null;
          title: string;
          description?: string | null;
          category: string;
          priority?: 'low' | 'medium' | 'high' | 'emergency';
          status?: 'pending' | 'in_progress' | 'completed' | 'cancelled';
          estimated_cost?: number | null;
          actual_cost?: number | null;
          scheduled_date?: string | null;
        };
        Update: {
          assigned_vendor_id?: string | null;
          title?: string;
          description?: string | null;
          category?: string;
          priority?: 'low' | 'medium' | 'high' | 'emergency';
          status?: 'pending' | 'in_progress' | 'completed' | 'cancelled';
          estimated_cost?: number | null;
          actual_cost?: number | null;
          scheduled_date?: string | null;
          completed_date?: string | null;
        };
      };
      payments: {
        Row: {
          id: string;
          tenant_id: string;
          property_id: string;
          unit_id: string | null;
          amount: number;
          payment_type: string;
          status: 'pending' | 'paid' | 'overdue' | 'failed';
          due_date: string;
          paid_date: string | null;
          payment_method: string | null;
          transaction_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          tenant_id: string;
          property_id: string;
          unit_id?: string | null;
          amount: number;
          payment_type?: string;
          status?: 'pending' | 'paid' | 'overdue' | 'failed';
          due_date: string;
          paid_date?: string | null;
          payment_method?: string | null;
          transaction_id?: string | null;
        };
        Update: {
          amount?: number;
          status?: 'pending' | 'paid' | 'overdue' | 'failed';
          paid_date?: string | null;
          payment_method?: string | null;
          transaction_id?: string | null;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: string;
          read: boolean;
          created_at: string;
        };
        Insert: {
          user_id: string;
          title: string;
          message: string;
          type?: string;
          read?: boolean;
        };
        Update: {
          read?: boolean;
        };
      };
      invite_codes: {
        Row: {
          id: string;
          code: string;
          role: 'tenant' | 'owner' | 'admin' | 'vendor';
          property_id: string | null;
          unit_number: string | null;
          created_by: string;
          used_by: string | null;
          expires_at: string;
          created_at: string;
          used_at: string | null;
        };
        Insert: {
          code: string;
          role: 'tenant' | 'owner' | 'admin' | 'vendor';
          property_id?: string | null;
          unit_number?: string | null;
          created_by: string;
          expires_at: string;
        };
        Update: {
          used_by?: string | null;
          used_at?: string | null;
        };
      };
      roles: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          is_system_role: boolean;
          is_active: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          name: string;
          description?: string | null;
          is_system_role?: boolean;
          is_active?: boolean;
          created_by?: string | null;
        };
        Update: {
          name?: string;
          description?: string | null;
          is_active?: boolean;
        };
      };
      permissions: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          resource: string;
          action: string;
          scope: string;
          created_at: string;
        };
        Insert: {
          name: string;
          description?: string | null;
          resource: string;
          action: string;
          scope?: string;
        };
        Update: {
          name?: string;
          description?: string | null;
          resource?: string;
          action?: string;
          scope?: string;
        };
      };
      role_permissions: {
        Row: {
          id: string;
          role_id: string;
          permission_id: string;
          created_at: string;
        };
        Insert: {
          role_id: string;
          permission_id: string;
        };
        Update: {
          role_id?: string;
          permission_id?: string;
        };
      };
      user_role_assignments: {
        Row: {
          id: string;
          user_id: string;
          role_id: string;
          assigned_by: string | null;
          assigned_at: string;
          expires_at: string | null;
          is_active: boolean;
        };
        Insert: {
          user_id: string;
          role_id: string;
          assigned_by?: string | null;
          expires_at?: string | null;
          is_active?: boolean;
        };
        Update: {
          expires_at?: string | null;
          is_active?: boolean;
        };
      };
      role_audit_log: {
        Row: {
          id: string;
          action: string;
          role_id: string | null;
          user_id: string | null;
          performed_by: string | null;
          old_data: any | null;
          new_data: any | null;
          created_at: string;
        };
        Insert: {
          action: string;
          role_id?: string | null;
          user_id?: string | null;
          performed_by?: string | null;
          old_data?: any | null;
          new_data?: any | null;
        };
        Update: {
          // Audit logs are typically immutable
        };
      };
    };
  };
}