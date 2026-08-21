import React from 'react';
import { PlusCircle, MinusCircle, Edit3, GitCommit, Copy, Check } from 'lucide-react';
import { JobSpecificDiff } from '../types';

interface JobSpecificChangesProps {
  changes: JobSpecificDiff[];
}

export const JobSpecificChanges: React.FC<JobSpecificChangesProps> = ({ changes }) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const getDiffBadge = (type: JobSpecificDiff['type']) => {
    switch (type) {
      case 'ADD':
        return {
          label: '+ ADD',
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          icon: PlusCircle,
          border: 'border-emerald-500/30',
        };
      case 'REMOVE':
        return {
          label: '- REMOVE',
          bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          icon: MinusCircle,
          border: 'border-rose-500/30',
        };
      case 'MODIFY':
        return {
          label: '~ MODIFY',
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: Edit3,
          border: 'border-amber-500/30',
        };
    }
  };

  const handleCopy = (idx: number, text?: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div
      id="section-job-specific-changes"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <GitCommit className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Job-Specific Resume Modifications
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Git-style diff instructions tailored precisely to the target job description
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 font-mono self-start sm:self-auto">
          {changes.length} Targeted Changes
        </span>
      </div>

      {/* Diff List */}
      <div className="space-y-3.5 mt-6">
        {changes.map((item, idx) => {
          const badge = getDiffBadge(item.type);

          return (
            <div
              key={idx}
              className={`p-5 rounded-xl bg-slate-950/50 border ${badge.border} transition-all shadow-md`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono border ${badge.bg}`}>
                    {badge.label}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    {item.title}
                  </h3>
                </div>

                <span className="text-[10px] text-slate-400 font-mono bg-slate-900 px-2 py-1 rounded border border-slate-800 shrink-0">
                  Target: {item.location}
                </span>
              </div>

              <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                {item.detail}
              </p>

              {/* Code Snippet Box */}
              {item.exampleSnippet && (
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 font-mono text-xs text-slate-200 flex items-center justify-between gap-3">
                  <span className="text-cyan-300 overflow-x-auto whitespace-pre-wrap">
                    {item.exampleSnippet}
                  </span>

                  <button
                    id={`btn-copy-snippet-${idx}`}
                    onClick={() => handleCopy(idx, item.exampleSnippet)}
                    className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors shrink-0"
                    title="Copy diff snippet"
                  >
                    {copiedIndex === idx ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
