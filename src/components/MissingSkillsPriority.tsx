import React, { useState } from 'react';
import { AlertTriangle, BookOpen, PlusCircle, Award, Check, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';
import { PrioritySkillItem } from '../types';

interface MissingSkillsPriorityProps {
  prioritySkills: PrioritySkillItem[];
}

export const MissingSkillsPriority: React.FC<MissingSkillsPriorityProps> = ({ prioritySkills }) => {
  const [selectedSkillTip, setSelectedSkillTip] = useState<{ skill: string; action: string } | null>(null);

  const getPriorityStyle = (priority: PrioritySkillItem['priority']) => {
    switch (priority) {
      case 'HIGH':
        return {
          badge: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          border: 'hover:border-rose-500/40',
        };
      case 'MEDIUM':
        return {
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          border: 'hover:border-amber-500/40',
        };
      case 'LOW':
        return {
          badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
          border: 'hover:border-cyan-500/40',
        };
    }
  };

  return (
    <div
      id="section-priority-skills"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Skills You Should Prioritize
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Ranked hierarchy of missing technical qualifications based on recruiter search frequency
          </p>
        </div>

        <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono self-start sm:self-auto">
          {prioritySkills.length} Actionable Gaps
        </span>
      </div>

      {/* Priority Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {prioritySkills.map((skill) => {
          const style = getPriorityStyle(skill.priority);

          return (
            <div
              key={skill.name}
              className={`p-5 rounded-xl bg-slate-950/50 border border-slate-800 ${style.border} transition-all duration-200 flex flex-col justify-between shadow-lg group`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${style.badge}`}>
                    {skill.priority}
                  </span>
                </div>

                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                  {skill.category}
                </div>

                <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                  {skill.reason}
                </p>

                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 mb-4">
                  <strong className="text-cyan-400 block mb-0.5 font-mono">Recommended Action:</strong>
                  <span>{skill.recommendedAction}</span>
                </div>
              </div>

              {/* Action Buttons as specified in prompt */}
              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                <button
                  id={`btn-learn-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setSelectedSkillTip({ skill: skill.name, action: 'Learn Roadmap' })}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-slate-200 flex items-center gap-1 transition-colors border border-slate-700"
                >
                  <BookOpen className="w-3 h-3 text-cyan-400" />
                  <span>Learn</span>
                </button>

                <button
                  id={`btn-add-project-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setSelectedSkillTip({ skill: skill.name, action: 'Add Project Template' })}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-slate-200 flex items-center gap-1 transition-colors border border-slate-700"
                >
                  <PlusCircle className="w-3 h-3 text-cyan-400" />
                  <span>Add project</span>
                </button>

                <button
                  id={`btn-demo-exp-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setSelectedSkillTip({ skill: skill.name, action: 'Demonstrate Experience' })}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-slate-200 flex items-center gap-1 transition-colors border border-slate-700"
                >
                  <Award className="w-3 h-3 text-emerald-400" />
                  <span>Demonstrate</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Modal/Drawer for Skill Action */}
      {selectedSkillTip && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md p-6 rounded-2xl bg-[#030816] border border-slate-800 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <h3 className="text-base font-bold text-white">
                  {selectedSkillTip.action}: {selectedSkillTip.skill}
                </h3>
              </div>
              <button
                onClick={() => setSelectedSkillTip(null)}
                className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 bg-slate-800 rounded border border-slate-700"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <p>
                To immediately boost your ATS keyword score for <strong>{selectedSkillTip.skill}</strong>:
              </p>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-cyan-300">
                • Engineered solution utilizing {selectedSkillTip.skill} to optimize performance, throughput, and system reliability.
              </div>
              <p className="text-slate-400">
                You can copy this into your project section to pass the automated JD filter.
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setSelectedSkillTip(null)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-medium shadow-md shadow-cyan-500/20"
              >
                Got It ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
