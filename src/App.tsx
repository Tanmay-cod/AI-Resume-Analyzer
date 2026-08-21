import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroLanding } from './components/HeroLanding';
import { UploadWorkspace } from './components/UploadWorkspace';
import { AnalysisLoader } from './components/AnalysisLoader';
import { DashboardHeader, DashboardViewMode } from './components/DashboardHeader';
import { SideBySideInspector } from './components/SideBySideInspector';
import { AtsScoreSection } from './components/AtsScoreSection';
import { SkillGapSection } from './components/SkillGapSection';
import { MissingSkillsPriority } from './components/MissingSkillsPriority';
import { InterviewPrepSection } from './components/InterviewPrepSection';
import { ResumeSuggestionsSection } from './components/ResumeSuggestionsSection';
import { JobSpecificChanges } from './components/JobSpecificChanges';
import { SuitabilitySection } from './components/SuitabilitySection';
import { ActionItemsSection } from './components/ActionItemsSection';
import { RagPipelineSection } from './components/RagPipelineSection';
import { TechStackSection } from './components/TechStackSection';
import { PracticeModal } from './components/PracticeModal';
import { ReportModal } from './components/ReportModal';

import { PRESET_SAMPLES, SAMPLE_RESUME_TEXT, SAMPLE_JOB_DESCRIPTION } from './data/samples';
import { AnalysisResult, InterviewQuestion, SamplePreset } from './types';
import { analyzeResumeAndJobDescription } from './utils/analysisEngine';

