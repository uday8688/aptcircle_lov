import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SearchAndFilter } from '@/components/common/SearchAndFilter';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { supabase } from '@/lib/supabase';
import { 
  Shield, 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  Eye,
  AlertTriangle,
  CheckCircle,
  Settings,
  UserCheck,
  History,
  Search,
  Filter
} from 'lucide-react';
import { toast } from 'sonner';

interface Role {
  id: string;
  name: string;
  description: string;
  is_system_role: boolean;
  is_active: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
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
  assigned_by: string;
  assigned_at: string;
  is_active: boolean;
  user_name: string;
  user_email: string;
  role_name: string;
}

interface AuditLogEntry {
  id: string;
  action: string;
  role_id: string;
  user_id: string;
  performed_by: string;
  old_data: any;
  new_data: any;
  created_at: string;
  performer_name: string;
  target_user_name?: string;
  role_name?: string;
}

export const RoleManagement = () => {
  const [activeTab, setActiveTab] = useState('roles');
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [userAssignments, setUserAssignments] = useState<UserRoleAssignment[]>([]);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Modal states
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<Role | null>(null);
  const [showAssignRole, setShowAssignRole] = useState(false);
  
  // Form states
  const [roleForm, setRoleForm] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });
  
  const [assignmentForm, setAssignmentForm] = useState({
    userIds: [] as string[],
    roleId: '',
    expiresAt: ''
  });

  useEffect(() => {
    fetchRoles();
    fetchPermissions();
    fetchUserAssignments();
    fetchAuditLog();
  }, []);

  const fetchRoles = async () => {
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

      const formattedRoles = data.map(role => ({
        ...role,
        permissions: role.role_permissions?.map(rp => rp.permission) || [],
        user_count: role.user_assignments?.[0]?.count || 0
      }));

      setRoles(formattedRoles);
    } catch (error: any) {
      console.error('Error fetching roles:', error);
      toast.error('Failed to fetch roles');
    }
  };

  const fetchPermissions = async () => {
    try {
      const { data, error } = await supabase
        .from('permissions')
        .select('*')
        .order('resource', { ascending: true });

      if (error) throw error;
      setPermissions(data || []);
    } catch (error: any) {
      console.error('Error fetching permissions:', error);
      toast.error('Failed to fetch permissions');
    }
  };

  const fetchUserAssignments = async () => {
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

      const formattedAssignments = data.map(assignment => ({
        ...assignment,
        user_name: assignment.user?.name || 'Unknown',
        user_email: assignment.user?.email || 'Unknown',
        role_name: assignment.role?.name || 'Unknown'
      }));

      setUserAssignments(formattedAssignments);
    } catch (error: any) {
      console.error('Error fetching user assignments:', error);
      toast.error('Failed to fetch user assignments');
    }
  };

  const fetchAuditLog = async () => {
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
        .limit(50);

      if (error) throw error;

      const formattedLog = data.map(entry => ({
        ...entry,
        performer_name: entry.performer?.name || 'System',
        target_user_name: entry.target_user?.name,
        role_name: entry.role?.name
      }));

      setAuditLog(formattedLog);
    } catch (error: any) {
      console.error('Error fetching audit log:', error);
      toast.error('Failed to fetch audit log');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = async () => {
    try {
      if (!roleForm.name.trim()) {
        toast.error('Role name is required');
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Create role
      const { data: roleData, error: roleError } = await supabase
        .from('roles')
        .insert({
          name: roleForm.name,
          description: roleForm.description,
          created_by: user.id
        })
        .select()
        .single();

      if (roleError) throw roleError;

      // Assign permissions
      if (roleForm.permissions.length > 0) {
        const permissionAssignments = roleForm.permissions.map(permissionId => ({
          role_id: roleData.id,
          permission_id: permissionId
        }));

        const { error: permError } = await supabase
          .from('role_permissions')
          .insert(permissionAssignments);

        if (permError) throw permError;
      }

      toast.success('Role created successfully');
      setShowCreateRole(false);
      setRoleForm({ name: '', description: '', permissions: [] });
      fetchRoles();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create role');
    }
  };

  const handleUpdateRole = async () => {
    try {
      if (!editingRole || !roleForm.name.trim()) {
        toast.error('Role name is required');
        return;
      }

      // Update role
      const { error: roleError } = await supabase
        .from('roles')
        .update({
          name: roleForm.name,
          description: roleForm.description
        })
        .eq('id', editingRole.id);

      if (roleError) throw roleError;

      // Update permissions
      // First, remove existing permissions
      await supabase
        .from('role_permissions')
        .delete()
        .eq('role_id', editingRole.id);

      // Then add new permissions
      if (roleForm.permissions.length > 0) {
        const permissionAssignments = roleForm.permissions.map(permissionId => ({
          role_id: editingRole.id,
          permission_id: permissionId
        }));

        const { error: permError } = await supabase
          .from('role_permissions')
          .insert(permissionAssignments);

        if (permError) throw permError;
      }

      toast.success('Role updated successfully');
      setEditingRole(null);
      setRoleForm({ name: '', description: '', permissions: [] });
      fetchRoles();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update role');
    }
  };

  const handleDeleteRole = async (role: Role) => {
    try {
      if (role.is_system_role) {
        toast.error('Cannot delete system roles');
        return;
      }

      if (role.user_count > 0) {
        toast.error('Cannot delete role with assigned users');
        return;
      }

      const { error } = await supabase
        .from('roles')
        .delete()
        .eq('id', role.id);

      if (error) throw error;

      toast.success('Role deleted successfully');
      setShowDeleteConfirm(null);
      fetchRoles();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete role');
    }
  };

  const handleAssignRole = async () => {
    try {
      if (!assignmentForm.roleId || assignmentForm.userIds.length === 0) {
        toast.error('Please select role and users');
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Create assignments for each user
      const assignments = assignmentForm.userIds.map(userId => ({
        user_id: userId,
        role_id: assignmentForm.roleId,
        assigned_by: user.id,
        expires_at: assignmentForm.expiresAt || null
      }));

      const { error } = await supabase
        .from('user_role_assignments')
        .insert(assignments);

      if (error) throw error;

      toast.success(`Role assigned to ${assignmentForm.userIds.length} user(s)`);
      setShowAssignRole(false);
      setAssignmentForm({ userIds: [], roleId: '', expiresAt: '' });
      fetchUserAssignments();
    } catch (error: any) {
      toast.error(error.message || 'Failed to assign role');
    }
  };

  const openEditRole = (role: Role) => {
    setEditingRole(role);
    setRoleForm({
      name: role.name,
      description: role.description || '',
      permissions: role.permissions.map(p => p.id)
    });
  };

  const filteredRoles = roles.filter(role => {
    const matchesSearch = role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         role.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && role.is_active) ||
                         (filterStatus === 'inactive' && !role.is_active) ||
                         (filterStatus === 'system' && role.is_system_role) ||
                         (filterStatus === 'custom' && !role.is_system_role);
    
    return matchesSearch && matchesStatus;
  });

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.resource]) {
      acc[permission.resource] = [];
    }
    acc[permission.resource].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <LoadingSpinner size="lg" text="Loading role management..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Role Management</h2>
          <p className="text-gray-600">Manage user roles, permissions, and access control</p>
        </div>
        
        <div className="flex space-x-2">
          <Dialog open={showAssignRole} onOpenChange={setShowAssignRole}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <UserCheck className="w-4 h-4 mr-2" />
                Assign Roles
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Assign Role to Users</DialogTitle>
                <DialogDescription>
                  Select users and assign them to a specific role
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <Label>Select Role</Label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={assignmentForm.roleId}
                    onChange={(e) => setAssignmentForm(prev => ({ ...prev, roleId: e.target.value }))}
                  >
                    <option value="">Choose a role...</option>
                    {roles.filter(r => r.is_active).map(role => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <Label>Expiry Date (Optional)</Label>
                  <Input
                    type="datetime-local"
                    value={assignmentForm.expiresAt}
                    onChange={(e) => setAssignmentForm(prev => ({ ...prev, expiresAt: e.target.value }))}
                  />
                </div>
                
                <div className="flex space-x-3">
                  <Button onClick={handleAssignRole} className="flex-1">
                    Assign Role
                  </Button>
                  <Button variant="outline" onClick={() => setShowAssignRole(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={showCreateRole} onOpenChange={setShowCreateRole}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Role
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Role</DialogTitle>
                <DialogDescription>
                  Define a new role with specific permissions and access levels
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="roleName">Role Name *</Label>
                    <Input
                      id="roleName"
                      value={roleForm.name}
                      onChange={(e) => setRoleForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Property Manager"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="roleDescription">Description</Label>
                    <Textarea
                      id="roleDescription"
                      value={roleForm.description}
                      onChange={(e) => setRoleForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe the role's responsibilities..."
                      rows={3}
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-base font-medium">Permissions</Label>
                  <div className="mt-3 space-y-4 max-h-60 overflow-y-auto border rounded-lg p-4">
                    {Object.entries(groupedPermissions).map(([resource, perms]) => (
                      <div key={resource} className="space-y-2">
                        <h4 className="font-medium text-sm text-gray-700 capitalize border-b pb-1">
                          {resource.replace('_', ' ')}
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {perms.map(permission => (
                            <div key={permission.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={permission.id}
                                checked={roleForm.permissions.includes(permission.id)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setRoleForm(prev => ({
                                      ...prev,
                                      permissions: [...prev.permissions, permission.id]
                                    }));
                                  } else {
                                    setRoleForm(prev => ({
                                      ...prev,
                                      permissions: prev.permissions.filter(id => id !== permission.id)
                                    }));
                                  }
                                }}
                              />
                              <Label htmlFor={permission.id} className="text-sm cursor-pointer">
                                {permission.description}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button onClick={handleCreateRole} className="flex-1">
                    <Shield className="w-4 h-4 mr-2" />
                    Create Role
                  </Button>
                  <Button variant="outline" onClick={() => setShowCreateRole(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/50 backdrop-blur-sm">
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="assignments">User Assignments</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-6">
          {/* Search and Filter */}
          <SearchAndFilter
            searchValue={searchTerm}
            onSearchChange={setSearchTerm}
            filters={[
              {
                label: 'Status',
                value: filterStatus,
                options: [
                  { value: 'all', label: 'All Roles' },
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                  { value: 'system', label: 'System Roles' },
                  { value: 'custom', label: 'Custom Roles' }
                ],
                onChange: setFilterStatus
              }
            ]}
          />

          {/* Roles List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                System Roles ({filteredRoles.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredRoles.map((role) => (
                  <div key={role.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Shield className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium">{role.name}</h3>
                            {role.is_system_role && (
                              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                                System
                              </Badge>
                            )}
                            <Badge className={role.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {role.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{role.description}</p>
                          <p className="text-xs text-gray-500">
                            {role.permissions.length} permissions • {role.user_count} users assigned
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => openEditRole(role)}
                          disabled={role.is_system_role}
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setShowDeleteConfirm(role)}
                          disabled={role.is_system_role || role.user_count > 0}
                        >
                          <Trash2 className="w-3 h-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.slice(0, 5).map(permission => (
                        <Badge key={permission.id} variant="outline" className="text-xs">
                          {permission.action} {permission.resource}
                        </Badge>
                      ))}
                      {role.permissions.length > 5 && (
                        <Badge variant="outline" className="text-xs">
                          +{role.permissions.length - 5} more
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                User Role Assignments ({userAssignments.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userAssignments.map((assignment) => (
                  <div key={assignment.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium">{assignment.user_name}</p>
                        <p className="text-sm text-gray-600">{assignment.user_email}</p>
                        <p className="text-xs text-gray-500">
                          Assigned: {new Date(assignment.assigned_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Badge className="bg-blue-100 text-blue-800">
                        {assignment.role_name}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Change Role
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                System Permissions ({permissions.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(groupedPermissions).map(([resource, perms]) => (
                  <div key={resource} className="space-y-3">
                    <h3 className="font-medium text-lg capitalize border-b pb-2">
                      {resource.replace('_', ' ')} Permissions
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {perms.map(permission => (
                        <div key={permission.id} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-sm">{permission.description}</h4>
                            <Badge variant="outline" className="text-xs">
                              {permission.scope}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600">
                            {permission.action} • {permission.resource}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="w-5 h-5 mr-2" />
                Role Management Audit Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLog.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <History className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {entry.action.replace('_', ' ').toUpperCase()}
                        </p>
                        <p className="text-sm text-gray-600">
                          {entry.performer_name} 
                          {entry.target_user_name && ` → ${entry.target_user_name}`}
                          {entry.role_name && ` (${entry.role_name})`}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(entry.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Role Dialog */}
      <Dialog open={!!editingRole} onOpenChange={() => setEditingRole(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Role</DialogTitle>
            <DialogDescription>
              Modify role properties and permissions
            </DialogDescription>
          </DialogHeader>
          
          {editingRole && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editRoleName">Role Name *</Label>
                  <Input
                    id="editRoleName"
                    value={roleForm.name}
                    onChange={(e) => setRoleForm(prev => ({ ...prev, name: e.target.value }))}
                    disabled={editingRole.is_system_role}
                  />
                </div>
                
                <div>
                  <Label htmlFor="editRoleDescription">Description</Label>
                  <Textarea
                    id="editRoleDescription"
                    value={roleForm.description}
                    onChange={(e) => setRoleForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Permissions</Label>
                <div className="mt-3 space-y-4 max-h-60 overflow-y-auto border rounded-lg p-4">
                  {Object.entries(groupedPermissions).map(([resource, perms]) => (
                    <div key={resource} className="space-y-2">
                      <h4 className="font-medium text-sm text-gray-700 capitalize border-b pb-1">
                        {resource.replace('_', ' ')}
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {perms.map(permission => (
                          <div key={permission.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={`edit-${permission.id}`}
                              checked={roleForm.permissions.includes(permission.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setRoleForm(prev => ({
                                    ...prev,
                                    permissions: [...prev.permissions, permission.id]
                                  }));
                                } else {
                                  setRoleForm(prev => ({
                                    ...prev,
                                    permissions: prev.permissions.filter(id => id !== permission.id)
                                  }));
                                }
                              }}
                            />
                            <Label htmlFor={`edit-${permission.id}`} className="text-sm cursor-pointer">
                              {permission.description}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <Button onClick={handleUpdateRole} className="flex-1">
                  <Shield className="w-4 h-4 mr-2" />
                  Update Role
                </Button>
                <Button variant="outline" onClick={() => setEditingRole(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!showDeleteConfirm} onOpenChange={() => setShowDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center text-red-600">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Delete Role
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. Are you sure you want to delete this role?
            </DialogDescription>
          </DialogHeader>
          
          {showDeleteConfirm && (
            <div className="space-y-4">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Warning:</strong> Deleting "{showDeleteConfirm.name}" will permanently remove 
                  this role and all its associated permissions. This action cannot be undone.
                </AlertDescription>
              </Alert>
              
              <div className="flex space-x-3">
                <Button 
                  variant="destructive" 
                  onClick={() => handleDeleteRole(showDeleteConfirm)}
                  className="flex-1"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Role
                </Button>
                <Button variant="outline" onClick={() => setShowDeleteConfirm(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};