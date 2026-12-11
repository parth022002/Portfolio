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
    const { query, chatHistory = [], systemPrompt } = body;

    if (!query || typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Missing query parameter' });
    }

    const cleanHistory = Array.isArray(chatHistory)
      ? chatHistory
          .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
          .slice(-6)
      : [];

    const sysMessage =
      typeof systemPrompt === 'string' && systemPrompt.trim()
        ? systemPrompt
        : 'You are Parth Ahuja answering concisely in the first person ("I", "my work") as a Full-Stack AI Engineer and Business Analytics Strategist.';

    const groqKey = (process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '').trim();
    const openRouterKey = (process.env.OPENROUTER_API_KEY || process.env.VITE_OPENROUTER_API_KEY || '').trim();
    const geminiKey = (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '').trim();

    // 1. Groq Multi-Model Failover (Ultra-low latency)
    if (groqKey) {
      const groqModels = ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b', 'llama-3.1-8b-instant'];
      for (const model of groqModels) {
        try {
          const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${groqKey}`,
            },
            body: JSON.stringify({
              model,
              messages: [{ role: 'system', content: sysMessage }, ...cleanHistory, { role: 'user', content: query }],
              temperature: 0.25,
              max_tokens: 750,
            }),
          });
          if (r.ok) {
            const data = await r.json();
            const text = data.choices?.[0]?.message?.content;
            if (text) {
              return res.status(200).json({
                text,
                providerUsed: 'groq',
                model,
                latencyMs: Date.now() - startedAt,
              });
            }
          }
        } catch {
          // Try next model
        }
      }
    }

    // 2. OpenRouter Inference
    if (openRouterKey) {
      try {
        const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openRouterKey}`,
          },
          body: JSON.stringify({
            model: 'meta-llama/llama-3.3-70b-instruct',
            messages: [{ role: 'system', content: sysMessage }, ...cleanHistory, { role: 'user', content: query }],
            temperature: 0.25,
            max_tokens: 750,
          }),
        });
        if (r.ok) {
          const data = await r.json();
          const text = data.choices?.[0]?.message?.content;
          if (text) {
            return res.status(200).json({
              text,
              providerUsed: 'openrouter',
              model: 'llama-3.3-70b-instruct',
              latencyMs: Date.now() - startedAt,
            });
          }
        }
      } catch {
        // Continue to Gemini
      }
    }

    // 3. Google Gemini Inference
    if (geminiKey) {
      const geminiModels = ['gemini-2.0-flash', 'gemini-1.5-flash'];
      for (const model of geminiModels) {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`;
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
                      text: `${sysMessage}\n\n${historyText ? `RECENT CONVERSATION:\n${historyText}\n\n` : ''}USER QUESTION: ${query}`,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.25,
                maxOutputTokens: 750,
              },
            }),
          });
          if (r.ok) {
            const data = await r.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              return res.status(200).json({
                text,
                providerUsed: 'gemini',
                model,
                latencyMs: Date.now() - startedAt,
              });
            }
          }
        } catch {
          // Try next Gemini model
        }
      }
    }

    // No external provider key configured on server -> signal client to use Grounded RAG v3.0
    return res.status(200).json({
      configured: false,
      providerUsed: 'local-rag',
      latencyMs: Date.now() - startedAt,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Backend inference error',
      detail: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
