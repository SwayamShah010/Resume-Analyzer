import { KeyRound, FileText } from 'lucide-react';

interface KeywordPanelProps {
  jdKeywords: string[];
  resumeKeywords: string[];
}

export function KeywordPanel({ jdKeywords, resumeKeywords }: KeywordPanelProps) {
  const jdSet = new Set(jdKeywords);
  const resumeSet = new Set(resumeKeywords);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
          <KeyRound className="w-4 h-4 text-teal-600" />
        </div>
        <h3 className="font-bold text-slate-800 text-base">Keyword Comparison</h3>
      </div>

      <div className="space-y-5">
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">From Job Description</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {jdKeywords.slice(0, 18).map((kw) => {
              const inResume = resumeSet.has(kw);
              return (
                <span
                  key={kw}
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    inResume
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      : 'bg-slate-50 text-slate-500 border border-slate-100'
                  }`}
                >
                  {kw}
                </span>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-slate-100" />

        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">From Your Resume</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {resumeKeywords.slice(0, 18).map((kw) => {
              const inJd = jdSet.has(kw);
              return (
                <span
                  key={kw}
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    inJd
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      : 'bg-slate-50 text-slate-500 border border-slate-100'
                  }`}
                >
                  {kw}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
