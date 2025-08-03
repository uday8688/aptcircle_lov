import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Building,
  Phone 
} from 'lucide-react';
import { APP_CONFIG, CONTACT_INFO } from '@/lib/constants';

interface DashboardLayoutProps {
  children: ReactNode;
  userRole: string;
  notifications?: number;
  userInfo?: {
    name: string;
    unit?: string;
    property?: string;
  };
}

export const DashboardLayout = ({ 
  children, 
  userRole, 
  notifications = 0,
  userInfo 
}: DashboardLayoutProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'tenant': return 'bg-blue-100 text-blue-800';
      case 'owner': return 'bg-green-100 text-green-800';
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'vendor': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-blue-600 animate-pulse" />
            <span className="text-xl font-semibold">{APP_CONFIG.name}</span>
            <Badge variant="secondary" className={`${getRoleColor(userRole)} animate-fade-in`}>
              {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Emergency Contact - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>Emergency: {CONTACT_INFO.emergency}</span>
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors" />
              {notifications > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{notifications}</span>
                </div>
              )}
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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {userInfo && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 animate-fade-in">
              Welcome back, {userInfo.name}! 👋
            </h1>
            {userInfo.unit && userInfo.property && (
              <p className="text-gray-600 animate-fade-in">
                Unit {userInfo.unit} • {userInfo.property}
              </p>
            )}
          </div>
        )}
        
        {children}
      </main>
    </div>
  );
};