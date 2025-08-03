import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useNavigate } from "react-router-dom";
import { 
  Calendar as CalendarIcon, 
  Building, 
  ArrowLeft, 
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  User,
  Home
} from "lucide-react";
import { format } from "date-fns";

const LeaseExtension = () => {
  useSEO('leaseExtension');
  
  const [selectedDuration, setSelectedDuration] = useState("");
  const [startDate, setStartDate] = useState<Date>();
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const navigate = useNavigate();

  const [currentLease, setCurrentLease] = useState({
    startDate: "2023-01-01",
    endDate: "2024-12-31",
    monthlyRent: 95000,
    securityDeposit: 190000,
    unit: "2C",
    property: "Oak View Apartments"
  });

  const [extensionRequests, setExtensionRequests] = useState([
    {
      id: 1,
      duration: "90 days",
      requestDate: "2024-01-15",
      status: "pending",
      reason: "Job relocation delayed",
      newEndDate: "2025-03-31",
      adminComments: ""
    },
    {
      id: 2,
      duration: "60 days",
      requestDate: "2023-11-20",
      status: "approved",
      reason: "House hunting extension",
      newEndDate: "2024-02-29",
      adminComments: "Approved with standard terms"
    }
  ]);

  const extensionOptions = [
    { value: "60", label: "60 Days", description: "2 months extension" },
    { value: "75", label: "75 Days", description: "2.5 months extension" },
    { value: "90", label: "90 Days", description: "3 months extension" }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDuration || !startDate || !reason.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setRequestSubmitted(true);
      
      // Add new request to the list
      const newRequest = {
        id: Date.now(),
        duration: `${selectedDuration} days`,
        requestDate: new Date().toISOString().split('T')[0],
        status: "pending" as const,
        reason: reason,
        newEndDate: new Date(startDate.getTime() + parseInt(selectedDuration) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        adminComments: ""
      };
      
      setExtensionRequests(prev => [newRequest, ...prev]);
      
      // Reset form
      setSelectedDuration("");
      setStartDate(undefined);
      setReason("");
      
      // Redirect after 3 seconds
      setTimeout(() => {
        navigate('/tenant');
      }, 3000);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "pending": return <Clock className="w-4 h-4 text-yellow-600" />;
      case "rejected": return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  if (requestSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Extension Request Submitted!</h2>
            <p className="text-gray-600 mb-4">
              Your lease extension request for {selectedDuration} days has been submitted successfully.
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p><strong>Request ID:</strong> EXT-2024-{Math.floor(Math.random() * 1000).toString().padStart(3, '0')}</p>
              <p><strong>Duration:</strong> {selectedDuration} days</p>
              <p><strong>Status:</strong> Pending Owner Approval</p>
              <p><strong>Expected Response:</strong> Within 3-5 business days</p>
            </div>
            <p className="text-sm text-gray-500 mt-4">Redirecting to dashboard...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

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
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">Lease Extension</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Lease Extension Request</h1>
          <p className="text-gray-600">
            Unit {currentLease.unit} • {currentLease.property} • Current lease ends: {currentLease.endDate}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Lease Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="w-5 h-5 mr-2" />
                  Current Lease Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Lease Period</p>
                    <p className="font-medium">{currentLease.startDate} to {currentLease.endDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Monthly Rent</p>
                    <p className="font-medium">₹{currentLease.monthlyRent.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Security Deposit</p>
                    <p className="font-medium">₹{currentLease.securityDeposit.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Days Remaining</p>
                    <p className="font-medium text-orange-600">
                      {Math.ceil((new Date(currentLease.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Extension Request Form */}
            <Card>
              <CardHeader>
                <CardTitle>Request Extension</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Extension Duration */}
                  <div>
                    <Label className="text-base font-medium">Extension Duration *</Label>
                    <RadioGroup value={selectedDuration} onValueChange={setSelectedDuration} className="mt-3">
                      {extensionOptions.map((option) => (
                        <div key={option.value} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                          <RadioGroupItem value={option.value} id={option.value} />
                          <div className="flex-1">
                            <Label htmlFor={option.value} className="font-medium cursor-pointer">
                              {option.label}
                            </Label>
                            <p className="text-sm text-gray-600">{option.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">
                              ₹{Math.round((currentLease.monthlyRent / 30) * parseInt(option.value)).toLocaleString('en-IN')}
                            </p>
                            <p className="text-xs text-gray-500">Estimated cost</p>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Extension Start Date */}
                  <div>
                    <Label className="text-base font-medium">Extension Start Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal mt-2"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate ? format(startDate, "PPP") : "Select start date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={startDate}
                          onSelect={setStartDate}
                          initialFocus
                          disabled={(date) => date < new Date(currentLease.endDate)}
                        />
                      </PopoverContent>
                    </Popover>
                    <p className="text-sm text-gray-600 mt-1">
                      Extension can start from current lease end date: {currentLease.endDate}
                    </p>
                  </div>

                  {/* Reason */}
                  <div>
                    <Label htmlFor="reason" className="text-base font-medium">Reason for Extension *</Label>
                    <Textarea
                      id="reason"
                      placeholder="Please provide a detailed reason for requesting the lease extension..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={4}
                      className="mt-2"
                      required
                    />
                    <p className="text-sm text-gray-600 mt-1">
                      Provide a clear explanation to help expedite the approval process
                    </p>
                  </div>

                  {/* Cost Calculation */}
                  {selectedDuration && (
                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="pt-4">
                        <h4 className="font-medium text-blue-800 mb-3">Cost Breakdown</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Daily rent rate:</span>
                            <span>₹{Math.round(currentLease.monthlyRent / 30).toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Extension period:</span>
                            <span>{selectedDuration} days</span>
                          </div>
                          <div className="flex justify-between font-medium text-blue-800 border-t pt-2">
                            <span>Total extension cost:</span>
                            <span>₹{Math.round((currentLease.monthlyRent / 30) * parseInt(selectedDuration)).toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Button 
                    type="submit" 
                    disabled={isSubmitting || !selectedDuration || !startDate || !reason.trim()}
                    className="w-full h-12 text-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Submitting Request...
                      </>
                    ) : (
                      'Submit Extension Request'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Previous Requests */}
            <Card>
              <CardHeader>
                <CardTitle>Previous Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {extensionRequests.map((request) => (
                    <div key={request.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{request.duration}</span>
                        <Badge className={getStatusColor(request.status)} variant="secondary">
                          {request.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{request.reason}</p>
                      <p className="text-xs text-gray-500">Requested: {request.requestDate}</p>
                      {request.adminComments && (
                        <p className="text-xs text-blue-600 mt-1">Note: {request.adminComments}</p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Important Information */}
            <Card className="bg-yellow-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="text-yellow-800">Important Information</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-yellow-700">
                  <li>• Extension requests must be submitted at least 30 days before lease expiry</li>
                  <li>• Maximum extension period is 90 days</li>
                  <li>• Rent will be calculated on a daily basis</li>
                  <li>• Owner approval is required for all extensions</li>
                  <li>• Security deposit terms remain unchanged</li>
                  <li>• Extension fee is non-refundable once approved</li>
                </ul>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-800">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm text-blue-700">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>Property Manager: John Smith</span>
                  </div>
                  <div className="flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    <span>Response time: 3-5 business days</span>
                  </div>
                  <p className="text-xs">
                    For urgent matters, contact the property office directly.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaseExtension;