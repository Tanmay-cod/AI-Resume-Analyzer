import React from 'react';
import { Award, CheckCircle2, AlertCircle, Sparkles, Compass } from 'lucide-react';
import { AnalysisResult } from '../types';

interface SuitabilitySectionProps {
  suitability: AnalysisResult['suitability'];
  score: number;
}

export const SuitabilitySection: React.FC<SuitabilitySectionProps> = ({ suitability, score }) => {
  return (
    <div
      id="section-overall-suitability"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Overall Candidate Suitability
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Comprehensive hiring recommendation synthesized from candidate profile and role criteria
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {score}%
          </div>
          <div className="border-l border-slate-800 pl-3">
            <span className="text-xs font-bold text-emerald-400 block font-mono">{suitability.label}</span>
            <span className="text-[10px] text-slate-400">Match Probability</span>
          </div>
        </div>
      </div>

      {/* Summary Narrative */}
      <div className="my-6 p-5 rounded-xl bg-slate-950/50 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
        {suitability.summary}
      </div>

      {/* 2-Column Grid: Strengths vs Areas to Improve */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="p-5 rounded-xl bg-slate-950/50 border border-slate-800">
          <div className="flex items-center gap-2 mb-3 text-emerald-400 font-bold text-xs font-mono uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Key Strengths</span>
          </div>
          <ul className="space-y-2">
            {suitability.strengths.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas to Improve */}
        <div className="p-5 rounded-xl bg-slate-950/50 border border-slate-800">
          <div className="flex items-center gap-2 mb-3 text-amber-400 font-bold text-xs font-mono uppercase tracking-wider">
            <AlertCircle className="w-4 h-4" />
            <span>Areas to Improve</span>
          </div>
          <ul className="space-y-2">
            {suitability.areasToImprove.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                <span className="text-amber-400 mt-0.5 font-bold">!</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Strategic Recommendation */}
      <div className="mt-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Compass className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm">
          <strong className="text-white block mb-0.5">Strategic Recommendation:</strong>
          <span className="text-slate-400">{suitability.recommendation}</span>
        </div>
      </div>
    </div>
  );
};
