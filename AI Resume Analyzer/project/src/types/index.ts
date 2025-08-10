export interface Candidate {
  id: number;
  name: string;
  email: string;
  score: number;
  skills: string[];
  experience: string;
  keywords: string[];
  resumeText: string;
  fileName: string;
}

export interface FilterState {
  minScore: number;
  maxScore: number;
  skills: string[];
  experience: string;
}

export interface ResumeAnalysis {
  skills: string[];
  experience: string;
  keywords: string[];
}