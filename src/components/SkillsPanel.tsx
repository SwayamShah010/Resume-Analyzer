import { Check, X, Tag } from 'lucide-react';
import type { Skill } from '@/types';
import { CATEGORY_COLORS } from '@/data/skills';

interface SkillsPanelProps {
  matched: Skill[];
  missing: Skill[];
  found: Skill[];
}

export function SkillsPanel({ matched, missing, found }: SkillsPanelProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <SkillColumn
        title="Matched Skills"
        count={matched.length}
        skills={matched}
        icon={<Check className="w-4 h-4" />}
        accent="emerald"
      />
      <SkillColumn
        title="Missing Skills"
        count={missing.length}
        skills={missing}
        icon={<X className="w-4 h-4" />}
        accent="red"
      />
      <SkillColumn
        title="All Skills Found"
        count={found.length}
        skills={found}
        icon={<Tag className="w-4 h-4" />}
        accent="blue"
      />
    </div>
  );
}

interface SkillColumnProps {
  title: string;
  count: number;
  skills: Skill[];
  icon: React.ReactNode;
  accent: 'emerald' | 'red' | 'blue';
}

function SkillColumn({ title, count, skills, icon, accent }: SkillColumnProps) {
  const accents = {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', ring: 'ring-emerald-100' },
    red: { bg: 'bg-red-50', text: 'text-red-600', ring: 'ring-red-100' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', ring: 'ring-blue-100' },
  };
  const a = accents[accent];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center gap-2.5 mb-4">
        <div className={`w-8 h-8 rounded-lg ${a.bg} ${a.text} flex items-center justify-center ring-4 ${a.ring}`}>
          {icon}
        </div>
        <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
        <span className={`ml-auto text-xs font-bold ${a.text} ${a.bg} px-2 py-0.5 rounded-full`}>
          {count}
        </span>
      </div>
      {skills.length === 0 ? (
        <p className="text-sm text-slate-300 py-6 text-center">No skills detected</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-50 border border-slate-100"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[skill.category] }}
              />
              {skill.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
