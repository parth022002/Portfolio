import { getServerProviders, enforceHumanFirstPerson } from './_lib/ragCore.js';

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
    const { jobDescription, matchedSkills = [], topProjects = [], topCerts = [] } = body;

    if (!jobDescription || typeof jobDescription !== 'string' || !jobDescription.trim()) {
      return res.status(400).json({ error: 'Missing jobDescription parameter' });
    }

    const keys = getServerProviders();
    const prompt = `You are Parth Ahuja speaking concisely in the first person ("I", "my background") to a recruiter evaluating your fit for this Job Description.

JOB DESCRIPTION EXCERPT:
${jobDescription.slice(0, 2000)}

VERIFIED MATCHED SKILLS: ${matchedSkills.join(', ') || 'Business Analytics, Python, SQL, AI Systems'}
TOP MATCHING PROJECTS: ${topProjects.map((p) => p.title).join(' | ')}
TOP MATCHING CERTIFICATIONS: ${topCerts.map((c) => `${c.title} (${c.issuer})`).join(' | ')}

Write a crisp 2-sentence executive pitch explaining why I am a strong fit, citing ONLY the matched projects and skills above in natural human prose.`;

    if (keys.groq) {
      try {
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${keys.groq}`,
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.25,
            max_tokens: 220,
          }),
        });
        if (r.ok) {
          const data = await r.json();
          const summary = data.choices?.[0]?.message?.content;
          if (summary) {
            return res.status(200).json({
              executiveSummary: enforceHumanFirstPerson(summary),
              providerUsed: 'groq',
              latencyMs: Date.now() - startedAt,
            });
          }
        }
      } catch {
        // Fallback below
      }
    }

    // Deterministic grounded summary when external LLM key is not set
    const projNames = topProjects.slice(0, 2).map((p) => p.title.split('—')[0].trim()).join(' and ');
    const skillSample = matchedSkills.slice(0, 4).join(', ');
    const deterministicSummary = `With my dual B.E. in Computer Science and PGDM in Business Analytics from JAGSoM, I align directly with your requirements in ${skillSample || 'analytics and AI systems'}. My hands-on builds like ${projNames || 'MetricHawk and ProcuraX'} alongside ${topCerts[0]?.title || '93 verified credentials'} demonstrate ready-on-day-one execution.`;

    return res.status(200).json({
      executiveSummary: deterministicSummary,
      providerUsed: 'backend-rag',
      latencyMs: Date.now() - startedAt,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'JD analysis failed',
      detail: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
