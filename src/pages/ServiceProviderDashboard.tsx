import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { 
  Wrench, 
  Calendar, 
  DollarSign,
  Clock,
  MapPin,
  Star,
  Bell,
  User,
  Settings,
  Building,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  LogOut,
  TrendingUp,
  FileText,
  Camera
} from "lucide-react";

const ServiceProviderDashboard = () => {
  useSEO('vendorDashboard');
  
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([
    { id: "1", message: "New emergency job assigned", type: "urgent", timestamp: "2024-01-20T10:00:00Z" },
    { id: "2", message: "Payment received for Job #1234", type: "payment", timestamp: "2024-01-20T09:30:00Z" },
    { id: "3", message: "Customer review received", type: "review", timestamp: "2024-01-19T15:00:00Z" }
  ]);

  const [todaySchedule, setTodaySchedule] = useState([
    {
      id: 1,
      title: "Kitchen faucet repair",
      unit: "4B",
      property: "Sunset Apartments",
      time: "9:00 AM - 11:00 AM",
      status: "scheduled",
      priority: "medium",
      customer: "John Doe",
      phone: "+91 98765 43210",
      address: "123 Sunset Street, Bangalore"
    },
    {
      id: 2,
      title: "HVAC maintenance",
      unit: "2A",
      property: "Green Valley Complex",
      time: "2:00 PM - 4:00 PM",
      status: "scheduled",
      priority: "low",
      customer: "Jane Smith",
      phone: "+91 98765 43211",
      address: "456 Green Valley Road, Bangalore"
    },
    {
      id: 3,
      title: "Emergency water leak",
      unit: "3C",
      property: "Oak View Apartments",
      time: "ASAP",
      status: "urgent",
      priority: "high",
      customer: "Mike Wilson",
      phone: "+91 98765 43212",
      address: "789 Oak Street, Bangalore"
    }
  ]);

  const [activeJobs, setActiveJobs] = useState([
    {
      id: 1,
      title: "Emergency: Water leak",
      unit: "3C",
      property: "Oak View Apartments",
      priority: "High",
      status: "Pending",
      assignedTime: "2 hours ago",
      estimatedDuration: "2-3 hours",
      cost: 5500
    },
    {
      id: 2,
      title: "Toilet repair",
      unit: "1D",
      property: "Maple Heights",
      priority: "Normal",
      status: "In Progress",
      assignedTime: "Yesterday",
      estimatedDuration: "1-2 hours",
      cost: 2500
    },
    {
      id: 3,
      title: "Garbage disposal fix",
      unit: "2B",
      property: "Pine Complex",
      priority: "Low",
      status: "Completed",
      assignedTime: "2 days ago",
      estimatedDuration: "1 hour",
      cost: 1500
    }
  ]);

  const [earnings, setEarnings] = useState({
    thisMonth: 336750,
    target: 396000,
    paid: 253440,
    pending: 83160,
    jobsCompleted: 23,
    averageRating: 4.8,
    completionRate: 96,
    responseTime: 2.5
  });

  const [reviews, setReviews] = useState([
    {
      id: 1,
      unit: "2A",
      rating: 5,
      comment: "Fast and professional service!",
      customer: "Sarah Johnson",
      date: "2024-01-19"
    },
    {
      id: 2,
      unit: "1B",
      rating: 4,
      comment: "Good work, arrived on time.",
      customer: "Mike Chen",
      date: "2024-01-18"
    },
    {
      id: 3,
      unit: "3A",
      rating: 5,
      comment: "Excellent service, very knowledgeable.",
      customer: "Lisa Rodriguez",
      date: "2024-01-17"
    }
  ]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const handleJobAction = (jobId: number, action: 'accept' | 'start' | 'complete') => {
    setActiveJobs(prev => 
      prev.map(job => 
        job.id === jobId ? { 
          ...job, 
          status: action === 'accept' ? 'Accepted' : 
                 action === 'start' ? 'In Progress' : 'Completed' 
        } : job
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800";
      case "In Progress": return "bg-blue-100 text-blue-800";
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Accepted": return "bg-purple-100 text-purple-800";
      case "urgent": return "bg-red-100 text-red-800";
      case "scheduled": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": case "high": return "text-red-600";
      case "Medium": case "medium": return "text-orange-600";
      case "Low": case "low": return "text-green-600";
      case "Normal": return "text-blue-600";
      default: return "text-gray-600";
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-orange-100 text-orange-800">Service Provider</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-orange-600 transition-colors" />
              {unreadNotifications.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{unreadNotifications.length}</span>
                </div>
              )}
            </div>
            <User className="h-5 w-5 text-gray-600 cursor-pointer hover:text-orange-600 transition-colors" />
            <Settings className="h-5 w-5 text-gray-600 cursor-pointer hover:text-orange-600 transition-colors" />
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, ABC Plumbing! 🔧</h1>
          <p className="text-gray-600">Manage your service requests and schedule • License: PL12345 • Rating: {earnings.averageRating}⭐</p>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeJobs.filter(j => j.status !== "Completed").length}</div>
              <p className="text-blue-100 text-sm">{activeJobs.filter(j => j.status === "urgent").length} urgent</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{earnings.thisMonth.toLocaleString('en-IN')}</div>
              <p className="text-green-100 text-sm">earnings</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{earnings.averageRating}</div>
              <p className="text-orange-100 text-sm">out of 5 stars</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{earnings.completionRate}%</div>
              <p className="text-purple-100 text-sm">on-time delivery</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="jobs">Active Jobs</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Today's Schedule */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Today's Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {todaySchedule.map((job) => (
                        <div key={job.id} className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                          job.status === 'urgent' ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'
                        }`}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <div className={`w-3 h-3 rounded-full ${
                                job.status === 'urgent' ? 'bg-red-500' : 'bg-blue-500'
                              }`}></div>
                              <div>
                                <p className="font-medium">{job.title}</p>
                                <p className="text-sm text-gray-600">Unit {job.unit} • {job.time}</p>
                                <p className="text-xs text-gray-500 flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {job.property}
                                </p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(job.status)}>
                              {job.status === 'urgent' ? 'URGENT' : 'Scheduled'}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                              <p>Customer: {job.customer}</p>
                              <p className="flex items-center">
                                <Phone className="w-3 h-3 mr-1" />
                                {job.phone}
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" className={job.status === 'urgent' ? 'bg-red-600 hover:bg-red-700' : ''}>
                                {job.status === 'urgent' ? 'Accept Emergency' : 'Start Job'}
                              </Button>
                              <Button size="sm" variant="outline">Details</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Reviews */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="w-5 h-5 mr-2" />
                      Recent Reviews
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {reviews.slice(0, 3).map((review) => (
                        <div key={review.id} className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex text-yellow-500">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                              ))}
                            </div>
                            <span className="text-xs text-gray-600">Unit {review.unit} • {review.date}</span>
                          </div>
                          <p className="text-sm text-gray-700 italic">"{review.comment}"</p>
                          <p className="text-xs text-gray-600 mt-1">- {review.customer}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Performance Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average Rating</span>
                        <span className="font-medium flex items-center">
                          {earnings.averageRating} <Star className="w-3 h-3 ml-1 text-yellow-500" />
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jobs Completed</span>
                        <span className="font-medium">{earnings.jobsCompleted}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">On-Time Rate</span>
                        <span className="font-medium">{earnings.completionRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Response Time</span>
                        <span className="font-medium">{earnings.responseTime} hrs</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Calendar className="w-4 h-4 mr-2" />
                        Update Availability
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Submit Invoice
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Wrench className="w-4 h-4 mr-2" />
                        Job History
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Camera className="w-4 h-4 mr-2" />
                        Upload Photos
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Emergency Contact */}
                <Card className="bg-red-50 border-red-200">
                  <CardHeader>
                    <CardTitle className="text-red-800">Emergency Support</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-red-700">
                        <Phone className="w-4 h-4 mr-2" />
                        <span>24/7 Hotline: +91 98765 43210</span>
                      </div>
                      <div className="flex items-center text-red-700">
                        <Mail className="w-4 h-4 mr-2" />
                        <span>emergency@aptcircle.com</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Schedule</CardTitle>
                <CardDescription>Manage your appointments and availability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todaySchedule.map((job) => (
                    <div key={job.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium">{job.title}</h3>
                          <p className="text-sm text-gray-600">{job.property} - Unit {job.unit}</p>
                          <p className="text-sm text-gray-600">{job.address}</p>
                        </div>
                        <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Time:</span>
                          <p className="font-medium">{job.time}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Priority:</span>
                          <p className={`font-medium ${getPriorityColor(job.priority)}`}>{job.priority}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Customer:</span>
                          <p className="font-medium">{job.customer}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Contact:</span>
                          <p className="font-medium">{job.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 mt-3">
                        <Button size="sm">Start Job</Button>
                        <Button size="sm" variant="outline">Reschedule</Button>
                        <Button size="sm" variant="outline">Contact Customer</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="w-5 h-5 mr-2" />
                  Active Service Requests
                </CardTitle>
                <CardDescription>Manage your ongoing work</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <div key={job.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          {job.priority === "High" ? (
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          ) : job.status === "Completed" ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <Clock className="w-5 h-5 text-orange-500" />
                          )}
                          <div>
                            <p className="font-medium">{job.title}</p>
                            <p className="text-sm text-gray-600">{job.property} - Unit {job.unit}</p>
                            <p className="text-xs text-gray-500">Assigned {job.assignedTime}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-gray-500">Priority:</span>
                          <p className={`font-medium ${getPriorityColor(job.priority)}`}>{job.priority}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Duration:</span>
                          <p className="font-medium">{job.estimatedDuration}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Cost:</span>
                          <p className="font-medium">₹{job.cost.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        {job.status === "Pending" && (
                          <Button size="sm" onClick={() => handleJobAction(job.id, 'accept')}>
                            Accept Job
                          </Button>
                        )}
                        {job.status === "Accepted" && (
                          <Button size="sm" onClick={() => handleJobAction(job.id, 'start')}>
                            Start Work
                          </Button>
                        )}
                        {job.status === "In Progress" && (
                          <Button size="sm" onClick={() => handleJobAction(job.id, 'complete')}>
                            Mark Complete
                          </Button>
                        )}
                        <Button size="sm" variant="outline">View Details</Button>
                        <Button size="sm" variant="outline">Contact Customer</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings">
            <div className="space-y-6">
              {/* Earnings Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Earnings Overview
                  </CardTitle>
                  <CardDescription>Your payment and earnings summary</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">January Earnings Progress</span>
                        <span className="text-sm text-gray-600">₹{earnings.thisMonth.toLocaleString('en-IN')} / ₹{earnings.target.toLocaleString('en-IN')} target</span>
                      </div>
                      <Progress value={(earnings.thisMonth / earnings.target) * 100} className="h-3" />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-xl font-bold text-green-600">₹{earnings.paid.toLocaleString('en-IN')}</div>
                        <p className="text-xs text-green-700">Paid</p>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-xl font-bold text-orange-600">₹{earnings.pending.toLocaleString('en-IN')}</div>
                        <p className="text-xs text-orange-700">Pending</p>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-xl font-bold text-blue-600">{earnings.jobsCompleted}</div>
                        <p className="text-xs text-blue-700">Jobs Completed</p>
                      </div>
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
                  <div className="space-y-3">
                    {Array.from({ length: 5 }, (_, i) => (
                      <div key={i} className="flex justify-between items-center p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">Payment #{1234 + i}</p>
                          <p className="text-sm text-gray-600">Jan {20 - i}, 2024</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">₹{(15000 + i * 2500).toLocaleString('en-IN')}</p>
                          <Badge className="bg-green-100 text-green-800">Paid</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Invoice Generation */}
              <Card>
                <CardHeader>
                  <CardTitle>Generate Invoice</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">Create invoices for completed jobs</p>
                    <Button className="w-full">
                      <FileText className="w-4 h-4 mr-2" />
                      Generate New Invoice
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Service Provider Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Business Information</h4>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="text-gray-500">Business Name:</span>
                          <p className="font-medium">ABC Plumbing Services</p>
                        </div>
                        <div>
                          <span className="text-gray-500">License Number:</span>
                          <p className="font-medium">PL12345</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Specialization:</span>
                          <p className="font-medium">Plumbing, Water Heaters, Pipe Repairs</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Experience:</span>
                          <p className="font-medium">8 years</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3">Contact Information</h4>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="text-gray-500">Phone:</span>
                          <p className="font-medium">+91 98765 43210</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Email:</span>
                          <p className="font-medium">abc.plumbing@email.com</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Service Area:</span>
                          <p className="font-medium">Bangalore, Whitefield, Electronic City</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Availability:</span>
                          <p className="font-medium">Mon-Sat, 8 AM - 8 PM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Button variant="outline">Edit Profile</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Reviews & Ratings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold">{earnings.averageRating}</div>
                        <div className="flex text-yellow-500 justify-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">Average Rating</p>
                      </div>
                      <div className="flex-1">
                        <div className="space-y-2">
                          {[5, 4, 3, 2, 1].map((rating) => (
                            <div key={rating} className="flex items-center space-x-2">
                              <span className="text-sm w-8">{rating}★</span>
                              <Progress value={rating === 5 ? 75 : rating === 4 ? 20 : 5} className="h-2" />
                              <span className="text-sm text-gray-600 w-8">{rating === 5 ? '75%' : rating === 4 ? '20%' : '5%'}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {reviews.map((review) => (
                        <div key={review.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex text-yellow-500">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                            <span className="text-xs text-gray-600">{review.date}</span>
                          </div>
                          <p className="text-sm text-gray-700">"{review.comment}"</p>
                          <p className="text-xs text-gray-600 mt-1">- {review.customer} (Unit {review.unit})</p>
                        </div>
                      ))}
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

export default ServiceProviderDashboard;