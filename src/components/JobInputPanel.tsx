import { Briefcase, Clipboard } from 'lucide-react';
import { JOB_ROLES } from '@/data/jobRoles';

interface JobInputPanelProps {
  jobDescription: string;
  onJobDescriptionChange: (value: string) => void;
  selectedRoleId: string;
  onRoleChange: (roleId: string) => void;
  onAnalyze: () => void;
  canAnalyze: boolean;
  loading: boolean;
}

export function JobInputPanel({
  jobDescription,
  onJobDescriptionChange,
  selectedRoleId,
  onRoleChange,
  onAnalyze,
  canAnalyze,
  loading,
}: JobInputPanelProps) {
  const handleRoleChange = (roleId: string) => {
    onRoleChange(roleId);
    const role = JOB_ROLES.find((r) => r.id === roleId);
    if (role) onJobDescriptionChange(role.description);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Briefcase className="w-4 h-4 text-slate-400" />
        <h3 className="font-semibold text-slate-700 text-sm">Job Description</h3>
      </div>

      <div className="mb-3">
        <label className="text-xs font-medium text-slate-500 mb-1.5 block">
          Select a job role template
        </label>
        <div className="relative">
          <select
            value={selectedRoleId}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent cursor-pointer"
          >
            {JOB_ROLES.map((role) => (
              <option key={role.id} value={role.id}>
                {role.title}
              </option>
            ))}
          </select>
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-slate-500">
            Paste or edit the job description
          </label>
          <span className={`text-[11px] ${jobDescription.length > 0 ? 'text-slate-400' : 'text-slate-300'}`}>
            {jobDescription.length} chars
          </span>
        </div>
        <textarea
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          placeholder="Paste the job description here, or select a role template above…"
          rows={7}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none leading-relaxed"
        />
      </div>

      <button
        onClick={onAnalyze}
        disabled={!canAnalyze || loading}
        className={`mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
          canAnalyze && !loading
            ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10 active:scale-[0.98]'
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
        }`}
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Analyzing…
          </>
        ) : (
          <>
            <Clipboard className="w-4 h-4" />
            Analyze Resume
          </>
        )}
      </button>
    </div>
  );
}
