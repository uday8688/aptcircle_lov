import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { Permission, DEFAULT_PERMISSIONS } from '@/lib/auth';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Shield, 
  Edit, 
  Trash2, 
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'pending' | 'suspended';
  property_id?: string;
  unit_number?: string;
  permissions: Permission[];
  verified: boolean;
  created_at: string;
  phone?: string;
}

export const UserManagement = () => {
  const { user: currentUser, createInvite } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [showInviteDialog, setShowInviteDialog] = useState(false);

  const [inviteForm, setInviteForm] = useState({
    email: '',
    role: '',
    propertyId: '',
    unitNumber: '',
    customPermissions: false,
    permissions: [] as Permission[]
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Fetch profiles with auth user data
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select(`
          *,
          auth_user:auth.users!inner(email)
        `);

      if (profilesError) throw profilesError;

      const formattedUsers: UserProfile[] = profiles.map(profile => ({
        id: profile.id,
        name: profile.name,
        email: (profile as any).auth_user?.email || 'No email',
        role: profile.role,
        status: profile.verified ? 'active' : 'pending',
        property_id: profile.property_id,
        unit_number: profile.unit_number,
        permissions: profile.permissions || DEFAULT_PERMISSIONS[profile.role] || [],
        verified: profile.verified,
        created_at: profile.created_at,
        phone: profile.phone
      }));

      setUsers(formattedUsers);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleInviteUser = async () => {
    try {
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7); // 7 days from now

      const inviteCode = await createInvite({
        email: inviteForm.email,
        role: inviteForm.role,
        propertyId: inviteForm.propertyId || undefined,
        unitNumber: inviteForm.unitNumber || undefined,
        expiresAt: expiresAt.toISOString()
      });

      setShowInviteDialog(false);
      setInviteForm({
        email: '',
        role: '',
        propertyId: '',
        unitNumber: '',
        customPermissions: false,
        permissions: []
      });

      toast.success(`Invite sent! Code: ${inviteCode}`);
      
      // Refresh users list
      fetchUsers();
    } catch (error: any) {
      toast.error(error.message || 'Failed to send invite');
    }
  };

  const handleUpdateUserStatus = async (userId: string, newStatus: 'active' | 'suspended') => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ verified: newStatus === 'active' })
        .eq('id', userId);

      if (error) throw error;

      setUsers(prev => 
        prev.map(user => 
          user.id === userId ? { ...user, status: newStatus, verified: newStatus === 'active' } : user
        )
      );
      
      toast.success(`User status updated to ${newStatus}`);
    } catch (error: any) {
      toast.error('Failed to update user status');
    }
  };

  const handleUpdatePermissions = async (userId: string, newPermissions: Permission[]) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ permissions: newPermissions })
        .eq('id', userId);

      if (error) throw error;

      setUsers(prev => 
        prev.map(user => 
          user.id === userId ? { ...user, permissions: newPermissions } : user
        )
      );
      
      toast.success('User permissions updated');
    } catch (error: any) {
      toast.error('Failed to update permissions');
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ 
          role: newRole,
          permissions: DEFAULT_PERMISSIONS[newRole] || []
        })
        .eq('id', userId);

      if (error) throw error;

      setUsers(prev => 
        prev.map(user => 
          user.id === userId ? { 
            ...user, 
            role: newRole,
            permissions: DEFAULT_PERMISSIONS[newRole] || []
          } : user
        )
      );
      
      toast.success('User role updated');
    } catch (error: any) {
      toast.error('Failed to update user role');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'suspended': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'owner': return 'bg-green-100 text-green-800';
      case 'tenant': return 'bg-blue-100 text-blue-800';
      case 'vendor': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const availableResources = [
    'users', 'properties', 'units', 'payments', 'maintenance', 
    'reports', 'settings', 'announcements', 'community'
  ];

  const availableActions = ['view', 'create', 'edit', 'delete', 'approve'];

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="w-6 h-6 animate-spin mr-2" />
        <span>Loading users...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600">Manage users, roles, and permissions</p>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" onClick={fetchUsers}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          
          <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Invite User
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Invite New User</DialogTitle>
                <DialogDescription>
                  Send an invitation to join the platform with specific role and permissions
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={inviteForm.email}
                      onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="user@example.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="role">Role *</Label>
                    <Select 
                      value={inviteForm.role} 
                      onValueChange={(value) => setInviteForm(prev => ({ ...prev, role: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tenant">Tenant</SelectItem>
                        <SelectItem value="owner">Owner/Landlord</SelectItem>
                        <SelectItem value="vendor">Service Provider</SelectItem>
                        {currentUser?.role === 'admin' && (
                          <SelectItem value="admin">Admin</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {inviteForm.role === 'tenant' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="propertyId">Property ID</Label>
                      <Input
                        id="propertyId"
                        value={inviteForm.propertyId}
                        onChange={(e) => setInviteForm(prev => ({ ...prev, propertyId: e.target.value }))}
                        placeholder="Property ID"
                      />
                    </div>
                    <div>
                      <Label htmlFor="unitNumber">Unit Number</Label>
                      <Input
                        id="unitNumber"
                        value={inviteForm.unitNumber}
                        onChange={(e) => setInviteForm(prev => ({ ...prev, unitNumber: e.target.value }))}
                        placeholder="e.g., 2C"
                      />
                    </div>
                  </div>
                )}

                <div className="flex space-x-3">
                  <Button onClick={handleInviteUser} className="flex-1">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Invite
                  </Button>
                  <Button variant="outline" onClick={() => setShowInviteDialog(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Users List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            All Users ({users.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{user.name}</p>
                      <Badge className={getRoleColor(user.role)} variant="secondary">
                        {user.role}
                      </Badge>
                      <Badge className={getStatusColor(user.status)} variant="secondary">
                        <span className="flex items-center space-x-1">
                          {getStatusIcon(user.status)}
                          <span>{user.status}</span>
                        </span>
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    {user.unit_number && (
                      <p className="text-xs text-gray-500">Unit {user.unit_number}</p>
                    )}
                    {user.phone && (
                      <p className="text-xs text-gray-500">{user.phone}</p>
                    )}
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
                    onClick={() => setEditingUser(user)}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  {user.status === 'active' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleUpdateUserStatus(user.id, 'suspended')}
                    >
                      Suspend
                    </Button>
                  )}
                  {user.status === 'suspended' && (
                    <Button 
                      size="sm" 
                      onClick={() => handleUpdateUserStatus(user.id, 'active')}
                    >
                      Activate
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit User Dialog */}
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Modify user role and permissions
            </DialogDescription>
          </DialogHeader>
          
          {editingUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <Input value={editingUser.name} readOnly />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={editingUser.email} readOnly />
                </div>
              </div>

              <div>
                <Label>Role</Label>
                <Select 
                  value={editingUser.role} 
                  onValueChange={(value) => setEditingUser({ ...editingUser, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tenant">Tenant</SelectItem>
                    <SelectItem value="owner">Owner</SelectItem>
                    <SelectItem value="vendor">Vendor</SelectItem>
                    {currentUser?.role === 'admin' && (
                      <SelectItem value="admin">Admin</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex space-x-3">
                <Button 
                  onClick={() => {
                    handleUpdateUserRole(editingUser.id, editingUser.role);
                    setEditingUser(null);
                  }}
                  className="flex-1"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Update User
                </Button>
                <Button variant="outline" onClick={() => setEditingUser(null)}>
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