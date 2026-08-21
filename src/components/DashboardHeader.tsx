import React from 'react';
import { Target, AlertTriangle, ShieldCheck, Award, Sparkles, RefreshCw, Download, ArrowUpRight, CheckCircle2, Sliders, ArrowRightLeft, Layers, MessageSquare, Cpu } from 'lucide-react';
import { AnalysisResult } from '../types';

export type DashboardViewMode = 'all' | 'diff' | 'skills' | 'suggestions' | 'interview' | 'pipeline';

interface DashboardHeaderProps {
  result: AnalysisResult;
  viewMode: DashboardViewMode;
  setViewMode: (mode: DashboardViewMode) => void;
  onReanalyze: () => void;
  onOpenReport: () => void;
  onJumpToInterview: () => void;
  scoreBonus?: number;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  result,
  viewMode,
  setViewMode,
  onReanalyze,
  onOpenReport,
  onJumpToInterview,
  scoreBonus = 0,
}) => {
  const currentAts = Math.min(100, result.atsScore + scoreBonus);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentAts / 100) * circumference;

  const viewTabs: { id: DashboardViewMode; label: string; icon: React.ElementType; badge?: string }[] = [
    { id: 'all', label: 'Executive Cockpit', icon: Sliders },
    { id: 'diff', label: 'Resume vs. JD Diff', icon: ArrowRightLeft, badge: 'Live' },
    { id: 'skills', label: 'Skill Matrix', icon: Target, badge: `${result.matchedSkills.length} Matched` },
    { id: 'suggestions', label: 'Resume Enhancer', icon: Sparkles, badge: 'Fixes' },
    { id: 'interview', label: 'Interview Prep', icon: MessageSquare, badge: '10 Qs' },
    { id: 'pipeline', label: 'RAG Architecture', icon: Cpu },
  ];

  return (
    <div className="mb-8 space-y-6">
      {/* Top Header & Actions Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
              INTELLIGENCE COCKPIT
            </span>
            {result.isDemo ? (
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[10px] font-mono font-bold">
                Sample: {result.candidateName || 'Candidate Profile'}
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Custom Resume Analyzed
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Resume & Role Intelligence Analysis
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Target Role: <strong className="text-slate-100 font-semibold">{result.targetRole}</strong> • Verified across ATS metrics & semantic similarity
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-reanalyze"
            onClick={onReanalyze}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs sm:text-sm font-medium text-slate-200 rounded-xl transition-all border border-slate-700/80 flex items-center gap-2 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Upload New Resume</span>
          </button>

          <button
            id="btn-download-report-top"
            onClick={onOpenReport}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-xs sm:text-sm font-medium text-white rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Scorecard</span>
          </button>
        </div>
      </div>

      {/* Four Core KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: ATS SCORE with Circular Gauge */}
        <div
          id="kpi-card-ats"
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-5 rounded-2xl hover:border-cyan-500/40 transition-all shadow-xl flex items-center justify-between relative overflow-hidden group"
        >
          <div className="relative z-10">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1 block">
              ATS Compatibility
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                {currentAts}
              </span>
              <span className="text-slate-500 text-sm font-semibold">/ 100</span>
              {scoreBonus > 0 && (
                <span className="text-xs font-mono font-bold text-emerald-400 ml-1">
                  (+{scoreBonus} Boost)
                </span>
              )}
            </div>
            <span className="text-xs text-cyan-400 font-medium block mt-1.5 font-mono">
              {currentAts >= 80 ? 'High Pass Probability' : currentAts >= 65 ? 'Moderate Pass Rate' : 'Needs ATS Revision'}
            </span>
          </div>

          {/* SVG Circular Gauge */}
          <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center shrink-0">
            <svg className="w-18 h-18 sm:w-20 sm:h-20 -rotate-90">
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="stroke-cyan-400 transition-all duration-1000 ease-out"
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <ShieldCheck className="w-5 h-5 text-cyan-400 absolute" />
          </div>
        </div>

        {/* KPI 2: SKILL MATCH */}
        <div
          id="kpi-card-skill-match"
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-5 rounded-2xl hover:border-blue-500/40 transition-all shadow-xl flex items-center justify-between group"
        >
          <div>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1 block">
              Skill Alignment
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400 group-hover:text-cyan-300 transition-colors">
              {result.skillMatchPercentage}%
            </div>
            <span className="text-xs text-slate-400 font-medium block mt-1.5 font-mono">
              {result.matchedSkills.length} of {result.matchedSkills.length + result.missingSkills.length} Requirements
            </span>
          </div>

          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
            <Target className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 3: OVERALL SUITABILITY */}
        <div
          id="kpi-card-suitability"
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-5 rounded-2xl hover:border-emerald-500/40 transition-all shadow-xl flex items-center justify-between group"
        >
          <div>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1 block">
              Suitability Tier
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 group-hover:text-emerald-300 transition-colors">
              {result.overallSuitabilityScore}%
            </div>
            <span className="text-xs text-emerald-400 font-medium block mt-1.5 font-mono">
              {result.overallSuitabilityLabel}
            </span>
          </div>

          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 4: MISSING SKILLS */}
        <div
          id="kpi-card-missing-skills"
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-5 rounded-2xl hover:border-rose-500/40 transition-all shadow-xl flex items-center justify-between group"
        >
          <div>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1 block">
              Skill Gaps Detected
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-rose-400 group-hover:text-rose-300 transition-colors">
              {result.missingSkillsCount}
            </div>
            <span className="text-xs text-rose-400 font-medium block mt-1.5 font-mono">
              {result.prioritySkills.filter((p) => p.priority === 'HIGH').length} High-Impact Priorities
            </span>
          </div>

          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Interactive Cockpit Navigation Sub-Bar */}
      <div className="p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 backdrop-blur-md flex items-center gap-1.5 overflow-x-auto scrollbar-none shadow-lg">
        {viewTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = viewMode === tab.id;

          return (
            <button
              key={tab.id}
              id={`cockpit-tab-${tab.id}`}
              onClick={() => setViewMode(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all select-none ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                    isActive
                      ? 'bg-cyan-500/30 text-cyan-200'
                      : 'bg-slate-900 text-slate-400 border border-slate-800'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
