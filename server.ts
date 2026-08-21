import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI Client if API key exists
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasGeminiApiKey: !!process.env.GEMINI_API_KEY,
      timestamp: new Date().toISOString(),
    });
  });

  // AI Resume Analysis API endpoint
  app.post('/api/analyze', async (req, res) => {
    const { resumeText, jobDescription, fileName } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: 'Both resumeText and jobDescription are required.' });
    }

    // If Gemini API is available, we can enhance the analysis with live LLM parsing
    if (ai) {
      try {
        const prompt = `You are the backend AI inference engine for "Resume Analyzer AI" based on a RAG pipeline (PyPDF, LangChain, FAISS, all-MiniLM-L6-v2 embeddings, and Gemma/Gemini).
Analyze the following candidate Resume against the Job Description.

Return a valid JSON object matching the following structure:
{
  "atsScore": number (0-100),
  "skillMatchPercentage": number (0-100),
  "overallSuitabilityScore": number (0-100),
  "overallSuitabilityLabel": "Strong Match" | "Moderate Match" | "Weak Alignment",
  "atsSummary": "concise explanation of ATS compatibility and major keyword suggestions",
  "matchedSkills": [{"name": string, "category": "languages"|"frameworks"|"tools"|"concepts"|"cloud", "relevanceScore": number, "evidenceInResume": string, "jobRequirementContext": string}],
  "partialSkills": [{"name": string, "category": "languages"|"frameworks"|"tools"|"concepts"|"cloud", "relevanceScore": number, "evidenceInResume": string, "jobRequirementContext": string}],
  "missingSkills": [{"name": string, "category": "languages"|"frameworks"|"tools"|"concepts"|"cloud", "relevanceScore": number, "evidenceInResume": string, "jobRequirementContext": string}],
  "prioritySkills": [{"name": string, "priority": "HIGH"|"MEDIUM"|"LOW", "category": string, "reason": string, "recommendedAction": string}],
  "interviewQuestions": [{"id": string, "number": string (e.g. "01"), "question": string, "category": string, "difficulty": "Easy"|"Medium"|"Hard", "whyThisQuestion": string, "basedOnSkill": string, "sampleKeyPoints": [string]}],
  "jobSpecificChanges": [{"type": "ADD"|"REMOVE"|"MODIFY", "title": string, "detail": string, "location": string, "exampleSnippet": string}],
  "strengths": [string],
  "areasToImprove": [string],
  "recommendation": string,
  "top5Actions": [{"id": string, "number": string, "title": string, "description": string, "category": string}]
}

Resume Text:
"""
${resumeText.slice(0, 4000)}
"""

Job Description:
"""
${jobDescription.slice(0, 4000)}
"""`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.2,
          },
        });

        const parsedData = JSON.parse(response.text || '{}');
        return res.json({
          source: 'gemini_live',
          data: parsedData,
        });
      } catch (geminiError) {
        console.error('Gemini API call failed, falling back to deterministic RAG engine:', geminiError);
      }
    }

    // Fallback indicator
    return res.json({
      source: 'deterministic_rag',
      message: 'Processed using local deterministic RAG parser.',
    });
  });

  // Vite middleware for development vs static files for production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Resume Analyzer AI server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
