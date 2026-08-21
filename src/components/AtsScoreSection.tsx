import React from 'react';
import { ShieldCheck, Info, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { AnalysisResult } from '../types';

interface AtsScoreSectionProps {
  result: AnalysisResult;
}

export const AtsScoreSection: React.FC<AtsScoreSectionProps> = ({ result }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.atsScore / 100) * circumference;

  return (
    <div
      id="section-ats-score"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl relative overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              ATS Compatibility Breakdown
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Algorithmic parsing simulation across standard ATS scanning criteria
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>Pass Threshold: <strong className="text-white font-mono">75+</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
        {/* Left Column: Big Circular Gauge */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-950/50 border border-slate-800 text-center">
          <div className="relative w-36 h-36 flex items-center justify-center mb-3">
            <svg className="w-36 h-36 -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                className="stroke-cyan-400 transition-all duration-1000 ease-out"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-extrabold text-white">{result.atsScore}</span>
              <span className="text-xs font-semibold text-slate-400">/ 100</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono font-medium mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Strong Alignment</span>
          </div>
          <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">
            Calculated from keyword density, skills taxonomy, verified experience, and structural layout.
          </p>
        </div>

        {/* Right Column: Category Breakdown Horizontal Progress Bars */}
        <div className="lg:col-span-8 space-y-3.5">
          {result.atsCategories.map((category) => (
            <div
              key={category.name}
              className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {category.name}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    (Weight: {category.weight})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      category.score >= 85
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : category.score >= 70
                        ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}
                  >
                    {category.status}
                  </span>
                  <span className="text-xs font-mono font-bold text-white">{category.score}%</span>
                </div>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    category.score >= 85
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                      : category.score >= 70
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500'
                      : 'bg-gradient-to-r from-amber-500 to-orange-400'
                  }`}
                  style={{ width: `${category.score}%` }}
                />
              </div>

              {/* Feedback Note */}
              <p className="text-[11px] text-slate-400 mt-2 flex items-start gap-1.5">
                <span className="text-cyan-400 mt-0.5">•</span>
                <span>{category.feedback}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Actionable Explanation Banner */}
      <div className="mt-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-3">
        <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white block mb-0.5">ATS Assessment Summary:</strong>
          <span className="text-slate-400">{result.atsSummary}</span>
        </div>
      </div>
    </div>
  );
};
