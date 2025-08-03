import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { 
  Users, 
  Building, 
  ArrowLeft, 
  Shield,
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  UserPlus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

const ServiceProviderManagement = () => {
  useSEO('serviceProviderManagement');
  
  const [activeTab, setActiveTab] = useState("providers");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterService, setFilterService] = useState("all");
  const navigate = useNavigate();

  const [serviceProviders, setServiceProviders] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      service: "Security Guard",
      agency: "SecureGuard Services",
      phone: "+91 98765 43210",
      email: "rajesh@secureguard.com",
      status: "active",
      rating: 4.8,
      experience: "5 years",
      shift: "Night (10 PM - 6 AM)",
      salary: 25000,
      joinDate: "2023-01-15",
      verificationStatus: "verified",
      documents: ["Aadhaar", "Police Verification", "Experience Certificate"],
      address: "Whitefield, Bangalore",
      emergencyContact: "+91 98765 43211"
    },
    {
      id: 2,
      name: "Lakshmi Devi",
      service: "Housekeeping",
      agency: "CleanHome Agency",
      phone: "+91 98765 43212",
      email: "lakshmi@cleanhome.com",
      status: "active",
      rating: 4.9,
      experience: "8 years",
      shift: "Morning (8 AM - 12 PM)",
      salary: 15000,
      joinDate: "2023-03-20",
      verificationStatus: "verified",
      documents: ["Aadhaar", "Police Verification", "Health Certificate"],
      address: "Marathahalli, Bangalore",
      emergencyContact: "+91 98765 43213"
    },
    {
      id: 3,
      name: "Suresh Babu",
      service: "Cook",
      agency: "TasteMakers",
      phone: "+91 98765 43214",
      email: "suresh@tastemakers.com",
      status: "pending",
      rating: 0,
      experience: "3 years",
      shift: "Evening (5 PM - 8 PM)",
      salary: 18000,
      joinDate: "2024-01-20",
      verificationStatus: "pending",
      documents: ["Aadhaar", "Health Certificate"],
      address: "Electronic City, Bangalore",
      emergencyContact: "+91 98765 43215"
    },
    {
      id: 4,
      name: "Priya Sharma",
      service: "Housekeeping",
      agency: "Independent",
      phone: "+91 98765 43216",
      email: "priya.sharma@email.com",
      status: "inactive",
      rating: 4.2,
      experience: "2 years",
      shift: "Afternoon (2 PM - 6 PM)",
      salary: 12000,
      joinDate: "2023-08-10",
      verificationStatus: "verified",
      documents: ["Aadhaar", "Police Verification"],
      address: "Koramangala, Bangalore",
      emergencyContact: "+91 98765 43217"
    }
  ]);

  const [agencies, setAgencies] = useState([
    {
      id: 1,
      name: "SecureGuard Services",
      type: "Security",
      contact: "+91 80 1234 5678",
      email: "info@secureguard.com",
      address: "MG Road, Bangalore",
      license: "SEC2023001",
      rating: 4.7,
      activeProviders: 15,
      verificationStatus: "verified"
    },
    {
      id: 2,
      name: "CleanHome Agency",
      type: "Housekeeping",
      contact: "+91 80 1234 5679",
      email: "contact@cleanhome.com",
      address: "Brigade Road, Bangalore",
      license: "CLN2023002",
      rating: 4.5,
      activeProviders: 25,
      verificationStatus: "verified"
    },
    {
      id: 3,
      name: "TasteMakers",
      type: "Cooking",
      contact: "+91 80 1234 5680",
      email: "hello@tastemakers.com",
      address: "Indiranagar, Bangalore",
      license: "COOK2023003",
      rating: 4.3,
      activeProviders: 8,
      verificationStatus: "pending"
    }
  ]);

  const serviceTypes = [
    "Security Guard",
    "Housekeeping",
    "Cook",
    "Gardener",
    "Electrician",
    "Plumber",
    "Maintenance"
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "inactive": return "bg-red-100 text-red-800";
      case "verified": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": case "verified": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "pending": return <Clock className="w-4 h-4 text-yellow-600" />;
      case "inactive": return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const filteredProviders = serviceProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.agency.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || provider.status === filterStatus;
    const matchesService = filterService === "all" || provider.service === filterService;
    
    return matchesSearch && matchesStatus && matchesService;
  });

  const handleStatusChange = (providerId: number, newStatus: string) => {
    setServiceProviders(prev => 
      prev.map(provider => 
        provider.id === providerId ? { ...provider, status: newStatus } : provider
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mr-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">Service Provider Management</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Service Provider Management</h1>
          <p className="text-gray-600">Manage security guards, housekeeping staff, cooks, and other service providers</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{serviceProviders.length}</div>
              <p className="text-blue-100 text-sm">{serviceProviders.filter(p => p.status === "active").length} active</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Verified Agencies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{agencies.filter(a => a.verificationStatus === "verified").length}</div>
              <p className="text-green-100 text-sm">out of {agencies.length} total</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{serviceProviders.filter(p => p.verificationStatus === "pending").length}</div>
              <p className="text-orange-100 text-sm">require approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(serviceProviders.filter(p => p.rating > 0).reduce((sum, p) => sum + p.rating, 0) / 
                  serviceProviders.filter(p => p.rating > 0).length).toFixed(1)}
              </div>
              <p className="text-purple-100 text-sm">overall satisfaction</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="providers">Service Providers</TabsTrigger>
            <TabsTrigger value="agencies">Agencies</TabsTrigger>
            <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="providers" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search providers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={filterService} onValueChange={setFilterService}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Services</SelectItem>
                      {serviceTypes.map(service => (
                        <SelectItem key={service} value={service}>{service}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Button>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Provider
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Providers List */}
            <Card>
              <CardHeader>
                <CardTitle>Service Providers ({filteredProviders.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredProviders.map((provider) => (
                    <div key={provider.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-medium">{provider.name}</h3>
                            <p className="text-sm text-gray-600">{provider.service} • {provider.agency}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className={getStatusColor(provider.status)} variant="secondary">
                                {provider.status}
                              </Badge>
                              <Badge className={getStatusColor(provider.verificationStatus)} variant="secondary">
                                {provider.verificationStatus}
                              </Badge>
                              {provider.rating > 0 && (
                                <div className="flex items-center">
                                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                  <span className="text-sm text-gray-600 ml-1">{provider.rating}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          {provider.status === "pending" && (
                            <Button 
                              size="sm" 
                              onClick={() => handleStatusChange(provider.id, "active")}
                            >
                              Approve
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Contact:</span>
                          <p className="font-medium">{provider.phone}</p>
                          <p className="text-gray-600">{provider.email}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Experience:</span>
                          <p className="font-medium">{provider.experience}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Shift:</span>
                          <p className="font-medium">{provider.shift}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Salary:</span>
                          <p className="font-medium">₹{provider.salary.toLocaleString('en-IN')}/month</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <span>Joined: {provider.joinDate} • Address: {provider.address}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500">Documents:</span>
                            {provider.documents.map((doc, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {doc}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="agencies" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Registered Agencies
                  <Button>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Agency
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agencies.map((agency) => (
                    <div key={agency.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-medium">{agency.name}</h3>
                          <p className="text-sm text-gray-600">{agency.type} Services</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getStatusColor(agency.verificationStatus)} variant="secondary">
                              {agency.verificationStatus}
                            </Badge>
                            <div className="flex items-center">
                              <Star className="w-3 h-3 text-yellow-500 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">{agency.rating}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="font-medium">{agency.activeProviders} Active Providers</p>
                          <p className="text-sm text-gray-600">License: {agency.license}</p>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Contact:</span>
                          <p className="font-medium">{agency.contact}</p>
                          <p className="text-gray-600">{agency.email}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Address:</span>
                          <p className="font-medium">{agency.address}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">View Details</Button>
                          <Button size="sm" variant="outline">Edit</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="enrollment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Enroll New Service Provider</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="Enter full name" />
                    </div>
                    
                    <div>
                      <Label htmlFor="service">Service Type *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceTypes.map(service => (
                            <SelectItem key={service} value={service}>{service}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" placeholder="+91 98765 43210" />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="email@example.com" />
                    </div>
                    
                    <div>
                      <Label htmlFor="agency">Agency</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select agency or Independent" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="independent">Independent</SelectItem>
                          {agencies.map(agency => (
                            <SelectItem key={agency.id} value={agency.name}>{agency.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="experience">Experience</Label>
                      <Input id="experience" placeholder="e.g., 5 years" />
                    </div>
                    
                    <div>
                      <Label htmlFor="salary">Monthly Salary</Label>
                      <Input id="salary" type="number" placeholder="25000" />
                    </div>
                    
                    <div>
                      <Label htmlFor="shift">Work Shift</Label>
                      <Input id="shift" placeholder="e.g., Morning (8 AM - 12 PM)" />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" placeholder="Enter complete address" />
                  </div>
                  
                  <div>
                    <Label htmlFor="emergency">Emergency Contact</Label>
                    <Input id="emergency" placeholder="+91 98765 43211" />
                  </div>
                  
                  <div className="space-y-4">
                    <Label>Required Documents</Label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <input type="file" className="hidden" id="aadhaar" />
                        <label htmlFor="aadhaar" className="cursor-pointer">
                          <Shield className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">Upload Aadhaar Card</p>
                        </label>
                      </div>
                      
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <input type="file" className="hidden" id="police" />
                        <label htmlFor="police" className="cursor-pointer">
                          <Shield className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">Upload Police Verification</p>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button type="submit" className="flex-1">Enroll Service Provider</Button>
                    <Button type="button" variant="outline">Save as Draft</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Service Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {serviceTypes.map(service => {
                      const count = serviceProviders.filter(p => p.service === service).length;
                      const percentage = serviceProviders.length > 0 ? (count / serviceProviders.length) * 100 : 0;
                      
                      return (
                        <div key={service} className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm font-medium">{service}</span>
                            <span className="text-sm text-gray-600">{count} providers</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Average Rating</span>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                        <span className="font-medium">
                          {(serviceProviders.filter(p => p.rating > 0).reduce((sum, p) => sum + p.rating, 0) / 
                            serviceProviders.filter(p => p.rating > 0).length).toFixed(1)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Active Providers</span>
                      <span className="font-medium">{serviceProviders.filter(p => p.status === "active").length}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Pending Verification</span>
                      <span className="font-medium">{serviceProviders.filter(p => p.verificationStatus === "pending").length}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Total Monthly Cost</span>
                      <span className="font-medium">
                        ₹{serviceProviders.filter(p => p.status === "active").reduce((sum, p) => sum + p.salary, 0).toLocaleString('en-IN')}
                      </span>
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

export default ServiceProviderManagement;