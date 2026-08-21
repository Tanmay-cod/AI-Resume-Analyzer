import React, { useState } from 'react';
import { FileText, Target, Search, CheckCircle2, AlertTriangle, Eye, ArrowRightLeft, Sparkles } from 'lucide-react';
import { AnalysisResult } from '../types';

interface SideBySideInspectorProps {
  resumeText: string;
  jobDescription: string;
  result: AnalysisResult;
  uploadedFileName?: string;
}

export const SideBySideInspector: React.FC<SideBySideInspectorProps> = ({
  resumeText,
  jobDescription,
  result,
  uploadedFileName = 'Resume.pdf',
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightMode, setHighlightMode] = useState<'all' | 'matched' | 'missing'>('all');

  const matchedSkillNames = result.matchedSkills.map((s) => s.name.toLowerCase());
  const missingSkillNames = result.missingSkills.map((s) => s.name.toLowerCase());

  // Function to highlight text
  const renderHighlightedContent = (text: string, isResume: boolean) => {
    if (!text) return <span className="text-slate-500 italic">No content available</span>;

    const words = text.split(/(\s+|,|\.|\(|\)|;|:|\n)/);

    return words.map((token, i) => {
      const cleanToken = token.trim().toLowerCase().replace(/[^a-z0-9+#.-]/g, '');
      const isSearchMatch = searchTerm && cleanToken && cleanToken.includes(searchTerm.toLowerCase());

      const isMatchedSkill = cleanToken && matchedSkillNames.some((skill) => skill.includes(cleanToken) || cleanToken.includes(skill));
      const isMissingSkill = cleanToken && missingSkillNames.some((skill) => skill.includes(cleanToken) || cleanToken.includes(skill));

      if (isSearchMatch) {
        return (
          <mark key={i} className="bg-yellow-500/30 text-yellow-200 px-1 py-0.5 rounded font-mono font-bold">
            {token}
          </mark>
        );
      }

      if ((highlightMode === 'all' || highlightMode === 'matched') && isMatchedSkill) {
        return (
          <span
            key={i}
            className="bg-emerald-500/15 text-emerald-300 font-semibold px-1 py-0.5 rounded border border-emerald-500/30"
            title="Matched Skill in Vector Taxonomy"
          >
            {token}
          </span>
        );
      }

      if ((highlightMode === 'all' || highlightMode === 'missing') && isMissingSkill && !isResume) {
        return (
          <span
            key={i}
            className="bg-rose-500/15 text-rose-300 font-semibold px-1 py-0.5 rounded border border-rose-500/30"
            title="Missing Requirement from Resume"
          >
            {token}
          </span>
        );
      }

      return <span key={i}>{token}</span>;
    });
  };

  return (
    <div
      id="section-side-by-side"
      className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-2xl"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ArrowRightLeft className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Synchronized Resume vs. Job Description Inspector
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Compare source text side-by-side with live vector taxonomy matching and missing keyword heatmaps
          </p>
        </div>

        {/* Controls: Search & Highlights Filter */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search keyword in text..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Highlight toggle */}
          <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <button
              onClick={() => setHighlightMode('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                highlightMode === 'all' ? 'bg-slate-800 text-cyan-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Highlights
            </button>
            <button
              onClick={() => setHighlightMode('matched')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                highlightMode === 'matched' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Matched ({result.matchedSkills.length})
            </button>
            <button
              onClick={() => setHighlightMode('missing')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                highlightMode === 'missing' ? 'bg-slate-800 text-rose-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Gaps ({result.missingSkills.length})
            </button>
          </div>
        </div>
      </div>

      {/* Legend & Stats Banner */}
      <div className="my-4 flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-950/60 p-3 rounded-xl border border-slate-800 font-mono">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/40 inline-block" />
            <span className="text-emerald-300">Matched Vector Keyphrase</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-rose-500/20 border border-rose-500/40 inline-block" />
            <span className="text-rose-300">Missing JD Requirement</span>
          </div>
          {searchTerm && (
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-yellow-500/30 border border-yellow-500/50 inline-block" />
              <span className="text-yellow-200">Active Search Match</span>
            </div>
          )}
        </div>
        <div className="text-slate-400">
          Target Role: <strong className="text-cyan-300">{result.targetRole}</strong>
        </div>
      </div>

      {/* Dual Pane Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        {/* Left Pane: Extracted Resume */}
        <div className="flex flex-col rounded-xl bg-slate-950/70 border border-slate-800 overflow-hidden shadow-inner">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-white truncate max-w-[200px] sm:max-w-none">
                {uploadedFileName}
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {resumeText.length.toLocaleString()} characters
            </span>
          </div>

          <div className="p-4 sm:p-5 h-[420px] overflow-y-auto text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap selection:bg-cyan-500/30">
            {renderHighlightedContent(resumeText, true)}
          </div>
        </div>

        {/* Right Pane: Target Job Description */}
        <div className="flex flex-col rounded-xl bg-slate-950/70 border border-slate-800 overflow-hidden shadow-inner">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-white">Target Job Description Criteria</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {jobDescription.length.toLocaleString()} characters
            </span>
          </div>

          <div className="p-4 sm:p-5 h-[420px] overflow-y-auto text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap selection:bg-blue-500/30">
            {renderHighlightedContent(jobDescription, false)}
          </div>
        </div>
      </div>
    </div>
  );
};
