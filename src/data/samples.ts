import { AnalysisResult, SamplePreset } from '../types';

export const SAMPLE_ANALYSIS_RESULT: AnalysisResult = {
  id: 'analysis-demo-01',
  timestamp: new Date().toISOString(),
  isDemo: true,
  sourceType: 'deterministic_rag',
  candidateName: 'Alex Chen',
  targetRole: 'Senior Full Stack & AI Engineer',

  // KPIs
  atsScore: 82,
  skillMatchPercentage: 78,
  overallSuitabilityScore: 84,
  overallSuitabilityLabel: 'Strong Match',
  missingSkillsCount: 5,

  // ATS Section
  atsSummary:
    'Your resume demonstrates strong alignment with the target role, but several keywords and cloud containerization technical skills can be improved to pass strict enterprise ATS filters.',
  atsCategories: [
    {
      name: 'Keywords',
      score: 84,
      maxScore: 100,
      weight: '25%',
      status: 'Strong',
      feedback: 'High density of core stack terms (React, Python, SQL, REST APIs). Missing containerization synonyms.',
    },
    {
      name: 'Skills',
      score: 78,
      maxScore: 100,
      weight: '30%',
      status: 'Good',
      feedback: 'Core engineering skills matched. Cloud deployment and Kubernetes orchestration need explicit validation.',
    },
    {
      name: 'Experience',
      score: 88,
      maxScore: 100,
      weight: '25%',
      status: 'Strong',
      feedback: 'Impactful action verbs and quantifiable metrics present across previous software engineer roles.',
    },
    {
      name: 'Education',
      score: 95,
      maxScore: 100,
      weight: '10%',
      status: 'Strong',
      feedback: 'B.S. in Computer Science aligns directly with the mandatory educational criteria in the JD.',
    },
    {
      name: 'ATS Compatibility',
      score: 82,
      maxScore: 100,
      weight: '10%',
      status: 'Strong',
      feedback: 'Clean single-column structure with standard header sections. Minimal parsing friction detected.',
    },
  ],

  // Skill Gap Analysis
  matchedSkills: [
    { name: 'Python', category: 'languages', relevanceScore: 98, evidenceInResume: '3+ years building backend microservices & data pipelines', jobRequirementContext: 'Required: Python backend engineering' },
    { name: 'SQL', category: 'languages', relevanceScore: 92, evidenceInResume: 'PostgreSQL database query optimization and schema design', jobRequirementContext: 'Required: Relational DB knowledge' },
    { name: 'React', category: 'frameworks', relevanceScore: 95, evidenceInResume: 'Built responsive enterprise dashboards with React & TypeScript', jobRequirementContext: 'Required: Modern frontend framework' },
    { name: 'Git', category: 'tools', relevanceScore: 90, evidenceInResume: 'CI/CD workflows, branching strategies, and GitHub Actions', jobRequirementContext: 'Required: Version control systems' },
    { name: 'JavaScript', category: 'languages', relevanceScore: 94, evidenceInResume: 'ES6+ fullstack development across multiple production apps', jobRequirementContext: 'Required: JS/TS fluency' },
    { name: 'REST APIs', category: 'concepts', relevanceScore: 88, evidenceInResume: 'Designed scalable OpenAPI-compliant endpoints with FastAPI/Express', jobRequirementContext: 'Required: API architecture' },
    { name: 'TypeScript', category: 'languages', relevanceScore: 85, evidenceInResume: 'Type-safe React client-side architecture and Node services', jobRequirementContext: 'Preferred: Typed frontend frameworks' },
  ],
  partialSkills: [
    { name: 'Cloud (AWS / GCP)', category: 'cloud', relevanceScore: 60, evidenceInResume: 'Mentioned basic S3 and EC2 usage in university capstone', jobRequirementContext: 'Required: Production AWS infrastructure (ECS, Lambda, S3, IAM)' },
    { name: 'APIs & Microservices', category: 'concepts', relevanceScore: 65, evidenceInResume: 'Monolith refactoring mentioned, limited event-driven details', jobRequirementContext: 'Required: Distributed microservice architecture' },
    { name: 'Machine Learning', category: 'concepts', relevanceScore: 58, evidenceInResume: 'Fine-tuned baseline models and used LangChain embeddings', jobRequirementContext: 'Preferred: LLM inference, RAG pipelines, and vector DBs' },
  ],
  missingSkills: [
    { name: 'Docker', category: 'tools', relevanceScore: 20, evidenceInResume: 'Not explicitly listed in technical skills or projects', jobRequirementContext: 'Mandatory: Containerizing microservices for CI/CD' },
    { name: 'AWS (ECS / EKS)', category: 'cloud', relevanceScore: 25, evidenceInResume: 'Basic mention without production deployment pipeline proof', jobRequirementContext: 'Mandatory: Cloud infrastructure management' },
    { name: 'Kubernetes', category: 'tools', relevanceScore: 15, evidenceInResume: 'Zero mentions across resume text', jobRequirementContext: 'Required: Orchestration for microservices cluster' },
    { name: 'CI/CD Pipelines', category: 'tools', relevanceScore: 30, evidenceInResume: 'Basic GitHub mentioned without automated deployment scripts', jobRequirementContext: 'Required: Automated testing & deployment pipelines' },
    { name: 'Redis / Caching', category: 'tools', relevanceScore: 18, evidenceInResume: 'No in-memory caching or pub/sub mentioned', jobRequirementContext: 'Preferred: High-throughput caching solutions' },
  ],

  // Missing Skills Priority
  prioritySkills: [
    {
      name: 'Docker',
      priority: 'HIGH',
      category: 'Containerization & DevOps',
      reason: 'Required in the job description as a mandatory baseline for microservices deployment, but not clearly demonstrated in the resume.',
      recommendedAction: 'Add a Dockerfile/Docker Compose configuration to one of your featured projects and explicitly mention multi-stage container builds in your project bullets.',
      resources: ['Docker official getting started docs', 'Containerizing FastAPI/React apps'],
    },
    {
      name: 'AWS Infrastructure',
      priority: 'HIGH',
      category: 'Cloud Engineering',
      reason: 'Target role specifies AWS (S3, ECS, Lambda, IAM) as a primary requirement for backend hosting.',
      recommendedAction: 'Update your experience section to specify which AWS services you used to deploy or manage your web applications.',
      resources: ['AWS Certified Cloud Practitioner guide', 'Serverless deployment walkthroughs'],
    },
    {
      name: 'Kubernetes',
      priority: 'MEDIUM',
      category: 'Container Orchestration',
      reason: 'Job description lists Kubernetes clusters for scaling services; absence drops ATS ranking in enterprise systems.',
      recommendedAction: 'Complete a local Minikube/K8s deployment tutorial and add pod orchestration details to your DevOps project description.',
      resources: ['Kubernetes basics', 'Helm chart configuration'],
    },
    {
      name: 'CI/CD Pipelines (GitHub Actions)',
      priority: 'MEDIUM',
      category: 'DevOps & Automation',
      reason: 'Recruiters look for automated linting, test suites, and continuous delivery experience.',
      recommendedAction: 'Highlight CI/CD workflows under your recent work experience: "Engineered automated GitHub Actions pipeline reducing deployment time by 35%."',
      resources: ['GitHub Actions documentation', 'Automated testing pipelines'],
    },
    {
      name: 'Redis / Caching',
      priority: 'LOW',
      category: 'Performance Optimization',
      reason: 'Listed as a preferred asset for scaling backend response latencies under heavy load.',
      recommendedAction: 'Mention Redis session storage or query caching under your database optimization bullet points.',
      resources: ['Redis caching patterns', 'In-memory data structures'],
    },
  ],

  // 10 Technical Interview Questions
  interviewQuestions: [
    {
      id: 'q1',
      number: '01',
      question: 'Explain how you used Python in your projects to optimize backend data processing.',
      category: 'Python Backend Architecture',
      difficulty: 'Easy',
      whyThisQuestion: 'Based on resume skill: Python (Core listed backend language with 3+ years experience)',
      basedOnSkill: 'Python',
      sampleKeyPoints: [
        'Discuss generator functions or async/await for I/O-bound tasks',
        'Mention profiling with cProfile or memory profiler',
        'Reference specific frameworks like FastAPI or Django with SQLAlchemy ORM query tuning',
      ],
    },
    {
      id: 'q2',
      number: '02',
      question: 'How do you structure React state management in large applications to prevent unnecessary re-renders?',
      category: 'Frontend Engineering',
      difficulty: 'Medium',
      whyThisQuestion: 'Based on resume skill: React & TypeScript (Primary frontend competencies listed)',
      basedOnSkill: 'React',
      sampleKeyPoints: [
        'Explain context partitioning vs Zustand/Redux for global state',
        'Use of useMemo, useCallback, and React 19 compiler primitives',
        'Colocating state closest to where it is consumed',
      ],
    },
    {
      id: 'q3',
      number: '03',
      question: 'The job requires Docker for microservices. How would you write a multi-stage Dockerfile for a React and Python app?',
      category: 'Containerization & DevOps',
      difficulty: 'Hard',
      whyThisQuestion: 'Based on missing job requirement: Docker (Critical gap detected in ATS analysis)',
      basedOnSkill: 'Docker',
      sampleKeyPoints: [
        'Stage 1: Node builder image to compile static bundles',
        'Stage 2: Python slim runtime with non-root security user',
        'Using .dockerignore to minimize layer caching and image footprint (<150MB)',
      ],
    },
    {
      id: 'q4',
      number: '04',
      question: 'Describe how you would design and index a PostgreSQL database handling 10,000 queries per second.',
      category: 'Database Systems',
      difficulty: 'Hard',
      whyThisQuestion: 'Based on resume skill: SQL & PostgreSQL Database Design',
      basedOnSkill: 'SQL',
      sampleKeyPoints: [
        'B-tree and composite indexing strategies on high-cardinality columns',
        'Connection pooling with PgBouncer',
        'Read replicas and partitioning by time/tenant id',
      ],
    },
    {
      id: 'q5',
      number: '05',
      question: 'What is the difference between synchronous REST endpoints and asynchronous event-driven queues with Celery or RabbitMQ?',
      category: 'System Architecture',
      difficulty: 'Medium',
      whyThisQuestion: 'Based on partial skill: APIs & Microservices',
      basedOnSkill: 'REST APIs',
      sampleKeyPoints: [
        'HTTP request-response cycle blocking vs background job worker pattern',
        'Handling idempotency, retries, and dead-letter queues (DLQ)',
        'Decoupling heavy computing (like PDF parsing or AI generation) from user request path',
      ],
    },
    {
      id: 'q6',
      number: '06',
      question: 'How do you implement semantic search using embeddings and a vector database like FAISS or Pinecone?',
      category: 'AI & Vector Search',
      difficulty: 'Hard',
      whyThisQuestion: 'Based on resume AI project: LangChain & Embeddings',
      basedOnSkill: 'Machine Learning',
      sampleKeyPoints: [
        'Chunking text with RecursiveCharacterTextSplitter with overlap',
        'Generating dense vector representations with sentence-transformers/MiniLM',
        'Cosine similarity vs L2 distance metrics in FAISS index indexing',
      ],
    },
    {
      id: 'q7',
      number: '07',
      question: 'How do you handle merge conflicts and maintain a clean commit history in Git on team branches?',
      category: 'Tooling & Collaboration',
      difficulty: 'Easy',
      whyThisQuestion: 'Based on resume skill: Git & GitHub Workflows',
      basedOnSkill: 'Git',
      sampleKeyPoints: [
        'Interactive rebase (git rebase -i) vs merge commits',
        'Trunk-based development with short-lived feature branches',
        'Using pre-commit hooks for automated formatting and lint checks',
      ],
    },
    {
      id: 'q8',
      number: '08',
      question: 'How would you secure sensitive API keys and database credentials in AWS production environments?',
      category: 'Cloud Security',
      difficulty: 'Medium',
      whyThisQuestion: 'Based on missing job requirement: AWS & IAM Security Policies',
      basedOnSkill: 'AWS',
      sampleKeyPoints: [
        'AWS Secrets Manager or AWS Systems Manager Parameter Store',
        'IAM Roles and least-privilege policies instead of static credentials in code',
        'Environment variable injection via container task definitions',
      ],
    },
    {
      id: 'q9',
      number: '09',
      question: 'Explain the event loop and asynchronous concurrency model in JavaScript/TypeScript.',
      category: 'JavaScript Fundamentals',
      difficulty: 'Medium',
      whyThisQuestion: 'Based on resume skill: JavaScript & Node.js',
      basedOnSkill: 'JavaScript',
      sampleKeyPoints: [
        'Call stack, Web APIs, Microtask queue (Promises), and Macrotask queue (setTimeout)',
        'Why async operations do not block the single main execution thread',
        'Avoiding CPU-bound blocking tasks on the event loop',
      ],
    },
    {
      id: 'q10',
      number: '10',
      question: 'Walk us through how you would architect a full RAG (Retrieval-Augmented Generation) pipeline for resume parsing.',
      category: 'AI Engineering & LLMs',
      difficulty: 'Hard',
      whyThisQuestion: 'Directly aligns with the core technology stack of the job and project (Gemma/LangChain)',
      basedOnSkill: 'AI Pipeline Architecture',
      sampleKeyPoints: [
        'Document ingestion with PyPDF and token splitting',
        'Vector indexing and similarity retrieval with FAISS',
        'Prompt injection into Ollama/Gemma model with strict JSON schema constraints',
      ],
    },
  ],

  // Resume Improvement Suggestions
  suggestions: {
    keywords: [
      {
        id: 'k1',
        title: 'Include Cloud & Containerization Terms',
        current: 'Built backend services and deployed code to cloud servers.',
        suggested: 'Containerized Python microservices using Docker and orchestrated deployments on AWS ECS with automated CI/CD.',
        impactReason: 'Directly injects 4 high-value ATS keywords required by the job parser.',
      },
      {
        id: 'k2',
        title: 'Specify Database Scaling Vocabulary',
        current: 'Handled database operations with SQL.',
        suggested: 'Architected PostgreSQL schemas with B-Tree indexes, reducing query response times by 40% across 500K+ records.',
        impactReason: 'Quantifies technical depth and demonstrates performance optimization skills.',
      },
    ],
    projects: [
      {
        id: 'p1',
        title: 'Frame AI Projects with Production RAG Details',
        current: 'Built an AI resume tool using Streamlit and Python.',
        suggested: 'Engineered a full-stack RAG pipeline utilizing LangChain, Hugging Face MiniLM embeddings, and FAISS vector index, querying local Gemma LLM via Ollama for instant ATS evaluations.',
        impactReason: 'Matches exact enterprise ML stack terms from the target job posting.',
      },
      {
        id: 'p2',
        title: 'Highlight Frontend Performance & Architecture',
        current: 'Created web frontend with React and components.',
        suggested: 'Developed responsive, accessible React dashboard using TypeScript, Tailwind CSS, and state optimization, cutting initial page load time by 30%.',
        impactReason: 'Emphasizes code quality, modern tooling, and measurable speed impact.',
      },
    ],
    skills: [
      {
        id: 's1',
        title: 'Segment Technical Skills into Distinct Categories',
        current: 'Skills: Python, React, SQL, Git, HTML, CSS, JavaScript, APIs',
        suggested: 'Languages: Python, TypeScript, JavaScript, SQL\nFrameworks & Libraries: React, FastAPI, Express, LangChain\nCloud & DevOps: Docker, AWS (S3/ECS), Git, CI/CD Actions\nDatabases & AI: PostgreSQL, Redis, FAISS, Hugging Face',
        impactReason: 'Organized category headers help ATS parsers accurately index your skills into standardized taxonomy tables.',
      },
    ],
    summary: [
      {
        id: 'su1',
        title: 'Elevate Professional Summary to Target Role',
        current: 'Software developer looking for a challenging role to use my programming skills.',
        suggested: 'Results-driven Full Stack & AI Engineer with 3+ years experience building scalable React web applications, FastAPI microservices, and RAG architectures. Adept at database optimization, containerized deployments, and translating complex product requirements into robust software solutions.',
        impactReason: 'Immediately positions you as an experienced engineer aligned with the target job profile.',
      },
    ],
    formatting: [
      {
        id: 'f1',
        title: 'Adopt Clean Single-Column Layout & Standard Headers',
        current: 'Multi-column aesthetic layout with embedded graphical skill rating bars (e.g., Python: 4/5 stars).',
        suggested: 'Single-column format with standard headings (Professional Experience, Technical Skills, Projects, Education) and bulleted text without graphic bars.',
        impactReason: 'Graphical progress bars cannot be read by ATS scanners and often result in 0/100 score for parsed skills.',
      },
    ],
  },

  // Job Specific Changes
  jobSpecificChanges: [
    {
      type: 'ADD',
      title: 'Docker & Containerization Section',
      detail: 'Add explicit bullet points describing Docker container builds and container-based testing.',
      location: 'Technical Skills & Projects section',
      exampleSnippet: '+ Docker, Docker Compose, Multi-stage builds, Container Registry',
    },
    {
      type: 'ADD',
      title: 'AWS Deployment Context',
      detail: 'Specify AWS cloud services utilized (e.g. S3 storage, ECS tasks, IAM credentials).',
      location: 'Work Experience / Capstone Projects',
      exampleSnippet: '+ Deployed containerized applications to AWS with automated GitHub Actions CI/CD.',
    },
    {
      type: 'REMOVE',
      title: 'Outdated & Irrelevant Coursework',
      detail: 'Remove introductory high school or generic non-technical coursework entries that consume valuable vertical space.',
      location: 'Education Section',
      exampleSnippet: '- Removed "Intro to Word Processing" and generic "Communication 101".',
    },
    {
      type: 'MODIFY',
      title: 'Convert Passive Bullets to Quantified Impact',
      detail: 'Rewrite generic responsibilities into action-verb statements with quantifiable engineering impact.',
      location: 'Work Experience',
      exampleSnippet: '~ "Worked on web development" → "Architected 12+ RESTful endpoints reducing API latency by 35% using FastAPI & PostgreSQL."',
    },
  ],

  // Suitability Details
  suitability: {
    label: 'Strong Match',
    summary:
      'The candidate shows exceptional core software engineering fundamentals, strong Python and React proficiency, and direct experience with modern AI/RAG architectures. Adding cloud containerization (Docker/AWS) will maximize interview conversion rates.',
    strengths: [
      'Strong mastery of core programming languages (Python, JavaScript, TypeScript, SQL)',
      'Direct hands-on experience building AI & RAG systems (LangChain, FAISS, Embeddings)',
      'Clear project portfolio demonstrating full-stack frontend and backend implementations',
      'Solid Computer Science educational foundation',
    ],
    areasToImprove: [
      'Demonstrate hands-on production Docker containerization and K8s basics',
      'Detail specific AWS cloud services rather than generic cloud server mentions',
      'Incorporate automated CI/CD pipeline automation evidence in work bullets',
    ],
    recommendation:
      'Proceed with application after applying the 5 high-priority resume adjustments. Prioritize reviewing the Docker multi-stage build and PostgreSQL indexing interview questions before the technical round.',
  },

  // Top 5 Action Items
  actionItems: [
    {
      id: 'a1',
      number: '01',
      title: 'Add Missing Technical Keywords (Docker & AWS)',
      description: 'Integrate Docker, AWS, and CI/CD terms directly into your skills and project bullet descriptions.',
      category: 'ATS Optimization',
      completed: false,
      impact: 'High',
    },
    {
      id: 'a2',
      number: '02',
      title: 'Strengthen Project Descriptions with Tech Stack Specifics',
      description: 'Rewrite project entries to explicitly mention LangChain, FAISS, FastAPI, and PostgreSQL with measured metrics.',
      category: 'Resume Content',
      completed: false,
      impact: 'High',
    },
    {
      id: 'a3',
      number: '03',
      title: 'Highlight Relevant Production & Architecture Experience',
      description: 'Emphasize microservice API design, database indexing, and state management in your experience bullets.',
      category: 'Experience Alignment',
      completed: false,
      impact: 'High',
    },
    {
      id: 'a4',
      number: '04',
      title: 'Improve ATS Formatting & Eliminate Graphic Skill Bars',
      description: 'Ensure clean single-column structure with standardized semantic headings and standard bullet points.',
      category: 'Formatting',
      completed: false,
      impact: 'Medium',
    },
    {
      id: 'a5',
      number: '05',
      title: 'Prepare for Top 10 Tailored Technical Interview Questions',
      description: 'Review the generated Python, React state management, and Docker multi-stage questions using our practice mode.',
      category: 'Interview Preparation',
      completed: false,
      impact: 'High',
    },
  ],

  // RAG Diagnostic Metadata
  ragMetadata: {
    extractedChunks: 8,
    chunkSize: 500,
    chunkOverlap: 50,
    embeddingModel: 'sentence-transformers/all-MiniLM-L6-v2',
    vectorStore: 'FAISS (Facebook AI Similarity Search IndexFlatL2)',
    retrieverTopK: 4,
    llmModel: 'Gemma 2B / Gemini 3.7 Flash',
    latencyMs: 1420,
    sampleChunks: [
      'Chunk #1 [Resume - Skills]: "Technical Skills: Python, React, TypeScript, SQL, PostgreSQL, Git, REST APIs, FastAPI, Streamlit, HTML/CSS..."',
      'Chunk #2 [Resume - Experience]: "Software Engineer Intern - Engineered full-stack web platform with React and FastAPI; optimized database queries reducing query load by 35%..."',
      'Chunk #3 [Resume - AI Projects]: "Resume Intelligence Analyzer: Implemented RAG pipeline using LangChain, Hugging Face embeddings, and FAISS vector index connected to local LLM..."',
      'Chunk #4 [JD - Core Requirements]: "Seeking Senior Full Stack & AI Engineer. Requirements: Strong Python/React experience, Docker containerization, AWS cloud services, and LLM RAG pipelines..."',
    ],
  },
};

