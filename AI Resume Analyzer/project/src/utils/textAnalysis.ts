import { ResumeAnalysis } from '../types';

const skillsDatabase = [
  'React', 'TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#',
  'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'Angular', 'Vue.js',
  'HTML', 'CSS', 'Sass', 'Bootstrap', 'Tailwind', 'Material-UI',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch',
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins',
  'Git', 'GitHub', 'GitLab', 'Jira', 'Confluence',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn',
  'Data Science', 'Data Analysis', 'Pandas', 'NumPy', 'Matplotlib',
  'REST APIs', 'GraphQL', 'Microservices', 'Agile', 'Scrum',
  'Testing', 'Jest', 'Pytest', 'Selenium', 'Cypress'
];

export function processResume(resumeText: string): ResumeAnalysis {
  const text = resumeText.toLowerCase();
  
  // Extract skills
  const detectedSkills = skillsDatabase.filter(skill => 
    text.includes(skill.toLowerCase())
  );
  
  // Extract experience (simple pattern matching)
  const experienceMatch = text.match(/(\d+)\+?\s*years?/);
  const experience = experienceMatch ? `${experienceMatch[1]}+ years` : '2-3 years';
  
  // Extract keywords (simple word frequency)
  const words = text.split(/\s+/).filter(word => word.length > 3);
  const wordCounts = words.reduce((acc, word) => {
    const cleanWord = word.replace(/[^\w]/g, '');
    if (cleanWord.length > 3) {
      acc[cleanWord] = (acc[cleanWord] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
  
  const keywords = Object.entries(wordCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);
  
  return {
    skills: detectedSkills,
    experience,
    keywords
  };
}

export function calculateScore(analysis: ResumeAnalysis, jobRequirements: string[]): number {
  // Simple scoring based on skill matches and keyword relevance
  const skillMatches = analysis.skills.filter(skill => 
    jobRequirements.some(req => req.toLowerCase() === skill.toLowerCase())
  ).length;
  
  const skillScore = Math.min((skillMatches / jobRequirements.length) * 60, 60);
  
  // Experience bonus
  const experienceBonus = analysis.experience.includes('5+') ? 20 : 
                         analysis.experience.includes('3') ? 15 : 10;
  
  // Random variation for demo purposes
  const randomVariation = Math.random() * 10;
  
  return Math.min(Math.round(skillScore + experienceBonus + randomVariation), 100);
}

// TF-IDF implementation (simplified)
export function calculateTFIDF(documents: string[], query: string): number[] {
  const terms = query.toLowerCase().split(/\s+/);
  const docCount = documents.length;
  
  return documents.map(doc => {
    const docTerms = doc.toLowerCase().split(/\s+/);
    const docLength = docTerms.length;
    
    let score = 0;
    terms.forEach(term => {
      const tf = docTerms.filter(t => t === term).length / docLength;
      const df = documents.filter(d => d.toLowerCase().includes(term)).length;
      const idf = Math.log(docCount / (df || 1));
      score += tf * idf;
    });
    
    return score;
  });
}

// Cosine similarity calculation
export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  
  return magnitudeA && magnitudeB ? dotProduct / (magnitudeA * magnitudeB) : 0;
}