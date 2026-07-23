import { SKILLS, SKILL_MAP } from '@/data/skills';
import type { Skill } from '@/types';

export function extractSkillsFromText(text: string): Skill[] {
  const lower = ` ${text.toLowerCase()} `;
  const found = new Map<string, Skill>();

  for (const skill of SKILLS) {
    const candidates = [skill.name, ...(skill.aliases ?? [])];
    for (const candidate of candidates) {
      const pattern = createSkillPattern(candidate);
      if (pattern.test(lower)) {
        found.set(skill.name, skill);
        break;
      }
    }
  }

  return [...found.values()];
}

function createSkillPattern(term: string): RegExp {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (term.length <= 2) {
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
  }
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
}

export function findSkillByName(name: string): Skill | undefined {
  return SKILL_MAP.get(name.toLowerCase());
}
