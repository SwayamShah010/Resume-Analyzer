import { Download, RotateCcw, Sparkles } from 'lucide-react';
import type { AnalysisResult } from '@/types';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { RadarChart } from '@/components/charts/RadarChart';
import { ScoreBarChart } from '@/components/charts/ScoreBarChart';
import { SkillsPanel } from '@/components/SkillsPanel';
import { AtsPanel } from '@/components/AtsPanel';
import { SuggestionsPanel } from '@/components/SuggestionsPanel';
import { KeywordPanel } from '@/components/KeywordPanel';
import { downloadReport } from '@/utils/reportGenerator';

interface DashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

export function Dashboard({ result, onReset }: DashboardProps) {
  const scoreTier =
    result.resumeScore.total >= 80 ? 'Excellent'
    : result.resumeScore.total >= 60 ? 'Good'
    : result.resumeScore.total >= 40 ? 'Fair'
    : 'Needs Work';

  const scoreTierColor =
    result.resumeScore.total >= 80 ? 'text-emerald-600 bg-emerald-50'
    : result.resumeScore.total >= 60 ? 'text-amber-600 bg-amber-50'
    : result.resumeScore.total >= 40 ? 'text-orange-600 bg-orange-50'
    : 'text-red-600 bg-red-50';

  return (
    <div className="space-y-5">
      {/* Header bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-lg leading-tight">Analysis Complete</h2>
            <p className="text-xs text-slate-400">{result.fileName} · {result.wordCount} words analyzed</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => downloadReport(result)}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            Download Report
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            New Analysis
          </button>
        </div>
      </div>

      {/* Score hero row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center">
          <span className={`text-xs font-bold px-3 py-1 rounded-full mb-3 ${scoreTierColor}`}>
            {scoreTier}
          </span>
          <GaugeChart value={result.resumeScore.total} label="Resume Score" size={220} />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center">
          <GaugeChart value={result.atsCheck.score} label="ATS Compatibility" size={220} />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center">
          <DonutChart matched={result.matchedSkills} missing={result.missingSkills} size={200} />
        </div>
      </div>

      {/* Score breakdown + radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-800 text-base mb-5">Score Breakdown</h3>
          <ScoreBarChart items={result.resumeScore.breakdown} />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-800 text-base mb-2">Skill Category Coverage</h3>
          {result.categoryStats.length > 0 ? (
            <RadarChart stats={result.categoryStats} size={300} />
          ) : (
            <p className="text-sm text-slate-400 py-12 text-center">No category data available</p>
          )}
        </div>
      </div>

      {/* Skills */}
      <SkillsPanel
        matched={result.matchedSkills}
        missing={result.missingSkills}
        found={result.foundSkills}
      />

      {/* ATS + Keywords */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AtsPanel atsCheck={result.atsCheck} />
        <KeywordPanel jdKeywords={result.jdKeywords} resumeKeywords={result.resumeKeywords} />
      </div>

      {/* Suggestions */}
      <SuggestionsPanel suggestions={result.suggestions} />
    </div>
  );
}
