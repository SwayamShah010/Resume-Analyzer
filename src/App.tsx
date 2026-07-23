import { useState } from 'react';
import { FileSearch, Brain, ShieldCheck, BarChart3 } from 'lucide-react';
import { UploadPanel } from '@/components/UploadPanel';
import { JobInputPanel } from '@/components/JobInputPanel';
import { Dashboard } from '@/components/Dashboard';
import { useResumeAnalysis } from '@/hooks/useResumeAnalysis';
import { JOB_ROLES, DEFAULT_JOB_ROLE_ID } from '@/data/jobRoles';
import type { ParsedResume } from '@/types';

export default function App() {
  const [resume, setResume] = useState<ParsedResume | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState(DEFAULT_JOB_ROLE_ID);
  const { result, loading, error, analyze, reset } = useResumeAnalysis();

  const handleAnalyze = () => {
    if (!resume || !jobDescription.trim()) return;
    analyze(resume, jobDescription);
  };

  const handleReset = () => {
    setResume(null);
    setJobDescription('');
    setSelectedRoleId(DEFAULT_JOB_ROLE_ID);
    reset();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {result ? (
          <div className="animate-fade-in-up">
            <Dashboard result={result} onReset={handleReset} />
          </div>
        ) : (
          <div className="animate-fade-in">
            {!resume && !jobDescription && <Hero />}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mt-6">
              <div className="lg:col-span-2 space-y-5">
                <UploadPanel
                  resume={resume}
                  onResumeReady={setResume}
                  onClear={() => setResume(null)}
                />
                <FeatureList />
              </div>
              <div className="lg:col-span-3">
                <JobInputPanel
                  jobDescription={jobDescription}
                  onJobDescriptionChange={setJobDescription}
                  selectedRoleId={selectedRoleId}
                  onRoleChange={setSelectedRoleId}
                  onAnalyze={handleAnalyze}
                  canAnalyze={!!resume && !!jobDescription.trim()}
                  loading={loading}
                />
              </div>
            </div>

            {error && (
              <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 font-medium">
                {error}
              </div>
            )}

            <Steps />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <FileSearch className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-slate-900 text-base leading-none">
              Resume<span className="text-blue-600">Lens</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-0.5">
              AI Resume Analyzer
            </p>
          </div>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors hidden sm:block"
        >
          Powered by on-device NLP
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="text-center pt-8 pb-4">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        <span className="text-xs font-semibold text-blue-600">Runs entirely in your browser — no data leaves your device</span>
      </div>
      <h2 className="font-display font-bold text-slate-900 text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight max-w-2xl mx-auto">
        Optimize your resume for any job
      </h2>
      <p className="text-slate-500 text-base sm:text-lg mt-4 max-w-xl mx-auto leading-relaxed">
        Upload your resume, paste a job description, and get an instant ATS score,
        skill gap analysis, and actionable suggestions.
      </p>
    </section>
  );
}

function FeatureList() {
  const features = [
    { icon: Brain, label: 'Skill extraction & matching', color: 'text-blue-600 bg-blue-50' },
    { icon: ShieldCheck, label: 'ATS compatibility check', color: 'text-emerald-600 bg-emerald-50' },
    { icon: BarChart3, label: 'Visual score breakdown', color: 'text-violet-600 bg-violet-50' },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
        What you'll get
      </p>
      <div className="space-y-2.5">
        {features.map((f) => (
          <div key={f.label} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${f.color}`}>
              <f.icon className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-slate-600">{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Steps() {
  const steps = [
    { num: '1', title: 'Upload', desc: 'Add your resume as PDF or DOCX' },
    { num: '2', title: 'Describe', desc: 'Paste a job description or pick a template' },
    { num: '3', title: 'Analyze', desc: 'Get scores, charts, and suggestions' },
    { num: '4', title: 'Download', desc: 'Export a full analysis report' },
  ];
  return (
    <section className="mt-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step) => (
          <div key={step.num} className="relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <span className="absolute -top-3 -left-2 w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
              {step.num}
            </span>
            <h4 className="font-bold text-slate-800 text-sm mt-2">{step.title}</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-400 font-medium">
          ResumeLens — All processing happens locally in your browser.
        </p>
        <p className="text-xs text-slate-300">
          {JOB_ROLES.length} job role templates · {180}+ skills indexed
        </p>
      </div>
    </footer>
  );
}
