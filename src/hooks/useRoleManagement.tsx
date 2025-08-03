import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { roleManagementService } from '@/lib/auth';
import { toast } from 'sonner';

interface Role {
  id: string;
  name: string;
  description: string;
  is_system_role: boolean;
  is_active: boolean;
  permissions: Permission[];
  user_count: number;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  scope: string;
}

interface UserRoleAssignment {
  id: string;
  user_id: string;
  role_id: string;
  user_name: string;
  user_email: string;
  role_name: string;
  assigned_at: string;
}

interface RoleManagementContextType {
  roles: Role[];
  permissions: Permission[];
  userAssignments: UserRoleAssignment[];
  loading: boolean;
  createRole: (roleData: any) => Promise<void>;
  updateRole: (roleId: string, roleData: any) => Promise<void>;
  deleteRole: (roleId: string) => Promise<void>;
  assignRoleToUsers: (userIds: string[], roleId: string, expiresAt?: string) => Promise<void>;
  refreshData: () => Promise<void>;
}

const RoleManagementContext = createContext<RoleManagementContextType | undefined>(undefined);

export const useRoleManagement = () => {
  const context = useContext(RoleManagementContext);
  if (context === undefined) {
    throw new Error('useRoleManagement must be used within a RoleManagementProvider');
  }
  return context;
};

export const RoleManagementProvider = ({ children }: { children: ReactNode }) => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [userAssignments, setUserAssignments] = useState<UserRoleAssignment[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    try {
      setLoading(true);
      const [rolesData, userAssignmentsData] = await Promise.all([
        roleManagementService.getAllRoles(),
        roleManagementService.getUserRoleAssignments()
      ]);
      
      setRoles(rolesData);
      setUserAssignments(userAssignmentsData);
    } catch (error: any) {
      console.error('Error refreshing role management data:', error);
      toast.error('Failed to refresh data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const createRole = async (roleData: any) => {
    try {
      await roleManagementService.createRole(roleData);
      toast.success('Role created successfully');
      await refreshData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create role');
      throw error;
    }
  };

  const updateRole = async (roleId: string, roleData: any) => {
    try {
      await roleManagementService.updateRole(roleId, roleData);
      toast.success('Role updated successfully');
      await refreshData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update role');
      throw error;
    }
  };

  const deleteRole = async (roleId: string) => {
    try {
      await roleManagementService.deleteRole(roleId);
      toast.success('Role deleted successfully');
      await refreshData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete role');
      throw error;
    }
  };

  const assignRoleToUsers = async (userIds: string[], roleId: string, expiresAt?: string) => {
    try {
      await roleManagementService.assignRoleToUsers(userIds, roleId, expiresAt);
      toast.success(`Role assigned to ${userIds.length} user(s)`);
      await refreshData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to assign roles');
      throw error;
    }
  };

  const value = {
    roles,
    permissions,
    userAssignments,
    loading,
    createRole,
    updateRole,
    deleteRole,
    assignRoleToUsers,
    refreshData
  };

  return (
    <RoleManagementContext.Provider value={value}>
      {children}
    </RoleManagementContext.Provider>
  );
};