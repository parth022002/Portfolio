import {
  retrieveRelevantChunks,
  buildRAGSystemPrompt,
  synthesizeLocalGroundedRAGAnswer,
  buildContextualFollowUps,
  resolveActiveProject,
  RAGAnswerResult
} from './ragEngine';
import { Project, PORTFOLIO_DATA } from '../data/portfolioData';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface CopilotQueryOptions {
  query: string;
  chatHistory?: ChatMessage[];
  preloadedProject?: Project | null;
}

export interface BackendHealthStatus {
  status: 'healthy' | 'offline';
  service?: string;
  providers?: {
    groq: boolean;
    openrouter: boolean;
    gemini: boolean;
    serverRagFallback: boolean;
  };
}

export interface JDAnalysisOutput {
  score: number;
  matchedSkills: string[];
  recommendedProjects: { id: string; title: string; reason: string }[];
  recommendedCerts: { id: string; title: string; issuer: string }[];
  executiveSummary: string;
  providerUsed?: string;
}

/**
 * Checks the backend /api/health telemetry endpoint
 */
export async function checkBackendHealth(): Promise<BackendHealthStatus> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch('/api/health', { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Expected in offline fallback
  }
  return { status: 'offline' };
}

/**
 * Dispatcher for Parth's Hybrid Agentic RAG Copilot Backend
 * Tier 1: Backend API (/api/chat) for secure LLM inference + intent classification
 * Tier 2: Optional client-side env keys
 * Tier 3: Grounded RAG v3.5 Synthesizer with conversation memory & project deep-dives
 */
