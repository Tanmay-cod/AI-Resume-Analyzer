import React, { useEffect, useState } from 'react';
import { Bot, CheckCircle2, Loader2, Sparkles, Cpu, Search, Database, Layers } from 'lucide-react';

interface AnalysisLoaderProps {
  onComplete: () => void;
}

const STEPS = [
  { id: 1, text: 'Extracting resume content', icon: Search, detail: 'PyPDF text extraction & metadata scan' },
  { id: 2, text: 'Processing job description', icon: Layers, detail: 'RecursiveCharacterTextSplitter (chunk size: 500)' },
  { id: 3, text: 'Identifying relevant information', icon: Database, detail: 'Generating Hugging Face 384-d MiniLM embeddings' },
  { id: 4, text: 'Comparing skills', icon: Cpu, detail: 'FAISS IndexFlatL2 nearest-neighbor similarity search' },
  { id: 5, text: 'Calculating ATS compatibility', icon: Sparkles, detail: 'Evaluating keyword density, skills, & experience weighting' },
  { id: 6, text: 'Preparing recommendations', icon: Bot, detail: 'Formatting prompt template & querying Gemma LLM inference' },
];

export const AnalysisLoader: React.FC<AnalysisLoaderProps> = ({ onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const stepDuration = 650; // ms per step
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STEPS.length - 1) {
          setCompletedSteps((done) => [...done, prev]);
          return prev + 1;
        } else {
          setCompletedSteps((done) => [...done, prev]);
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 600);
          return prev;
        }
      });
    }, stepDuration);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl p-8 rounded-2xl bg-[#030816] border border-slate-800 shadow-2xl backdrop-blur-xl overflow-hidden">
        {/* Top Glow & Icon */}
        <div className="text-center relative z-10">
          <div className="inline-flex relative mb-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-lg shadow-cyan-500/10">
              <Bot className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-cyan-600 border-2 border-[#030816] flex items-center justify-center">
              <Loader2 className="w-3.5 h-3.5 text-white animate-spin" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white tracking-tight">
            Analyzing your resume...
          </h2>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            Executing RAG similarity pipeline & Gemma intelligence engine
          </p>
        </div>

        {/* Progress Step List */}
        <div className="space-y-2.5 relative z-10">
          {STEPS.map((step, idx) => {
            const isDone = completedSteps.includes(idx);
            const isCurrent = currentStepIndex === idx && !isDone;
            const isPending = !isDone && !isCurrent;
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-200'
                    : isCurrent
                    ? 'bg-slate-900 border-cyan-500/50 shadow-md shadow-cyan-500/10 text-white'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isCurrent
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-slate-900 text-slate-600'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold block">{step.text}</span>
                    <span className="text-[10px] text-slate-400 block font-mono">{step.detail}</span>
                  </div>
                </div>

                <div>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-in zoom-in-50 duration-200" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-slate-800" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Diagnostic Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Vector index: FAISS • Embeddings: all-MiniLM-L6-v2</span>
          </div>
        </div>
      </div>
    </div>
  );
};
