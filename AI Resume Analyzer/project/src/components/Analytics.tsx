import React from 'react';
import { BarChart3, Users, Star, TrendingUp } from 'lucide-react';
import { Candidate } from '../types';

interface AnalyticsProps {
  candidates: Candidate[];
}

const Analytics: React.FC<AnalyticsProps> = ({ candidates }) => {
  if (candidates.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No analytics available</h3>
        <p className="text-gray-600">Upload some resumes to see detailed analytics and insights.</p>
      </div>
    );
  }

  const avgScore = Math.round(candidates.reduce((sum, c) => sum + c.score, 0) / candidates.length);
  const topCandidates = candidates.filter(c => c.score >= 80).length;
  const allSkills = candidates.flatMap(c => c.skills);
  const skillCounts = allSkills.reduce((acc, skill) => {
    acc[skill] = (acc[skill] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const topSkills = Object.entries(skillCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10);

  const scoreDistribution = {
    excellent: candidates.filter(c => c.score >= 80).length,
    good: candidates.filter(c => c.score >= 60 && c.score < 80).length,
    fair: candidates.filter(c => c.score < 60).length
  };

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: 'Total Candidates',
            value: candidates.length,
            icon: Users,
            color: 'blue'
          },
          {
            title: 'Average Score',
            value: `${avgScore}%`,
            icon: TrendingUp,
            color: 'green'
          },
          {
            title: 'Top Performers',
            value: topCandidates,
            icon: Star,
            color: 'yellow'
          },
          {
            title: 'Unique Skills',
            value: Object.keys(skillCounts).length,
            icon: BarChart3,
            color: 'purple'
          }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Score Distribution */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Score Distribution</h3>
          <div className="space-y-4">
            {[
              { label: 'Excellent (80-100%)', count: scoreDistribution.excellent, color: 'green' },
              { label: 'Good (60-79%)', count: scoreDistribution.good, color: 'yellow' },
              { label: 'Fair (0-59%)', count: scoreDistribution.fair, color: 'red' }
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">{item.label}</span>
                  <span className="text-sm font-bold text-gray-900">{item.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full bg-${item.color}-500`}
                    style={{ width: `${(item.count / candidates.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Skills */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Most Common Skills</h3>
          <div className="space-y-3">
            {topSkills.map(([skill, count], index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{skill}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${(count / candidates.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Candidates */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top 5 Candidates</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Rank</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Score</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Top Skills</th>
              </tr>
            </thead>
            <tbody>
              {candidates
                .sort((a, b) => b.score - a.score)
                .slice(0, 5)
                .map((candidate, index) => (
                <tr key={candidate.id} className="border-b border-gray-100">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">#{index + 1}</span>
                      {index < 3 && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">{candidate.name}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      candidate.score >= 80 ? 'bg-green-100 text-green-800' :
                      candidate.score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {candidate.score}%
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {candidate.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {candidate.skills.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{candidate.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;