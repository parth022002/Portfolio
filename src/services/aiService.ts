import {
  retrieveRelevantChunks,
  buildRAGSystemPrompt,
  synthesizeLocalGroundedRAGAnswer,
  buildContextualFollowUps,
  RAGAnswerResult
} from './ragEngine';
import { Project } from '../data/portfolioData';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface CopilotQueryOptions {
  query: string;
  chatHistory?: ChatMessage[];
  preloadedProject?: Project | null;
}

/**
 * Dispatcher for Parth's Hybrid Agentic RAG Copilot Backend
 * Execution Order:
 * 1. Vercel Serverless Backend (/api/chat) for secure multi-provider LLM orchestration (Groq -> OpenRouter -> Gemini)
 * 2. Optional client-side env keys if running standalone frontend-only dev
 * 3. Enhanced Local Grounded RAG v3.0 Synthesizer (indexing all 30 projects, 93 certs, 100 skills & research paper)
 */
export async function askParthCopilot(options: CopilotQueryOptions): Promise<RAGAnswerResult> {
  const { query, chatHistory = [], preloadedProject } = options;
  const startedAt = Date.now();

  // 1. Retrieve top 5 relevant chunks across all 30 projects, 93 certificates, skills & research
  const retrievedChunks = retrieveRelevantChunks(query, 5, preloadedProject);
  const systemPrompt = buildRAGSystemPrompt(retrievedChunks);

  const topSource = retrievedChunks[0]?.sourceUrl
    ? {
        label: retrievedChunks[0].sourceLabel || 'View Verified Source',
        url: retrievedChunks[0].sourceUrl
      }
    : undefined;

  const followUps = buildContextualFollowUps(retrievedChunks);

  // ----------------------------------------------------
  // TIER 1: SERVERLESS BACKEND API (/api/chat)
  // ----------------------------------------------------
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5500);

    const apiRes = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        query,
        chatHistory: chatHistory.slice(-6),
        systemPrompt
      })
    });
    clearTimeout(timeoutId);

    if (apiRes.ok) {
      const data = await apiRes.json();
      if (data?.text) {
        return {
          text: data.text,
          sourceLink: topSource,
          suggestedFollowUps: followUps,
          retrievedChunks,
          providerUsed: data.providerUsed || 'groq',
          latencyMs: data.latencyMs || Date.now() - startedAt
        };
      }
    }
  } catch {
    // Expected in local Vite-only dev or offline environments — proceed cleanly to next tier
  }

  // ----------------------------------------------------
  // TIER 2: OPTIONAL CLIENT-CONFIGURED PROVIDER KEYS
  // ----------------------------------------------------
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
          max_tokens: 700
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
            max_tokens: 700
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
            suggestedFollowUps: followUps,
            retrievedChunks,
            providerUsed: 'groq',
            latencyMs: Date.now() - startedAt
          };
        }
      }
    } catch {
      // Fallback to next provider
    }
  }

  if (openRouterKey && openRouterKey.trim() !== '') {
    try {
      const messages = [
        { role: 'system', content: systemPrompt },
        ...chatHistory.slice(-4),
        { role: 'user', content: query }
      ];

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openRouterKey.trim()}`
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.3-70b-instruct',
          messages,
          temperature: 0.25,
          max_tokens: 700
        })
      });

      if (res.ok) {
        const data = await res.json();
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          return {
            text,
            sourceLink: topSource,
            suggestedFollowUps: followUps,
            retrievedChunks,
            providerUsed: 'openrouter',
            latencyMs: Date.now() - startedAt
          };
        }
      }
    } catch {
      // Fallback to Gemini
    }
  }

  if (geminiKey && geminiKey.trim() !== '') {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey.trim()}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${systemPrompt}\n\nUSER QUESTION: ${query}` }]
            }
          ],
          generationConfig: {
            temperature: 0.25,
            maxOutputTokens: 700
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return {
            text,
            sourceLink: topSource,
            suggestedFollowUps: followUps,
            retrievedChunks,
            providerUsed: 'gemini',
            latencyMs: Date.now() - startedAt
          };
        }
      }
    } catch {
      // Fallback to Local Grounded RAG
    }
  }

  // ----------------------------------------------------
  // TIER 3: ENHANCED LOCAL GROUNDED RAG v3.0 SYNTHESIZER
  // ----------------------------------------------------
  const localResult = synthesizeLocalGroundedRAGAnswer(query, retrievedChunks, preloadedProject);
  return {
    ...localResult,
    latencyMs: Date.now() - startedAt
  };
}
