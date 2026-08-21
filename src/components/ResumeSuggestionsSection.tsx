import React, { useState } from 'react';
import { Sparkles, ArrowDown, Copy, Check, FileCode, Layers, AlignLeft, CheckCheck, ListFilter } from 'lucide-react';
import { AnalysisResult, SuggestionDiff } from '../types';

interface ResumeSuggestionsSectionProps {
  suggestions: AnalysisResult['suggestions'];
}

type TabType = 'keywords' | 'projects' | 'skills' | 'summary' | 'formatting';

export const ResumeSuggestionsSection: React.FC<ResumeSuggestionsSectionProps> = ({ suggestions }) => {
  const [activeTab, setActiveTab] = useState<TabType>('keywords');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tabs: { key: TabType; label: string; icon: React.ElementType; count: number }[] = [
    { key: 'keywords', label: 'Keywords', icon: ListFilter, count: suggestions.keywords?.length || 0 },
    { key: 'projects', label: 'Projects', icon: FileCode, count: suggestions.projects?.length || 0 },
    { key: 'skills', label: 'Skills', icon: Layers, count: suggestions.skills?.length || 0 },
    { key: 'summary', label: 'Summary', icon: AlignLeft, count: suggestions.summary?.length || 0 },
    { key: 'formatting', label: 'Formatting', icon: CheckCheck, count: suggestions.formatting?.length || 0 },
  ];

  const currentList = suggestions[activeTab] || [];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      id="section-resume-improvements"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Improve Your Resume
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Actionable rewrite suggestions to maximize ATS keyword alignment and engineering impact
          </p>
        </div>
      </div>

      {/* Category Tabs with Professional Polish styling */}
      <div className="flex flex-wrap items-center gap-2 my-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              id={`tab-suggestion-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-slate-800 text-cyan-400 border border-slate-700 shadow-sm'
                  : 'bg-slate-950/60 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded font-mono text-[10px] ${isActive ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-900 text-slate-400'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Suggestion Diff Cards */}
      <div className="space-y-4">
        {currentList.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-slate-950/50 rounded-xl border border-slate-800 text-xs">
            No specific suggestions for this category.
          </div>
        ) : (
          currentList.map((item: SuggestionDiff) => (
            <div
              key={item.id}
              className="p-5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-slate-700 transition-all shadow-md"
            >
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>{item.title}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Current State */}
                <div className="p-3.5 rounded-lg bg-slate-900/60 border border-rose-500/20">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider mb-1.5">
                    <span>Current Content</span>
                    <span className="px-1.5 py-0.5 rounded bg-rose-950/40 border border-rose-500/20">
                      Weak ATS Density
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed">
                    "{item.current}"
                  </p>
                </div>

                {/* Suggested State */}
                <div className="p-3.5 rounded-lg bg-slate-900/60 border border-emerald-500/30 relative group">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1.5">
                    <span>Suggested Optimization</span>
                    <button
                      id={`btn-copy-sugg-${item.id}`}
                      onClick={() => handleCopy(item.id, item.suggested)}
                      className="px-2 py-0.5 rounded bg-emerald-950/40 hover:bg-emerald-900 text-[10px] text-emerald-300 border border-emerald-500/30 flex items-center gap-1 transition-colors"
                      title="Copy to clipboard"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-emerald-400" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-emerald-200 font-mono whitespace-pre-wrap leading-relaxed">
                    "{item.suggested}"
                  </p>
                </div>
              </div>

              {/* Impact Explanation */}
              {item.impactReason && (
                <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-start gap-1.5">
                  <strong className="text-cyan-400 shrink-0 font-mono">Impact:</strong>
                  <span>{item.impactReason}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
