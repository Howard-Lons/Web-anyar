export type PageId = 
  | 'home' 
  | 'about' 
  | 'projects' 
  | 'research' 
  | 'experience' 
  | 'achievements' 
  | 'skills' 
  | 'articles' 
  | 'contact';

export interface Project {
  id: string;
  title: string;
  category: 'Data Analytics' | 'Machine Learning' | 'Marketing' | 'Research' | 'Finance' | 'Business';
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  technologies: string[];
  businessImpact: string;
  metrics: { label: string; value: string; change?: string }[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured?: boolean;
  year: string;
  clientOrOrg?: string;
  problemStatement?: string;
  solutionArchitecture?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  journalOrConference: string;
  year: string;
  doi: string;
  status: 'Published' | 'Under Review' | 'Preprint' | 'Keynote Paper';
  category: 'Financial ML' | 'Causal Inference' | 'Optimisation' | 'AI Systems' | 'Predictive Modeling';
  abstract: string;
  citations: number;
  pdfLink?: string;
  keyTakeaway: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: 'Full-time' | 'Advisory' | 'Fellowship' | 'Research';
  logoText: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  highlightMetric: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Competition' | 'Awards' | 'Certification' | 'Publication' | 'Organization';
  year: string;
  organization: string;
  description: string;
  badgeText?: string;
  credentialUrl?: string;
  impact: string;
}

export interface SkillCategory {
  id: string;
  categoryName: 'Programming' | 'Data Analytics' | 'Business' | 'Marketing' | 'Research' | 'Finance' | 'Soft Skills';
  skills: {
    name: string;
    proficiency: number; // 0 to 100
    experienceYears: string;
    description: string;
    tools: string[];
    isPrimary?: boolean;
  }[];
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  category: 'Data Strategy' | 'Machine Learning' | 'Quantitative Finance' | 'Executive Leadership';
  readTime: string;
  date: string;
  coverImage: string;
  excerpt: string;
  content: string;
  featured?: boolean;
  tags: string[];
}
