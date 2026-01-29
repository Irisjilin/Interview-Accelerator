// Store types
export interface ResumeProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  workExperience: string;
  skills: string[];
  achievements: string;
}

export interface JobDescription {
  companyName: string;
  position: string;
  responsibilities: string;
  requirements: string;
  skillKeywords: string[];
  uploadedAt: number;
}

export interface CompanyFolder {
  id: string;
  companyName: string;
  position: string;
  jd: JobDescription | null;
  interviewRounds: InterviewRound[];
  createdAt: number;
}

export interface InterviewRound {
  id: string;
  roundNumber: number;
  date: string;
  notes: string;
  completed: boolean;
}

export interface GeneratedAnswer {
  questionId: string;
  question: string;
  englishAnswer: string;
  chineseAnswer: string;
  timestamp: number;
  version: number;
}

export interface CompanyResearch {
  companyName: string;
  industry: string;
  businessModel: string;
  market: string;
  revenue: string;
  customers: string;
  scale: string;
  summary: string;
}
