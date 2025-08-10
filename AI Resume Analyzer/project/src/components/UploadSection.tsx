import React, { useCallback, useState } from 'react';
import { Upload, FileText, CheckCircle, Brain, TrendingUp } from 'lucide-react';

interface UploadSectionProps {
  onFileUpload: (files: File[]) => void;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onFileUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type === 'application/pdf' || file.name.endsWith('.pdf')
    );
    
    if (files.length > 0) {
      setUploading(true);
      setTimeout(() => {
        onFileUpload(files);
        setUploading(false);
      }, 1000);
    }
  }, [onFileUpload]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setUploading(true);
      setTimeout(() => {
        onFileUpload(files);
        setUploading(false);
      }, 1000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-8">
          <div
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              dragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
          >
            <div className="flex flex-col items-center space-y-4">
              {uploading ? (
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              ) : (
                <Upload className="w-12 h-12 text-gray-400" />
              )}
              
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-gray-900">
                  {uploading ? 'Processing Resumes...' : 'Upload Resume Files'}
                </h3>
                <p className="text-gray-600">
                  Drag and drop PDF files here, or click to browse
                </p>
              </div>
              
              <label className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
                <FileText className="w-5 h-5 mr-2" />
                Select Files
                <input
                  type="file"
                  multiple
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
              
              <p className="text-sm text-gray-500">
                Supports PDF files up to 10MB each
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            icon: Brain,
            title: 'AI-Powered Analysis',
            description: 'Extract skills, experience, and keywords using advanced NLP algorithms'
          },
          {
            icon: TrendingUp,
            title: 'Smart Scoring',
            description: 'Rank candidates using TF-IDF and cosine similarity for accurate matching'
          },
          {
            icon: CheckCircle,
            title: 'Export Results',
            description: 'Download top candidates as CSV for easy integration with your workflow'
          }
        ].map((feature, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <feature.icon className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">{feature.title}</h3>
            </div>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadSection;