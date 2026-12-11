import { PORTFOLIO_SUMMARY, getServerProviders } from './_lib/ragCore.js';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');

  const keys = getServerProviders();

  return res.status(200).json({
    status: 'healthy',
    service: 'Parth Neural Copilot Backend v3.5',
    timestamp: new Date().toISOString(),
    endpoints: ['/api/health', '/api/chat', '/api/jd-match'],
    knowledgeIndex: PORTFOLIO_SUMMARY.counts,
    providers: {
      groq: Boolean(keys.groq),
      openrouter: Boolean(keys.openrouter),
      gemini: Boolean(keys.gemini),
      serverRagFallback: true,
    },
  });
}