export const SAMPLE_RESUME_TEXT = `ALEX CHEN
Full Stack & AI Engineer
Email: alex.chen@example.com | Phone: (555) 234-5678 | GitHub: github.com/alexchen | LinkedIn: linkedin.com/in/alexchen

PROFESSIONAL SUMMARY
Passionate Full Stack Software Engineer with strong experience in Python, TypeScript, React, and modern AI/LLM architectures. Proven track record of developing scalable web applications, RESTful APIs, and vector search systems. Seeking to leverage engineering expertise to build high-performance software and AI solutions.

TECHNICAL SKILLS
- Languages: Python, JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3
- Frameworks & Libraries: React.js, FastAPI, Node.js, Express, Tailwind CSS, LangChain
- Databases: PostgreSQL, SQLite, Vector Databases (FAISS)
- Tools & Platforms: Git, GitHub, Linux, Streamlit, VS Code, Postman, Vite
- Concepts: RESTful APIs, RAG (Retrieval-Augmented Generation), Semantic Embeddings, Agile Development

PROFESSIONAL EXPERIENCE
Software Engineer Intern | NexaTech Solutions
June 2024 – Present
- Developed and maintained responsive full-stack features using React, TypeScript, and FastAPI for 25,000+ active users.
- Designed and optimized PostgreSQL database queries, reducing average API response latency by 35%.
- Implemented automated test suites with PyTest and Jest, boosting code coverage from 68% to 89%.
- Collaborated with senior engineers using Git branching strategies and participated in weekly code reviews.

Junior Developer | CloudScale Labs
Sept 2023 – May 2024
- Built interactive client dashboards with React and Tailwind CSS, improving user onboarding completion by 22%.
- Created RESTful microservice endpoints with Python and Flask for internal analytics processing.
- Integrated third-party APIs and managed asynchronous data flows with state management hooks.

KEY PROJECTS
Resume Analyzer AI — RAG Career Intelligence Platform
- Architected an end-to-end RAG application using Python, Streamlit, PyPDF, and LangChain.
- Extracted and split resume documents using RecursiveCharacterTextSplitter and Hugging Face all-MiniLM-L6-v2 embeddings.
- Indexed vector chunks into FAISS vector database and retrieved top-K relevant passages for Ollama/Gemma LLM prompting.
- Generated comprehensive ATS scores, skill gap matrices, and personalized interview questions.

Enterprise Task & Workflow Manager
- Built a modern web platform with React, TypeScript, Node.js, and PostgreSQL for distributed team project tracking.
- Implemented JWT authentication, role-based access control (RBAC), and real-time activity updates.

EDUCATION
Bachelor of Science in Computer Science
State University of Technology | Graduated May 2024
- GPA: 3.8 / 4.0
- Relevant Coursework: Data Structures & Algorithms, Database Systems, Web Development, Machine Learning`;

