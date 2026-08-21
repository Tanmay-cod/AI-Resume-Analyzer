import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Target, MessageSquare, Cpu, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import { PRESET_SAMPLES } from '../data/samples';
import { SamplePreset } from '../types';

interface HeroLandingProps {
  onStartAnalysis: () => void;
  onViewPipeline: () => void;
  onSelectPreset: (preset: SamplePreset) => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onStartAnalysis,
  onViewPipeline,
  onSelectPreset,
}) => {
  return (
    <div className="relative overflow-hidden py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="font-semibold text-cyan-400 font-mono">RAG-POWERED</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400 font-mono text-[11px]">PyPDF • FAISS • LangChain • Gemma</span>
          </div>
        </div>

        {/* Hero Headlines */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight">
            Resume Analyzer{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              AI
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-slate-200 mb-4 tracking-tight">
            Understand your resume. Match the right opportunities. Prepare smarter.
          </p>

          <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            An AI-powered resume analysis platform that compares your resume with a target job description and provides actionable insights.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-btn-analyze"
              onClick={onStartAnalysis}
              className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2.5 transition-all"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>Analyze My Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-btn-how-it-works"
              onClick={onViewPipeline}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-medium text-sm transition-all flex items-center justify-center gap-2"
            >
              <Cpu className="w-4 h-4 text-slate-400" />
              <span>How It Works</span>
            </button>
          </div>
        </div>

        {/* AI Pipeline Mini Diagram */}
        <div className="my-12 p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm shadow-xl max-w-4xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              ARCHITECTURE OVERVIEW
            </span>
            <h3 className="text-sm font-semibold text-slate-200">The Intelligence Flow</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center text-center">
            {/* Step 1 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col items-center">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-2">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-white">Resume PDF</span>
              <span className="text-[10px] text-slate-400 mt-0.5 font-mono">PyPDF Parser</span>
            </div>

            <div className="text-slate-600 font-bold text-lg hidden md:block">+</div>

            {/* Step 2 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col items-center">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-2">
                <Target className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-white">Job Description</span>
              <span className="text-[10px] text-slate-400 mt-0.5 font-mono">Role Criteria</span>
            </div>

            <div className="text-cyan-400 font-bold text-lg hidden md:block">→</div>

            {/* Step 3 */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-cyan-500/30 flex flex-col items-center shadow-lg shadow-cyan-500/5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white mb-2 shadow-md">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-cyan-300">RAG AI Analysis</span>
              <span className="text-[10px] text-slate-400 mt-0.5 font-mono">FAISS + Gemma</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-center gap-2 text-xs text-emerald-400 font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span>Produces Actionable Insights: ATS Score • Skill Gap Analysis • 10 Interview Questions</span>
          </div>
        </div>

        {/* 3 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
          {/* Feature 1 */}
          <div
            id="feature-card-ats"
            className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/40 transition-all group backdrop-blur-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
              1. ATS Intelligence
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Calculates granular Applicant Tracking System scores across keywords, skills, experience, education, and single-column formatting.
            </p>
          </div>

          {/* Feature 2 */}
          <div
            id="feature-card-skill-gap"
            className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 transition-all group backdrop-blur-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-105 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
              2. Skill Gap Detection
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Categorizes required competencies into Matched, Partial, and Missing skills with high/medium/low priority recommendations.
            </p>
          </div>

          {/* Feature 3 */}
          <div
            id="feature-card-interview-prep"
            className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-emerald-500/40 transition-all group backdrop-blur-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
              3. AI Interview Preparation
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Generates 10 targeted technical interview questions based directly on the resume evidence and job requirements with key answer checkpoints.
            </p>
          </div>
        </div>

        {/* Quick Demo Pre-fills */}
        <div className="mt-8 pt-8 border-t border-slate-800/60">
          <div className="text-center mb-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
              PROTOTYPE PRESET DEMOS (1-CLICK TEST)
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {PRESET_SAMPLES.map((preset) => (
              <button
                key={preset.id}
                id={`hero-preset-btn-${preset.id}`}
                onClick={() => onSelectPreset(preset)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-xs font-medium text-slate-200 transition-all flex items-center gap-2 group shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:animate-pulse" />
                <span className="font-semibold">{preset.title}</span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {preset.tag}
                </span>
                <ChevronRight className="w-3 h-3 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
