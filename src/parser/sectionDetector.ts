import type { ContactInfo, ResumeSections } from '@/types';

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(\+?\d[\d\s().-]{8,}\d)/;
const LINKEDIN_RE = /(?:linkedin\.com\/in\/|linkedin\.com\/pub\/)[a-zA-Z0-9_-]+/i;
const GITHUB_RE = /(?:github\.com\/)[a-zA-Z0-9_-]+/i;

export function extractContactInfo(text: string): ContactInfo {
  const email = text.match(EMAIL_RE)?.[0] ?? null;
  const phone = text.match(PHONE_RE)?.[0]?.trim() ?? null;
  const linkedin = text.match(LINKEDIN_RE)?.[0] ?? null;
  const github = text.match(GITHUB_RE)?.[0] ?? null;

  return { email, phone, linkedin, github };
}

const SECTION_PATTERNS: Record<keyof ResumeSections, RegExp[]> = {
  contact: [/\b(contact|phone|email|address)\b/i],
  email: [EMAIL_RE],
  phone: [PHONE_RE],
  linkedin: [LINKEDIN_RE],
  github: [GITHUB_RE],
  skills: [/\b(skills|technical skills|core competencies|technologies)\b/i],
  education: [/\b(education|academic|university|college|degree|bachelor|master|phd|b\.?sc|m\.?sc)\b/i],
  experience: [/\b(experience|employment|work history|professional experience|internship)\b/i],
  projects: [/\b(projects|portfolio|case study|case studies)\b/i],
  summary: [/\b(summary|objective|profile|about me|summary of qualifications)\b/i],
  certifications: [/\b(certification|certificate|certified|licenses?|accreditation)\b/i],
};

export function detectSections(text: string): ResumeSections {
  const sections = {} as ResumeSections;
  (Object.keys(SECTION_PATTERNS) as (keyof ResumeSections)[]).forEach((key) => {
    sections[key] = SECTION_PATTERNS[key].some((re) => re.test(text));
  });
  return sections;
}
