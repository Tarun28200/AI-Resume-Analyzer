import { Candidate } from '../types';

export function exportToCSV(candidates: Candidate[], filename: string): void {
  const headers = [
    'Rank',
    'Name',
    'Email',
    'Score',
    'Skills',
    'Experience',
    'Keywords'
  ];
  
  const rows = candidates.map((candidate, index) => [
    index + 1,
    candidate.name,
    candidate.email,
    candidate.score,
    candidate.skills.join('; '),
    candidate.experience,
    candidate.keywords.join('; ')
  ]);
  
  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field}"`).join(','))
    .join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}