import { Lightbulb, AlertCircle, TrendingUp, Info, Check } from 'lucide-react';
import type { Suggestion } from '@/types';

interface SuggestionsPanelProps {
  suggestions: Suggestion[];
}

const TYPE_CONFIG = {
  critical: {
    icon: AlertCircle,
    bg: 'bg-red-50',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    label: 'Critical',
    labelBg: 'bg-red-100 text-red-700',
    border: 'border-red-100',
  },
  improvement: {
    icon: TrendingUp,
    bg: 'bg-amber-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    label: 'Improvement',
    labelBg: 'bg-amber-100 text-amber-700',
    border: 'border-amber-100',
  },
  tip: {
    icon: Info,
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    label: 'Tip',
    labelBg: 'bg-blue-100 text-blue-700',
    border: 'border-blue-100',
  },
} as const;

export function SuggestionsPanel({ suggestions }: SuggestionsPanelProps) {
  const critical = suggestions.filter((s) => s.type === 'critical').length;
  const improvements = suggestions.filter((s) => s.type === 'improvement').length;
  const tips = suggestions.filter((s) => s.type === 'tip').length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
            <Lightbulb className="w-4 h-4 text-violet-600" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">Improvement Suggestions</h3>
        </div>
        <div className="flex gap-2 text-[11px] font-semibold">
          {critical > 0 && <span className="px-2 py-1 rounded-full bg-red-100 text-red-700">{critical} Critical</span>}
          {improvements > 0 && <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700">{improvements} Improvements</span>}
          {tips > 0 && <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700">{tips} Tips</span>}
        </div>
      </div>

      {suggestions.length === 0 ? (
        <div className="py-8 text-center">
          <Check className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-600">No issues found — your resume looks great!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {suggestions.map((suggestion, i) => {
            const config = TYPE_CONFIG[suggestion.type];
            const Icon = config.icon;
            return (
              <div
                key={i}
                className={`flex items-start gap-3 p-4 rounded-xl ${config.bg} border ${config.border}`}
              >
                <div className={`w-8 h-8 rounded-lg ${config.iconBg} ${config.iconColor} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${config.labelBg}`}>
                      {config.label}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{suggestion.title}</p>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{suggestion.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

