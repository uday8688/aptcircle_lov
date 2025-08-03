import { supabase } from './supabase';
import { User as SupabaseUser } from '@supabase/supabase-js';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'tenant' | 'owner' | 'admin' | 'vendor';
  unitNumber?: string;
  propertyId?: string;
  verified: boolean;
  createdAt: string;
  permissions: Permission[];
  phone?: string;
}

export interface Permission {
  resource: string;
  actions: ('view' | 'create' | 'edit' | 'delete' | 'approve')[];
  scope?: 'own' | 'property' | 'all';
}

export interface AuthResponse {
  user: User;
  session: any;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  role: 'tenant' | 'owner' | 'admin' | 'vendor';
  unitNumber?: string;
  propertyId?: string;
  inviteCode: string;
  phone?: string;
}

// Default permissions by role
export const DEFAULT_PERMISSIONS: Record<string, Permission[]> = {
  admin: [
    { resource: 'users', actions: ['view', 'create', 'edit', 'delete', 'approve'], scope: 'all' },
    { resource: 'properties', actions: ['view', 'create', 'edit', 'delete'], scope: 'all' },
    { resource: 'units', actions: ['view', 'create', 'edit', 'delete'], scope: 'all' },
    { resource: 'payments', actions: ['view', 'create', 'edit', 'delete', 'approve'], scope: 'all' },
    { resource: 'maintenance', actions: ['view', 'create', 'edit', 'delete', 'approve'], scope: 'all' },
    { resource: 'reports', actions: ['view', 'create'], scope: 'all' },
    { resource: 'settings', actions: ['view', 'edit'], scope: 'all' }
  ],
  owner: [
    { resource: 'properties', actions: ['view', 'edit'], scope: 'own' },
    { resource: 'units', actions: ['view', 'create', 'edit'], scope: 'property' },
    { resource: 'tenants', actions: ['view', 'create', 'edit'], scope: 'property' },
    { resource: 'payments', actions: ['view', 'approve'], scope: 'property' },
    { resource: 'maintenance', actions: ['view', 'approve'], scope: 'property' },
    { resource: 'reports', actions: ['view'], scope: 'property' }
  ],
  tenant: [
    { resource: 'profile', actions: ['view', 'edit'], scope: 'own' },
    { resource: 'payments', actions: ['view', 'create'], scope: 'own' },
    { resource: 'maintenance', actions: ['view', 'create'], scope: 'own' },
    { resource: 'announcements', actions: ['view'], scope: 'property' },
    { resource: 'community', actions: ['view'], scope: 'property' }
  ],
  vendor: [
    { resource: 'maintenance', actions: ['view', 'edit'], scope: 'property' },
    { resource: 'schedule', actions: ['view', 'edit'], scope: 'own' },
    { resource: 'invoices', actions: ['view', 'create'], scope: 'own' },
    { resource: 'profile', actions: ['view', 'edit'], scope: 'own' }
  ]
};

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('No user returned from login');

      // Fetch user profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError) throw profileError;
      if (!profile) throw new Error('User profile not found');

      const user: User = {
        id: authData.user.id,
        email: authData.user.email!,
        name: profile.name,
        role: profile.role,
        unitNumber: profile.unit_number || undefined,
        propertyId: profile.property_id || undefined,
        verified: profile.verified,
        createdAt: profile.created_at,
        permissions: profile.permissions || DEFAULT_PERMISSIONS[profile.role] || [],
        phone: profile.phone || undefined
      };

      return { user, session: authData.session };
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  }

  async signup(data: SignupData): Promise<AuthResponse> {
    try {
      // Validate invite code first
      const { data: inviteData, error: inviteError } = await supabase
        .from('invite_codes')
        .select('*')
        .eq('code', data.inviteCode)
        .eq('role', data.role)
        .gt('expires_at', new Date().toISOString())
        .is('used_at', null)
        .single();

      if (inviteError || !inviteData) {
        throw new Error('Invalid or expired invite code');
      }

      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            name: data.name,
            role: data.role,
            unit_number: data.unitNumber,
            property_id: data.propertyId,
            phone: data.phone
          }
        }
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('Failed to create user');

      // Mark invite code as used
      await supabase
        .from('invite_codes')
        .update({ 
          used_by: authData.user.id, 
          used_at: new Date().toISOString() 
        })
        .eq('id', inviteData.id);

      // The profile will be created automatically by the trigger
      // Wait a moment and then fetch it
      await new Promise(resolve => setTimeout(resolve, 1000));

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError) throw profileError;

      const user: User = {
        id: authData.user.id,
        email: authData.user.email!,
        name: profile.name,
        role: profile.role,
        unitNumber: profile.unit_number || undefined,
        propertyId: profile.property_id || undefined,
        verified: profile.verified,
        createdAt: profile.created_at,
        permissions: profile.permissions || DEFAULT_PERMISSIONS[profile.role] || [],
        phone: profile.phone || undefined
      };

      return { user, session: authData.session };
    } catch (error: any) {
      throw new Error(error.message || 'Signup failed');
    }
  }

  async logout(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return null;

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error || !profile) return null;

      return {
        id: session.user.id,
        email: session.user.email!,
        name: profile.name,
        role: profile.role,
        unitNumber: profile.unit_number || undefined,
        propertyId: profile.property_id || undefined,
        verified: profile.verified,
        createdAt: profile.created_at,
        permissions: profile.permissions || DEFAULT_PERMISSIONS[profile.role] || [],
        phone: profile.phone || undefined
      };
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  async refreshSession(): Promise<boolean> {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      return !error && !!data.session;
    } catch (error) {
      console.error('Error refreshing session:', error);
      return false;
    }
  }

  // Permission checking methods
  hasPermission(resource: string, action: string, user?: User): boolean {
    const currentUser = user;
    if (!currentUser) return false;

    return currentUser.permissions.some(permission => 
      permission.resource === resource && 
      permission.actions.includes(action as any)
    );
  }

  canAccessResource(resource: string, resourceOwnerId?: string, user?: User): boolean {
    const currentUser = user;
    if (!currentUser) return false;

    const permission = currentUser.permissions.find(p => p.resource === resource);
    if (!permission) return false;

    switch (permission.scope) {
      case 'all':
        return true;
      case 'own':
        return !resourceOwnerId || resourceOwnerId === currentUser.id;
      case 'property':
        return !resourceOwnerId || this.isSameProperty(currentUser, resourceOwnerId);
      default:
        return false;
    }
  }

  // Invite system
  async createInvite(inviteData: {
    email: string;
    role: 'tenant' | 'owner' | 'admin' | 'vendor';
    propertyId?: string;
    unitNumber?: string;
    expiresAt: string;
  }): Promise<string> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const inviteCode = this.generateInviteCode();
      
      const { error } = await supabase
        .from('invite_codes')
        .insert({
          code: inviteCode,
          role: inviteData.role,
          property_id: inviteData.propertyId || null,
          unit_number: inviteData.unitNumber || null,
          created_by: user.id,
          expires_at: inviteData.expiresAt
        });

      if (error) throw error;
      
      return inviteCode;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create invite');
    }
  }

  async validateInviteCode(inviteCode: string, role: string): Promise<boolean> {
    try {
      console.log('Validating invite code:', inviteCode, 'for role:', role);
      
      // First check if we can connect to Supabase
      const { data: testConnection, error: connectionError } = await supabase
        .from('invite_codes')
        .select('count')
        .limit(1);
      
      if (connectionError) {
        console.error('Supabase connection error:', connectionError);
        throw new Error('Unable to connect to database. Please check your internet connection.');
      }
      
      const { data, error } = await supabase
        .from('invite_codes')
        .select('*')
        .eq('code', inviteCode)
        .eq('role', role)
        .gt('expires_at', new Date().toISOString())
        .is('used_at', null)
        .single();

      console.log('Invite code validation result:', { data, error });
      
      if (error && error.code === 'PGRST116') {
        console.error('No matching invite code found');
        return false;
      }
      
      if (error) {
        console.error('Database error during invite validation:', error);
        throw new Error('Database error during validation. Please try again.');
      }
      
      return !error && !!data;
    } catch (error) {
      console.error('Invite code validation error:', error);
      throw error;
    }
  }

  // Utility methods
  isAuthenticated(): boolean {
    return !!supabase.auth.getSession();
  }

  private generateInviteCode(): string {
    const prefix = 'INV';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 6).toUpperCase();
    return `${prefix}_${timestamp}_${random}`;
  }

  private isSameProperty(user: User, resourceOwnerId: string): boolean {
    // In production, check if users belong to same property
    return user.propertyId === resourceOwnerId;
  }
}

