import { ReactNode } from 'react';
import { Building } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  sideContent: ReactNode;
  gradientFrom: string;
  gradientTo: string;
}

export const AuthLayout = ({ 
  children, 
  title, 
  subtitle, 
  sideContent, 
  gradientFrom, 
  gradientTo 
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Content Section */}
      <div className={`hidden lg:flex lg:w-1/2 bg-gradient-to-br ${gradientFrom} ${gradientTo} relative overflow-hidden`}>
        {sideContent}
      </div>

      {/* Right Side - Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center space-x-2 mb-8">
            <Building className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">AptCircle</span>
          </div>

          {/* Form Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600">{subtitle}</p>
          </div>

          {/* Form Content */}
          {children}
        </div>
      </div>
    </div>
  );
};