export const SAMPLE_JOB_DESCRIPTION = `Job Title: Senior Full Stack & AI Engineer
Company: Apex Innovations Inc.
Location: Remote / Hybrid

About the Role:
We are looking for a Senior Full Stack & AI Engineer to design, build, and scale next-generation intelligent career and enterprise platforms. You will work closely with product teams to build responsive React frontends, robust Python backend microservices, containerized deployments, and LLM-powered RAG systems.

Key Responsibilities:
- Build modern, high-performance web applications using React, TypeScript, and Tailwind CSS.
- Architect scalable backend APIs and data processing services using Python (FastAPI/Django) and PostgreSQL.
- Containerize services using Docker and orchestrate deployments on AWS cloud infrastructure (ECS, Lambda, S3).
- Implement Retrieval-Augmented Generation (RAG) pipelines, vector search (FAISS/Pinecone), and LLM integrations.
- Set up automated CI/CD pipelines using GitHub Actions to maintain high deployment velocity and test reliability.
- Participate in architectural reviews, write clean and maintainable code, and mentor junior engineers.

Requirements:
- 2+ years of professional software engineering experience.
- Strong proficiency in Python, JavaScript/TypeScript, React, and SQL (PostgreSQL).
- Demonstrated experience with containerization tools (Docker) and Cloud platforms (AWS / GCP).
- Experience with AI frameworks, embeddings, LangChain, or vector search databases.
- Solid understanding of RESTful API design, database indexing, and performance optimization.
- Familiarity with CI/CD automation and Git version control.
- Bachelor's degree in Computer Science, Software Engineering, or equivalent practical experience.

Nice to Have:
- Experience with Kubernetes cluster orchestration.
- Knowledge of Redis caching and event-driven architectures.
- Experience with local LLM deployments (Ollama, Gemma, Llama).`;

