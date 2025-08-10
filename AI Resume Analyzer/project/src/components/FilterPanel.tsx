import React from 'react';
import { X } from 'lucide-react';
import { FilterState, Candidate } from '../types';

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  candidates: Candidate[];
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onChange, candidates }) => {
  const allSkills = Array.from(new Set(candidates.flatMap(c => c.skills))).sort();
  
  const handleSkillToggle = (skill: string) => {
    const newSkills = filters.skills.includes(skill)
      ? filters.skills.filter(s => s !== skill)
      : [...filters.skills, skill];
    
    onChange({ ...filters, skills: newSkills });
  };

  const clearFilters = () => {
    onChange({
      minScore: 0,
      maxScore: 100,
      skills: [],
      experience: 'all'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={clearFilters}
          className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800"
        >
          <X className="w-4 h-4" />
          <span>Clear All</span>
        </button>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {/* Score Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Score Range: {filters.minScore}% - {filters.maxScore}%
          </label>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="100"
              value={filters.minScore}
              onChange={(e) => onChange({ ...filters, minScore: parseInt(e.target.value) })}
              className="w-full"
            />
            <input
              type="range"
              min="0"
              max="100"
              value={filters.maxScore}
              onChange={(e) => onChange({ ...filters, maxScore: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Experience Level
          </label>
          <select
            value={filters.experience}
            onChange={(e) => onChange({ ...filters, experience: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Levels</option>
            <option value="0-2">0-2 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5+">5+ years</option>
          </select>
        </div>

        {/* Skills Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Required Skills ({filters.skills.length} selected)
          </label>
          <div className="max-h-32 overflow-y-auto border border-gray-300 rounded-md p-2">
            {allSkills.map(skill => (
              <label key={skill} className="flex items-center space-x-2 py-1">
                <input
                  type="checkbox"
                  checked={filters.skills.includes(skill)}
                  onChange={() => handleSkillToggle(skill)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{skill}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;