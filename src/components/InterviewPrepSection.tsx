import React, { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronUp, Sparkles, CheckCircle2, Search, Filter, HelpCircle, BookOpen, Star, Play } from 'lucide-react';
import { InterviewQuestion } from '../types';

interface InterviewPrepSectionProps {
  questions: InterviewQuestion[];
  onOpenPracticeModal?: (question: InterviewQuestion) => void;
}

export const InterviewPrepSection: React.FC<InterviewPrepSectionProps> = ({
  questions,
  onOpenPracticeModal,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(questions[0]?.id || null);
  const [filterDifficulty, setFilterDifficulty] = useState<'ALL' | 'Easy' | 'Medium' | 'Hard'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredQuestions = questions.filter((q) => {
    const matchesDiff = filterDifficulty === 'ALL' || q.difficulty === filterDifficulty;
    const matchesSearch =
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.basedOnSkill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiff && matchesSearch;
  });

  const getDifficultyBadge = (difficulty: InterviewQuestion['difficulty']) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Hard':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    }
  };

  return (
    <div
      id="section-interview-prep"
      className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              AI Interview Preparation Simulator
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            10 customized technical interview questions with evaluation rubrics and simulated answer grading
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative w-full sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Difficulty Filter Tabs */}
          <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            {(['ALL', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                id={`filter-diff-${diff.toLowerCase()}`}
                onClick={() => setFilterDifficulty(diff)}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  filterDifficulty === diff
                    ? 'bg-slate-800 text-cyan-300 border border-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {diff === 'ALL' ? 'All (10)' : diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 10 Expandable Question Cards */}
      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-10 text-xs text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800">
            No questions matched your search criteria.
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isExpanded = expandedId === q.id;

            return (
              <div
                key={q.id}
                id={`interview-card-${q.id}`}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? 'bg-slate-950/90 border-cyan-500/40 shadow-xl'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Question Card Header (Click to toggle) */}
                <div
                  onClick={() => toggleExpand(q.id)}
                  className="p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-bold font-mono text-cyan-400 shrink-0 mt-0.5 shadow-sm">
                      {q.number}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${getDifficultyBadge(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                          {q.category}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                        {q.question}
                      </h3>
                    </div>
                  </div>

                  <div className="shrink-0 pt-1 flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPracticeModal && onOpenPracticeModal(q);
                      }}
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-all"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      <span>Practice</span>
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-cyan-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-slate-800 bg-slate-950/95 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Why this question? */}
                      <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                          Evaluator Intent & Objective
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed">{q.whyThisQuestion}</p>
                      </div>

                      {/* Based on Skill */}
                      <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                          Target Core Competency
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Assesses technical proficiency in: <strong className="text-white font-mono">{q.basedOnSkill}</strong>
                        </p>
                      </div>
                    </div>

                    {/* Sample Answer Key Checkpoints */}
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                      <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 mb-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        Key Response Discussion Points & Evaluation Checkpoints:
                      </span>
                      <ul className="space-y-1.5">
                        {q.sampleKeyPoints.map((point, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="text-cyan-400 mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Practice Answer Button */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-mono text-slate-500">
                        AI Evaluator uses rubric weighting based on system architecture patterns
                      </span>
                      <button
                        id={`btn-practice-q-${q.id}`}
                        onClick={() => onOpenPracticeModal && onOpenPracticeModal(q)}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-medium flex items-center gap-2 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
                        <span>Launch Interactive Practice Sandbox →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
