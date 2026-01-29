import { create } from 'zustand';
import { ResumeProfile, CompanyFolder, GeneratedAnswer } from '@/types';

interface AppStore {
  // Resume
  resumeProfile: ResumeProfile | null;
  setResumeProfile: (profile: ResumeProfile) => void;
  
  // Companies
  companies: CompanyFolder[];
  addCompany: (company: CompanyFolder) => void;
  updateCompany: (id: string, updates: Partial<CompanyFolder>) => void;
  deleteCompany: (id: string) => void;
  
  // Answers
  answers: Map<string, GeneratedAnswer>;
  saveAnswer: (answer: GeneratedAnswer) => void;
  getAnswer: (id: string) => GeneratedAnswer | undefined;
}

export const useAppStore = create<AppStore>((set, get) => ({
  resumeProfile: null,
  setResumeProfile: (profile) => {
    set({ resumeProfile: profile });
    if (typeof window !== 'undefined') {
      localStorage.setItem('resumeProfile', JSON.stringify(profile));
    }
  },
  
  companies: [],
  addCompany: (company) => {
    set((state) => {
      const updated = [...state.companies, company];
      if (typeof window !== 'undefined') {
        localStorage.setItem('companies', JSON.stringify(updated));
      }
      return { companies: updated };
    });
  },
  updateCompany: (id, updates) => {
    set((state) => {
      const updated = state.companies.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('companies', JSON.stringify(updated));
      }
      return { companies: updated };
    });
  },
  deleteCompany: (id) => {
    set((state) => {
      const updated = state.companies.filter((c) => c.id !== id);
      if (typeof window !== 'undefined') {
        localStorage.setItem('companies', JSON.stringify(updated));
      }
      return { companies: updated };
    });
  },
  
  answers: new Map(),
  saveAnswer: (answer) => {
    set((state) => {
      const updated = new Map(state.answers);
      updated.set(answer.questionId, answer);
      if (typeof window !== 'undefined') {
        localStorage.setItem('answers', JSON.stringify(Array.from(updated.entries())));
      }
      return { answers: updated };
    });
  },
  getAnswer: (id) => get().answers.get(id),
}));

// Load from localStorage on app start
export const initializeStore = () => {
  if (typeof window !== 'undefined') {
    const resumeProfile = localStorage.getItem('resumeProfile');
    const companies = localStorage.getItem('companies');
    const answers = localStorage.getItem('answers');
    
    if (resumeProfile) {
      useAppStore.setState({ resumeProfile: JSON.parse(resumeProfile) });
    }
    if (companies) {
      useAppStore.setState({ companies: JSON.parse(companies) });
    }
    if (answers) {
      useAppStore.setState({
        answers: new Map(JSON.parse(answers)),
      });
    }
  }
};
