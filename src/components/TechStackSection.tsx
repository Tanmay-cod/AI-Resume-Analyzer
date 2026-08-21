import React from 'react';
import { Layers, Terminal, Layout, Cpu, FileText, Scissors, Sparkles, Database, Bot, CheckCircle2 } from 'lucide-react';
import { TECH_STACK_DATA } from '../data/samples';

export const TechStackSection: React.FC = () => {
  const getTechIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return Terminal;
      case 'Layout':
        return Layout;
      case 'Cpu':
        return Cpu;
      case 'FileText':
        return FileText;
      case 'Scissors':
        return Scissors;
      case 'Sparkles':
        return Sparkles;
      case 'Database':
        return Database;
      case 'Bot':
        return Bot;
      default:
        return Layers;
    }
  };

  return (
    <div
      id="section-technology-stack"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Technology Stack
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Core libraries and open-source frameworks powering the Resume Analyzer AI engine
          </p>
        </div>

        <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-cyan-300 font-mono self-start sm:self-auto">
          8 Core Technologies
        </span>
      </div>

      {/* Grid of 8 Technologies */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {TECH_STACK_DATA.map((tech) => {
          const Icon = getTechIcon(tech.icon);

          return (
            <div
              key={tech.name}
              className="p-5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-cyan-500/40 transition-all group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {tech.badge}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {tech.name}
                </h3>
                <span className="text-[11px] text-cyan-400 font-medium block mb-2 font-mono">
                  {tech.category}
                </span>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {tech.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Component</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
