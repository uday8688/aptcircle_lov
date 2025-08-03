import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useNavigate } from "react-router-dom";
import { 
  Zap, 
  Droplets, 
  Flame,
  Building, 
  ArrowLeft, 
  Bell,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Eye,
  CreditCard
} from "lucide-react";

const UtilityPayments = () => {
  useSEO('utilityPayments');
  
  const [activeTab, setActiveTab] = useState("overview");
  const [reminderSettings, setReminderSettings] = useState({
    email: true,
    sms: true,
    app: true,
    daysBefore: 3
  });
  const navigate = useNavigate();

  const [utilityBills, setUtilityBills] = useState([
    {
      id: 1,
      type: "electricity",
      provider: "BESCOM",
      amount: 3250,
      dueDate: "2024-02-05",
      status: "pending",
      units: 245,
      rate: 13.27,
      billDate: "2024-01-15",
      billNumber: "BES2024010001",
      previousReading: 1250,
      currentReading: 1495,
      connectionId: "123456789"
    },
    {
      id: 2,
      type: "water",
      provider: "BWSSB",
      amount: 850,
      dueDate: "2024-02-10",
      status: "pending",
      units: 15000,
      rate: 0.057,
      billDate: "2024-01-20",
      billNumber: "BWS2024010002",
      previousReading: 45000,
      currentReading: 60000,
      connectionId: "WTR987654"
    },
    {
      id: 3,
      type: "gas",
      provider: "Indane Gas",
      amount: 1200,
      dueDate: "2024-01-25",
      status: "paid",
      units: 1,
      rate: 1200,
      billDate: "2024-01-10",
      billNumber: "GAS2024010003",
      previousReading: 0,
      currentReading: 1,
      connectionId: "GAS123456",
      paidDate: "2024-01-20",
      paymentMethod: "UPI"
    },
    {
      id: 4,
      type: "electricity",
      provider: "BESCOM",
      amount: 2980,
      dueDate: "2024-01-05",
      status: "paid",
      units: 220,
      rate: 13.55,
      billDate: "2023-12-15",
      billNumber: "BES2023120001",
      previousReading: 1030,
      currentReading: 1250,
      connectionId: "123456789",
      paidDate: "2024-01-03",
      paymentMethod: "Net Banking"
    }
  ]);

  const [usageAnalytics, setUsageAnalytics] = useState({
    electricity: {
      currentMonth: 245,
      lastMonth: 220,
      average: 235,
      trend: "up",
      cost: 3250,
      efficiency: "moderate"
    },
    water: {
      currentMonth: 15000,
      lastMonth: 12000,
      average: 13500,
      trend: "up",
      cost: 850,
      efficiency: "high"
    },
    gas: {
      currentMonth: 1,
      lastMonth: 1,
      average: 1,
      trend: "stable",
      cost: 1200,
      efficiency: "good"
    }
  });

  const getUtilityIcon = (type: string) => {
    switch (type) {
      case "electricity": return <Zap className="w-5 h-5 text-yellow-600" />;
      case "water": return <Droplets className="w-5 h-5 text-blue-600" />;
      case "gas": return <Flame className="w-5 h-5 text-orange-600" />;
      default: return <DollarSign className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "overdue": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "pending": return <Clock className="w-4 h-4 text-yellow-600" />;
      case "overdue": return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-red-500" />;
      case "down": return <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />;
      default: return <TrendingUp className="w-4 h-4 text-gray-500" />;
    }
  };

  const handlePayBill = (billId: number) => {
    // Navigate to payment page with bill details
    navigate("/payment", { state: { billId, type: "utility" } });
  };

  const pendingBills = utilityBills.filter(bill => bill.status === "pending");
  const totalPending = pendingBills.reduce((sum, bill) => sum + bill.amount, 0);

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
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">Utility Payments</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Utility Payments</h1>
          <p className="text-gray-600">
            Unit 2C • Oak View Apartments • Manage your electricity, water, and gas bills
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Zap className="w-4 h-4 mr-2" />
                Electricity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹3,250</div>
              <p className="text-yellow-100 text-sm">245 units • Due Feb 5</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Droplets className="w-4 h-4 mr-2" />
                Water
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹850</div>
              <p className="text-blue-100 text-sm">15,000L • Due Feb 10</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Flame className="w-4 h-4 mr-2" />
                Gas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹1,200</div>
              <p className="text-orange-100 text-sm">1 cylinder • Paid</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalPending.toLocaleString('en-IN')}</div>
              <p className="text-green-100 text-sm">{pendingBills.length} bills due</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bills">Bills</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reminders">Reminders</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Pending Bills */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Pending Bills
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      {pendingBills.length} Due
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingBills.map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-3">
                          {getUtilityIcon(bill.type)}
                          <div>
                            <p className="font-medium capitalize">{bill.type}</p>
                            <p className="text-sm text-gray-600">{bill.provider}</p>
                            <p className="text-xs text-gray-500">Due: {bill.dueDate}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">₹{bill.amount.toLocaleString('en-IN')}</p>
                          <Button size="sm" onClick={() => handlePayBill(bill.id)} className="mt-2">
                            Pay Now
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Usage Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>This Month's Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {Object.entries(usageAnalytics).map(([type, data]) => (
                      <div key={type} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getUtilityIcon(type)}
                            <span className="font-medium capitalize">{type}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getTrendIcon(data.trend)}
                            <span className="text-sm text-gray-600">
                              {data.currentMonth} {type === 'electricity' ? 'kWh' : type === 'water' ? 'L' : 'cylinder'}
                            </span>
                          </div>
                        </div>
                        <Progress 
                          value={(data.currentMonth / (data.average * 1.5)) * 100} 
                          className="h-2" 
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Avg: {data.average}</span>
                          <span>Cost: ₹{data.cost}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col">
                    <CreditCard className="w-6 h-6 mb-2" />
                    <span>Pay All Bills</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Bell className="w-6 h-6 mb-2" />
                    <span>Set Reminders</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Download className="w-6 h-6 mb-2" />
                    <span>Download Bills</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <TrendingUp className="w-6 h-6 mb-2" />
                    <span>Usage Report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Utility Bills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {utilityBills.map((bill) => (
                    <div key={bill.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getUtilityIcon(bill.type)}
                          <div>
                            <h3 className="font-medium capitalize">{bill.type} Bill</h3>
                            <p className="text-sm text-gray-600">{bill.provider}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge className={getStatusColor(bill.status)} variant="secondary">
                            {bill.status}
                          </Badge>
                          <span className="font-bold text-lg">₹{bill.amount.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Bill Number:</span>
                          <p className="font-medium">{bill.billNumber}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Usage:</span>
                          <p className="font-medium">
                            {bill.units} {bill.type === 'electricity' ? 'kWh' : bill.type === 'water' ? 'L' : 'cylinder'}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">Due Date:</span>
                          <p className="font-medium">{bill.dueDate}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Connection ID:</span>
                          <p className="font-medium">{bill.connectionId}</p>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-4 pt-4 border-t">
                        <div className="text-sm text-gray-600">
                          {bill.status === "paid" ? (
                            <span>Paid on {bill.paidDate} via {bill.paymentMethod}</span>
                          ) : (
                            <span>Bill date: {bill.billDate}</span>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                          {bill.status === "pending" && (
                            <Button size="sm" onClick={() => handlePayBill(bill.id)}>
                              Pay Now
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

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(usageAnalytics).map(([type, data]) => (
                <Card key={type}>
                  <CardHeader>
                    <CardTitle className="flex items-center capitalize">
                      {getUtilityIcon(type)}
                      <span className="ml-2">{type} Analytics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold">
                          {data.currentMonth}
                          <span className="text-lg text-gray-500 ml-1">
                            {type === 'electricity' ? 'kWh' : type === 'water' ? 'L' : 'cylinder'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">This month</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Last month:</span>
                          <span>{data.lastMonth}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Average:</span>
                          <span>{data.average}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Cost:</span>
                          <span>₹{data.cost}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Efficiency:</span>
                          <Badge variant="secondary" className={
                            data.efficiency === 'high' ? 'bg-green-100 text-green-800' :
                            data.efficiency === 'good' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }>
                            {data.efficiency}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-center space-x-2">
                          {getTrendIcon(data.trend)}
                          <span className="text-sm text-gray-600">
                            {data.trend === 'up' ? 'Usage increased' : 
                             data.trend === 'down' ? 'Usage decreased' : 'Usage stable'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Usage Tips */}
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Energy Saving Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium text-green-800 mb-2">Electricity</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Use LED bulbs</li>
                      <li>• Unplug devices when not in use</li>
                      <li>• Set AC to 24°C or higher</li>
                      <li>• Use natural light during day</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-green-800 mb-2">Water</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Fix leaky taps immediately</li>
                      <li>• Take shorter showers</li>
                      <li>• Use bucket instead of running tap</li>
                      <li>• Collect rainwater if possible</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-green-800 mb-2">Gas</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Use pressure cooker for cooking</li>
                      <li>• Cover pots while cooking</li>
                      <li>• Check for gas leaks regularly</li>
                      <li>• Use appropriate flame size</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reminders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Reminder Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-4">Notification Preferences</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Email Notifications</p>
                          <p className="text-sm text-gray-600">Receive bill reminders via email</p>
                        </div>
                        <Switch 
                          checked={reminderSettings.email} 
                          onCheckedChange={(checked) => 
                            setReminderSettings(prev => ({ ...prev, email: checked }))
                          } 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">SMS Notifications</p>
                          <p className="text-sm text-gray-600">Receive bill reminders via SMS</p>
                        </div>
                        <Switch 
                          checked={reminderSettings.sms} 
                          onCheckedChange={(checked) => 
                            setReminderSettings(prev => ({ ...prev, sms: checked }))
                          } 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">App Notifications</p>
                          <p className="text-sm text-gray-600">Receive push notifications in app</p>
                        </div>
                        <Switch 
                          checked={reminderSettings.app} 
                          onCheckedChange={(checked) => 
                            setReminderSettings(prev => ({ ...prev, app: checked }))
                          } 
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-4">Reminder Timing</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <p className="font-medium mb-2">Days Before Due Date</p>
                        <select 
                          className="w-full p-2 border rounded"
                          value={reminderSettings.daysBefore}
                          onChange={(e) => setReminderSettings(prev => ({ ...prev, daysBefore: parseInt(e.target.value) }))}
                        >
                          <option value={1}>1 day</option>
                          <option value={3}>3 days</option>
                          <option value={5}>5 days</option>
                          <option value={7}>7 days</option>
                        </select>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <p className="font-medium mb-2">Overdue Reminders</p>
                        <p className="text-sm text-gray-600">Daily reminders for overdue bills</p>
                        <Switch className="mt-2" defaultChecked />
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full">Save Reminder Settings</Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Reminders */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Reminders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingBills.map((bill) => (
                    <div key={bill.id} className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Bell className="w-4 h-4 text-yellow-600" />
                        <div>
                          <p className="font-medium capitalize">{bill.type} Bill Reminder</p>
                          <p className="text-sm text-gray-600">Due in {Math.ceil((new Date(bill.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days</p>
                        </div>
                      </div>
                      <span className="font-bold">₹{bill.amount.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {utilityBills.filter(bill => bill.status === "paid").map((bill) => (
                    <div key={bill.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        {getUtilityIcon(bill.type)}
                        <div>
                          <p className="font-medium capitalize">{bill.type} - {bill.provider}</p>
                          <p className="text-sm text-gray-600">Bill: {bill.billNumber}</p>
                          <p className="text-xs text-gray-500">Paid: {bill.paidDate} via {bill.paymentMethod}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{bill.amount.toLocaleString('en-IN')}</p>
                        <Badge className="bg-green-100 text-green-800" variant="secondary">Paid</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">₹5,300</div>
                    <p className="text-sm text-blue-700">January 2024</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">₹4,850</div>
                    <p className="text-sm text-green-700">December 2023</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">₹5,075</div>
                    <p className="text-sm text-purple-700">Average</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UtilityPayments;