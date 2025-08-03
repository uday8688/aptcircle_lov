import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Wrench, 
  Building, 
  ArrowLeft, 
  CheckCircle,
  Camera,
  AlertTriangle,
  Clock,
  User,
  Phone,
  Mail,
  Upload
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Maintenance = () => {
  const [formData, setFormData] = useState({
    category: "",
    priority: "",
    title: "",
    description: "",
    location: "",
    preferredTime: "",
    contactMethod: "phone",
    urgency: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setRequestSubmitted(true);
      
      // Redirect back to dashboard after 3 seconds
      setTimeout(() => {
        navigate('/tenant?from=maintenance');
      }, 3000);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files].slice(0, 5)); // Max 5 files
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  if (requestSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Request Submitted!</h2>
            <p className="text-gray-600 mb-4">Your maintenance request has been submitted successfully. Our team will review it shortly.</p>
            <div className="space-y-2 text-sm text-gray-500">
              <p><strong>Request ID:</strong> MNT-2024-{Math.floor(Math.random() * 1000).toString().padStart(3, '0')}</p>
              <p><strong>Priority:</strong> {formData.priority}</p>
              <p><strong>Category:</strong> {formData.category}</p>
              <p><strong>Expected Response:</strong> {
                formData.priority === 'emergency' ? 'Within 1 hour' :
                formData.priority === 'urgent' ? 'Within 24 hours' :
                formData.priority === 'normal' ? 'Within 2-3 days' :
                'Within 1 week'
              }</p>
            </div>
            <p className="text-sm text-gray-500 mt-4">Redirecting to dashboard...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isFormValid = formData.title && formData.description && formData.category && formData.priority;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link to="/tenant">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-orange-600" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-orange-100 text-orange-800">Maintenance</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Report Maintenance Issue</h1>
          <p className="text-gray-600">Unit 2C • Oak View Apartments • 123 Oak Street, Bangalore</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Issue Category */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Wrench className="w-5 h-5 mr-2" />
                Issue Category *
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select onValueChange={(value) => handleInputChange('category', value)} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plumbing">🚿 Plumbing (Leaks, Clogs, Water Pressure)</SelectItem>
                  <SelectItem value="electrical">⚡ Electrical (Outlets, Lighting, Circuit Issues)</SelectItem>
                  <SelectItem value="hvac">❄️ HVAC/Air Conditioning (Heating, Cooling, Ventilation)</SelectItem>
                  <SelectItem value="appliances">🏠 Appliances (Refrigerator, Washer, Dryer)</SelectItem>
                  <SelectItem value="doors-windows">🚪 Doors & Windows (Locks, Handles, Glass)</SelectItem>
                  <SelectItem value="flooring">🏗️ Flooring (Tiles, Carpet, Hardwood)</SelectItem>
                  <SelectItem value="pest-control">🐛 Pest Control (Insects, Rodents)</SelectItem>
                  <SelectItem value="security">🔒 Security (Locks, Alarms, Access)</SelectItem>
                  <SelectItem value="painting">🎨 Painting & Wall Repairs</SelectItem>
                  <SelectItem value="other">🔧 Other (Please specify in description)</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Priority Level */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Priority Level *
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={formData.priority} 
                onValueChange={(value) => handleInputChange('priority', value)}
                className="space-y-3"
                required
              >
                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-red-50 cursor-pointer">
                  <RadioGroupItem value="emergency" id="emergency" />
                  <div className="flex-1">
                    <Label htmlFor="emergency" className="font-medium cursor-pointer text-red-600">
                      🚨 Emergency (Immediate Response Required)
                    </Label>
                    <p className="text-sm text-gray-600">Safety hazard, no water/electricity, gas leak, security breach</p>
                    <p className="text-xs text-red-500">Response time: Within 1 hour</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-orange-50 cursor-pointer">
                  <RadioGroupItem value="urgent" id="urgent" />
                  <div className="flex-1">
                    <Label htmlFor="urgent" className="font-medium cursor-pointer text-orange-600">
                      ⚠️ Urgent (High Priority)
                    </Label>
                    <p className="text-sm text-gray-600">Major inconvenience, needs attention within 24 hours</p>
                    <p className="text-xs text-orange-500">Response time: Within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-yellow-50 cursor-pointer">
                  <RadioGroupItem value="normal" id="normal" />
                  <div className="flex-1">
                    <Label htmlFor="normal" className="font-medium cursor-pointer text-yellow-600">
                      📋 Normal (Standard Priority)
                    </Label>
                    <p className="text-sm text-gray-600">Standard maintenance, can wait a few days</p>
                    <p className="text-xs text-yellow-600">Response time: Within 2-3 days</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-green-50 cursor-pointer">
                  <RadioGroupItem value="low" id="low" />
                  <div className="flex-1">
                    <Label htmlFor="low" className="font-medium cursor-pointer text-green-600">
                      📝 Low Priority (Non-Urgent)
                    </Label>
                    <p className="text-sm text-gray-600">Minor issue, cosmetic, can be scheduled</p>
                    <p className="text-xs text-green-600">Response time: Within 1 week</p>
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Issue Details */}
          <Card>
            <CardHeader>
              <CardTitle>Issue Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Issue Title *</Label>
                <Input 
                  id="title"
                  placeholder="Brief description of the issue (e.g., 'Kitchen faucet dripping')"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  required
                  maxLength={100}
                />
                <p className="text-xs text-gray-500 mt-1">{formData.title.length}/100 characters</p>
              </div>

              <div>
                <Label htmlFor="location">Specific Location</Label>
                <Input 
                  id="location"
                  placeholder="e.g., Kitchen sink, Master bedroom, Living room, Bathroom #2"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea 
                  id="description"
                  placeholder="Please provide detailed information about the issue:
• What exactly is the problem?
• When did it start?
• How often does it occur?
• Any steps you've already taken?
• Any relevant details that might help our team..."
                  rows={6}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  required
                  maxLength={1000}
                />
                <p className="text-xs text-gray-500 mt-1">{formData.description.length}/1000 characters</p>
              </div>
            </CardContent>
          </Card>

          {/* Photo Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Camera className="w-5 h-5 mr-2" />
                Photos (Optional but Recommended)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Click to upload photos of the issue</p>
                    <p className="text-sm text-gray-500 mt-1">Helps our team understand the problem better (Max 5 files, 10MB each)</p>
                  </label>
                </div>
                
                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Uploaded Files:</p>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm">{file.name}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeFile(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Preferred Time & Contact */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Preferred Time for Service
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select onValueChange={(value) => handleInputChange('preferredTime', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select preferred time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">🌅 Morning (8 AM - 12 PM)</SelectItem>
                    <SelectItem value="afternoon">☀️ Afternoon (12 PM - 5 PM)</SelectItem>
                    <SelectItem value="evening">🌆 Evening (5 PM - 8 PM)</SelectItem>
                    <SelectItem value="weekend">📅 Weekend Only</SelectItem>
                    <SelectItem value="anytime">⏰ Anytime (Most Flexible)</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preferred Contact Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup 
                  value={formData.contactMethod} 
                  onValueChange={(value) => handleInputChange('contactMethod', value)}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="phone" id="phone" />
                    <Label htmlFor="phone">📞 Phone Call</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sms" id="sms" />
                    <Label htmlFor="sms">💬 SMS/Text</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="email" id="email" />
                    <Label htmlFor="email">📧 Email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="app" id="app" />
                    <Label htmlFor="app">📱 App Notification</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-800">
                <User className="w-5 h-5 mr-2" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-blue-700">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span><strong>Primary Contact:</strong> +91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span><strong>Email:</strong> tenant@example.com</span>
                </div>
                <div className="flex items-center">
                  <Building className="w-4 h-4 mr-2" />
                  <span><strong>Unit:</strong> 2C, Oak View Apartments</span>
                </div>
                <p className="text-xs text-blue-600 mt-3">
                  Our maintenance team will contact you using your preferred method to schedule the service
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button 
            type="submit"
            disabled={isSubmitting || !isFormValid}
            className="w-full h-12 text-lg bg-orange-600 hover:bg-orange-700 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Submitting Request...
              </>
            ) : (
              'Submit Maintenance Request'
            )}
          </Button>

          {!isFormValid && (
            <p className="text-sm text-red-600 text-center">
              Please fill in all required fields (marked with *)
            </p>
          )}

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              For emergency issues, please call our 24/7 hotline: <strong>+91 98765 43210</strong>
            </p>
            <p className="text-xs text-gray-500">
              Emergency issues include: Gas leaks, electrical hazards, water flooding, security breaches, or any immediate safety concerns
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Maintenance;