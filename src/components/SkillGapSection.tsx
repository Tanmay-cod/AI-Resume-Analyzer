import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle, XCircle, BarChart3, Filter, Search, Sparkles, Layers } from 'lucide-react';
import { AnalysisResult, SkillItem } from '../types';

interface SkillGapSectionProps {
  result: AnalysisResult;
}

export const SkillGapSection: React.FC<SkillGapSectionProps> = ({ result }) => {
  const [filter, setFilter] = useState<'ALL' | 'MATCHED' | 'PARTIAL' | 'MISSING'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const totalRequired = result.matchedSkills.length + result.partialSkills.length + result.missingSkills.length;
  const matchPct = Math.round((result.matchedSkills.length / (totalRequired || 1)) * 100);
  const partialPct = Math.round((result.partialSkills.length / (totalRequired || 1)) * 100);
  const missingPct = Math.round((result.missingSkills.length / (totalRequired || 1)) * 100);

  // Extract all categories
  const allCategories = Array.from(
    new Set([
      ...result.matchedSkills.map((s) => s.category || 'tools'),
      ...result.partialSkills.map((s) => s.category || 'tools'),
      ...result.missingSkills.map((s) => s.category || 'tools'),
    ])
  );

  const filterList = (list: SkillItem[]) => {
    return list.filter((s) => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === 'ALL' || (s.category || 'tools') === selectedCategory;
      return matchesSearch && matchesCat;
    });
  };

  const filteredMatched = filterList(result.matchedSkills);
  const filteredPartial = filterList(result.partialSkills);
  const filteredMissing = filterList(result.missingSkills);

  return (
    <div
      id="section-skill-gap"
      className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Skill Alignment & Vector Matrix
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Cosine similarity matching against role criteria powered by FAISS vector index
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search bar */}
          <div className="relative w-full sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            {(['ALL', 'MATCHED', 'PARTIAL', 'MISSING'] as const).map((tab) => (
              <button
                key={tab}
                id={`skill-filter-${tab.toLowerCase()}`}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  filter === tab
                    ? 'bg-slate-800 text-cyan-300 border border-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'ALL' ? 'All Skills' : tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1 mr-1">
          <Layers className="w-3.5 h-3.5" /> Category:
        </span>
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
            selectedCategory === 'ALL'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          All Domains
        </button>
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono capitalize transition-all ${
              selectedCategory === cat
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Comparative Distribution Bar */}
      <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs sm:text-sm font-semibold text-white">
              Skill Distribution: Required vs. Matched
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Total Extracted Skills: <strong className="text-white">{totalRequired}</strong>
          </span>
        </div>

        {/* Multi-segment distribution bar */}
        <div className="h-3.5 w-full rounded-full bg-slate-800 overflow-hidden flex shadow-inner">
          <div
            className="bg-emerald-500 hover:bg-emerald-400 transition-all h-full"
            style={{ width: `${matchPct}%` }}
            title={`Matched: ${result.matchedSkills.length} (${matchPct}%)`}
          />
          <div
            className="bg-amber-500 hover:bg-amber-400 transition-all h-full"
            style={{ width: `${partialPct}%` }}
            title={`Partial: ${result.partialSkills.length} (${partialPct}%)`}
          />
          <div
            className="bg-rose-500 hover:bg-rose-400 transition-all h-full"
            style={{ width: `${missingPct}%` }}
            title={`Missing: ${result.missingSkills.length} (${missingPct}%)`}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-3.5 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Matched: <strong className="font-mono text-emerald-400">{result.matchedSkills.length}</strong> ({matchPct}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Partial: <strong className="font-mono text-amber-400">{result.partialSkills.length}</strong> ({partialPct}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>Missing: <strong className="font-mono text-rose-400">{result.missingSkills.length}</strong> ({missingPct}%)</span>
          </div>
        </div>
      </div>

      {/* 3 Visual Distinct Category Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* MATCHED COLUMN */}
        {(filter === 'ALL' || filter === 'MATCHED') && (
          <div
            id="column-matched-skills"
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 flex flex-col shadow-lg"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs uppercase font-bold text-emerald-400 tracking-wider font-mono">
                  MATCHED ({filteredMatched.length})
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Verified
              </span>
            </div>

            <div className="space-y-2.5 flex-1 max-h-96 overflow-y-auto pr-1">
              {filteredMatched.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500 italic">No matching skills found</div>
              ) : (
                filteredMatched.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{skill.name}</span>
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                        {skill.relevanceScore}% Match
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 block mt-0.5 capitalize">
                      {skill.category}
                    </span>
                    {skill.evidenceInResume && (
                      <p className="text-[11px] text-slate-300 mt-2 p-2 rounded bg-slate-950 border border-slate-800/80 leading-relaxed font-mono">
                        "{skill.evidenceInResume}"
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PARTIAL MATCH COLUMN */}
        {(filter === 'ALL' || filter === 'PARTIAL') && (
          <div
            id="column-partial-skills"
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 flex flex-col shadow-lg"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs uppercase font-bold text-amber-400 tracking-wider font-mono">
                  PARTIAL MATCH ({filteredPartial.length})
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Needs Context
              </span>
            </div>

            <div className="space-y-2.5 flex-1 max-h-96 overflow-y-auto pr-1">
              {filteredPartial.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500 italic">No partial skills found</div>
              ) : (
                filteredPartial.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{skill.name}</span>
                      <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20">
                        {skill.relevanceScore}% Match
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 block mt-0.5 capitalize">
                      {skill.category}
                    </span>
                    {skill.evidenceInResume && (
                      <p className="text-[11px] text-slate-300 mt-2 p-2 rounded bg-slate-950 border border-slate-800/80 leading-relaxed font-mono">
                        "{skill.evidenceInResume}"
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* MISSING COLUMN */}
        {(filter === 'ALL' || filter === 'MISSING') && (
          <div
            id="column-missing-skills"
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 flex flex-col shadow-lg"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-rose-400" />
                <h3 className="text-xs uppercase font-bold text-rose-400 tracking-wider font-mono">
                  MISSING GAPS ({filteredMissing.length})
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold">
                Action Req.
              </span>
            </div>

            <div className="space-y-2.5 flex-1 max-h-96 overflow-y-auto pr-1">
              {filteredMissing.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500 italic">No missing skills found</div>
              ) : (
                filteredMissing.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-rose-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{skill.name}</span>
                      <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-500/20">
                        Missing
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 block mt-0.5 capitalize">
                      {skill.category}
                    </span>
                    {skill.jobRequirementContext && (
                      <p className="text-[11px] text-slate-300 mt-2 p-2 rounded bg-slate-950 border border-slate-800/80 leading-relaxed">
                        {skill.jobRequirementContext}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
