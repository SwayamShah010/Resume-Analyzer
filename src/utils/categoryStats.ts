import type { Skill, SkillCategoryStat } from '@/types';
import { CATEGORY_ORDER } from '@/data/skills';

export function buildCategoryStats(
  matched: Skill[],
  jdSkills: Skill[]
): SkillCategoryStat[] {
  const stats = new Map<string, SkillCategoryStat>();

  for (const cat of CATEGORY_ORDER) {
    stats.set(cat, { category: cat, matched: 0, total: 0 });
  }

  for (const skill of jdSkills) {
    const entry = stats.get(skill.category);
    if (entry) entry.total++;
  }

  const matchedNames = new Set(matched.map((s) => s.name));
  for (const skill of jdSkills) {
    if (matchedNames.has(skill.name)) {
      const entry = stats.get(skill.category);
      if (entry) entry.matched++;
    }
  }

  return [...stats.values()].filter((s) => s.total > 0);
}