export function App() {
  // Navigation tabs: 'landing' | 'upload' | 'analysis' | 'interview' | 'pipeline' | 'tech'
  const [activeTab, setActiveTab] = useState<'landing' | 'upload' | 'analysis' | 'interview' | 'pipeline' | 'tech'>('landing');
  const [selectedPreset, setSelectedPreset] = useState<SamplePreset>(PRESET_SAMPLES[0]);

  // Cockpit view mode within Analysis
  const [dashboardViewMode, setDashboardViewMode] = useState<DashboardViewMode>('all');
  const [scoreBonus, setScoreBonus] = useState<number>(0);

  // Document state
  const [resumeText, setResumeText] = useState<string>(SAMPLE_RESUME_TEXT);
  const [jobDescription, setJobDescription] = useState<string>(SAMPLE_JOB_DESCRIPTION);
  const [uploadedFileName, setUploadedFileName] = useState<string>('Alex_Chen_Resume_2025.pdf');
  const [uploadedFileSize, setUploadedFileSize] = useState<string>('142 KB');

  // Analysis state
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult>(PRESET_SAMPLES[0].precomputedResult);
  const [hasAnalysis, setHasAnalysis] = useState<boolean>(true);

  // Modals state
  const [practiceQuestion, setPracticeQuestion] = useState<InterviewQuestion | null>(null);
  const [showReportModal, setShowReportModal] = useState<boolean>(false);

  // Preset Selection Handler
  const handleSelectPreset = (preset: SamplePreset) => {
    setSelectedPreset(preset);
    setResumeText(preset.resumeText);
    setJobDescription(preset.jobDescriptionText);
    setUploadedFileName(preset.resumeFileName);
    setUploadedFileSize(preset.resumeFileSize);
    setAnalysisResult(preset.precomputedResult);
    setScoreBonus(0);
    setHasAnalysis(true);
    setActiveTab('analysis');
    setDashboardViewMode('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Run Analysis Workflow
  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    setScoreBonus(0);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          jobDescription,
          roleTitle: selectedPreset?.roleName || 'Software Engineer',
          fileName: uploadedFileName || 'Candidate_Resume.pdf',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.analysis) {
          setAnalysisResult(data.analysis);
        } else {
          const localResult = analyzeResumeAndJobDescription(resumeText, jobDescription, uploadedFileName);
          setAnalysisResult(localResult);
        }
      } else {
        const localResult = analyzeResumeAndJobDescription(resumeText, jobDescription, uploadedFileName);
        setAnalysisResult(localResult);
      }
    } catch {
      const localResult = analyzeResumeAndJobDescription(resumeText, jobDescription, uploadedFileName);
      setAnalysisResult(localResult);
    }
  };

  // Called when animated loader completes
  const handleLoaderComplete = () => {
    setIsAnalyzing(false);
    setHasAnalysis(true);
    setActiveTab('analysis');
    setDashboardViewMode('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToInterview = () => {
    setActiveTab('analysis');
    setDashboardViewMode('interview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-200 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Background Ambient High-Tech Glows */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[140px] pointer-events-none -z-0" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[140px] pointer-events-none -z-0" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-900/40 blur-[180px] pointer-events-none -z-0" />

      {/* Top Fixed Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasAnalysis={hasAnalysis}
        onSelectPreset={handleSelectPreset}
        onOpenReport={() => setShowReportModal(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {/* If user triggered analysis, show Screen: Animated Loader */}
        {isAnalyzing ? (
          <AnalysisLoader onComplete={handleLoaderComplete} />
        ) : (
          <>
            {/* Screen 1: Hero Landing Page */}
            {activeTab === 'landing' && (
              <HeroLanding
                onStartAnalysis={() => setActiveTab('upload')}
                onViewPipeline={() => setActiveTab('pipeline')}
                onSelectPreset={handleSelectPreset}
              />
            )}

            {/* Screen 2: Upload Resume & Job Description Workspace */}
            {activeTab === 'upload' && (
              <UploadWorkspace
                resumeText={resumeText}
                setResumeText={setResumeText}
                jobDescription={jobDescription}
                setJobDescription={setJobDescription}
                uploadedFileName={uploadedFileName}
                setUploadedFileName={setUploadedFileName}
                uploadedFileSize={uploadedFileSize}
                setUploadedFileSize={setUploadedFileSize}
                onRunAnalysis={handleRunAnalysis}
                onSelectPreset={handleSelectPreset}
              />
            )}

            {/* Screen 3: Full Comprehensive Analysis Dashboard & Cockpit */}
            {activeTab === 'analysis' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* 1. Header & 4 KPI Cards with View Mode Switcher */}
                <DashboardHeader
                  result={analysisResult}
                  viewMode={dashboardViewMode}
                  setViewMode={setDashboardViewMode}
                  onReanalyze={() => setActiveTab('upload')}
                  onOpenReport={() => setShowReportModal(true)}
                  onJumpToInterview={handleJumpToInterview}
                  scoreBonus={scoreBonus}
                />

                {/* VIEW MODE: ALL / EXECUTIVE COCKPIT */}
                {dashboardViewMode === 'all' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <SideBySideInspector
                      resumeText={resumeText}
                      jobDescription={jobDescription}
                      result={analysisResult}
                      uploadedFileName={uploadedFileName}
                    />

                    <AtsScoreSection result={analysisResult} />

                    <SkillGapSection result={analysisResult} />

                    <MissingSkillsPriority prioritySkills={analysisResult.prioritySkills} />

                    <ResumeSuggestionsSection suggestions={analysisResult.suggestions} />

                    <JobSpecificChanges changes={analysisResult.jobSpecificChanges} />

                    <SuitabilitySection
                      suitability={analysisResult.suitability}
                      score={analysisResult.overallSuitabilityScore}
                    />

                    <ActionItemsSection
                      initialItems={analysisResult.actionItems}
                      onBonusChange={(bonus) => setScoreBonus(bonus)}
                    />

                    <InterviewPrepSection
                      questions={analysisResult.interviewQuestions}
                      onOpenPracticeModal={(q) => setPracticeQuestion(q)}
                    />

                    <RagPipelineSection ragMetadata={analysisResult.ragMetadata} />
                    <TechStackSection />
                  </div>
                )}

                {/* VIEW MODE: RESUME VS JD DIFF INSPECTOR */}
                {dashboardViewMode === 'diff' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <SideBySideInspector
                      resumeText={resumeText}
                      jobDescription={jobDescription}
                      result={analysisResult}
                      uploadedFileName={uploadedFileName}
                    />
                    <JobSpecificChanges changes={analysisResult.jobSpecificChanges} />
                    <ResumeSuggestionsSection suggestions={analysisResult.suggestions} />
                  </div>
                )}

                {/* VIEW MODE: SKILL MATRIX */}
                {dashboardViewMode === 'skills' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <SkillGapSection result={analysisResult} />
                    <MissingSkillsPriority prioritySkills={analysisResult.prioritySkills} />
                  </div>
                )}

                {/* VIEW MODE: RESUME SUGGESTIONS & REWRITES */}
                {dashboardViewMode === 'suggestions' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <ResumeSuggestionsSection suggestions={analysisResult.suggestions} />
                    <JobSpecificChanges changes={analysisResult.jobSpecificChanges} />
                    <ActionItemsSection
                      initialItems={analysisResult.actionItems}
                      onBonusChange={(bonus) => setScoreBonus(bonus)}
                    />
                  </div>
                )}

                {/* VIEW MODE: INTERVIEW PREPARATION */}
                {dashboardViewMode === 'interview' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <InterviewPrepSection
                      questions={analysisResult.interviewQuestions}
                      onOpenPracticeModal={(q) => setPracticeQuestion(q)}
                    />
                    <MissingSkillsPriority prioritySkills={analysisResult.prioritySkills} />
                  </div>
                )}

                {/* VIEW MODE: RAG PIPELINE & TECH STACK */}
                {dashboardViewMode === 'pipeline' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <RagPipelineSection ragMetadata={analysisResult.ragMetadata} />
                    <TechStackSection />
                  </div>
                )}
              </div>
            )}

            {/* Screen: Interview Prep Focused Top-Level Tab */}
            {activeTab === 'interview' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <InterviewPrepSection
                  questions={analysisResult.interviewQuestions}
                  onOpenPracticeModal={(q) => setPracticeQuestion(q)}
                />
                <MissingSkillsPriority prioritySkills={analysisResult.prioritySkills} />
              </div>
            )}

            {/* Screen: Dedicated RAG Pipeline Architecture View */}
            {activeTab === 'pipeline' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <RagPipelineSection ragMetadata={analysisResult.ragMetadata} />
                <TechStackSection />
              </div>
            )}

            {/* Screen: Tech Stack View */}
            {activeTab === 'tech' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <TechStackSection />
                <RagPipelineSection ragMetadata={analysisResult.ragMetadata} />
              </div>
            )}
          </>
        )}
      </main>

      {/* Practice Interview Question Sandbox Modal */}
      {practiceQuestion && (
        <PracticeModal
          question={practiceQuestion}
          onClose={() => setPracticeQuestion(null)}
        />
      )}

      {/* Download / Print Intelligence Scorecard Modal */}
      {showReportModal && (
        <ReportModal
          result={analysisResult}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#060a12] py-8 text-center text-xs text-slate-400 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-md flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.4)]">
              <span className="text-white font-bold text-[10px]">RA</span>
            </div>
            <span className="font-bold tracking-tight text-white">RESUME AI PRO</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 text-xs">RAG Intelligence & ATS Optimization Platform</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">LangChain</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">FAISS</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">Hugging Face</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400">Gemma LLM</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
