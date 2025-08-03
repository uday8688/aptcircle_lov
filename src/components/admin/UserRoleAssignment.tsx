import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { SearchAndFilter } from '@/components/common/SearchAndFilter';
import { supabase } from '@/lib/supabase';
import { 
  Users, 
  UserCheck, 
  Search,
  Calendar,
  Shield,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  verified: boolean;
  created_at: string;
  current_roles: string[];
}

interface Role {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
}

interface UserRoleAssignmentProps {
  roles: Role[];
  onAssignmentComplete: () => void;
}

export const UserRoleAssignment = ({ roles, onAssignmentComplete }: UserRoleAssignmentProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showBulkAssign, setShowBulkAssign] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          *,
          current_assignments:user_role_assignments!inner(
            role:roles(name)
          )
        `)
        .eq('user_role_assignments.is_active', true);

      if (error) throw error;

      const formattedUsers = data.map(user => ({
        ...user,
        current_roles: user.current_assignments?.map(a => a.role.name) || []
      }));

      setUsers(formattedUsers);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleBulkAssignment = async () => {
    try {
      if (!selectedRole || selectedUsers.length === 0) {
        toast.error('Please select role and users');
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Deactivate existing assignments for selected users
      await supabase
        .from('user_role_assignments')
        .update({ is_active: false })
        .in('user_id', selectedUsers)
        .eq('is_active', true);

      // Create new assignments
      const assignments = selectedUsers.map(userId => ({
        user_id: userId,
        role_id: selectedRole,
        assigned_by: user.id,
        expires_at: expiryDate || null
      }));

      const { error } = await supabase
        .from('user_role_assignments')
        .insert(assignments);

      if (error) throw error;

      toast.success(`Role assigned to ${selectedUsers.length} user(s)`);
      setShowBulkAssign(false);
      setSelectedUsers([]);
      setSelectedRole('');
      setExpiryDate('');
      onAssignmentComplete();
      fetchUsers();
    } catch (error: any) {
      toast.error(error.message || 'Failed to assign roles');
    }
  };

  const handleUserSelection = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId]);
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId));
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.current_roles.includes(filterRole);
    
    return matchesSearch && matchesRole;
  });

  const activeRoles = roles.filter(role => role.is_active);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">User Role Assignment</h3>
          <p className="text-gray-600">Assign roles to users and manage access permissions</p>
        </div>
        
        <Button onClick={() => setShowBulkAssign(true)} disabled={selectedUsers.length === 0}>
          <UserCheck className="w-4 h-4 mr-2" />
          Assign Role ({selectedUsers.length})
        </Button>
      </div>

      {/* Search and Filter */}
      <SearchAndFilter
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Current Role',
            value: filterRole,
            options: [
              { value: 'all', label: 'All Users' },
              ...activeRoles.map(role => ({ value: role.name, label: role.name }))
            ],
            onChange: setFilterRole
          }
        ]}
      />

      {/* Users List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Users ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition-shadow">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={(checked) => handleUserSelection(user.id, checked as boolean)}
                  />
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{user.name}</p>
                      {user.verified && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p className="text-xs text-gray-500">
                      Joined: {new Date(user.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {user.current_roles.map(roleName => (
                    <Badge key={roleName} className="bg-blue-100 text-blue-800">
                      {roleName}
                    </Badge>
                  ))}
                  {user.current_roles.length === 0 && (
                    <Badge variant="outline" className="text-gray-500">
                      No Role Assigned
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bulk Assignment Dialog */}
      <Dialog open={showBulkAssign} onOpenChange={setShowBulkAssign}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Role to Selected Users</DialogTitle>
            <DialogDescription>
              Assign a role to {selectedUsers.length} selected user(s)
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Select Role</Label>
              <select 
                className="w-full p-2 border rounded-md"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <option value="">Choose a role...</option>
                {activeRoles.map(role => (
                  <option key={role.id} value={role.id}>
                    {role.name} - {role.description}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <Label>Expiry Date (Optional)</Label>
              <Input
                type="datetime-local"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave empty for permanent assignment
              </p>
            </div>
            
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Selected Users:</h4>
              <div className="space-y-1">
                {selectedUsers.map(userId => {
                  const user = users.find(u => u.id === userId);
                  return user ? (
                    <p key={userId} className="text-sm text-blue-700">
                      • {user.name} ({user.email})
                    </p>
                  ) : null;
                })}
              </div>
            </div>
            
            <div className="flex space-x-3">
              <Button onClick={handleBulkAssignment} className="flex-1">
                <UserCheck className="w-4 h-4 mr-2" />
                Assign Role
              </Button>
              <Button variant="outline" onClick={() => setShowBulkAssign(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};