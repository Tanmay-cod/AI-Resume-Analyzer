import React from 'react';
import { Bot, Sparkles, FileText, Cpu, Layers, CheckCircle2, ChevronDown } from 'lucide-react';
import { PRESET_SAMPLES } from '../data/samples';
import { SamplePreset } from '../types';

interface NavbarProps {
  activeTab: 'landing' | 'upload' | 'analysis' | 'interview' | 'pipeline' | 'tech';
  setActiveTab: (tab: 'landing' | 'upload' | 'analysis' | 'interview' | 'pipeline' | 'tech') => void;
  hasAnalysis: boolean;
  onSelectPreset: (preset: SamplePreset) => void;
  onOpenReport?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  hasAnalysis,
  onSelectPreset,
  onOpenReport,
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#030816]/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand matching design theme */}
        <div
          className="flex items-center gap-3 cursor-pointer group select-none"
          onClick={() => setActiveTab('landing')}
          id="nav-brand-logo"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-transform">
            <span className="text-white font-bold text-xs">RA</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-white text-base">
                RESUME AI
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 tracking-wider">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 -mt-0.5">RAG Intelligence & ATS Optimizer</p>
          </div>
        </div>

        {/* Navigation Links with Professional Polish styling */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
          <button
            id="nav-tab-overview"
            onClick={() => setActiveTab('landing')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'landing'
                ? 'bg-slate-800/80 text-cyan-400 border border-slate-700/60 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Dashboard
          </button>
          <button
            id="nav-tab-upload"
            onClick={() => setActiveTab('upload')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'upload'
                ? 'bg-slate-800/80 text-cyan-400 border border-slate-700/60 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Analyze Resume
          </button>
          {hasAnalysis && (
            <button
              id="nav-tab-analysis"
              onClick={() => setActiveTab('analysis')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'analysis'
                  ? 'bg-slate-800/80 text-cyan-400 border border-slate-700/60 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Analysis Results
            </button>
          )}
          {hasAnalysis && (
            <button
              id="nav-tab-interview"
              onClick={() => setActiveTab('interview')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'interview'
                  ? 'bg-slate-800/80 text-cyan-400 border border-slate-700/60 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Interview Prep
            </button>
          )}
          <button
            id="nav-tab-pipeline"
            onClick={() => setActiveTab('pipeline')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'pipeline'
                ? 'bg-slate-800/80 text-cyan-400 border border-slate-700/60 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            AI Pipeline
          </button>
          <button
            id="nav-tab-tech"
            onClick={() => setActiveTab('tech')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'tech'
                ? 'bg-slate-800/80 text-cyan-400 border border-slate-700/60 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Technology
          </button>
        </nav>

        {/* Action Controls & Presets */}
        <div className="flex items-center gap-3">
          {/* Quick Preset Selector */}
          <div className="relative">
            <button
              id="btn-sample-presets"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white transition-colors shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Sample Profiles</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-[#030816] border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono">
                  Select Demo Candidate
                </div>
                {PRESET_SAMPLES.map((preset) => (
                  <button
                    key={preset.id}
                    id={`preset-${preset.id}`}
                    onClick={() => {
                      onSelectPreset(preset);
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800/60 transition-colors group flex items-start gap-2.5"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 group-hover:scale-125 transition-transform shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
                    <div>
                      <div className="text-xs font-semibold text-white group-hover:text-cyan-300">
                        {preset.title}
                      </div>
                      <div className="text-[10px] text-slate-400 line-clamp-1">{preset.roleName}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Status Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-300">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-400">RAG Engine:</span>
            <span className="text-cyan-400 font-medium">Active</span>
          </div>

          {hasAnalysis && onOpenReport && (
            <button
              id="nav-btn-export-report"
              onClick={onOpenReport}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-medium shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
            >
              Export Report
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
