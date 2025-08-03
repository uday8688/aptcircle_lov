import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import { 
  Shield, 
  Upload, 
  FileText, 
  CheckCircle, 
  Clock, 
  XCircle,
  AlertTriangle,
  Building,
  ArrowLeft,
  Eye,
  Download,
  User,
  Camera,
  Phone,
  Mail,
  HelpCircle,
  RefreshCw,
  Info,
  Zap,
  FileCheck,
  AlertCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

const BackgroundVerification = () => {
  useSEO('backgroundVerification');
  
  const [activeTab, setActiveTab] = useState("status");
  const [uploadedDocs, setUploadedDocs] = useState<File[]>([]);
  const [verificationMethod, setVerificationMethod] = useState<'aadhaar' | 'alternative'>('aadhaar');
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [rejectionModal, setRejectionModal] = useState<any>(null);
  const [faqOpen, setFaqOpen] = useState<string | null>(null);
  const [ocrData, setOcrData] = useState<any>({});
  const [realTimeStatus, setRealTimeStatus] = useState<any>({});
  const navigate = useNavigate();

  const [verificationData, setVerificationData] = useState({
    personalInfo: {
      fullName: "John Doe",
      email: "john@email.com",
      phone: "+91 98765 43210",
      address: "123 Main Street, Bangalore",
      emergencyContact: "+91 98765 43211",
      dateOfBirth: "",
      panNumber: "",
      voterIdNumber: ""
    },
    documents: [
      { 
        id: 1, 
        type: "Aadhaar Card", 
        status: "verified", 
        uploadDate: "2024-01-15", 
        fileName: "aadhaar.pdf",
        apiResponse: { confidence: 98, extractedData: { name: "John Doe", number: "XXXX-XXXX-1234" } }
      },
      { 
        id: 2, 
        type: "PAN Card", 
        status: "verified", 
        uploadDate: "2024-01-15", 
        fileName: "pan.pdf",
        apiResponse: { confidence: 95, extractedData: { name: "John Doe", panNumber: "ABCDE1234F" } }
      },
      { 
        id: 3, 
        type: "Employment Letter", 
        status: "pending", 
        uploadDate: "2024-01-20", 
        fileName: "employment.pdf",
        estimatedTime: "2-4 hours"
      },
      { 
        id: 4, 
        type: "Bank Statement", 
        status: "under_review", 
        uploadDate: "2024-01-18", 
        fileName: "bank_statement.pdf",
        estimatedTime: "1-2 business days"
      },
      { 
        id: 5, 
        type: "Selfie Verification", 
        status: "rejected", 
        uploadDate: "2024-01-10", 
        fileName: "selfie.jpg", 
        rejectionReason: "Image quality too low. Please ensure good lighting and clear face visibility.",
        suggestedAction: "Retake photo in good lighting"
      }
    ],
    verificationProgress: 75,
    overallStatus: "under_review",
    submissionDate: "2024-01-15",
    expectedCompletion: "2024-01-25",
    alternativeFlow: false
  });

  // Alternative verification document types
  const alternativeDocuments = [
    { type: "PAN Card", required: true, description: "Permanent Account Number card", icon: FileText },
    { type: "Selfie Verification", required: true, description: "Clear selfie for face matching", icon: Camera },
    { type: "Voter ID", required: false, description: "Voter identification card", icon: FileCheck },
    { type: "Bank Statement", required: false, description: "Last 3 months bank statement", icon: FileText },
    { type: "Driving License", required: false, description: "Valid driving license", icon: FileCheck }
  ];

  const requiredDocuments = [
    { type: "Aadhaar Card", required: true, description: "Government issued identity proof", icon: Shield },
    { type: "PAN Card", required: true, description: "Permanent Account Number card", icon: FileText },
    { type: "Employment Letter", required: true, description: "Current employment verification", icon: FileCheck },
    { type: "Bank Statement", required: true, description: "Last 3 months bank statement", icon: FileText },
    { type: "Police Verification", required: false, description: "Police clearance certificate", icon: Shield },
    { type: "Previous Rental Agreement", required: false, description: "Previous rental history", icon: FileText },
    { type: "Salary Slips", required: true, description: "Last 3 months salary slips", icon: FileText },
    { type: "Photo ID", required: true, description: "Recent passport size photograph", icon: Camera }
  ];

  const faqs = [
    {
      question: "Why is my document rejected?",
      answer: "Documents are typically rejected due to poor image quality, unclear text, expired documents, or mismatched information. Ensure your documents are clear, well-lit, and all text is readable."
    },
    {
      question: "How long does verification take?",
      answer: "Standard verification takes 2-5 business days. Aadhaar and PAN verification is usually instant, while employment and bank documents may take 1-2 business days."
    },
    {
      question: "Can I verify without Aadhaar?",
      answer: "Yes! You can use PAN Card + Selfie verification, or Voter ID + Bank Statement as alternatives. This process may take slightly longer but is equally secure."
    },
    {
      question: "What if I don't have all documents?",
      answer: "Some documents are optional. However, you need at least one government ID (Aadhaar/PAN/Voter ID) and proof of income (salary slips/bank statement) for basic verification."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, we use bank-level encryption and comply with data protection regulations. Your documents are processed by certified verification partners and deleted after verification."
    }
  ];

  // Simulate real-time API status updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate API polling for status updates
      setRealTimeStatus(prev => ({
        ...prev,
        lastChecked: new Date().toISOString()
      }));
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  // OCR simulation for document data extraction
  const simulateOCR = (file: File, docType: string) => {
    setTimeout(() => {
      const mockData = {
        "PAN Card": { name: "JOHN DOE", panNumber: "ABCDE1234F", dateOfBirth: "01/01/1990" },
        "Aadhaar Card": { name: "John Doe", aadhaarNumber: "XXXX-XXXX-1234", dateOfBirth: "01/01/1990" },
        "Voter ID": { name: "John Doe", voterIdNumber: "ABC1234567", dateOfBirth: "01/01/1990" }
      };

      if (mockData[docType]) {
        setOcrData(prev => ({ ...prev, [docType]: mockData[docType] }));
        // Auto-fill personal info
        setVerificationData(prev => ({
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            fullName: mockData[docType].name || prev.personalInfo.fullName,
            dateOfBirth: mockData[docType].dateOfBirth || prev.personalInfo.dateOfBirth,
            panNumber: mockData[docType].panNumber || prev.personalInfo.panNumber
          }
        }));
      }
    }, 2000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, docType: string) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const file = files[0];
    
    // Validate file
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB");
      return;
    }

    setUploadedDocs(prev => [...prev, file]);
    
    // Simulate OCR processing
    simulateOCR(file, docType);
    
    // Add to documents list
    const newDoc = {
      id: Date.now(),
      type: docType,
      status: "processing" as const,
      uploadDate: new Date().toISOString().split('T')[0],
      fileName: file.name,
      estimatedTime: "Processing..."
    };
    
    setVerificationData(prev => ({
      ...prev,
      documents: [...prev.documents, newDoc]
    }));

    // Simulate API processing
    setTimeout(() => {
      setVerificationData(prev => ({
        ...prev,
        documents: prev.documents.map(doc => 
          doc.id === newDoc.id 
            ? { ...doc, status: "pending", estimatedTime: "2-4 hours" }
            : doc
        )
      }));
    }, 3000);
  };

  const handleDragOver = (e: React.DragEvent, docType: string) => {
    e.preventDefault();
    setDragOver(docType);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
  };

  const handleDrop = (e: React.DragEvent, docType: string) => {
    e.preventDefault();
    setDragOver(null);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const mockEvent = {
        target: { files }
      } as React.ChangeEvent<HTMLInputElement>;
      handleFileUpload(mockEvent, docType);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "under_review": return "bg-blue-100 text-blue-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "processing": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "pending": return <Clock className="w-4 h-4 text-yellow-600" />;
      case "under_review": return <Eye className="w-4 h-4 text-blue-600" />;
      case "rejected": return <XCircle className="w-4 h-4 text-red-600" />;
      case "processing": return <RefreshCw className="w-4 h-4 text-purple-600 animate-spin" />;
      default: return <AlertTriangle className="w-4 h-4 text-gray-600" />;
    }
  };

  const documentsToShow = verificationMethod === 'alternative' ? alternativeDocuments : requiredDocuments;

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
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">Background Verification</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Background Verification</h1>
          <p className="text-gray-600">Secure document verification powered by AI and trusted verification partners</p>
        </div>

        {/* Verification Method Selection */}
        {activeTab === "upload" && (
          <Card className="mb-6 border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-blue-800">Choose Verification Method</h3>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  <Zap className="w-3 h-3 mr-1" />
                  AI-Powered
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <Card 
                  className={`cursor-pointer transition-all ${verificationMethod === 'aadhaar' ? 'ring-2 ring-blue-500 bg-white' : 'hover:shadow-md'}`}
                  onClick={() => setVerificationMethod('aadhaar')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-8 h-8 text-blue-600" />
                      <div>
                        <h4 className="font-medium">Standard Aadhaar Verification</h4>
                        <p className="text-sm text-gray-600">Fastest verification with Aadhaar + supporting documents</p>
                        <Badge variant="secondary" className="mt-1 bg-green-100 text-green-800">Recommended</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${verificationMethod === 'alternative' ? 'ring-2 ring-blue-500 bg-white' : 'hover:shadow-md'}`}
                  onClick={() => setVerificationMethod('alternative')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <FileCheck className="w-8 h-8 text-orange-600" />
                      <div>
                        <h4 className="font-medium">Alternative Verification</h4>
                        <p className="text-sm text-gray-600">PAN + Selfie OR Voter ID + Bank Statement</p>
                        <Badge variant="secondary" className="mt-1 bg-orange-100 text-orange-800">No Aadhaar Required</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {verificationMethod === 'alternative' && (
                <Alert className="mt-4 border-orange-200 bg-orange-50">
                  <Info className="h-4 w-4" />
                  <AlertDescription className="text-orange-800">
                    <strong>Alternative verification may take 1-2 additional business days</strong> but provides the same level of security and compliance.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}

        {/* Status Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Verification Status
              <Badge className="ml-2 bg-blue-100 text-blue-800">
                Powered by Signzy & Karza
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  {getStatusIcon(verificationData.overallStatus)}
                </div>
                <Badge className={getStatusColor(verificationData.overallStatus)} variant="secondary">
                  {verificationData.overallStatus.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Submission Date</p>
                <p className="font-medium">{verificationData.submissionDate}</p>
                <p className="text-xs text-gray-500">Real-time tracking enabled</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Expected Completion</p>
                <p className="font-medium">{verificationData.expectedCompletion}</p>
                <p className="text-xs text-blue-600">Auto-updates via API</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Progress</p>
                <div className="mt-2">
                  <Progress value={verificationData.verificationProgress} className="h-3" />
                  <p className="text-sm text-gray-600 mt-1">{verificationData.verificationProgress}% Complete</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="status">Status</TabsTrigger>
            <TabsTrigger value="upload">Upload Documents</TabsTrigger>
            <TabsTrigger value="documents">My Documents</TabsTrigger>
            <TabsTrigger value="profile">Personal Info</TabsTrigger>
          </TabsList>

          <TabsContent value="status" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Document Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Document Verification Status</CardTitle>
                  <p className="text-sm text-gray-600">Real-time updates from verification partners</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {verificationData.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(doc.status)}
                          <div>
                            <p className="font-medium">{doc.type}</p>
                            <p className="text-sm text-gray-600">Uploaded: {doc.uploadDate}</p>
                            {doc.estimatedTime && (
                              <p className="text-xs text-blue-600">ETA: {doc.estimatedTime}</p>
                            )}
                            {doc.rejectionReason && (
                              <Button
                                variant="link"
                                size="sm"
                                className="p-0 h-auto text-red-600"
                                onClick={() => setRejectionModal(doc)}
                              >
                                View rejection reason
                              </Button>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(doc.status)} variant="secondary">
                            {doc.status.replace('_', ' ')}
                          </Badge>
                          {doc.apiResponse?.confidence && (
                            <Badge variant="outline" className="text-xs">
                              {doc.apiResponse.confidence}% match
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Action Required
                      </h4>
                      <ul className="text-sm text-yellow-700 space-y-1">
                        <li>• Re-upload Selfie Verification (rejected)</li>
                        <li>• Upload Salary Slips (missing)</li>
                        <li>• Provide clearer photo ID</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                        <Eye className="w-4 h-4 mr-2" />
                        Under Review
                      </h4>
                      <p className="text-sm text-blue-700">
                        Your Employment Letter and Bank Statement are being processed by our AI verification system.
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-800 mb-2 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Verified Documents
                      </h4>
                      <p className="text-sm text-green-700">
                        Aadhaar Card and PAN Card have been successfully verified with 98% confidence.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Required Documents</CardTitle>
                <p className="text-sm text-gray-600">
                  AI-powered OCR will automatically extract information from your documents
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {documentsToShow.map((doc, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <doc.icon className="w-5 h-5 text-blue-600" />
                          <div>
                            <h4 className="font-medium flex items-center">
                              {doc.type}
                              {doc.required && <span className="text-red-500 ml-1">*</span>}
                            </h4>
                            <p className="text-sm text-gray-600">{doc.description}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div 
                        className={`border-2 border-dashed rounded-lg p-4 text-center transition-all cursor-pointer ${
                          dragOver === doc.type 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        onDragOver={(e) => handleDragOver(e, doc.type)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, doc.type)}
                      >
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileUpload(e, doc.type)}
                          className="hidden"
                          id={`upload-${index}`}
                        />
                        <label htmlFor={`upload-${index}`} className="cursor-pointer">
                          <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">
                            {dragOver === doc.type ? 'Drop file here' : 'Click to upload or drag & drop'}
                          </p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG (Max 5MB)</p>
                        </label>
                      </div>

                      {ocrData[doc.type] && (
                        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <h5 className="text-sm font-medium text-green-800 mb-2 flex items-center">
                            <Zap className="w-3 h-3 mr-1" />
                            AI Extracted Data
                          </h5>
                          <div className="text-xs text-green-700 space-y-1">
                            {Object.entries(ocrData[doc.type]).map(([key, value]) => (
                              <p key={key}><strong>{key}:</strong> {value as string}</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                    <Info className="w-4 h-4 mr-2" />
                    Upload Guidelines & AI Processing
                  </h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Our AI will automatically extract name, DOB, and ID numbers</li>
                    <li>• Ensure documents are clear and well-lit for best OCR results</li>
                    <li>• Real-time verification via Signzy and Karza APIs</li>
                    <li>• Supported formats: PDF, JPG, PNG (Max 5MB each)</li>
                    <li>• All personal information should be clearly visible</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Documents</CardTitle>
                <p className="text-sm text-gray-600">Track all your uploaded documents and their verification status</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {verificationData.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.type}</p>
                          <p className="text-sm text-gray-600">{doc.fileName}</p>
                          <p className="text-xs text-gray-500">Uploaded: {doc.uploadDate}</p>
                          {doc.apiResponse?.extractedData && (
                            <p className="text-xs text-blue-600">
                              AI Confidence: {doc.apiResponse.confidence}%
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Badge className={getStatusColor(doc.status)} variant="secondary">
                          {doc.status.replace('_', ' ')}
                        </Badge>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                          {doc.status === "rejected" && (
                            <Button 
                              size="sm" 
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={() => setRejectionModal(doc)}
                            >
                              <Upload className="w-3 h-3 mr-1" />
                              Re-upload
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <p className="text-sm text-gray-600">Information auto-filled from your documents via AI OCR</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input 
                        id="fullName" 
                        value={verificationData.personalInfo.fullName} 
                        onChange={(e) => setVerificationData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, fullName: e.target.value }
                        }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" value={verificationData.personalInfo.email} readOnly />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" value={verificationData.personalInfo.phone} readOnly />
                    </div>

                    <div>
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Input 
                        id="dob" 
                        type="date"
                        value={verificationData.personalInfo.dateOfBirth}
                        onChange={(e) => setVerificationData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, dateOfBirth: e.target.value }
                        }))}
                      />
                      {ocrData["PAN Card"]?.dateOfBirth && (
                        <p className="text-xs text-green-600 mt-1">
                          ✓ Auto-filled from PAN Card
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Textarea 
                        id="address" 
                        value={verificationData.personalInfo.address}
                        onChange={(e) => setVerificationData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, address: e.target.value }
                        }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="emergency">Emergency Contact</Label>
                      <Input 
                        id="emergency" 
                        value={verificationData.personalInfo.emergencyContact}
                        onChange={(e) => setVerificationData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, emergencyContact: e.target.value }
                        }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="panNumber">PAN Number</Label>
                      <Input 
                        id="panNumber" 
                        value={verificationData.personalInfo.panNumber}
                        onChange={(e) => setVerificationData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, panNumber: e.target.value }
                        }))}
                        placeholder="ABCDE1234F"
                      />
                      {ocrData["PAN Card"]?.panNumber && (
                        <p className="text-xs text-green-600 mt-1">
                          ✓ Auto-filled from PAN Card
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex space-x-4">
                  <Button>Save Changes</Button>
                  <Button variant="outline">Reset to OCR Data</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Support Section */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {/* Contact Support */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-800">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-800">24/7 Support Helpline</p>
                    <p className="text-blue-700">+91 80 1234 5678</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-800">Email Support</p>
                    <p className="text-blue-700">verification@aptcircle.com</p>
                  </div>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Start Live Chat
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <HelpCircle className="w-5 h-5 mr-2" />
                Frequently Asked Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {faqs.slice(0, 3).map((faq, index) => (
                  <div key={index} className="border rounded-lg">
                    <Button
                      variant="ghost"
                      className="w-full justify-between p-3 h-auto"
                      onClick={() => setFaqOpen(faqOpen === faq.question ? null : faq.question)}
                    >
                      <span className="text-left font-medium">{faq.question}</span>
                      {faqOpen === faq.question ? 
                        <ChevronUp className="w-4 h-4" /> : 
                        <ChevronDown className="w-4 h-4" />
                      }
                    </Button>
                    {faqOpen === faq.question && (
                      <div className="px-3 pb-3">
                        <p className="text-sm text-gray-600">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                View All FAQs
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Rejection Modal */}
        <Dialog open={!!rejectionModal} onOpenChange={() => setRejectionModal(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center text-red-600">
                <XCircle className="w-5 h-5 mr-2" />
                Document Rejected
              </DialogTitle>
              <DialogDescription>
                Here's what went wrong and how to fix it
              </DialogDescription>
            </DialogHeader>
            
            {rejectionModal && (
              <div className="space-y-4">
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h4 className="font-medium text-red-800 mb-2">Rejection Reason:</h4>
                  <p className="text-sm text-red-700">{rejectionModal.rejectionReason}</p>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Suggested Action:</h4>
                  <p className="text-sm text-blue-700">{rejectionModal.suggestedAction}</p>
                </div>
                
                <div className="flex space-x-3">
                  <Button className="flex-1">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Again
                  </Button>
                  <Button variant="outline" onClick={() => setRejectionModal(null)}>
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default BackgroundVerification;