export const PRESET_SAMPLES: SamplePreset[] = [
  {
    id: 'preset-fullstack',
    title: 'Full Stack & AI Engineer',
    roleName: 'Senior Full Stack & AI Engineer',
    tag: 'Recommended Demo',
    resumeFileName: 'Alex_Chen_Resume_2025.pdf',
    resumeFileSize: '142 KB',
    resumeText: SAMPLE_RESUME_TEXT,
    jobDescriptionText: SAMPLE_JOB_DESCRIPTION,
    precomputedResult: SAMPLE_ANALYSIS_RESULT,
  },
  {
    id: 'preset-ml-engineer',
    title: 'Machine Learning & GenAI Engineer',
    roleName: 'Senior AI/ML Engineer',
    tag: 'Data & Models',
    resumeFileName: 'Priya_Patel_ML_Resume.pdf',
    resumeFileSize: '168 KB',
    resumeText: `PRIYA PATEL
Machine Learning Engineer | Data Scientist
Email: priya.patel@example.com | GitHub: github.com/priyapatel-ml

PROFESSIONAL SUMMARY
Machine Learning Engineer specializing in Natural Language Processing, LLM fine-tuning, and RAG architectures. Experienced with PyTorch, LangChain, Hugging Face, vector databases, and Python data pipelines.

SKILLS
- Machine Learning: PyTorch, TensorFlow, Scikit-Learn, Hugging Face Transformers, LangChain, FAISS
- Languages: Python, SQL, C++, R
- Tools: Docker, Git, MLflow, AWS S3, Jupyter, Pandas, NumPy, FastAPI
- Concepts: RAG, Embeddings, Prompt Engineering, Model Quantization, Fine-Tuning (LoRA)

EXPERIENCE
ML Engineer | DeepCore AI (2023 - Present)
- Built enterprise semantic search engine using FAISS and BAAI embeddings, indexing 2M+ research papers.
- Fine-tuned open-source models (Llama-3, Gemma) using LoRA for domain-specific medical Q&A with 91% accuracy.
- Deployed inference endpoints using FastAPI and Docker on AWS EC2 instances.

PROJECTS
- Document RAG Engine: Multi-document QA system with LangChain and recursive chunking.
- Code Synthesis Evaluator: Automated benchmark tool evaluating LLM code completions.

EDUCATION
B.S. in Data Science & Machine Learning, 2023 (GPA: 3.9)`,
    jobDescriptionText: `Job Title: Senior AI/ML Engineer (RAG & GenAI)
Company: NextGen Intelligence
Requirements:
- Deep expertise in Python, PyTorch, Transformers, and LLMs.
- Strong hands-on experience with RAG pipelines, LangChain/LlamaIndex, and vector databases (FAISS, Pinecone).
- Production deployment experience with Docker, FastAPI, and AWS.
- Knowledge of model evaluation, embeddings, and prompt optimization.`,
    precomputedResult: {
      ...SAMPLE_ANALYSIS_RESULT,
      id: 'analysis-ml-02',
      candidateName: 'Priya Patel',
      targetRole: 'Senior AI/ML Engineer (RAG & GenAI)',
      atsScore: 89,
      skillMatchPercentage: 86,
      overallSuitabilityScore: 91,
      overallSuitabilityLabel: 'Strong Match',
      missingSkillsCount: 3,
      atsSummary: 'Exceptional alignment on ML, RAG, and Python pipelines. Minor gaps in distributed system scaling and CI/CD pipelines.',
      matchedSkills: [
        { name: 'Python', category: 'languages', relevanceScore: 99 },
        { name: 'PyTorch & Transformers', category: 'frameworks', relevanceScore: 96 },
        { name: 'LangChain & RAG', category: 'frameworks', relevanceScore: 98 },
        { name: 'FAISS & Vector DBs', category: 'tools', relevanceScore: 95 },
        { name: 'Docker', category: 'tools', relevanceScore: 90 },
        { name: 'FastAPI', category: 'frameworks', relevanceScore: 92 },
      ],
      partialSkills: [
        { name: 'AWS Cloud Deployment', category: 'cloud', relevanceScore: 70 },
        { name: 'SQL & Data Warehousing', category: 'languages', relevanceScore: 72 },
      ],
      missingSkills: [
        { name: 'Kubernetes (KubeFlow)', category: 'tools', relevanceScore: 25 },
        { name: 'CI/CD MLOps Pipelines', category: 'tools', relevanceScore: 30 },
        { name: 'Distributed GPU Training', category: 'concepts', relevanceScore: 20 },
      ],
    },
  },
];

