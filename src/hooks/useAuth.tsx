import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { authService, User, Permission } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  hasPermission: (resource: string, action: string) => boolean;
  canAccessResource: (resource: string, resourceOwnerId?: string) => boolean;
  permissions: Permission[];
  createInvite: (inviteData: any) => Promise<string>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const currentUser = await authService.getCurrentUser();
          if (currentUser) {
            setUser(currentUser);
            setPermissions(currentUser.permissions);
          }
        }
      } catch (error) {
        console.error('Error getting initial session:', error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const currentUser = await authService.getCurrentUser();
          if (currentUser) {
            setUser(currentUser);
            setPermissions(currentUser.permissions);
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setPermissions([]);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const response = await authService.login({ email, password });
      setUser(response.user);
      setPermissions(response.user.permissions);
      
      toast.success(`Welcome back, ${response.user.name}!`);
      
      // Role-based redirect
      const redirectPath = getRoleBasedRedirect(response.user.role);
      navigate(redirectPath);
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (data: any) => {
    try {
      setLoading(true);
      console.log('Signup attempt with data:', { ...data, password: '[REDACTED]' });
      
      // Test Supabase connection first
      const { data: connectionTest, error: connectionError } = await supabase
        .from('invite_codes')
        .select('count')
        .limit(1);
      
      if (connectionError) {
        console.error('Supabase connection failed:', connectionError);
        throw new Error('Unable to connect to the server. Please check your internet connection and try again.');
      }
      
      const response = await authService.signup(data);
      setUser(response.user);
      setPermissions(response.user.permissions);
      
      toast.success('Account created successfully!');
      
      // Role-based redirect
      const redirectPath = getRoleBasedRedirect(response.user.role);
      console.log('Redirecting to:', redirectPath, 'for role:', response.user.role);
      navigate(redirectPath);
    } catch (error: any) {
      console.error('Signup error:', error);
      
      // Provide more specific error messages
      let errorMessage = 'Signup failed';
      if (error.message.includes('fetch')) {
        errorMessage = 'Unable to connect to server. Please check your internet connection.';
      } else if (error.message.includes('invite code')) {
        errorMessage = 'Invalid or expired invite code. Please contact your administrator.';
      } else {
        errorMessage = error.message || 'Signup failed';
      }
      
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
      setPermissions([]);
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error: any) {
      console.error('Logout error:', error);
      toast.error('Logout failed');
    }
  };

  const hasPermission = (resource: string, action: string): boolean => {
    return authService.hasPermission(resource, action, user);
  };

  const canAccessResource = (resource: string, resourceOwnerId?: string): boolean => {
    return authService.canAccessResource(resource, resourceOwnerId, user);
  };

  const createInvite = async (inviteData: any): Promise<string> => {
    try {
      const inviteCode = await authService.createInvite(inviteData);
      toast.success('Invite created successfully!');
      return inviteCode;
    } catch (error: any) {
      toast.error(error.message || 'Failed to create invite');
      throw error;
    }
  };

  const getRoleBasedRedirect = (role: string): string => {
    switch (role) {
      case 'admin': return '/admin';
      case 'owner': return '/owner';
      case 'vendor': return '/vendor';
      case 'tenant': return '/tenant';
      default: return '/';
    }
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
    hasPermission,
    canAccessResource,
    permissions,
    createInvite
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Higher-order component for route protection
export const withRoleProtection = (
  WrappedComponent: React.ComponentType<any>,
  requiredRole?: string,
  requiredPermission?: { resource: string; action: string }
) => {
  return (props: any) => {
    const { user, hasPermission } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
      if (!user) {
        navigate('/login');
        return;
      }

      if (requiredRole && user.role !== requiredRole) {
        toast.error('Access denied: Insufficient permissions');
        navigate('/');
        return;
      }

      if (requiredPermission && !hasPermission(requiredPermission.resource, requiredPermission.action)) {
        toast.error('Access denied: Missing required permission');
        navigate('/');
        return;
      }
    }, [user, navigate]);

    if (!user) return null;

    if (requiredRole && user.role !== requiredRole) return null;

    if (requiredPermission && !hasPermission(requiredPermission.resource, requiredPermission.action)) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
};