export interface SkillItem {
  name: string;
  category: 'languages' | 'frameworks' | 'tools' | 'concepts' | 'cloud';
  relevanceScore: number; // 0-100
  evidenceInResume?: string;
  jobRequirementContext?: string;
}

export interface PrioritySkillItem {
  name: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  category: string;
  reason: string;
  recommendedAction: string;
  resources?: string[];
}

export interface InterviewQuestion {
  id: string;
  number: string;
  question: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  whyThisQuestion: string;
  basedOnSkill: string;
  sampleKeyPoints: string[];
}

export interface SuggestionDiff {
  id: string;
  title: string;
  current: string;
  suggested: string;
  impactReason: string;
}

export interface JobSpecificDiff {
  type: 'ADD' | 'REMOVE' | 'MODIFY';
  title: string;
  detail: string;
  location: string;
  exampleSnippet?: string;
}

export interface ActionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  impact: 'High' | 'Medium';
}

export interface AtsCategoryScore {
  name: string;
  score: number;
  maxScore: number;
  weight: string;
  status: 'Strong' | 'Good' | 'Needs Improvement' | 'Critical';
  feedback: string;
}

export interface RagPipelineStep {
  id: string;
  name: string;
  tech: string;
  description: string;
  details: string;
  outputPreview?: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  isDemo: boolean;
  sourceType: 'ai_live' | 'deterministic_rag';
  candidateName?: string;
  targetRole: string;
  
  // High-level KPIs
  atsScore: number; // 0-100
  skillMatchPercentage: number; // 0-100
  overallSuitabilityScore: number; // 0-100
  overallSuitabilityLabel: 'Strong Match' | 'Moderate Match' | 'Weak Alignment';
  missingSkillsCount: number;

  // ATS Breakdown
  atsSummary: string;
  atsCategories: AtsCategoryScore[];

  // Skill Gap Analysis
  matchedSkills: SkillItem[];
  partialSkills: SkillItem[];
  missingSkills: SkillItem[];
  
  // Missing Skills Priority
  prioritySkills: PrioritySkillItem[];

  // 10 Technical Questions
  interviewQuestions: InterviewQuestion[];

  // Resume Improvement Suggestions
  suggestions: {
    keywords: SuggestionDiff[];
    projects: SuggestionDiff[];
    skills: SuggestionDiff[];
    summary: SuggestionDiff[];
    formatting: SuggestionDiff[];
  };

  // Job Specific Changes
  jobSpecificChanges: JobSpecificDiff[];

  // Suitability details
  suitability: {
    label: string;
    summary: string;
    strengths: string[];
    areasToImprove: string[];
    recommendation: string;
  };

  // Top 5 Action Items
  actionItems: ActionItem[];

  // RAG Diagnostic Metadata
  ragMetadata: {
    extractedChunks: number;
    chunkSize: number;
    chunkOverlap: number;
    embeddingModel: string;
    vectorStore: string;
    retrieverTopK: number;
    llmModel: string;
    latencyMs: number;
    sampleChunks: string[];
  };
}

export interface SamplePreset {
  id: string;
  title: string;
  roleName: string;
  tag: string;
  resumeFileName: string;
  resumeFileSize: string;
  resumeText: string;
  jobDescriptionText: string;
  precomputedResult: AnalysisResult;
}
