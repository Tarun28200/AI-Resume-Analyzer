import React, { useState, useCallback } from 'react';
import { Upload, FileText, Users, TrendingUp, Download, Search, Filter, Star } from 'lucide-react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import CandidateList from './components/CandidateList';
import Analytics from './components/Analytics';
import FilterPanel from './components/FilterPanel';
import { Candidate, FilterState } from './types';
import { processResume, calculateScore } from './utils/textAnalysis';
import { exportToCSV } from './utils/export';

function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'candidates' | 'analytics'>('upload');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    minScore: 0,
    maxScore: 100,
    skills: [],
    experience: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleFileUpload = useCallback((files: File[]) => {
    const newCandidates: Candidate[] = files.map((file, index) => {
      // Simulate text extraction from PDF (in real app, would use PDF.js or similar)
      const mockResumeText = generateMockResumeText(file.name);
      const analysis = processResume(mockResumeText);
      const score = calculateScore(analysis, ['React', 'TypeScript', 'JavaScript', 'Python', 'Machine Learning']);
      
      return {
        id: Date.now() + index,
        name: file.name.replace('.pdf', '').replace(/[-_]/g, ' '),
        email: `${file.name.split('.')[0]}@email.com`,
        score,
        skills: analysis.skills,
        experience: analysis.experience,
        keywords: analysis.keywords,
        resumeText: mockResumeText,
        fileName: file.name
      };
    });

    setCandidates(prev => [...prev, ...newCandidates]);
    if (candidates.length === 0) {
      setActiveTab('candidates');
    }
  }, [candidates.length]);

  const generateMockResumeText = (fileName: string): string => {
    const templates = [
      `John Doe - Senior Software Developer with 5+ years experience in React, TypeScript, Node.js, Python, and machine learning. Led development of scalable web applications, implemented CI/CD pipelines, and mentored junior developers. Strong background in agile methodologies and cross-functional collaboration.`,
      `Sarah Johnson - Full Stack Engineer with expertise in JavaScript, React, Vue.js, Python, Django, and cloud technologies. Experience in building e-commerce platforms, API development, and database optimization. Passionate about clean code and performance optimization.`,
      `Michael Chen - Data Scientist with 4 years experience in Python, machine learning, TensorFlow, pandas, and statistical analysis. Developed predictive models, performed data visualization, and implemented ETL processes. Strong analytical and problem-solving skills.`,
      `Emily Rodriguez - Frontend Developer specializing in React, TypeScript, CSS3, HTML5, and modern JavaScript frameworks. Created responsive user interfaces, implemented design systems, and optimized web performance. Experience with GraphQL and REST APIs.`,
      `David Wilson - Backend Developer with expertise in Node.js, Python, PostgreSQL, MongoDB, and microservices architecture. Built scalable APIs, implemented authentication systems, and optimized database queries. Experience with Docker and AWS deployment.`
    ];
    
    return templates[Math.floor(Math.random() * templates.length)];
  };

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         candidate.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesScore = candidate.score >= filters.minScore && candidate.score <= filters.maxScore;
    const matchesSkills = filters.skills.length === 0 || 
                         filters.skills.some(skill => candidate.skills.includes(skill));
    
    return matchesSearch && matchesScore && matchesSkills;
  }).sort((a, b) => b.score - a.score);

  const handleExport = () => {
    if (filteredCandidates.length === 0) return;
    exportToCSV(filteredCandidates.slice(0, 10), 'top-candidates.csv');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'upload', label: 'Upload Resumes', icon: Upload },
                { id: 'candidates', label: 'Candidates', icon: Users, count: candidates.length },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className="bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'upload' && (
          <UploadSection onFileUpload={handleFileUpload} />
        )}

        {activeTab === 'candidates' && (
          <div className="space-y-6">
            {/* Search and Filter Bar */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search candidates, skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Filter className="w-4 h-4" />
                    <span>Filters</span>
                  </button>
                  
                  {filteredCandidates.length > 0 && (
                    <button
                      onClick={handleExport}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export Top 10</span>
                    </button>
                  )}
                </div>
              </div>

              {showFilters && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <FilterPanel filters={filters} onChange={setFilters} candidates={candidates} />
                </div>
              )}
            </div>

            <CandidateList candidates={filteredCandidates} />
          </div>
        )}

        {activeTab === 'analytics' && (
          <Analytics candidates={candidates} />
        )}
      </div>
    </div>
  );
}

export default App;