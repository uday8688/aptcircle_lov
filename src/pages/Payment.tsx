import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { 
  CreditCard, 
  Building, 
  ArrowLeft, 
  Shield, 
  CheckCircle,
  Smartphone,
  Banknote,
  QrCode,
  Info
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
    upiId: ""
  });
  const navigate = useNavigate();

  const rentAmount = 95000;
  const convenienceFee = 500;
  const gst = Math.round((convenienceFee * 18) / 100); // 18% GST on convenience fee
  const totalAmount = rentAmount + convenienceFee + gst;

  const handlePayment = async () => {
    // Basic validation
    if (paymentMethod === "card") {
      if (!formData.cardNumber || !formData.expiryDate || !formData.cvv || !formData.cardName) {
        alert("Please fill in all card details");
        return;
      }
    }
    
    if (paymentMethod === "upi" && !formData.upiId) {
      alert("Please enter your UPI ID");
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentComplete(true);
      
      // Redirect back to dashboard after 3 seconds
      setTimeout(() => {
        navigate('/tenant?from=payment');
      }, 3000);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">Your rent payment of ₹{totalAmount.toLocaleString('en-IN')} has been processed successfully.</p>
            <div className="space-y-1 text-sm text-gray-500">
              <p><strong>Transaction ID:</strong> TXN{Date.now()}</p>
              <p><strong>Payment Method:</strong> {paymentMethod.toUpperCase()}</p>
              <p><strong>Date:</strong> {new Date().toLocaleDateString('en-IN')}</p>
              <p><strong>Time:</strong> {new Date().toLocaleTimeString('en-IN')}</p>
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
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link to="/tenant">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-semibold">AptCircle</span>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">Payment</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pay Your Rent</h1>
          <p className="text-gray-600">Unit 2C • Oak View Apartments • February 2024</p>
        </div>

        <div className="grid gap-6">
          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Monthly Rent (February 2024)</span>
                  <span className="font-medium">₹{rentAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Convenience Fee</span>
                  <span>₹{convenienceFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>GST (18% on convenience fee)</span>
                  <span>₹{gst.toLocaleString('en-IN')}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span className="text-blue-600">₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-xs text-gray-500">
                  <p>Due Date: February 1, 2024</p>
                  <p>Late Fee: ₹500 (applicable after 5 days)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="upi" id="upi" />
                  <div className="flex items-center space-x-3 flex-1">
                    <Smartphone className="w-6 h-6 text-purple-600" />
                    <div>
                      <Label htmlFor="upi" className="font-medium cursor-pointer">UPI Payment</Label>
                      <p className="text-sm text-gray-600">Pay using Google Pay, PhonePe, Paytm, BHIM</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Instant</Badge>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="netbanking" id="netbanking" />
                  <div className="flex items-center space-x-3 flex-1">
                    <Banknote className="w-6 h-6 text-blue-600" />
                    <div>
                      <Label htmlFor="netbanking" className="font-medium cursor-pointer">Net Banking</Label>
                      <p className="text-sm text-gray-600">Pay directly from your bank account</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Secure</Badge>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="card" id="card" />
                  <div className="flex items-center space-x-3 flex-1">
                    <CreditCard className="w-6 h-6 text-orange-600" />
                    <div>
                      <Label htmlFor="card" className="font-medium cursor-pointer">Credit/Debit Card</Label>
                      <p className="text-sm text-gray-600">Visa, Mastercard, RuPay accepted</p>
                    </div>
                  </div>
                  <Badge variant="secondary">2% cashback</Badge>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="qr" id="qr" />
                  <div className="flex items-center space-x-3 flex-1">
                    <QrCode className="w-6 h-6 text-indigo-600" />
                    <div>
                      <Label htmlFor="qr" className="font-medium cursor-pointer">QR Code</Label>
                      <p className="text-sm text-gray-600">Scan and pay with any UPI app</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Quick</Badge>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Payment Details Form */}
          {paymentMethod === "card" && (
            <Card>
              <CardHeader>
                <CardTitle>Card Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Card Number *</Label>
                  <Input 
                    id="cardNumber" 
                    placeholder="1234 5678 9012 3456" 
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    maxLength={19}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date *</Label>
                    <Input 
                      id="expiry" 
                      placeholder="MM/YY" 
                      value={formData.expiryDate}
                      onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV *</Label>
                    <Input 
                      id="cvv" 
                      placeholder="123" 
                      type="password"
                      value={formData.cvv}
                      onChange={(e) => handleInputChange('cvv', e.target.value)}
                      maxLength={4}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="cardName">Cardholder Name *</Label>
                  <Input 
                    id="cardName" 
                    placeholder="Name as on card" 
                    value={formData.cardName}
                    onChange={(e) => handleInputChange('cardName', e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {paymentMethod === "upi" && (
            <Card>
              <CardHeader>
                <CardTitle>UPI Payment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="upiId">UPI ID *</Label>
                    <Input 
                      id="upiId" 
                      placeholder="yourname@paytm" 
                      value={formData.upiId}
                      onChange={(e) => handleInputChange('upiId', e.target.value)}
                    />
                    <p className="text-sm text-gray-600 mt-2">Or choose from popular UPI apps below</p>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <Button 
                      variant="outline" 
                      className="h-16 flex flex-col"
                      onClick={() => handleInputChange('upiId', 'user@googlepay')}
                    >
                      <div className="w-8 h-8 bg-blue-600 rounded mb-1"></div>
                      <span className="text-xs">Google Pay</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 flex flex-col"
                      onClick={() => handleInputChange('upiId', 'user@ybl')}
                    >
                      <div className="w-8 h-8 bg-purple-600 rounded mb-1"></div>
                      <span className="text-xs">PhonePe</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 flex flex-col"
                      onClick={() => handleInputChange('upiId', 'user@paytm')}
                    >
                      <div className="w-8 h-8 bg-blue-500 rounded mb-1"></div>
                      <span className="text-xs">Paytm</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 flex flex-col"
                      onClick={() => handleInputChange('upiId', 'user@upi')}
                    >
                      <div className="w-8 h-8 bg-orange-500 rounded mb-1"></div>
                      <span className="text-xs">BHIM</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {paymentMethod === "qr" && (
            <Card>
              <CardHeader>
                <CardTitle>QR Code Payment</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="w-48 h-48 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <QrCode className="w-24 h-24 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-2">Scan this QR code with any UPI app</p>
                <p className="text-xs text-gray-500">Amount: ₹{totalAmount.toLocaleString('en-IN')}</p>
              </CardContent>
            </Card>
          )}

          {paymentMethod === "netbanking" && (
            <Card>
              <CardHeader>
                <CardTitle>Net Banking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB'].map((bank) => (
                    <Button key={bank} variant="outline" className="h-12">
                      {bank} Bank
                    </Button>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4">Select your bank to proceed with net banking</p>
              </CardContent>
            </Card>
          )}

          {/* Important Information */}
          <Card className="bg-yellow-50 border-yellow-200">
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-800">
                <Info className="w-5 h-5 mr-2" />
                Important Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-yellow-700">
                <li>• Payment confirmation will be sent via SMS and email</li>
                <li>• Late payment charges apply after the due date</li>
                <li>• For payment issues, contact support: +91 80 1234 5678</li>
                <li>• Keep transaction ID for future reference</li>
                <li>• Payment processing may take 2-3 business days for bank transfers</li>
              </ul>
            </CardContent>
          </Card>

          {/* Security Notice */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Secure Payment</p>
                  <p className="text-sm text-green-700">Your payment is protected by 256-bit SSL encryption and PCI DSS compliance</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pay Button */}
          <Button 
            onClick={handlePayment} 
            disabled={isProcessing}
            className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing Payment...
              </>
            ) : (
              `Pay ₹${totalAmount.toLocaleString('en-IN')}`
            )}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            By proceeding with the payment, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;