import { extractSkillsFromText } from '@/nlp/skillExtractor';
import type { Skill } from '@/types';

export function matchSkills(
  resumeText: string,
  jobDescription: string
): { matched: Skill[]; missing: Skill[]; jdSkills: Skill[]; resumeSkills: Skill[] } {
  const resumeSkills = extractSkillsFromText(resumeText);
  const jdSkills = extractSkillsFromText(jobDescription);

  const resumeSet = new Set(resumeSkills.map((s) => s.name));
  const matched = jdSkills.filter((s) => resumeSet.has(s.name));
  const missing = jdSkills.filter((s) => !resumeSet.has(s.name));

  return { matched, missing, jdSkills, resumeSkills };
}
