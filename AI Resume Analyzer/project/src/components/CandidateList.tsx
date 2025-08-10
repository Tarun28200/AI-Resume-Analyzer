import React, { useState } from 'react';
import { Star, Mail, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { Candidate } from '../types';

interface CandidateListProps {
  candidates: Candidate[];
}

const CandidateList: React.FC<CandidateListProps> = ({ candidates }) => {
  const [expandedCandidate, setExpandedCandidate] = useState<number | null>(null);

  if (candidates.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No candidates found</h3>
        <p className="text-gray-600">Upload some resumes to get started with candidate analysis.</p>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Fair';
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Candidates ({candidates.length})
        </h2>
        <p className="text-sm text-gray-600">
          Ranked by relevance score using AI analysis
        </p>
      </div>

      {candidates.map((candidate, index) => (
        <div key={candidate.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                    {index < 3 && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{candidate.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{candidate.email}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {candidate.skills.slice(0, 6).map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {candidate.skills.length > 6 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                      +{candidate.skills.length - 6} more
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col items-end space-y-2">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(candidate.score)}`}>
                  {candidate.score}% {getScoreBadge(candidate.score)}
                </div>
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      candidate.score >= 80 ? 'bg-green-500' :
                      candidate.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${candidate.score}%` }}
                  />
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setExpandedCandidate(
                expandedCandidate === candidate.id ? null : candidate.id
              )}
              className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-800 transition-colors mt-4"
            >
              <span>View Details</span>
              {expandedCandidate === candidate.id ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
          
          {expandedCandidate === candidate.id && (
            <div className="border-t border-gray-200 bg-gray-50 p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Resume Summary</h4>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {candidate.resumeText}
                  </p>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-900 mb-2">Experience Level</h5>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                      {candidate.experience} years
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">All Skills</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {candidate.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-3">Key Keywords</h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.keywords.map((keyword, keywordIndex) => (
                      <span
                        key={keywordIndex}
                        className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CandidateList;