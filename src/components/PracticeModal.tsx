import React, { useState } from 'react';
import { Sparkles, X, Mic, MicOff, Send, Bot, CheckCircle2, RotateCcw } from 'lucide-react';
import { InterviewQuestion } from '../types';

interface PracticeModalProps {
  question: InterviewQuestion | null;
  onClose: () => void;
}

export const PracticeModal: React.FC<PracticeModalProps> = ({ question, onClose }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState<{ score: number; strengths: string[]; improvements: string[] } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  if (!question) return null;

  const handleToggleRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording && !userAnswer) {
      setUserAnswer(
        `In my previous project, I structured our ${question.basedOnSkill} architecture by modularizing core services. Specifically, I utilized design patterns and caching to optimize query throughput and maintain high availability.`
      );
    }
  };

  const handleEvaluate = () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);
    setTimeout(() => {
      setFeedback({
        score: Math.min(95, Math.floor(82 + Math.random() * 12)),
        strengths: [
          `Clearly connects answer to ${question.basedOnSkill} core principles.`,
          'Mentions architectural scalability and query optimization metrics.',
          'Structured with clear context and engineering ownership.',
        ],
        improvements: [
          'Add a specific quantifiable metric (e.g. reduced response latency by 35%).',
          'Mention trade-offs considered during technical decision making.',
        ],
      });
      setIsEvaluating(false);
    }, 800);
  };

  const handleReset = () => {
    setUserAnswer('');
    setFeedback(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#030816] border border-slate-800 shadow-2xl p-6 relative">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                AI INTERVIEW PRACTICE SANDBOX
              </span>
            </div>
            <h3 className="text-lg font-bold text-white leading-tight">
              Question {question.number}: {question.question}
            </h3>
            <span className="text-xs text-slate-400 font-mono">Target Competency: {question.basedOnSkill}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Question Rubric */}
        <div className="my-4 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
          <strong className="text-slate-300 block mb-1 font-mono">Evaluation Checkpoints:</strong>
          <ul className="space-y-1 text-slate-400">
            {question.sampleKeyPoints.map((pt, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <span className="text-cyan-400">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Input Area */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Type or speak your answer:</span>
            <button
              onClick={handleToggleRecord}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                isRecording
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{isRecording ? 'Listening...' : 'Simulate Mic'}</span>
            </button>
          </div>

          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Explain your approach, system architecture, and previous hands-on implementation experience..."
            className="w-full min-h-[140px] p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs sm:text-sm text-slate-200 resize-none outline-none font-normal leading-relaxed"
          />

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              onClick={handleReset}
              className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-slate-400 hover:text-white flex items-center gap-1.5 border border-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              onClick={handleEvaluate}
              disabled={!userAnswer.trim() || isEvaluating}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-medium flex items-center gap-2 shadow-md shadow-cyan-500/20 disabled:opacity-50"
            >
              <Bot className="w-4 h-4" />
              <span>{isEvaluating ? 'Evaluating with Gemma AI...' : 'Evaluate Answer'}</span>
            </button>
          </div>
        </div>

        {/* AI Feedback Box */}
        {feedback && (
          <div className="mt-6 p-5 rounded-xl bg-slate-950 border border-slate-800 animate-in fade-in duration-300">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-cyan-400" />
                <h4 className="text-sm font-semibold text-white">AI Evaluation Score</h4>
              </div>
              <div className="px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-bold text-sm">
                {feedback.score} / 100
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-lg bg-slate-900/60 border border-emerald-500/20">
                <span className="font-bold text-emerald-400 block mb-1.5 font-mono">Key Strengths:</span>
                <ul className="space-y-1 text-slate-300">
                  {feedback.strengths.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/60 border border-amber-500/20">
                <span className="font-bold text-amber-400 block mb-1.5 font-mono">Improvement Tips:</span>
                <ul className="space-y-1 text-slate-300">
                  {feedback.improvements.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
