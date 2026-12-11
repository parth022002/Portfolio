export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');

  const providers = {
    groq: Boolean((process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '').trim()),
    openrouter: Boolean((process.env.OPENROUTER_API_KEY || process.env.VITE_OPENROUTER_API_KEY || '').trim()),
    gemini: Boolean((process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '').trim()),
    localGroundedRag: true,
  };

  return res.status(200).json({
    status: 'healthy',
    service: 'Parth Neural Copilot Backend v3.0',
    timestamp: new Date().toISOString(),
    knowledgeIndex: {
      projects: 30,
      certificates: 93,
      rankedSkills: 100,
      researchPapers: 1,
    },
    providers,
  });
}
