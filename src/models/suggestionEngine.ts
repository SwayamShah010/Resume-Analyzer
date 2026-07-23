import type {
  AtsCheck,
  ContactInfo,
  ResumeScore,
  ResumeSections,
  Skill,
  Suggestion,
} from '@/types';

interface SuggestionInput {
  missingSkills: Skill[];
  resumeScore: ResumeScore;
  atsCheck: AtsCheck;
  sections: ResumeSections;
  contactInfo: ContactInfo;
  resumeText: string;
  matchRate: number;
}

export function generateSuggestions(input: SuggestionInput): Suggestion[] {
  const suggestions: Suggestion[] = [];

  if (input.missingSkills.length > 0) {
    const topMissing = input.missingSkills.slice(0, 5).map((s) => s.name).join(', ');
    suggestions.push({
      type: 'critical',
      title: `Add missing key skills: ${topMissing}`,
      detail: `The job description emphasizes ${input.missingSkills.length} skills not found in your resume. Tailor your skills section and experience bullets to naturally include the most important ones.`,
    });
  }

  if (input.matchRate < 0.5) {
    suggestions.push({
      type: 'critical',
      title: 'Low keyword match — tailor your resume',
      detail: `Your resume matches fewer than half of the skills in the job description. Mirror the job's language and prioritize relevant experience at the top.`,
    });
  }

  if (!input.contactInfo.github) {
    suggestions.push({
      type: 'improvement',
      title: 'Add your GitHub profile link',
      detail: 'Including a GitHub URL lets recruiters review your code and projects directly, strengthening your application for technical roles.',
    });
  }

  if (!input.contactInfo.linkedin) {
    suggestions.push({
      type: 'improvement',
      title: 'Add your LinkedIn profile link',
      detail: 'A LinkedIn URL is expected on modern resumes and helps recruiters verify your professional background.',
    });
  }

  const quantifiedRegex = /\b(\d+%|\$\d|\d+x|reduced|increased|saved|improved|grew|cut|boosted)\b/i;
  if (!quantifiedRegex.test(input.resumeText)) {
    suggestions.push({
      type: 'improvement',
      title: 'Quantify your achievements',
      detail: 'Use metrics like "reduced latency by 30%" or "served 10K users" to make impact concrete. Quantified achievements are far more compelling to recruiters and ATS.',
    });
  }

  if (!input.sections.summary) {
    suggestions.push({
      type: 'improvement',
      title: 'Add a professional summary',
      detail: 'A 2–3 line summary at the top frames your application and gives ATS systems keyword-rich context about your profile.',
    });
  }

  if (!input.sections.projects) {
    suggestions.push({
      type: 'improvement',
      title: 'Include a projects section',
      detail: 'Showcase 2–3 relevant projects with technologies used and outcomes achieved. This is especially valuable for early-career and technical candidates.',
    });
  }

  if (!input.sections.certifications) {
    suggestions.push({
      type: 'tip',
      title: 'Mention relevant certifications',
      detail: 'Certifications (AWS, TensorFlow, Scrum, etc.) validate your skills and often match explicit requirements in job descriptions.',
    });
  }

  const actionVerbs = /\b(developed|built|led|managed|designed|implemented|improved|launched|created|optimized|delivered)\b/gi;
  const verbCount = (input.resumeText.match(actionVerbs) ?? []).length;
  const bulletCount = (input.resumeText.match(/^[•\-*]/gm) ?? []).length;
  if (verbCount < 5 || bulletCount < 3) {
    suggestions.push({
      type: 'tip',
      title: 'Use strong action verbs in bullet points',
      detail: 'Start experience bullets with power verbs (Developed, Led, Optimized) rather than passive descriptions. Aim for 5+ action-verb bullets.',
    });
  }

  const wordCount = input.resumeText.split(/\s+/).length;
  if (wordCount < 300) {
    suggestions.push({
      type: 'tip',
      title: 'Expand your resume content',
      detail: `Your resume has ~${wordCount} words. Aim for 300–800 words to provide enough detail for ATS keyword matching without overwhelming recruiters.`,
    });
  } else if (wordCount > 900) {
    suggestions.push({
      type: 'tip',
      title: 'Consider trimming your resume',
      detail: `Your resume has ~${wordCount} words. Condense to the most relevant, high-impact content to keep it under two pages.`,
    });
  }

  if (input.atsCheck.penalties.length > 0) {
    suggestions.push({
      type: 'critical',
      title: 'Resolve ATS formatting issues',
      detail: input.atsCheck.penalties.join(' '),
    });
  }

  if (input.resumeScore.total < 70) {
    suggestions.push({
      type: 'tip',
      title: 'Increase keyword density',
      detail: 'Weave job-description keywords naturally into your experience and skills sections. Avoid keyword stuffing, but ensure critical terms appear at least once.',
    });
  }

  return suggestions;
}
