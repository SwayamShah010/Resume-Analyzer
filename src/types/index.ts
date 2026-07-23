export interface Skill {
  name: string;
  category: SkillCategory;
  aliases?: string[];
}

export type SkillCategory =
  | 'Programming'
  | 'Data'
  | 'Cloud'
  | 'DevOps'
  | 'AI/ML'
  | 'Web'
  | 'Database'
  | 'Tools'
  | 'Soft'
  | 'Other';

export interface JobRole {
  id: string;
  title: string;
  description: string;
}

export interface ParsedResume {
  text: string;
  fileName: string;
  fileSize: number;
  fileType: 'pdf' | 'docx' | 'txt';
}

export interface ExtractedSkills {
  found: Skill[];
  missing: Skill[];
  matchRate: number;
}

export interface AtsCheck {
  score: number;
  checks: AtsCheckItem[];
  penalties: string[];
}

export interface AtsCheckItem {
  label: string;
  passed: boolean;
  detail?: string;
}

export interface ResumeSections {
  contact: boolean;
  email: boolean;
  phone: boolean;
  linkedin: boolean;
  github: boolean;
  skills: boolean;
  education: boolean;
  experience: boolean;
  projects: boolean;
  summary: boolean;
  certifications: boolean;
}

export interface ResumeScore {
  total: number;
  breakdown: ScoreBreakdownItem[];
}

export interface ScoreBreakdownItem {
  label: string;
  weight: number;
  score: number;
  maxScore: number;
}

export interface SkillCategoryStat {
  category: SkillCategory;
  matched: number;
  total: number;
}

export interface Suggestion {
  type: 'critical' | 'improvement' | 'tip';
  title: string;
  detail: string;
}

export interface AnalysisResult {
  resumeScore: ResumeScore;
  atsCheck: AtsCheck;
  foundSkills: Skill[];
  missingSkills: Skill[];
  matchedSkills: Skill[];
  jdKeywords: string[];
  resumeKeywords: string[];
  categoryStats: SkillCategoryStat[];
  suggestions: Suggestion[];
  matchRate: number;
  contactInfo: ContactInfo;
  sections: ResumeSections;
  wordCount: number;
  fileName: string;
}

export interface ContactInfo {
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  github: string | null;
}

export interface AnalysisInput {
  resume: ParsedResume;
  jobDescription: string;
  jobRole: string;
}
