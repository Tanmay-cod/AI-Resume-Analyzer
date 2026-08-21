import React, { useState } from 'react';
import { CheckSquare, Square, ListOrdered, CheckCircle2, Sparkles, Trophy, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ActionItem } from '../types';

interface ActionItemsSectionProps {
  initialItems: ActionItem[];
  onBonusChange?: (bonus: number) => void;
}

export const ActionItemsSection: React.FC<ActionItemsSectionProps> = ({ initialItems, onBonusChange }) => {
  const [items, setItems] = useState<ActionItem[]>(initialItems);

  const toggleItem = (id: string) => {
    setItems((prev) => {
      const updated = prev.map((it) => (it.id === id ? { ...it, completed: !it.completed } : it));
      const completedCount = updated.filter((it) => it.completed).length;

      // Each completed item adds +2 bonus points to the simulated ATS score (max +10)
      const bonus = completedCount * 2;
      if (onBonusChange) {
        onBonusChange(bonus);
      }

      const allDone = updated.every((it) => it.completed);
      if (allDone) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
        });
      }
      return updated;
    });
  };

  const completedCount = items.filter((it) => it.completed).length;
  const progressPct = Math.round((completedCount / (items.length || 1)) * 100);

  return (
    <div
      id="section-top5-action-items"
      className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ListOrdered className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Top 5 Action Items Checklist
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Interactive prioritization list — checking items live-boosts your simulated ATS Score!
          </p>
        </div>

        {/* Progress Tracker with Live Booster Pill */}
        <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 self-start sm:self-auto shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Bonus: <strong className="text-emerald-400">+{completedCount * 2} pts</strong></span>
          </div>
          <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-mono text-cyan-400 font-bold">{completedCount}/{items.length}</span>
        </div>
      </div>

      {/* 5 Numbered Action Item Cards */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            id={`action-item-${item.id}`}
            onClick={() => toggleItem(item.id)}
            className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer select-none flex items-start justify-between gap-4 ${
              item.completed
                ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-400 shadow-inner'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <span
                className={`w-8 h-8 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${
                  item.completed
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-slate-900 text-cyan-400 border-slate-800'
                }`}
              >
                {item.number}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3
                    className={`text-sm sm:text-base font-bold ${
                      item.completed ? 'text-slate-400 line-through' : 'text-white'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400">
                    {item.category}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                      item.impact === 'High'
                        ? 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                        : 'bg-blue-500/10 text-blue-300 border-blue-500/20'
                    }`}
                  >
                    {item.impact} Impact
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Checkbox Trigger */}
            <div className="shrink-0 pt-1">
              {item.completed ? (
                <CheckSquare className="w-5 h-5 text-emerald-400 animate-in zoom-in-50 duration-200" />
              ) : (
                <Square className="w-5 h-5 text-slate-500 hover:text-cyan-400 transition-colors" />
              )}
            </div>
          </div>
        ))}
      </div>

      {completedCount === items.length && (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-emerald-300 animate-in fade-in duration-300 shadow-lg">
          <Trophy className="w-5 h-5 text-emerald-400 animate-bounce" />
          <span>All 5 optimizations complete! +10 Points added to your ATS Readiness Index.</span>
        </div>
      )}
    </div>
  );
};
