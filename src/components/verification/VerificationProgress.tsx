import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Clock, AlertTriangle, Shield, Zap } from 'lucide-react';

interface VerificationProgressProps {
  overallStatus: string;
  progress: number;
  submissionDate: string;
  expectedCompletion: string;
  documentsCount: {
    total: number;
    verified: number;
    pending: number;
    rejected: number;
  };
}

export const VerificationProgress = ({
  overallStatus,
  progress,
  submissionDate,
  expectedCompletion,
  documentsCount
}: VerificationProgressProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-8 h-8 text-green-600" />;
      case 'under_review': return <Clock className="w-8 h-8 text-blue-600" />;
      case 'pending': return <Clock className="w-8 h-8 text-yellow-600" />;
      case 'rejected': return <AlertTriangle className="w-8 h-8 text-red-600" />;
      default: return <Shield className="w-8 h-8 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'under_review': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = () => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-blue-500';
    if (progress >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center">
            <Shield className="w-5 h-5 mr-2 text-blue-600" />
            Verification Status
          </span>
          <Badge className="bg-blue-100 text-blue-800">
            <Zap className="w-3 h-3 mr-1" />
            AI-Powered
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="grid md:grid-cols-4 gap-6">
          {/* Status Icon */}
          <div className="text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
              {getStatusIcon(overallStatus)}
            </div>
            <Badge className={getStatusColor(overallStatus)} variant="secondary">
              {overallStatus.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
          
          {/* Timeline */}
          <div>
            <p className="text-sm text-gray-600 mb-1">Submission Date</p>
            <p className="font-semibold text-gray-900">{submissionDate}</p>
            <p className="text-xs text-blue-600 mt-1">Real-time tracking enabled</p>
          </div>
          
          <div>
            <p className="text-sm text-gray-600 mb-1">Expected Completion</p>
            <p className="font-semibold text-gray-900">{expectedCompletion}</p>
            <p className="text-xs text-green-600 mt-1">Auto-updates via API</p>
          </div>
          
          {/* Progress */}
          <div>
            <p className="text-sm text-gray-600 mb-2">Overall Progress</p>
            <div className="relative">
              <Progress value={progress} className="h-4" />
              <div 
                className={`absolute top-0 left-0 h-4 rounded-full transition-all ${getProgressColor()}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm font-semibold text-gray-900 mt-2">{progress}% Complete</p>
          </div>
        </div>

        {/* Document Summary */}
        <div className="mt-6 pt-6 border-t border-blue-200">
          <h4 className="font-medium text-gray-900 mb-3">Document Summary</h4>
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-white rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-gray-900">{documentsCount.total}</div>
              <p className="text-xs text-gray-600">Total</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-green-600">{documentsCount.verified}</div>
              <p className="text-xs text-green-700">Verified</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-yellow-600">{documentsCount.pending}</div>
              <p className="text-xs text-yellow-700">Pending</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg shadow-sm">
              <div className="text-2xl font-bold text-red-600">{documentsCount.rejected}</div>
              <p className="text-xs text-red-700">Rejected</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};