export const authService = new AuthService();

// Role management service
export class RoleManagementService {
  async getAllRoles(): Promise<Role[]> {
    try {
      const { data, error } = await supabase
        .from('roles')
        .select(`
          *,
          role_permissions!inner(
            permission:permissions(*)
          ),
          user_assignments:user_role_assignments(count)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data.map(role => ({
        ...role,
        permissions: role.role_permissions?.map(rp => rp.permission) || [],
        user_count: role.user_assignments?.[0]?.count || 0
      }));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch roles');
    }
  }

  async createRole(roleData: {
    name: string;
    description?: string;
    permissions: string[];
  }): Promise<void> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Create role
      const { data: roleResult, error: roleError } = await supabase
        .from('roles')
        .insert({
          name: roleData.name,
          description: roleData.description,
          created_by: user.id
        })
        .select()
        .single();

      if (roleError) throw roleError;

      // Assign permissions
      if (roleData.permissions.length > 0) {
        const permissionAssignments = roleData.permissions.map(permissionId => ({
          role_id: roleResult.id,
          permission_id: permissionId
        }));

        const { error: permError } = await supabase
          .from('role_permissions')
          .insert(permissionAssignments);

        if (permError) throw permError;
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create role');
    }
  }

  async updateRole(roleId: string, roleData: {
    name: string;
    description?: string;
    permissions: string[];
  }): Promise<void> {
    try {
      // Update role
      const { error: roleError } = await supabase
        .from('roles')
        .update({
          name: roleData.name,
          description: roleData.description
        })
        .eq('id', roleId);

      if (roleError) throw roleError;

      // Update permissions
      await supabase
        .from('role_permissions')
        .delete()
        .eq('role_id', roleId);

      if (roleData.permissions.length > 0) {
        const permissionAssignments = roleData.permissions.map(permissionId => ({
          role_id: roleId,
          permission_id: permissionId
        }));

        const { error: permError } = await supabase
          .from('role_permissions')
          .insert(permissionAssignments);

        if (permError) throw permError;
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update role');
    }
  }

  async deleteRole(roleId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('roles')
        .delete()
        .eq('id', roleId);

      if (error) throw error;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete role');
    }
  }

  async assignRoleToUsers(userIds: string[], roleId: string, expiresAt?: string): Promise<void> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const assignments = userIds.map(userId => ({
        user_id: userId,
        role_id: roleId,
        assigned_by: user.id,
        expires_at: expiresAt || null
      }));

      const { error } = await supabase
        .from('user_role_assignments')
        .insert(assignments);

      if (error) throw error;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to assign roles');
    }
  }

  async getUserRoleAssignments(): Promise<UserRoleAssignment[]> {
    try {
      const { data, error } = await supabase
        .from('user_role_assignments')
        .select(`
          *,
          user:profiles!user_role_assignments_user_id_fkey(name, email),
          role:roles(name)
        `)
        .eq('is_active', true)
        .order('assigned_at', { ascending: false });

      if (error) throw error;

      return data.map(assignment => ({
        ...assignment,
        user_name: assignment.user?.name || 'Unknown',
        user_email: assignment.user?.email || 'Unknown',
        role_name: assignment.role?.name || 'Unknown'
      }));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch user assignments');
    }
  }

  async getAuditLog(): Promise<AuditLogEntry[]> {
    try {
      const { data, error } = await supabase
        .from('role_audit_log')
        .select(`
          *,
          performer:profiles!role_audit_log_performed_by_fkey(name),
          target_user:profiles!role_audit_log_user_id_fkey(name),
          role:roles(name)
        `)
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;

      return data.map(entry => ({
        ...entry,
        performer_name: entry.performer?.name || 'System',
        target_user_name: entry.target_user?.name,
        role_name: entry.role?.name
      }));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to fetch audit log');
    }
  }
}

export const roleManagementService = new RoleManagementService();