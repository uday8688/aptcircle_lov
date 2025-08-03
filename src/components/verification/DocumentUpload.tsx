import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Upload, FileText, CheckCircle, AlertCircle, Zap } from 'lucide-react';

interface DocumentUploadProps {
  documentType: string;
  required: boolean;
  description: string;
  onUpload: (file: File, documentType: string) => void;
  status?: 'pending' | 'processing' | 'verified' | 'rejected';
  progress?: number;
  ocrData?: any;
  rejectionReason?: string;
}

export const DocumentUpload = ({
  documentType,
  required,
  description,
  onUpload,
  status,
  progress = 0,
  ocrData,
  rejectionReason
}: DocumentUploadProps) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    try {
      await onUpload(file, documentType);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleDrop(files[0]);
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'processing': return <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />;
      case 'rejected': return <AlertCircle className="w-4 h-4 text-red-600" />;
      default: return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <Card className="relative">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center">
            {documentType}
            {required && <span className="text-red-500 ml-1">*</span>}
          </CardTitle>
          {status && (
            <Badge className={getStatusColor()} variant="secondary">
              <span className="flex items-center space-x-1">
                {getStatusIcon()}
                <span>{status}</span>
              </span>
            </Badge>
          )}
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </CardHeader>
      
      <CardContent>
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer ${
            dragOver 
              ? 'border-blue-500 bg-blue-50' 
              : status === 'verified'
              ? 'border-green-300 bg-green-50'
              : status === 'rejected'
              ? 'border-red-300 bg-red-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setDragOver(false);
          }}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file);
            }}
            className="hidden"
            id={`upload-${documentType}`}
            disabled={uploading}
          />
          
          <label htmlFor={`upload-${documentType}`} className="cursor-pointer">
            <Upload className={`w-8 h-8 mx-auto mb-3 ${
              status === 'verified' ? 'text-green-500' : 
              status === 'rejected' ? 'text-red-500' : 'text-gray-400'
            }`} />
            
            <p className="text-sm font-medium mb-1">
              {dragOver ? 'Drop file here' : 
               uploading ? 'Uploading...' :
               status === 'verified' ? 'Document verified' :
               status === 'rejected' ? 'Upload again' :
               'Click to upload or drag & drop'}
            </p>
            
            <p className="text-xs text-gray-500">
              PDF, JPG, PNG (Max 5MB)
            </p>
          </label>
        </div>

        {/* Processing Progress */}
        {status === 'processing' && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Processing...</span>
              <span className="text-sm text-gray-600">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* OCR Results */}
        {ocrData && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <h5 className="text-sm font-medium text-green-800 mb-2 flex items-center">
              <Zap className="w-3 h-3 mr-1" />
              AI Extracted Data
            </h5>
            <div className="text-xs text-green-700 space-y-1">
              {Object.entries(ocrData).map(([key, value]) => (
                <p key={key}>
                  <strong className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</strong> {value as string}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Rejection Reason */}
        {status === 'rejected' && rejectionReason && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <h5 className="text-sm font-medium text-red-800 mb-1">Rejection Reason:</h5>
            <p className="text-sm text-red-700">{rejectionReason}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};