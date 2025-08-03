import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, AlertTriangle } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: 'admin' | 'owner' | 'tenant' | 'vendor';
  requiredPermission?: {
    resource: string;
    action: 'view' | 'create' | 'edit' | 'delete' | 'approve';
  };
  fallbackPath?: string;
}

export const ProtectedRoute = ({ 
  children, 
  requiredRole, 
  requiredPermission,
  fallbackPath = '/login'
}: ProtectedRouteProps) => {
  const { user, loading, hasPermission } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Verifying access..." />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  // Check role-based access
  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Access Denied</strong>
              <br />
              You don't have permission to access this page. Required role: {requiredRole}
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  // Check permission-based access
  if (requiredPermission && !hasPermission(requiredPermission.resource, requiredPermission.action)) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <Alert variant="destructive">
            <Shield className="h-4 w-4" />
            <AlertDescription>
              <strong>Insufficient Permissions</strong>
              <br />
              You don't have permission to {requiredPermission.action} {requiredPermission.resource}.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  // Render protected content
  return <>{children}</>;
};

// Convenience components for specific roles
export const AdminRoute = ({ children }: { children: ReactNode }) => (
  <ProtectedRoute requiredRole="admin">{children}</ProtectedRoute>
);

export const OwnerRoute = ({ children }: { children: ReactNode }) => (
  <ProtectedRoute requiredRole="owner">{children}</ProtectedRoute>
);

export const TenantRoute = ({ children }: { children: ReactNode }) => (
  <ProtectedRoute requiredRole="tenant">{children}</ProtectedRoute>
);

export const VendorRoute = ({ children }: { children: ReactNode }) => (
  <ProtectedRoute requiredRole="vendor">{children}</ProtectedRoute>
);