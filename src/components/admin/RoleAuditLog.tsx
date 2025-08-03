import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { supabase } from '@/lib/supabase';
import { 
  History, 
  Eye, 
  User, 
  Shield, 
  Calendar,
  Filter,
  Download
} from 'lucide-react';

interface AuditLogEntry {
  id: string;
  action: string;
  role_id: string | null;
  user_id: string | null;
  performed_by: string | null;
  old_data: any;
  new_data: any;
  created_at: string;
  performer_name: string;
  target_user_name?: string;
  role_name?: string;
}

export const RoleAuditLog = () => {
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<AuditLogEntry | null>(null);
  const [filterAction, setFilterAction] = useState('all');
  const [dateRange, setDateRange] = useState('7days');

  useEffect(() => {
    fetchAuditLog();
  }, [filterAction, dateRange]);

  const fetchAuditLog = async () => {
    try {
      setLoading(true);
      
      let query = supabase
        .from('role_audit_log')
        .select(`
          *,
          performer:profiles!role_audit_log_performed_by_fkey(name),
          target_user:profiles!role_audit_log_user_id_fkey(name),
          role:roles(name)
        `)
        .order('created_at', { ascending: false });

      // Apply date filter
      if (dateRange !== 'all') {
        const days = parseInt(dateRange.replace('days', ''));
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        query = query.gte('created_at', startDate.toISOString());
      }

      // Apply action filter
      if (filterAction !== 'all') {
        query = query.eq('action', filterAction);
      }

      const { data, error } = await query.limit(100);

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
    } finally {
      setLoading(false);
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'role_created': return 'bg-green-100 text-green-800';
      case 'role_updated': return 'bg-blue-100 text-blue-800';
      case 'role_deleted': return 'bg-red-100 text-red-800';
      case 'role_assigned': return 'bg-purple-100 text-purple-800';
      case 'role_unassigned': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'role_created': return <Shield className="w-4 h-4 text-green-600" />;
      case 'role_updated': return <Shield className="w-4 h-4 text-blue-600" />;
      case 'role_deleted': return <Shield className="w-4 h-4 text-red-600" />;
      case 'role_assigned': return <User className="w-4 h-4 text-purple-600" />;
      case 'role_unassigned': return <User className="w-4 h-4 text-orange-600" />;
      default: return <History className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatActionDescription = (entry: AuditLogEntry) => {
    switch (entry.action) {
      case 'role_created':
        return `Created role "${entry.role_name}"`;
      case 'role_updated':
        return `Updated role "${entry.role_name}"`;
      case 'role_deleted':
        return `Deleted role "${entry.role_name}"`;
      case 'role_assigned':
        return `Assigned role "${entry.role_name}" to ${entry.target_user_name}`;
      case 'role_unassigned':
        return `Removed role "${entry.role_name}" from ${entry.target_user_name}`;
      default:
        return entry.action.replace('_', ' ');
    }
  };

  const exportAuditLog = async () => {
    try {
      const csvContent = [
        ['Date', 'Action', 'Performer', 'Target User', 'Role', 'Details'].join(','),
        ...auditLog.map(entry => [
          new Date(entry.created_at).toLocaleString(),
          entry.action,
          entry.performer_name,
          entry.target_user_name || '',
          entry.role_name || '',
          formatActionDescription(entry)
        ].join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `role_audit_log_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast.error('Failed to export audit log');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">Role Management Audit Log</h3>
          <p className="text-gray-600">Track all role-related changes and assignments</p>
        </div>
        
        <Button variant="outline" onClick={exportAuditLog}>
          <Download className="w-4 h-4 mr-2" />
          Export Log
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label>Filter by Action</Label>
              <select 
                className="w-full p-2 border rounded-md"
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value)}
              >
                <option value="all">All Actions</option>
                <option value="role_created">Role Created</option>
                <option value="role_updated">Role Updated</option>
                <option value="role_deleted">Role Deleted</option>
                <option value="role_assigned">Role Assigned</option>
                <option value="role_unassigned">Role Unassigned</option>
              </select>
            </div>
            
            <div className="flex-1">
              <Label>Date Range</Label>
              <select 
                className="w-full p-2 border rounded-md"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="1days">Last 24 hours</option>
                <option value="7days">Last 7 days</option>
                <option value="30days">Last 30 days</option>
                <option value="90days">Last 90 days</option>
                <option value="all">All time</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <History className="w-5 h-5 mr-2" />
            Audit Entries ({auditLog.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96">
            <div className="space-y-3">
              {auditLog.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      {getActionIcon(entry.action)}
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {formatActionDescription(entry)}
                      </p>
                      <p className="text-sm text-gray-600">
                        Performed by: {entry.performer_name}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(entry.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge className={getActionColor(entry.action)} variant="secondary">
                      {entry.action.replace('_', ' ')}
                    </Badge>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedEntry(entry)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Audit Entry Details Dialog */}
      <Dialog open={!!selectedEntry} onOpenChange={() => setSelectedEntry(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Audit Log Details</DialogTitle>
            <DialogDescription>
              Detailed information about this role management action
            </DialogDescription>
          </DialogHeader>
          
          {selectedEntry && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Action</Label>
                  <Badge className={getActionColor(selectedEntry.action)} variant="secondary">
                    {selectedEntry.action.replace('_', ' ')}
                  </Badge>
                </div>
                
                <div>
                  <Label>Performed By</Label>
                  <p className="font-medium">{selectedEntry.performer_name}</p>
                </div>
                
                <div>
                  <Label>Date & Time</Label>
                  <p className="font-medium">{new Date(selectedEntry.created_at).toLocaleString()}</p>
                </div>
                
                <div>
                  <Label>Target</Label>
                  <p className="font-medium">
                    {selectedEntry.target_user_name || selectedEntry.role_name || 'System'}
                  </p>
                </div>
              </div>
              
              {selectedEntry.old_data && (
                <div>
                  <Label>Previous Data</Label>
                  <pre className="text-xs bg-gray-100 p-3 rounded-lg overflow-auto">
                    {JSON.stringify(selectedEntry.old_data, null, 2)}
                  </pre>
                </div>
              )}
              
              {selectedEntry.new_data && (
                <div>
                  <Label>New Data</Label>
                  <pre className="text-xs bg-gray-100 p-3 rounded-lg overflow-auto">
                    {JSON.stringify(selectedEntry.new_data, null, 2)}
                  </pre>
                </div>
              )}
              
              <Button variant="outline" onClick={() => setSelectedEntry(null)} className="w-full">
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};