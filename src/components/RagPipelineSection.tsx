import React, { useState } from 'react';
import { Cpu, FileText, Scissors, Sparkles, Database, Search, MessageSquareCode, Bot, Layers, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { AnalysisResult } from '../types';

interface RagPipelineSectionProps {
  ragMetadata?: AnalysisResult['ragMetadata'];
}

const PIPELINE_NODES = [
  {
    id: 'node-pdf',
    step: '01',
    title: 'Resume PDF Ingestion',
    tech: 'PyPDF Reader',
    icon: FileText,
    color: 'from-cyan-500 to-blue-600',
    description: 'Reads uploaded PDF binary streams, extracts raw text strings, and normalizes unicode characters.',
    details: {
      framework: 'PyPDF / PDFReader',
      input: 'Binary PDF File (application/pdf)',
      output: 'Raw Normalized String Buffer',
      codeSnippet: `reader = PdfReader(uploaded_file)\ntext = ""\nfor page in reader.pages:\n    text += page.extract_text()`,
    },
  },
  {
    id: 'node-chunk',
    step: '02',
    title: 'Text Chunking',
    tech: 'RecursiveCharacterTextSplitter',
    icon: Scissors,
    color: 'from-blue-500 to-indigo-600',
    description: 'Breaks down long resume and JD text into semantic passages with 500 chunk size and 50 character overlap.',
    details: {
      framework: 'LangChain TextSplitters',
      chunkSize: '500 characters',
      chunkOverlap: '50 characters',
      codeSnippet: `text_splitter = RecursiveCharacterTextSplitter(\n    chunk_size=500,\n    chunk_overlap=50,\n    separators=["\\n\\n", "\\n", " ", ""]\n)\nchunks = text_splitter.split_text(resume_text)`,
    },
  },
  {
    id: 'node-embed',
    step: '03',
    title: 'Vector Embeddings',
    tech: 'Hugging Face (all-MiniLM-L6-v2)',
    icon: Sparkles,
    color: 'from-indigo-500 to-violet-600',
    description: 'Encodes text chunks into dense 384-dimensional mathematical vectors capturing semantic relationships.',
    details: {
      model: 'sentence-transformers/all-MiniLM-L6-v2',
      dimensions: '384 Dimensions',
      similarityMetric: 'Cosine Similarity / L2 Distance',
      codeSnippet: `embeddings = HuggingFaceEmbeddings(\n    model_name="sentence-transformers/all-MiniLM-L6-v2"\n)\nvector_repr = embeddings.embed_documents(chunks)`,
    },
  },
  {
    id: 'node-faiss',
    step: '04',
    title: 'FAISS Vector Index',
    tech: 'FAISS Vector Store',
    icon: Database,
    color: 'from-violet-500 to-purple-600',
    description: 'Indexes embedding vectors into an in-memory IndexFlatL2 structure for sub-millisecond retrieval.',
    details: {
      engine: 'FAISS In-Memory Vector Store',
      indexType: 'IndexFlatL2',
      queryTime: '< 2.5 ms',
      codeSnippet: `vector_store = FAISS.from_texts(\n    texts=chunks,\n    embedding=embeddings\n)`,
    },
  },
  {
    id: 'node-retriever',
    step: '05',
    title: 'Similarity Retriever',
    tech: 'LangChain Retriever (k=4)',
    icon: Search,
    color: 'from-purple-500 to-pink-600',
    description: 'Queries the vector index with the Job Description criteria to fetch the most semantically relevant resume chunks.',
    details: {
      strategy: 'Top-K Nearest Neighbor Retrieval',
      kValue: 'Top 4 Relevant Chunks',
      codeSnippet: `retriever = vector_store.as_retriever(search_kwargs={"k": 4})\nrelevant_context = retriever.get_relevant_documents(jd_query)`,
    },
  },
  {
    id: 'node-prompt',
    step: '06',
    title: 'Prompt Construction',
    tech: 'LangChain PromptTemplate',
    icon: MessageSquareCode,
    color: 'from-teal-500 to-emerald-600',
    description: 'Constructs structured JSON prompts injecting relevant resume context, job description, and evaluation rubric.',
    details: {
      format: 'Strict JSON Output Schema',
      components: 'Context Chunks + JD Criteria + ATS Weighting',
      codeSnippet: `prompt = PromptTemplate.from_template(\n"""Analyze candidate context:\n{context}\n\nTarget JD:\n{job_description}\n\nReturn JSON: ats_score, skill_gap..."""\n)`,
    },
  },
  {
    id: 'node-gemma',
    step: '07',
    title: 'LLM Inference',
    tech: 'Gemma 2B / 7B',
    icon: Bot,
    color: 'from-cyan-500 to-blue-600',
    description: 'Gemma executes deterministic evaluation and generates ATS score, skill match breakdown, and 10 tailored interview questions.',
    details: {
      model: 'Gemma 2B / 7B (Local Ollama / Gemini 3.7 Flash)',
      temperature: '0.2 (High Determinism)',
      output: 'Structured ATS & Skill Gap Intelligence Object',
      codeSnippet: `llm = Ollama(model="gemma:2b", temperature=0.2)\nchain = prompt | llm | JsonOutputParser()\nanalysis_result = chain.invoke({"context": ctx, "job_description": jd})`,
    },
  },
];

export const RagPipelineSection: React.FC<RagPipelineSectionProps> = ({ ragMetadata }) => {
  const [selectedNode, setSelectedNode] = useState(PIPELINE_NODES[0]);

  return (
    <div
      id="section-rag-pipeline"
      className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 lg:p-8 rounded-2xl shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              RAG & AI Pipeline Architecture
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            How Resume Analyzer AI processes documents using Retrieval-Augmented Generation
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-cyan-300 font-mono">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Pipeline: LangChain + FAISS + Gemma</span>
        </div>
      </div>

      {/* Interactive Step Navigator */}
      <div className="mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {PIPELINE_NODES.map((node) => {
            const isSelected = selectedNode.id === node.id;
            const Icon = node.icon;

            return (
              <button
                key={node.id}
                id={`btn-node-${node.id}`}
                onClick={() => setSelectedNode(node)}
                className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between min-h-[110px] ${
                  isSelected
                    ? 'bg-slate-950 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      STEP {node.step}
                    </span>
                    <div className={`w-6 h-6 rounded-md bg-gradient-to-tr ${node.color} flex items-center justify-center text-white text-xs`}>
                      <Icon className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-white line-clamp-2">{node.title}</div>
                </div>

                <div className="text-[10px] text-cyan-400 font-mono mt-2 truncate">
                  {node.tech}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Node Inspector Box */}
      <div className="mt-6 p-6 rounded-xl bg-slate-950/60 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Info */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-tr ${selectedNode.color} flex items-center justify-center text-white shadow-md`}>
              <selectedNode.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase">
                Step {selectedNode.step} Deep-Dive
              </div>
              <h3 className="text-lg font-bold text-white">{selectedNode.title}</h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {selectedNode.description}
          </p>

          {/* Technical Specs List */}
          <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800 space-y-2 text-xs">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
              Configuration Parameters:
            </div>
            {Object.entries(selectedNode.details).map(([key, value]) => {
              if (key === 'codeSnippet') return null;
              return (
                <div key={key} className="flex items-center justify-between text-slate-300 border-b border-slate-800/80 pb-1">
                  <span className="capitalize text-slate-400">{key.replace(/([A-Z])/g, ' $1')}:</span>
                  <span className="font-mono text-cyan-300 font-medium">{String(value)}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Code Implementation Snippet */}
        <div className="lg:col-span-6">
          <div className="flex items-center justify-between pb-2 mb-2 text-xs text-slate-400 font-mono">
            <span>Implementation ({selectedNode.tech})</span>
            <span className="text-[10px] text-emerald-400 font-medium">Python / LangChain</span>
          </div>
          <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed shadow-inner">
            <pre>{selectedNode.details.codeSnippet}</pre>
          </div>

          {/* Diagnostic chunks if present */}
          {ragMetadata?.sampleChunks && (
            <div className="mt-3 p-3 rounded-lg bg-slate-900/40 border border-slate-800 text-[11px] text-slate-400">
              <span className="font-semibold text-slate-200 block mb-1">Sample Vector Chunk Extracted:</span>
              <p className="line-clamp-2 italic font-mono text-slate-300">{ragMetadata.sampleChunks[0]}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
