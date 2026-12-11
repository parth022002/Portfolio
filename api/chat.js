import {
  classifyIntent,
  getServerProviders,
  enforceHumanFirstPerson,
  PORTFOLIO_SUMMARY,
} from './_lib/ragCore.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const startedAt = Date.now();

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { query, chatHistory = [], systemPrompt, preloadedProject } = body;

    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Missing query parameter' });
    }

    const intent = classifyIntent(query);
    const cleanHistory = Array.isArray(chatHistory)
      ? chatHistory
          .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
          .slice(-6)
      : [];

    const sysMessage =
      typeof systemPrompt === 'string' && systemPrompt.trim()
        ? systemPrompt
        : `You are Parth Ahuja answering directly in the first person ("I", "my work", "my architecture") as a ${PORTFOLIO_SUMMARY.role} based in ${PORTFOLIO_SUMMARY.location}. Answer concisely in warm, executive human paragraphs grounded across 30 verified systems, 93 certifications, 100 ranked skills, and 1 empirical FinTech research paper.`;

    const projectHint = preloadedProject?.title
      ? `\nACTIVE PROJECT FOCUS: ${preloadedProject.title} — ${preloadedProject.tagline || ''}`
      : '';

    const keys = getServerProviders();

    // 1. Groq Multi-Model Failover (Sub-second inference)
    if (keys.groq) {
      const groqModels = ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b', 'llama-3.1-8b-instant'];
      for (const model of groqModels) {
        try {
          const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${keys.groq}`,
            },
            body: JSON.stringify({
              model,
              messages: [
                { role: 'system', content: `${sysMessage}${projectHint}` },
                ...cleanHistory,
                { role: 'user', content: query },
              ],
              temperature: 0.28,
              max_tokens: 780,
            }),
          });
          if (r.ok) {
            const data = await r.json();
            const rawText = data.choices?.[0]?.message?.content;
            if (rawText) {
              return res.status(200).json({
                text: enforceHumanFirstPerson(rawText),
                providerUsed: 'groq',
                model,
                intent,
                latencyMs: Date.now() - startedAt,
              });
            }
          }
        } catch {
          // Continue to next Groq model
        }
      }
    }

    // 2. OpenRouter Multi-Model Inference
    if (keys.openrouter) {
      try {
        const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${keys.openrouter}`,
          },
          body: JSON.stringify({
            model: 'meta-llama/llama-3.3-70b-instruct',
            messages: [
              { role: 'system', content: `${sysMessage}${projectHint}` },
              ...cleanHistory,
              { role: 'user', content: query },
            ],
            temperature: 0.28,
            max_tokens: 780,
          }),
        });
        if (r.ok) {
          const data = await r.json();
          const rawText = data.choices?.[0]?.message?.content;
          if (rawText) {
            return res.status(200).json({
              text: enforceHumanFirstPerson(rawText),
              providerUsed: 'openrouter',
              model: 'llama-3.3-70b-instruct',
              intent,
              latencyMs: Date.now() - startedAt,
            });
          }
        }
      } catch {
        // Continue to Gemini
      }
    }

    // 3. Google Gemini Inference
    if (keys.gemini) {
      const geminiModels = ['gemini-2.0-flash', 'gemini-1.5-flash'];
      for (const model of geminiModels) {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${keys.gemini}`;
          const historyText = cleanHistory
            .map((m) => `${m.role === 'user' ? 'User' : 'Parth'}: ${m.content}`)
            .join('\n');

          const r = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `${sysMessage}${projectHint}\n\n${historyText ? `RECENT CONVERSATION:\n${historyText}\n\n` : ''}USER QUESTION: ${query}`,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.28,
                maxOutputTokens: 780,
              },
            }),
          });
          if (r.ok) {
            const data = await r.json();
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (rawText) {
              return res.status(200).json({
                text: enforceHumanFirstPerson(rawText),
                providerUsed: 'gemini',
                model,
                intent,
                latencyMs: Date.now() - startedAt,
              });
            }
          }
        } catch {
          // Continue to next Gemini model
        }
      }
    }

    // Return clean signal with classified intent so client invokes Grounded RAG v3.5 Engine
    return res.status(200).json({
      configured: false,
      providerUsed: 'local-rag',
      intent,
      latencyMs: Date.now() - startedAt,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Backend inference error',
      detail: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
