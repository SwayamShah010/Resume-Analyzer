import { useRef, useState } from 'react';
import { FileText, UploadCloud, FileUp, X, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import type { ParsedResume } from '@/types';
import { parseResume } from '@/parser/resumeParser';
import { SAMPLE_RESUME_TEXT } from '@/data/sampleResume';

interface UploadPanelProps {
  onResumeReady: (resume: ParsedResume) => void;
  resume: ParsedResume | null;
  onClear: () => void;
}

export function UploadPanel({ onResumeReady, resume, onClear }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setParsing(true);
    setError(null);
    try {
      const parsed = await parseResume(file);
      onResumeReady(parsed);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse file');
    } finally {
      setParsing(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  if (resume) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm truncate max-w-[200px]">
                {resume.fileName}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {resume.fileType.toUpperCase()} · {(resume.fileSize / 1024).toFixed(0)} KB · {resume.text.split(/\s+/).length} words
              </p>
            </div>
          </div>
          <button
            onClick={onClear}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Remove resume"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          dragging
            ? 'border-blue-400 bg-blue-50'
            : 'border-slate-300 hover:border-blue-300 hover:bg-slate-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx,.txt,application/pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        {parsing ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-3 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium text-slate-600">Parsing resume…</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <p className="text-sm font-medium text-red-600">{error}</p>
            <p className="text-xs text-slate-400">Click to try again</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <UploadCloud className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="font-semibold text-slate-700 text-sm">Upload your resume</p>
              <p className="text-xs text-slate-400 mt-1">Drag & drop or click to browse</p>
            </div>
            <div className="flex gap-2 mt-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                <FileText className="w-3 h-3" /> PDF
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                <FileUp className="w-3 h-3" /> DOCX
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                TXT
              </span>
            </div>
          </div>
        )}
      </div>
      <button
        onClick={() =>
          onResumeReady({
            text: SAMPLE_RESUME_TEXT,
            fileName: 'sample-resume.txt',
            fileSize: SAMPLE_RESUME_TEXT.length,
            fileType: 'txt',
          })
        }
        className="mt-3 w-full flex items-center justify-center gap-2 py-2 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
      >
        <Sparkles className="w-3.5 h-3.5" />
        Or try with a sample resume
      </button>
    </div>
  );
}
