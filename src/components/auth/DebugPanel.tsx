import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { Eye, EyeOff, RefreshCw, Database, User } from 'lucide-react';

export const DebugPanel = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [debugInfo, setDebugInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const fetchDebugInfo = async () => {
    setLoading(true);
    try {
      // Get current session
      const { data: session } = await supabase.auth.getSession();
      
      // Get user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.session?.user?.id)
        .single();

      // Get available invite codes
      const { data: inviteCodes } = await supabase
        .from('invite_codes')
        .select('*')
        .is('used_at', null)
        .gt('expires_at', new Date().toISOString());

      setDebugInfo({
        session: session.session,
        profile,
        inviteCodes,
        currentUser: user,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Debug info fetch error:', error);
      setDebugInfo({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsVisible(true)}
          className="bg-red-100 border-red-300 text-red-700 hover:bg-red-200"
        >
          <Eye className="w-4 h-4 mr-2" />
          Debug
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-h-96 overflow-y-auto">
      <Card className="bg-red-50 border-red-200">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm text-red-800">Debug Panel</CardTitle>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchDebugInfo}
                disabled={loading}
              >
                <RefreshCw className={`w-3 h-3 mr-1 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsVisible(false)}
              >
                <EyeOff className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="text-xs">
          {debugInfo ? (
            <div className="space-y-3">
              <div>
                <Badge variant="secondary" className="mb-2">Current User</Badge>
                <pre className="bg-white p-2 rounded text-xs overflow-auto">
                  {JSON.stringify(debugInfo.currentUser, null, 2)}
                </pre>
              </div>
              
              <div>
                <Badge variant="secondary" className="mb-2">Session</Badge>
                <pre className="bg-white p-2 rounded text-xs overflow-auto">
                  {JSON.stringify(debugInfo.session?.user || 'No session', null, 2)}
                </pre>
              </div>
              
              <div>
                <Badge variant="secondary" className="mb-2">Profile</Badge>
                <pre className="bg-white p-2 rounded text-xs overflow-auto">
                  {JSON.stringify(debugInfo.profile || 'No profile', null, 2)}
                </pre>
              </div>
              
              <div>
                <Badge variant="secondary" className="mb-2">Available Invite Codes</Badge>
                <pre className="bg-white p-2 rounded text-xs overflow-auto">
                  {JSON.stringify(debugInfo.inviteCodes || 'No codes', null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <p className="text-red-700">Click "Refresh" to load debug information</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};