export async function askParthCopilot(options: CopilotQueryOptions): Promise<RAGAnswerResult> {
  const { query, chatHistory = [], preloadedProject } = options;
  const startedAt = Date.now();

  const activeProj = resolveActiveProject(query, chatHistory, preloadedProject);
  const retrievedChunks = retrieveRelevantChunks(query, 5, preloadedProject, chatHistory);
  const systemPrompt = buildRAGSystemPrompt(retrievedChunks);

  const topSource = activeProj
    ? {
        label: activeProj.liveUrl ? `Open ${activeProj.title} Live` : activeProj.githubUrl ? `View ${activeProj.title} Code` : 'View in Projects',
        url: activeProj.liveUrl || activeProj.githubUrl || '#projects'
      }
    : retrievedChunks[0]?.sourceUrl
    ? {
        label: retrievedChunks[0].sourceLabel || 'View Verified Source',
        url: retrievedChunks[0].sourceUrl
      }
    : undefined;

  const followUps = buildContextualFollowUps(retrievedChunks, activeProj);

  // TIER 1: SERVERLESS / LOCAL DEV BACKEND API (/api/chat)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const apiRes = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        query,
        chatHistory: chatHistory.slice(-6),
        systemPrompt,
        preloadedProject: activeProj
          ? { id: activeProj.id, title: activeProj.title, tagline: activeProj.tagline }
          : null
      })
    });
    clearTimeout(timeoutId);

    if (apiRes.ok) {
      const data = await apiRes.json();
      if (data?.text) {
        return {
          text: data.text,
          sourceLink: topSource,
          matchedProjectId: activeProj?.id,
          suggestedFollowUps: followUps,
          retrievedChunks,
          providerUsed: data.providerUsed || 'groq',
          latencyMs: data.latencyMs || Date.now() - startedAt
        };
      }
    }
  } catch {
    // Proceed cleanly to client fallback / Grounded RAG
  }

  // TIER 2: OPTIONAL CLIENT-CONFIGURED PROVIDER KEYS
  const groqKey = import.meta.env.VITE_GROQ_API_KEY;
  const openRouterKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (groqKey && groqKey.trim() !== '') {
    try {
      const messages = [
        { role: 'system', content: systemPrompt },
        ...chatHistory.slice(-4),
        { role: 'user', content: query }
      ];

      let res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqKey.trim()}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages,
          temperature: 0.25,
          max_tokens: 720
        })
      });

      if (!res.ok) {
        res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${groqKey.trim()}`
          },
          body: JSON.stringify({
            model: 'openai/gpt-oss-120b',
            messages,
            temperature: 0.25,
            max_tokens: 720
          })
        });
      }

      if (res.ok) {
        const data = await res.json();
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          return {
            text,
            sourceLink: topSource,
            matchedProjectId: activeProj?.id,
            suggestedFollowUps: followUps,
            retrievedChunks,
            providerUsed: 'groq',
            latencyMs: Date.now() - startedAt
          };
        }
      }
    } catch {
      // Fallback
    }
  }

  if (openRouterKey && openRouterKey.trim() !== '') {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openRouterKey.trim()}`
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.3-70b-instruct',
          messages: [{ role: 'system', content: systemPrompt }, ...chatHistory.slice(-4), { role: 'user', content: query }],
          temperature: 0.25,
          max_tokens: 720
        })
      });
      if (res.ok) {
        const data = await res.json();
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          return {
            text,
            sourceLink: topSource,
            matchedProjectId: activeProj?.id,
            suggestedFollowUps: followUps,
            retrievedChunks,
            providerUsed: 'openrouter',
            latencyMs: Date.now() - startedAt
          };
        }
      }
    } catch {
      // Fallback
    }
  }

  if (geminiKey && geminiKey.trim() !== '') {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey.trim()}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nUSER QUESTION: ${query}` }] }],
          generationConfig: { temperature: 0.25, maxOutputTokens: 720 }
        })
      });
      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return {
            text,
            sourceLink: topSource,
            matchedProjectId: activeProj?.id,
            suggestedFollowUps: followUps,
            retrievedChunks,
            providerUsed: 'gemini',
            latencyMs: Date.now() - startedAt
          };
        }
      }
    } catch {
      // Fallback
    }
  }

  // TIER 3: DEEP GROUNDED RAG v3.5 WITH CONVERSATION MEMORY
  const localResult = synthesizeLocalGroundedRAGAnswer(query, retrievedChunks, preloadedProject, chatHistory);
  return {
    ...localResult,
    latencyMs: Math.max(8, Date.now() - startedAt)
  };
}

/**
 * Analyzes a Job Description across all 100 ranked skills, 32 projects, and 93 certificates
 * and queries /api/jd-match for backend AI executive alignment commentary
 */
export async function analyzeJobDescription(jdText: string): Promise<JDAnalysisOutput> {
  const lower = jdText.toLowerCase();
  const cleanSkill = (s: string) => s.toLowerCase().replace(/\s*\(.*?\)\s*/g, '').trim();

  const extraTerms = [
    'angular', 'duckdb', 'pandera', 'pyarrow', 'simpy', 'process mining', 'process intelligence',
    'crag', 'pgvector', 'bm25', 'rrf', 'rapidocr', 'redis', 'rls', 'ocr',
    'drizzle', 'turnstile', 'livekit', 'uploadthing', 'ratchet', 'webassembly', 'tesseract',
    'appwrite', 'resend', 'mcp', 'cloudflare workers', 'recharts', 'indexeddb', 'web workers',
    'next.js', 'fastapi', 'react', 'typescript', 'python', 'sql', 'postgresql', 'power bi',
    'tableau', 'excel', 'a/b testing', 'ab testing', 'experimentation', 'rag', 'langchain',
    'langgraph', 'genai', 'generative ai', 'machine learning', 'tensorflow', 'opencv',
    'webrtc', 'product management', 'business analysis', 'supply chain', 'kpi', 'agile', 'scrum'
  ];

  const matchedSet = new Set<string>();
  PORTFOLIO_DATA.rankedSkills.forEach((sk) => {
    const cleaned = cleanSkill(sk.name);
    if (cleaned.length >= 2 && lower.includes(cleaned)) {
      matchedSet.add(sk.name.toUpperCase());
    }
  });
  extraTerms.forEach((term) => {
    if (lower.includes(term)) {
      matchedSet.add(term.toUpperCase());
    }
  });

  const matchedSkills = Array.from(matchedSet).slice(0, 12);
  const score = Math.min(98, Math.max(76, 66 + matchedSkills.length * 4));

  const topProjects = PORTFOLIO_DATA.projects
    .map((p) => {
      let pScore = p.importanceLevel === 'Level 1' ? 2 : 0;
      const hits: string[] = [];
      const hay = `${p.title} ${p.tagline} ${p.technicalSummary} ${p.techStack.join(' ')} ${p.relatedSkills.join(' ')}`.toLowerCase();
      matchedSkills.forEach((ms) => {
        const term = cleanSkill(ms);
        if (term.length >= 2 && hay.includes(term)) {
          pScore += 4;
          if (hits.length < 3) hits.push(ms);
        }
      });
      return { project: p, score: pScore, hits };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => ({
      id: item.project.id,
      title: `${item.project.title} — ${item.project.tagline}`,
      reason:
        item.hits.length > 0
          ? `Matches ${item.hits.join(', ')}`
          : `${item.project.importanceLevel || 'Featured'} ${item.project.category} flagship`
    }));

  const topCerts = PORTFOLIO_DATA.certificates
    .map((c) => {
      let cScore = c.importance === 'High' ? 3 : c.importance === 'Medium' ? 1 : 0;
      const hay = `${c.title} ${c.issuer} ${c.category} ${c.skills.join(' ')} ${c.description || ''}`.toLowerCase();
      matchedSkills.forEach((ms) => {
        const term = cleanSkill(ms);
        if (term.length >= 2 && hay.includes(term)) cScore += 3;
      });
      return { cert: c, score: cScore };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => ({
      id: item.cert.id,
      title: item.cert.title,
      issuer: item.cert.issuer
    }));

  const finalSkills = matchedSkills.length > 0 ? matchedSkills : ['BUSINESS ANALYTICS', 'PYTHON', 'SQL', 'AI SYSTEMS'];
  let executiveSummary = `With my dual B.E. in Computer Science and PGDM in Business Analytics from JAGSoM, I align directly with your needs in ${finalSkills.slice(0, 4).join(', ')}. My production deployments like ${topProjects[0]?.title.split('—')[0].trim() || 'MetricHawk'} and ${topCerts[0]?.title || '93 verified credentials'} prove ready-on-day-one execution.`;
  let providerUsed = 'local-rag';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch('/api/jd-match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        jobDescription: jdText,
        matchedSkills: finalSkills,
        topProjects,
        topCerts
      })
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data?.executiveSummary) {
        executiveSummary = data.executiveSummary;
        providerUsed = data.providerUsed || 'backend-rag';
      }
    }
  } catch {
    // Keep deterministic grounded summary
  }

  return {
    score,
    matchedSkills: finalSkills,
    recommendedProjects: topProjects,
    recommendedCerts: topCerts,
    executiveSummary,
    providerUsed
  };
}
