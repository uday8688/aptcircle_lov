import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Building } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG } from '@/lib/constants';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  showBackButton?: boolean;
  actions?: ReactNode;
}

export const PageHeader = ({ 
  title, 
  subtitle, 
  badge, 
  showBackButton = true, 
  actions 
}: PageHeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {showBackButton && (
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            
            <div className="flex items-center space-x-2">
              <Building className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-semibold">{APP_CONFIG.name}</span>
              {badge && (
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {badge}
                </Badge>
              )}
            </div>
          </div>
          
          {actions && <div className="flex items-center space-x-2">{actions}</div>}
        </div>
        
        {(title || subtitle) && (
          <div className="mt-4">
            {title && <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>}
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>
        )}
      </div>
    </header>
  );
};