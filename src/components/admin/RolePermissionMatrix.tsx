import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Shield, Save, RotateCcw } from 'lucide-react';

interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  scope: string;
}

interface RolePermissionMatrixProps {
  roles: Role[];
  permissions: Permission[];
  onUpdateRolePermissions: (roleId: string, permissionIds: string[]) => Promise<void>;
}

export const RolePermissionMatrix = ({ 
  roles, 
  permissions, 
  onUpdateRolePermissions 
}: RolePermissionMatrixProps) => {
  const [matrix, setMatrix] = useState<Record<string, string[]>>(() => {
    const initialMatrix: Record<string, string[]> = {};
    roles.forEach(role => {
      initialMatrix[role.id] = role.permissions.map(p => p.id);
    });
    return initialMatrix;
  });
  
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.resource]) {
      acc[permission.resource] = [];
    }
    acc[permission.resource].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  const handlePermissionToggle = (roleId: string, permissionId: string) => {
    setMatrix(prev => {
      const rolePermissions = prev[roleId] || [];
      const newPermissions = rolePermissions.includes(permissionId)
        ? rolePermissions.filter(id => id !== permissionId)
        : [...rolePermissions, permissionId];
      
      const newMatrix = { ...prev, [roleId]: newPermissions };
      setHasChanges(true);
      return newMatrix;
    });
  };

  const handleSaveChanges = async () => {
    try {
      setSaving(true);
      
      // Save changes for each role that has been modified
      const promises = Object.entries(matrix).map(([roleId, permissionIds]) => {
        const originalPermissions = roles.find(r => r.id === roleId)?.permissions.map(p => p.id) || [];
        const hasRoleChanges = JSON.stringify(originalPermissions.sort()) !== JSON.stringify(permissionIds.sort());
        
        if (hasRoleChanges) {
          return onUpdateRolePermissions(roleId, permissionIds);
        }
        return Promise.resolve();
      });

      await Promise.all(promises);
      setHasChanges(false);
    } catch (error) {
      console.error('Error saving permission changes:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleResetChanges = () => {
    const resetMatrix: Record<string, string[]> = {};
    roles.forEach(role => {
      resetMatrix[role.id] = role.permissions.map(p => p.id);
    });
    setMatrix(resetMatrix);
    setHasChanges(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Role-Permission Matrix
          </CardTitle>
          
          {hasChanges && (
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={handleResetChanges}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button size="sm" onClick={handleSaveChanges} disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-6">
            {Object.entries(groupedPermissions).map(([resource, resourcePermissions]) => (
              <div key={resource} className="space-y-3">
                <h3 className="font-medium text-lg capitalize border-b pb-2">
                  {resource.replace('_', ' ')} Permissions
                </h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 font-medium">Permission</th>
                        {roles.map(role => (
                          <th key={role.id} className="text-center p-2 font-medium min-w-24">
                            <div className="flex flex-col items-center space-y-1">
                              <span className="text-xs">{role.name}</span>
                              {role.is_system_role && (
                                <Badge variant="outline" className="text-xs">System</Badge>
                              )}
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {resourcePermissions.map(permission => (
                        <tr key={permission.id} className="border-b hover:bg-gray-50">
                          <td className="p-2">
                            <div>
                              <p className="font-medium">{permission.description}</p>
                              <p className="text-xs text-gray-500">
                                {permission.action} • {permission.scope}
                              </p>
                            </div>
                          </td>
                          {roles.map(role => (
                            <td key={role.id} className="p-2 text-center">
                              <Checkbox
                                checked={(matrix[role.id] || []).includes(permission.id)}
                                onCheckedChange={() => handlePermissionToggle(role.id, permission.id)}
                                disabled={role.is_system_role}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        {hasChanges && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              You have unsaved changes. Click "Save Changes" to apply them or "Reset" to discard.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};