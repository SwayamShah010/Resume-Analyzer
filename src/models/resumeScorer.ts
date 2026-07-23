import type {
  ContactInfo,
  ResumeScore,
  ResumeSections,
  Skill,
} from '@/types';

interface ScoringInput {
  matchedSkills: Skill[];
  missingSkills: Skill[];
  jdSkills: Skill[];
  resumeSkills: Skill[];
  resumeText: string;
  jobDescription: string;
  sections: ResumeSections;
  contactInfo: ContactInfo;
}

export function scoreResume(input: ScoringInput): ResumeScore {
  const skillMatchScore = computeSkillMatch(input);
  const educationScore = computeEducation(input);
  const projectsScore = computeProjects(input);
  const formattingScore = computeFormatting(input);
  const experienceScore = computeExperience(input);

  const breakdown = [
    { label: 'Skill Match', weight: 40, score: skillMatchScore, maxScore: 40 },
    { label: 'Experience', weight: 20, score: experienceScore, maxScore: 20 },
    { label: 'Education', weight: 15, score: educationScore, maxScore: 15 },
    { label: 'Projects', weight: 15, score: projectsScore, maxScore: 15 },
    { label: 'Formatting', weight: 10, score: formattingScore, maxScore: 10 },
  ];

  const total = Math.round(
    breakdown.reduce((sum, item) => sum + item.score, 0)
  );

  return { total: Math.min(100, Math.max(0, total)), breakdown };
}

function computeSkillMatch(input: ScoringInput): number {
  const total = input.jdSkills.length;
  if (total === 0) return 20;
  const ratio = input.matchedSkills.length / total;
  return Math.round(ratio * 40);
}

function computeExperience(input: ScoringInput): number {
  let score = 0;
  if (input.sections.experience) score += 12;

  const yearsMatch = input.resumeText.match(
    /(\d+)\+?\s*(?:years?|yrs?)\s+(?:of\s+)?(?:experience|exp|professional)/i
  );
  if (yearsMatch) {
    const years = parseInt(yearsMatch[1], 10);
    if (years >= 5) score += 8;
    else if (years >= 3) score += 6;
    else if (years >= 1) score += 4;
    else score += 2;
  } else {
    score += 4;
  }

  const actionVerbs = /\b(developed|built|led|managed|designed|implemented|improved|launched|created|optimized|delivered|achieved|increased|reduced|automated)\b/gi;
  const verbCount = (input.resumeText.match(actionVerbs) ?? []).length;
  score += Math.min(4, Math.floor(verbCount / 3));

  return Math.min(20, score);
}

function computeEducation(input: ScoringInput): number {
  let score = 0;
  if (input.sections.education) score += 8;

  const degreeMatches = input.resumeText.match(
    /\b(bachelor|master|phd|b\.?sc|m\.?sc|b\.?tech|m\.?tech|b\.?e|m\.?e|doctorate)\b/gi
  );
  if (degreeMatches) {
    const unique = new Set(degreeMatches.map((d) => d.toLowerCase()));
    if (unique.has('phd') || unique.has('doctorate')) score += 7;
    else if (unique.has('master') || unique.has('m.sc') || unique.has('m.tech') || unique.has('m.e')) score += 5;
    else score += 4;
  }

  const gpaMatch = input.resumeText.match(/\b(gpa|grade)\s*[:.]?\s*(\d(?:\.\d+)?)\b/i);
  if (gpaMatch) score += 2;

  return Math.min(15, score);
}

function computeProjects(input: ScoringInput): number {
  let score = 0;
  if (input.sections.projects) score += 8;

  const projectIndicators = /\b(project|projects|portfolio|built|developed|github)\b/gi;
  const count = (input.resumeText.match(projectIndicators) ?? []).length;
  score += Math.min(7, Math.floor(count / 2));

  if (input.contactInfo.github) score += 3;

  return Math.min(15, score);
}

function computeFormatting(input: ScoringInput): number {
  let score = 6;

  if (input.sections.summary) score += 1;
  if (input.sections.skills) score += 1;
  if (input.contactInfo.email && input.contactInfo.phone) score += 1;
  if (input.contactInfo.linkedin) score += 1;

  const wordCount = input.resumeText.split(/\s+/).length;
  if (wordCount >= 300 && wordCount <= 800) score += 1;

  return Math.min(10, score);
}
