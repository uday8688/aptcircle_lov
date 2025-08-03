import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserManagement } from "@/components/admin/UserManagement";
import { RoleManagement } from "@/components/admin/RoleManagement";
import { useNavigate } from "react-router-dom";
import { 
  Settings, 
  Users, 
  Building, 
  Wrench,
  TrendingUp,
  AlertTriangle,
  Bell,
  User,
  Shield,
  Activity,
  FileText,
  LogOut,
  CheckCircle,
  UserCheck,
  UserX,
  Database,
  BarChart3
} from "lucide-react";

const AdminDashboard = () => {
  useSEO('adminDashboard');
  
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  const [systemStats, setSystemStats] = useState({
    totalUsers: 1247,
    activeProperties: 45,
    openTickets: 28,
    monthlyRevenue: 9900000,
    userGrowth: 12,
    propertyGrowth: 3,
    ticketResolutionRate: 94,
    systemUptime: 99.9
  });

  const [notifications, setNotifications] = useState([
    { id: "1", message: "Server maintenance required", type: "warning", priority: "high", timestamp: "2024-01-20T10:00:00Z" },
    { id: "2", message: "High support ticket volume", type: "alert", priority: "medium", timestamp: "2024-01-20T09:30:00Z" },
    { id: "3", message: "New property registration", type: "info", priority: "low", timestamp: "2024-01-20T08:15:00Z" }
  ]);

  const [pendingApprovals, setPendingApprovals] = useState([
    { id: 1, type: "tenant", name: "Sarah Johnson", property: "Oak View Apartments", unit: "2C", status: "pending" },
    { id: 2, type: "vendor", name: "ABC Plumbing", service: "Plumbing Services", license: "PL12345", status: "pending" },
    { id: 3, type: "property", name: "Sunset Heights", owner: "John Smith", units: 24, status: "pending" },
    { id: 4, type: "expense", description: "HVAC Maintenance", amount: 45000, property: "Pine Complex", status: "pending" }
  ]);

  const [userManagement, setUserManagement] = useState([
    { id: 1, name: "John Doe", email: "john@email.com", role: "tenant", status: "active", lastLogin: "2024-01-20", property: "Oak View" },
    { id: 2, name: "Jane Smith", email: "jane@email.com", role: "owner", status: "active", lastLogin: "2024-01-19", property: "Multiple" },
    { id: 3, name: "Mike Wilson", email: "mike@email.com", role: "vendor", status: "pending", lastLogin: "Never", property: "N/A" },
    { id: 4, name: "Lisa Brown", email: "lisa@email.com", role: "tenant", status: "suspended", lastLogin: "2024-01-15", property: "Maple Heights" }
  ]);

  const [systemAlerts, setSystemAlerts] = useState([
    { id: 1, type: "maintenance", message: "Database optimization needed", severity: "high", time: "2 hours ago" },
    { id: 2, type: "security", message: "Multiple failed login attempts detected", severity: "medium", time: "4 hours ago" },
    { id: 3, type: "performance", message: "API response time above threshold", severity: "low", time: "6 hours ago" }
  ]);

  const handleLogout = () => {
    logout();
  };

  const handleApproval = (id: number, action: 'approve' | 'reject') => {
    setPendingApprovals(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status: action === 'approve' ? 'approved' : 'rejected' } : item
      )
    );
  };

  const handleUserAction = (id: number, action: 'activate' | 'suspend' | 'delete') => {
    setUserManagement(prev => 
      prev.map(user => 
        user.id === id ? { 
          ...user, 
          status: action === 'activate' ? 'active' : action === 'suspend' ? 'suspended' : 'deleted' 
        } : user
      ).filter(user => user.status !== 'deleted')
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "suspended": return "bg-red-100 text-red-800";
      case "approved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "text-red-600";
      case "medium": return "text-orange-600";
      case "low": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "tenant": return <User className="w-4 h-4" />;
      case "owner": return <Building className="w-4 h-4" />;
      case "vendor": return <Wrench className="w-4 h-4" />;
      case "admin": return <Shield className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">Admin</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-purple-600 transition-colors" />
              {notifications.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{notifications.length}</span>
                </div>
              )}
            </div>
            <User className="h-5 w-5 text-gray-600 cursor-pointer hover:text-purple-600 transition-colors" />
            <Settings className="h-5 w-5 text-gray-600 cursor-pointer hover:text-purple-600 transition-colors" />
            <LogOut 
              className="h-5 w-5 text-gray-600 cursor-pointer hover:text-red-600 transition-colors" 
              onClick={handleLogout}
              title="Logout"
            />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">System Administration</h1>
          <p className="text-gray-600">Platform Overview & Management • System Health: {systemStats.systemUptime}% Uptime</p>
        </div>

        {/* System Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalUsers.toLocaleString()}</div>
              <p className="text-blue-100 text-sm">+{systemStats.userGrowth}% this month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.activeProperties}</div>
              <p className="text-green-100 text-sm">{systemStats.propertyGrowth} new this week</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.openTickets}</div>
              <p className="text-orange-100 text-sm">5 urgent</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{(systemStats.monthlyRevenue / 100000).toFixed(1)}L</div>
              <p className="text-purple-100 text-sm">this month</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="roles">Roles</TabsTrigger>
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* System Alerts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                      System Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {systemAlerts.map((alert) => (
                        <div key={alert.id} className={`p-3 rounded-lg border ${
                          alert.severity === 'high' ? 'bg-red-50 border-red-200' :
                          alert.severity === 'medium' ? 'bg-yellow-50 border-yellow-200' :
                          'bg-blue-50 border-blue-200'
                        }`}>
                          <div className="flex justify-between items-start">
                            <div>
                              <p className={`text-sm font-medium ${getSeverityColor(alert.severity)}`}>
                                {alert.message}
                              </p>
                              <p className="text-xs text-gray-600 mt-1">{alert.time}</p>
                            </div>
                            <Badge variant="outline" className={`${getSeverityColor(alert.severity)} border-current`}>
                              {alert.severity}
                            </Badge>
                          </div>
                          <div className="mt-2 space-x-2">
                            <Button size="sm" variant="outline" className="text-xs">
                              Investigate
                            </Button>
                            <Button size="sm" variant="outline" className="text-xs">
                              Dismiss
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Platform Analytics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Platform Analytics
                    </CardTitle>
                    <CardDescription>Key performance indicators</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">User Engagement</span>
                          <span className="text-sm text-gray-600">87%</span>
                        </div>
                        <Progress value={87} className="h-3" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Ticket Resolution Rate</span>
                          <span className="text-sm text-gray-600">{systemStats.ticketResolutionRate}%</span>
                        </div>
                        <Progress value={systemStats.ticketResolutionRate} className="h-3" />
                      </div>

                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Payment Success Rate</span>
                          <span className="text-sm text-gray-600">98%</span>
                        </div>
                        <Progress value={98} className="h-3" />
                      </div>

                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">System Performance</span>
                          <span className="text-sm text-gray-600">{systemStats.systemUptime}%</span>
                        </div>
                        <Progress value={systemStats.systemUptime} className="h-3" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Activity className="w-5 h-5 mr-2" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Users className="w-4 h-4 mr-2" />
                        Manage Users
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Building className="w-4 h-4 mr-2" />
                        Add Property
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Wrench className="w-4 h-4 mr-2" />
                        Assign Vendors
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Reports
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Settings className="w-4 h-4 mr-2" />
                        System Settings
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent System Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>System Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Database backup</p>
                          <p className="text-xs text-gray-600">Completed at 2:00 AM</p>
                        </div>
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">Success</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Security scan</p>
                          <p className="text-xs text-gray-600">No threats detected</p>
                        </div>
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">Clean</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Performance report</p>
                          <p className="text-xs text-gray-600">{systemStats.systemUptime}% uptime</p>
                        </div>
                        <Badge variant="secondary" className="text-xs">Excellent</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <UserManagement />
          </TabsContent>

          <TabsContent value="roles">
            <RoleManagement />
          </TabsContent>

          <TabsContent value="properties">
            <Card>
              <CardHeader>
                <CardTitle>Property Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Array.from({ length: 6 }, (_, i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <h3 className="font-medium mb-2">Property {i + 1}</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Units:</span>
                            <span className="font-medium">{12 + i * 4}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Occupied:</span>
                            <span className="font-medium">{10 + i * 3}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Revenue:</span>
                            <span className="font-medium text-green-600">₹{(1200000 + i * 200000).toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full mt-3">
                          Manage
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="approvals">
            <Card>
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>{pendingApprovals.filter(a => a.status === 'pending').length} items require your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline">{item.type}</Badge>
                          <p className="font-medium">{item.name}</p>
                        </div>
                        <p className="text-sm text-gray-600">
                          {item.type === 'tenant' && `${item.property} - Unit ${item.unit}`}
                          {item.type === 'vendor' && `Service: ${item.service} - License: ${item.license}`}
                          {item.type === 'property' && `Owner: ${item.owner} - ${item.units} units`}
                          {item.type === 'expense' && `${item.description} - ₹${item.amount?.toLocaleString('en-IN')} - ${item.property}`}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                        {item.status === 'pending' && (
                          <div className="flex space-x-2">
                            <Button size="sm" onClick={() => handleApproval(item.id, 'approve')}>
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleApproval(item.id, 'reject')}>
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="text-center p-4">
                  <BarChart3 className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold">87%</div>
                  <p className="text-sm text-gray-600">User Satisfaction</p>
                </Card>
                
                <Card className="text-center p-4">
                  <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold">+15%</div>
                  <p className="text-sm text-gray-600">Revenue Growth</p>
                </Card>
                
                <Card className="text-center p-4">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                  <div className="text-2xl font-bold">2.4h</div>
                  <p className="text-sm text-gray-600">Avg Response Time</p>
                </Card>
                
                <Card className="text-center p-4">
                  <Database className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                  <div className="text-2xl font-bold">99.9%</div>
                  <p className="text-sm text-gray-600">System Uptime</p>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Detailed Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">User Metrics</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Daily Active Users</span>
                          <span className="font-bold">892</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Monthly Active Users</span>
                          <span className="font-bold">1,247</span>
                        </div>
                        <div className="flex justify-between">
                          <span>User Retention Rate</span>
                          <span className="font-bold">94.2%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3">System Performance</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>API Response Time</span>
                          <span className="font-bold">245ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Error Rate</span>
                          <span className="font-bold">0.02%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Database Performance</span>
                          <span className="font-bold">Excellent</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="system">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Configuration</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Server Status</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span>Web Server</span>
                          <Badge className="bg-green-100 text-green-800">Online</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Database</span>
                          <Badge className="bg-green-100 text-green-800">Online</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Cache Server</span>
                          <Badge className="bg-green-100 text-green-800">Online</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>File Storage</span>
                          <Badge className="bg-green-100 text-green-800">Online</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3">System Resources</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">CPU Usage</span>
                            <span className="text-sm">45%</span>
                          </div>
                          <Progress value={45} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Memory Usage</span>
                            <span className="text-sm">62%</span>
                          </div>
                          <Progress value={62} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Disk Usage</span>
                            <span className="text-sm">38%</span>
                          </div>
                          <Progress value={38} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Maintenance & Backup</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <Button variant="outline" className="h-20 flex flex-col">
                      <Database className="w-6 h-6 mb-2" />
                      <span>Database Backup</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col">
                      <Settings className="w-6 h-6 mb-2" />
                      <span>System Maintenance</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col">
                      <Shield className="w-6 h-6 mb-2" />
                      <span>Security Scan</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;