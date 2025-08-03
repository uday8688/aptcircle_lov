import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import {
  Building,
  DollarSign,
  Wrench,
  TrendingUp,
  Bell,
  Settings,
  User,
  AlertTriangle,
  Eye,
  Users,
  FileText,
  LogOut,
  Phone
} from "lucide-react";

const OwnerDashboard = () => {
  useSEO('ownerDashboard');
  
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedProperty, setSelectedProperty] = useState(0);
  const [hoveredUnit, setHoveredUnit] = useState<number | null>(null);
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([
    { id: "1", message: "New maintenance request from Unit 2B", read: false, type: "maintenance", timestamp: "2024-01-20T10:00:00Z" },
    { id: "2", message: "Rent payment received from Unit 1A", read: false, type: "payment", timestamp: "2024-01-20T09:30:00Z" },
    { id: "3", message: "Lease renewal due for Unit 3C", read: false, type: "lease", timestamp: "2024-01-19T15:00:00Z" }
  ]);

  const [properties, setProperties] = useState<any[]>([
    { 
      id: 1,
      name: "Oak View Apartments", 
      address: "123 Oak Street, Bangalore",
      units: 12, 
      occupied: 10, 
      revenue: 1425000,
      expenses: 285000,
      netIncome: 1140000,
      occupancyRate: 83.33,
      avgRent: 95000
    },
    { 
      id: 2,
      name: "Maple Heights", 
      address: "456 Maple Road, Bangalore",
      units: 8, 
      occupied: 7, 
      revenue: 950000,
      expenses: 190000,
      netIncome: 760000,
      occupancyRate: 87.5,
      avgRent: 118750
    },
    { 
      id: 3,
      name: "Pine Street Complex", 
      address: "789 Pine Avenue, Bangalore",
      units: 16, 
      occupied: 14, 
      revenue: 1740000,
      expenses: 348000,
      netIncome: 1392000,
      occupancyRate: 87.5,
      avgRent: 108750
    }
  ]);

  const [units, setUnits] = useState<any[]>([
    { 
      id: 1,
      number: "1A", 
      tenant: { name: "John Doe", email: "john@email.com", phone: "+91 98765 43210" }, 
      rent: 95000, 
      status: "Paid",
      leaseStart: "2023-01-01",
      leaseEnd: "2024-12-31",
      deposit: 190000
    },
    { 
      id: 2,
      number: "1B", 
      tenant: { name: "Jane Smith", email: "jane@email.com", phone: "+91 98765 43211" }, 
      rent: 103000, 
      status: "Overdue",
      leaseStart: "2023-06-01",
      leaseEnd: "2024-05-31",
      deposit: 206000
    },
    { 
      id: 3,
      number: "2A", 
      tenant: { name: "Mike Chen", email: "mike@email.com", phone: "+91 98765 43212" }, 
      rent: 95000, 
      status: "Paid",
      leaseStart: "2023-03-01",
      leaseEnd: "2025-02-28",
      deposit: 190000
    },
    { 
      id: 4,
      number: "2B", 
      tenant: null, 
      rent: 125000, 
      status: "Vacant",
      leaseStart: null,
      leaseEnd: null,
      deposit: 0
    },
    { 
      id: 5,
      number: "3A", 
      tenant: { name: "Lisa Rodriguez", email: "lisa@email.com", phone: "+91 98765 43213" }, 
      rent: 140000, 
      status: "Pending",
      leaseStart: "2023-09-01",
      leaseEnd: "2024-08-31",
      deposit: 280000
    }
  ]);

  const [maintenanceRequests, setMaintenanceRequests] = useState<any[]>([
    { 
      id: 1, 
      unit: "1A", 
      tenant: "John Doe",
      issue: "Leaky faucet in kitchen", 
      priority: "Medium", 
      status: "In Progress",
      cost: 1500,
      assignedTo: "ABC Plumbing",
      createdAt: "2024-01-15",
      estimatedCompletion: "2024-01-22"
    },
    { 
      id: 2, 
      unit: "2B", 
      tenant: "Vacant Unit",
      issue: "AC not working properly", 
      priority: "High", 
      status: "Pending",
      cost: 8500,
      assignedTo: "HVAC Solutions",
      createdAt: "2024-01-10",
      estimatedCompletion: "2024-01-25"
    },
    {
      id: 3,
      unit: "3A",
      tenant: "Lisa Rodriguez",
      issue: "Light bulb replacement",
      priority: "Low",
      status: "Completed",
      cost: 750,
      assignedTo: "Maintenance Team",
      createdAt: "2024-01-08",
      estimatedCompletion: "2024-01-09"
    }
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, category: "Maintenance", amount: 45000, date: "2024-01-15", description: "Plumbing repairs" },
    { id: 2, category: "Utilities", amount: 25000, date: "2024-01-10", description: "Common area electricity" },
    { id: 3, category: "Security", amount: 30000, date: "2024-01-05", description: "Security guard salary" },
    { id: 4, category: "Cleaning", amount: 15000, date: "2024-01-03", description: "Common area cleaning" }
  ]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid": return "bg-green-100 text-green-800";
      case "Overdue": return "bg-red-100 text-red-800";
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Vacant": return "bg-gray-100 text-gray-800";
      default: return "bg-blue-100 text-blue-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "text-red-600";
      case "Medium": return "text-orange-600";
      case "Low": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  const currentProperty = properties[selectedProperty];
  const totalRevenue = properties.reduce((sum, p) => sum + p.revenue, 0);
  const totalExpenses = properties.reduce((sum, p) => sum + p.expenses, 0);
  const totalUnits = properties.reduce((sum, p) => sum + p.units, 0);
  const totalOccupied = properties.reduce((sum, p) => sum + p.occupied, 0);
  const overallOccupancyRate = (totalOccupied / totalUnits) * 100;

  const unreadNotifications = notifications.filter(n => !n.read);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-green-600 animate-pulse" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-green-100 text-green-800 animate-fade-in">Owner</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
              {unreadNotifications.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{unreadNotifications.length}</span>
                </div>
              )}
            </div>
            <User className="h-5 w-5 text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
            <Settings className="h-5 w-5 text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2 animate-fade-in">
            Property Portfolio 🏢
          </h1>
          <p className="text-gray-600 animate-fade-in">
            Manage your properties and track performance • {properties.length} Properties • {totalUnits} Total Units
          </p>
        </div>

        {/* Portfolio Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString('en-IN')}</div>
              <p className="text-green-100 text-sm">Monthly income</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Net Income</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{(totalRevenue - totalExpenses).toLocaleString('en-IN')}</div>
              <p className="text-blue-100 text-sm">After expenses</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overallOccupancyRate.toFixed(1)}%</div>
              <p className="text-purple-100 text-sm">{totalOccupied}/{totalUnits} units</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{maintenanceRequests.filter(r => r.status !== "Completed").length}</div>
              <p className="text-orange-100 text-sm">Open requests</p>
            </CardContent>
          </Card>
        </div>

        {/* Property Selector */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {properties.map((property, index) => (
            <Card 
              key={index}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedProperty === index ? 'ring-2 ring-green-500 bg-gradient-to-br from-white to-green-50' : ''
              }`}
              onClick={() => setSelectedProperty(index)}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{property.name}</h3>
                  <Badge variant="outline">{property.units} units</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{property.address}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Occupancy:</span>
                    <span className="font-medium">{property.occupied}/{property.units}</span>
                  </div>
                  <Progress value={(property.occupied / property.units) * 100} className="h-2" />
                  <div className="flex justify-between">
                    <span>Monthly Revenue:</span>
                    <span className="font-medium text-green-600">₹{property.revenue.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Net Income:</span>
                    <span className="font-medium text-blue-600">₹{property.netIncome.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="units">Units</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Property Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>{currentProperty.name} - Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Occupancy Rate</span>
                      <span className="font-bold">{currentProperty.occupancyRate.toFixed(1)}%</span>
                    </div>
                    <Progress value={currentProperty.occupancyRate} className="h-3" />
                    
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-lg font-bold text-green-600">₹{currentProperty.revenue.toLocaleString('en-IN')}</div>
                        <p className="text-xs text-green-700">Monthly Revenue</p>
                      </div>
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-lg font-bold text-blue-600">₹{currentProperty.avgRent.toLocaleString('en-IN')}</div>
                        <p className="text-xs text-blue-700">Avg Rent/Unit</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.slice(0, 5).map((notification) => (
                      <div key={notification.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification.type === 'maintenance' ? 'bg-orange-500' :
                          notification.type === 'payment' ? 'bg-green-500' :
                          'bg-blue-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{notification.message}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(notification.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card className="text-center p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <div className="text-2xl font-bold">{units.filter(u => u.tenant).length}</div>
                <p className="text-sm text-gray-600">Active Tenants</p>
              </Card>
              
              <Card className="text-center p-4">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <div className="text-2xl font-bold">{units.filter(u => u.status === "Paid").length}</div>
                <p className="text-sm text-gray-600">Paid This Month</p>
              </Card>
              
              <Card className="text-center p-4">
                <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-red-500" />
                <div className="text-2xl font-bold">{units.filter(u => u.status === "Overdue").length}</div>
                <p className="text-sm text-gray-600">Overdue Payments</p>
              </Card>
              
              <Card className="text-center p-4">
                <Building className="w-8 h-8 mx-auto mb-2 text-gray-500" />
                <div className="text-2xl font-bold">{units.filter(u => u.status === "Vacant").length}</div>
                <p className="text-sm text-gray-600">Vacant Units</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="units">
            <Card>
              <CardHeader>
                <CardTitle>Unit Management - {currentProperty.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {units.map((unit, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                      onMouseEnter={() => setHoveredUnit(index)}
                      onMouseLeave={() => setHoveredUnit(null)}
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h3 className="font-medium">Unit {unit.number}</h3>
                          <Badge className={getStatusColor(unit.status)}>{unit.status}</Badge>
                        </div>
                        
                        {unit.tenant ? (
                          <div className="mt-2 space-y-1">
                            <p className="text-sm font-medium">{unit.tenant.name}</p>
                            <p className="text-xs text-gray-600">{unit.tenant.email}</p>
                            <p className="text-xs text-gray-600">{unit.tenant.phone}</p>
                            <p className="text-xs text-gray-500">
                              Lease: {unit.leaseStart} to {unit.leaseEnd}
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500 mt-2">Available for rent</p>
                        )}
                      </div>
                      
                      <div className="text-right">
                        <p className="font-bold text-lg">₹{unit.rent.toLocaleString('en-IN')}/month</p>
                        {unit.deposit > 0 && (
                          <p className="text-sm text-gray-600">Deposit: ₹{unit.deposit.toLocaleString('en-IN')}</p>
                        )}
                        
                        {hoveredUnit === index && (
                          <div className="mt-2 space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                            {unit.status === "Vacant" && (
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                List
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Maintenance Requests
                  <Button variant="outline" size="sm">
                    <Wrench className="w-4 h-4 mr-2" />
                    Assign Vendor
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {maintenanceRequests.map((request) => (
                    <div key={request.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium">{request.issue}</h3>
                          <p className="text-sm text-gray-600">Unit {request.unit} • {request.tenant}</p>
                        </div>
                        <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Priority:</span>
                          <p className={`font-medium ${getPriorityColor(request.priority)}`}>
                            {request.priority}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">Assigned to:</span>
                          <p className="font-medium">{request.assignedTo}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Cost:</span>
                          <p className="font-medium">₹{request.cost.toLocaleString('en-IN')}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Due:</span>
                          <p className="font-medium">{request.estimatedCompletion}</p>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-3 pt-3 border-t">
                        <span className="text-xs text-gray-500">Created: {request.createdAt}</span>
                        <div className="space-x-2">
                          <Button size="sm" variant="outline">View Details</Button>
                          {request.status === "Pending" && (
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Approve</Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financials">
            <div className="space-y-6">
              {/* Financial Summary */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-800">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString('en-IN')}</div>
                    <p className="text-sm text-green-700">Monthly income</p>
                    <div className="mt-2">
                      <Progress value={85} className="h-2" />
                      <p className="text-xs text-gray-500 mt-1">85% of target</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-800">Total Expenses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString('en-IN')}</div>
                    <p className="text-sm text-red-700">Monthly costs</p>
                    <div className="mt-2">
                      <Progress value={65} className="h-2" />
                      <p className="text-xs text-gray-500 mt-1">65% of budget</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-blue-800">Net Profit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">₹{(totalRevenue - totalExpenses).toLocaleString('en-IN')}</div>
                    <p className="text-sm text-blue-700">Monthly profit</p>
                    <div className="mt-2">
                      <Progress value={78} className="h-2" />
                      <p className="text-xs text-gray-500 mt-1">78% margin</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Expense Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {expenses.map((expense) => (
                      <div key={expense.id} className="flex justify-between items-center p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{expense.category}</p>
                          <p className="text-sm text-gray-600">{expense.description}</p>
                          <p className="text-xs text-gray-500">{expense.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-600">₹{expense.amount.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Property-wise Revenue */}
              <Card>
                <CardHeader>
                  <CardTitle>Property-wise Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {properties.map((property, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium">{property.name}</h3>
                          <Badge variant="outline">{property.occupancyRate.toFixed(1)}% occupied</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Revenue:</span>
                            <p className="font-bold text-green-600">₹{property.revenue.toLocaleString('en-IN')}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Expenses:</span>
                            <p className="font-bold text-red-600">₹{property.expenses.toLocaleString('en-IN')}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Net Income:</span>
                            <p className="font-bold text-blue-600">₹{property.netIncome.toLocaleString('en-IN')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Button variant="outline" className="h-20 flex flex-col">
                      <FileText className="w-6 h-6 mb-2" />
                      <span>Monthly Financial Report</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col">
                      <TrendingUp className="w-6 h-6 mb-2" />
                      <span>Occupancy Analysis</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col">
                      <Wrench className="w-6 h-6 mb-2" />
                      <span>Maintenance Summary</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col">
                      <Users className="w-6 h-6 mb-2" />
                      <span>Tenant Report</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Performance Indicators</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Average Rent per Unit</span>
                          <span className="font-bold">₹{Math.round(totalRevenue / totalOccupied).toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Vacancy Rate</span>
                          <span className="font-bold">{(100 - overallOccupancyRate).toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Maintenance Cost Ratio</span>
                          <span className="font-bold">{((totalExpenses / totalRevenue) * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3">Trends</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Revenue Growth</span>
                          <span className="font-bold text-green-600">+8.5%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Occupancy Trend</span>
                          <span className="font-bold text-blue-600">+2.3%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Maintenance Efficiency</span>
                          <span className="font-bold text-purple-600">92%</span>
                        </div>
                      </div>
                    </div>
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

export default OwnerDashboard;