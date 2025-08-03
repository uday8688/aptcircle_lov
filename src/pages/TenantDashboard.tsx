import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  DollarSign,
  Wrench,
  Bell,
  User,
  Calendar,
  MessageSquare,
  CheckCircle,
  Clock,
  Settings,
  LogOut,
  Phone,
  Mail
} from "lucide-react";

const TenantDashboard = () => {
  useSEO('tenantDashboard');
  
  const [activeTab, setActiveTab] = useState("overview");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [notifications, setNotifications] = useState([
    { id: "1", message: "Welcome to AptCircle!", read: false, type: "info", timestamp: "2024-01-20T10:00:00Z" },
    { id: "2", message: "Your rent payment is due in 3 days", read: false, type: "warning", timestamp: "2024-01-19T15:30:00Z" },
    { id: "3", message: "Maintenance request completed", read: true, type: "success", timestamp: "2024-01-18T09:15:00Z" }
  ]);
  const navigate = useNavigate();
  const location = useLocation();

  const quickActions = [
    { icon: DollarSign, label: "Pay Rent", color: "bg-green-500", action: "payment", description: "Make rent payment" },
    { icon: Wrench, label: "Report Issue", color: "bg-orange-500", action: "maintenance", description: "Submit maintenance request" },
    { icon: MessageSquare, label: "Community", color: "bg-blue-500", action: "community", description: "View announcements" },
    { icon: Calendar, label: "Book Space", color: "bg-purple-500", action: "booking", description: "Reserve common areas" }
  ];

  const [maintenanceTickets, setMaintenanceTickets] = useState<any[]>([
    { 
      id: 1, 
      title: "Leaky faucet in kitchen", 
      status: "In Progress", 
      priority: "Medium", 
      date: "2024-01-15", 
      type: "existing",
      description: "Kitchen faucet has been dripping for 2 days",
      assignedTo: "ABC Plumbing",
      estimatedCompletion: "2024-01-22"
    },
    { 
      id: 2, 
      title: "AC not working properly", 
      status: "Pending", 
      priority: "High", 
      date: "2024-01-10", 
      type: "existing",
      description: "Air conditioning unit not cooling effectively",
      assignedTo: "HVAC Solutions",
      estimatedCompletion: "2024-01-25"
    }
  ]);

  const [announcements, setAnnouncements] = useState<any[]>([
    { 
      id: 1, 
      title: "Pool maintenance scheduled", 
      date: "2024-01-20", 
      type: "maintenance",
      content: "The swimming pool will be closed for maintenance from Jan 22-24",
      priority: "Medium"
    },
    { 
      id: 2, 
      title: "Holiday office hours", 
      date: "2024-01-18", 
      type: "announcement",
      content: "Office will be closed on Republic Day (Jan 26)",
      priority: "Low"
    },
    {
      id: 3,
      title: "New parking regulations",
      date: "2024-01-17",
      type: "policy",
      content: "Updated parking guidelines effective Feb 1st",
      priority: "High"
    }
  ]);

  const [paymentHistory, setPaymentHistory] = useState([
    {
      id: 1,
      month: "January 2024",
      amount: 95000,
      status: "Paid",
      dueDate: "2024-01-01",
      paidDate: "2024-01-01",
      method: "UPI",
      transactionId: "TXN123456789"
    },
    {
      id: 2,
      month: "December 2023",
      amount: 95000,
      status: "Paid",
      dueDate: "2023-12-01",
      paidDate: "2023-12-01",
      method: "Net Banking",
      transactionId: "TXN123456788"
    },
    {
      id: 3,
      month: "Security Deposit",
      amount: 190000,
      status: "Paid",
      dueDate: "2023-11-15",
      paidDate: "2023-11-15",
      method: "Bank Transfer",
      transactionId: "TXN123456787"
    }
  ]);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const fromMaintenance = searchParams.get('from');
    
    if (fromMaintenance === 'maintenance') {
      const newRequest = {
        id: Date.now(),
        title: "New maintenance request submitted",
        status: "Submitted",
        priority: "Normal",
        date: new Date().toISOString().split('T')[0],
        type: "new",
        requestId: "MNT-2024-001",
        description: "Recently submitted maintenance request",
        assignedTo: "Pending Assignment",
        estimatedCompletion: "TBD"
      };
      
      setMaintenanceTickets(prev => [newRequest, ...prev]);
      
      const successNotification = {
        id: Date.now().toString(),
        message: "Maintenance request submitted successfully!",
        read: false,
        type: "success",
        timestamp: new Date().toISOString()
      };
      
      setNotifications(prev => [successNotification, ...prev]);
      
      window.history.replaceState({}, '', '/tenant');
    }
  }, [location]);

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "payment":
        navigate("/payment");
        break;
      case "maintenance":
        navigate("/maintenance");
        break;
      case "community":
        setActiveTab("community");
        break;
      case "booking":
        alert("Booking feature coming soon!");
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800";
      case "In Progress": return "bg-blue-100 text-blue-800";
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Submitted": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "text-red-600";
      case "Medium": return "text-orange-600";
      case "Low": return "text-green-600";
      case "Normal": return "text-blue-600";
      default: return "text-gray-600";
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success": return "🟢";
      case "warning": return "🟡";
      case "error": return "🔴";
      default: return "🔵";
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Home className="h-6 w-6 text-blue-600 animate-pulse" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 animate-fade-in">Tenant</Badge>
          </div>
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative">
              <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors" />
              {unreadNotifications.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{unreadNotifications.length}</span>
                </div>
              )}
            </div>
            
            {/* Emergency Contact */}
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>Emergency: +91 98765 43210</span>
            </div>
            
            <User className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors" />
            <Settings className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors" />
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
            Welcome back, Tenant! 👋
          </h1>
          <p className="text-gray-600 animate-fade-in">
            Unit 2C • Oak View Apartments • Rent: ₹95,000/month
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action) => (
            <Card
              key={action.action}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${hoveredCard === action.action ? 'scale-105' : ''}`}
              onMouseEnter={() => setHoveredCard(action.action)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleQuickAction(action.action)}
            >
              <CardContent className="p-4 text-center">
                <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mx-auto mb-3 transition-transform ${hoveredCard === action.action ? 'rotate-12 scale-110' : ''}`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-medium text-gray-900">{action.label}</p>
                <p className="text-xs text-gray-500 mt-1">{action.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Rent Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">Paid</div>
                  <p className="text-sm text-gray-600">Due Jan 1st</p>
                  <p className="text-xs text-green-600 mt-1">✓ On time</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹95,000</div>
                  <p className="text-sm text-gray-600">Due Feb 1st</p>
                  <p className="text-xs text-blue-600 mt-1">7 days remaining</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{maintenanceTickets.length}</div>
                  <p className="text-sm text-gray-600">Maintenance requests</p>
                  <p className="text-xs text-orange-600 mt-1">
                    {maintenanceTickets.filter(t => t.status === "Pending").length} pending
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{unreadNotifications.length}</div>
                  <p className="text-sm text-gray-600">Unread messages</p>
                  <p className="text-xs text-blue-600 mt-1">{announcements.length} announcements</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {maintenanceTickets.slice(0, 4).map((ticket) => (
                    <div 
                      key={ticket.id} 
                      className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${
                        ticket.type === 'new' ? 'bg-purple-50 border border-purple-200 animate-fade-in' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${
                          ticket.type === 'new' ? 'bg-purple-100' : 'bg-gray-200'
                        }`}>
                          <Wrench className={`w-4 h-4 ${
                            ticket.type === 'new' ? 'text-purple-600' : 'text-gray-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium flex items-center">
                            {ticket.title}
                            {ticket.type === 'new' && (
                              <Badge variant="secondary" className="ml-2 bg-purple-100 text-purple-800 text-xs">
                                New
                              </Badge>
                            )}
                          </p>
                          <p className="text-sm text-gray-600">
                            {ticket.type === 'new' ? `Request ID: ${ticket.requestId}` : `Submitted ${ticket.date}`}
                          </p>
                          {ticket.assignedTo && (
                            <p className="text-xs text-gray-500">Assigned to: {ticket.assignedTo}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                        {ticket.type === 'new' && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notifications Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Recent Notifications
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
                  >
                    Mark All Read
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.slice(0, 5).map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        notification.read ? 'bg-gray-50' : 'bg-blue-50 border border-blue-200'
                      }`}
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                        <div className="flex-1">
                          <p className={`text-sm ${notification.read ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(notification.timestamp).toLocaleString()}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments">
            <div className="space-y-6">
              {/* Payment Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">₹95,000</div>
                      <p className="text-sm text-green-700">Current Rent</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">₹1,90,000</div>
                      <p className="text-sm text-blue-700">Security Deposit</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">₹11,40,000</div>
                      <p className="text-sm text-purple-700">Total Paid (12 months)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment History */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {paymentHistory.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div>
                          <p className="font-medium">{payment.month}</p>
                          <p className="text-sm text-gray-600">
                            {payment.status === "Paid" ? `Paid on ${new Date(payment.paidDate).toLocaleDateString()}` : `Due ${new Date(payment.dueDate).toLocaleDateString()}`}
                          </p>
                          <p className="text-xs text-gray-500">
                            Method: {payment.method} • ID: {payment.transactionId}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">₹{payment.amount.toLocaleString('en-IN')}</p>
                          <Badge className={getStatusColor(payment.status)}>{payment.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Payment */}
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800">Upcoming Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-blue-900">February 2024 Rent</p>
                      <p className="text-blue-700">Due: February 1, 2024</p>
                      <p className="text-sm text-blue-600">7 days remaining</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-800">₹95,000</p>
                      <Button 
                        onClick={() => navigate("/payment")}
                        className="mt-2 bg-blue-600 hover:bg-blue-700"
                      >
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="maintenance">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Maintenance Requests</h2>
                <Button onClick={() => navigate("/maintenance")} className="bg-orange-600 hover:bg-orange-700">
                  <Wrench className="w-4 h-4 mr-2" />
                  New Request
                </Button>
              </div>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {maintenanceTickets.map((ticket) => (
                      <div 
                        key={ticket.id} 
                        className={`border rounded-lg p-4 transition-all duration-300 hover:shadow-md ${
                          ticket.type === 'new' ? 'border-purple-300 bg-purple-50' : ''
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium flex items-center">
                            {ticket.title}
                            {ticket.type === 'new' && (
                              <Badge variant="secondary" className="ml-2 bg-purple-100 text-purple-800 text-xs">
                                Just Submitted
                              </Badge>
                            )}
                          </h3>
                          <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                          <div>
                            <span>Priority: <span className={getPriorityColor(ticket.priority)}>{ticket.priority}</span></span>
                          </div>
                          <div>
                            <span>Assigned to: {ticket.assignedTo}</span>
                          </div>
                          <div>
                            <span>
                              {ticket.type === 'new' ? `Request ID: ${ticket.requestId}` : `Submitted: ${ticket.date}`}
                            </span>
                          </div>
                          <div>
                            <span>Est. Completion: {ticket.estimatedCompletion}</span>
                          </div>
                        </div>
                        
                        {ticket.type === 'new' && (
                          <div className="mt-3 p-2 bg-green-50 rounded text-sm text-green-700">
                            ✅ Your request has been received and will be reviewed by our maintenance team within 24 hours.
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Maintenance Tips */}
              <Card className="bg-yellow-50 border-yellow-200">
                <CardHeader>
                  <CardTitle className="text-yellow-800">Maintenance Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-yellow-700">
                    <li>• For emergencies, call +91 98765 43210 immediately</li>
                    <li>• Include photos when reporting issues for faster resolution</li>
                    <li>• Regular maintenance prevents major issues</li>
                    <li>• Report issues early to avoid escalation</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="community">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Community Announcements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {announcements.map((announcement) => (
                      <div key={announcement.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium">{announcement.title}</h3>
                          <Badge 
                            className={
                              announcement.priority === "High" ? "bg-red-100 text-red-800" :
                              announcement.priority === "Medium" ? "bg-orange-100 text-orange-800" :
                              "bg-green-100 text-green-800"
                            }
                          >
                            {announcement.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{announcement.content}</p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                          <span>Type: {announcement.type}</span>
                          <span>{announcement.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Community Features */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Amenities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Swimming Pool (6 AM - 10 PM)
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Gym (24/7 Access)
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Community Hall
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Children's Play Area
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 text-blue-500 mr-2" />
                        <span>Office: +91 80 1234 5678</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 text-red-500 mr-2" />
                        <span>Emergency: +91 98765 43210</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 text-green-500 mr-2" />
                        <span>info@oakviewapartments.com</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-purple-500 mr-2" />
                        <span>Office Hours: 9 AM - 6 PM</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TenantDashboard;