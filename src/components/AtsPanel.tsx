import { Check, X, ShieldCheck, AlertTriangle } from 'lucide-react';
import type { AtsCheck } from '@/types';

interface AtsPanelProps {
  atsCheck: AtsCheck;
}

export function AtsPanel({ atsCheck }: AtsPanelProps) {
  const passedCount = atsCheck.checks.filter((c) => c.passed).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="font-bold text-slate-800 text-base">ATS Compatibility</h3>
        </div>
        <span className="text-sm font-bold text-slate-500">
          {passedCount}/{atsCheck.checks.length} passed
        </span>
      </div>

      <div className="space-y-2.5">
        {atsCheck.checks.map((check) => (
          <div
            key={check.label}
            className="flex items-start gap-3 py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <div
              className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                check.passed ? 'bg-emerald-100' : 'bg-red-100'
              }`}
            >
              {check.passed ? (
                <Check className="w-3 h-3 text-emerald-600" />
              ) : (
                <X className="w-3 h-3 text-red-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${check.passed ? 'text-slate-700' : 'text-slate-800'}`}>
                {check.label}
              </p>
              {check.detail && (
                <p className="text-xs text-slate-400 mt-0.5">{check.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {atsCheck.penalties.length > 0 && (
        <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-100">
          <div className="flex items-center gap-2 mb-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <p className="text-xs font-bold text-amber-800">Formatting Penalties</p>
          </div>
          <ul className="space-y-1">
            {atsCheck.penalties.map((penalty, i) => (
              <li key={i} className="text-xs text-amber-700 pl-6">• {penalty}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