export const TECH_STACK_DATA = [
  {
    name: 'Python',
    category: 'Core Backend Language',
    icon: 'Terminal',
    badge: '3.11+',
    description: 'Powers the backend analysis engine, PyPDF parsing, embeddings generation, and vector indexing operations.',
  },
  {
    name: 'Streamlit',
    category: 'Application UI Framework',
    icon: 'Layout',
    badge: 'Web App',
    description: 'Serves as the interactive rapid UI dashboard in the core Python implementation of the project.',
  },
  {
    name: 'LangChain',
    category: 'LLM Orchestration Framework',
    icon: 'Cpu',
    badge: 'RAG Pipeline',
    description: 'Chains the document loader, text splitters, vector retriever, and custom prompt templates into a unified workflow.',
  },
  {
    name: 'PyPDF',
    category: 'Document Parsing Engine',
    icon: 'FileText',
    badge: 'PDF Extraction',
    description: 'Extracts clean textual streams and metadata from multi-page uploaded resume PDF files.',
  },
  {
    name: 'RecursiveCharacterTextSplitter',
    category: 'Chunking & Token Management',
    icon: 'Scissors',
    badge: 'Chunk Size 500',
    description: 'Splits raw resume text into semantically cohesive overlapping chunks to preserve structural context.',
  },
  {
    name: 'Hugging Face Embeddings',
    category: 'Dense Vector Representation',
    icon: 'Sparkles',
    badge: 'all-MiniLM-L6-v2',
    description: 'Transforms text chunks into high-dimensional 384-d mathematical vectors for precise semantic similarity matching.',
  },
  {
    name: 'FAISS',
    category: 'Vector Similarity Store',
    icon: 'Database',
    badge: 'IndexFlatL2',
    description: 'Facebook AI Similarity Search engine provides ultra-fast nearest-neighbor lookups for relevant resume context.',
  },
  {
    name: 'Ollama & Gemma',
    category: 'Local LLM Inference',
    icon: 'Bot',
    badge: 'Gemma 2B / 7B',
    description: 'Runs local, private, and rapid LLM inference to generate structured ATS scores, gap diagnostics, and interview questions.',
  },
];
