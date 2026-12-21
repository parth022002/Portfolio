/**
 * Shared Portfolio Knowledge & Backend Orchestration Helpers
 * Used by Vercel Serverless Functions (/api/chat, /api/jd-match, /api/health)
 * and Vite local dev API middleware.
 */

export const PORTFOLIO_SUMMARY = {
  owner: 'Parth Ahuja',
  role: 'Full-Stack AI Engineer & Business Analytics Strategist',
  location: 'Bengaluru, India · Open to Global Remote & Relocation',
  email: 'parth022002@gmail.com',
  github: 'https://github.com/parth022002',
  linkedin: 'https://www.linkedin.com/in/parth--ahuja/',
  counts: {
    projects: 32,
    liveDemos: 24,
    githubRepos: 30,
    certificates: 95,
    highImpactCertificates: 21,
    rankedSkills: 100,
    researchPapers: 1,
  },
};

/**
 * Classifies incoming recruiter / user queries into domain intents
 */
export function classifyIntent(query = '') {
  const q = query.toLowerCase();
  if (q.includes('opstrail') || q.includes('process intelligence') || q.includes('process mining') || q.includes('xes') || q.includes('duckdb') || q.includes('simpy') || q.includes('ping-pong') || q.includes('m01')) {
    return 'flagship_opstrail';
  }
  if (q.includes('metrichawk') || q.includes('srm') || q.includes('cuped') || q.includes('msprt') || q.includes('claim verifier') || q.includes('product intelligence')) {
    return 'flagship_metrichawk';
  }
  if (q.includes('procurax') || q.includes('supply chain') || q.includes('procurement') || q.includes('bom')) {
    return 'flagship_procurax';
  }
  if (q.includes('marketscope') || q.includes('dupont') || q.includes('valuation') || q.includes('investment')) {
    return 'flagship_marketscope';
  }
  if (q.includes('kivo') || q.includes('crag') || q.includes('bm25') || q.includes('rrf') || q.includes('rapidocr') || q.includes('kivo_app') || q.includes('nobybassrls')) {
    return 'project_kivo';
  }
  if (q.includes('proctor') || q.includes('invigilation') || q.includes('computer vision')) {
    return 'flagship_proctorshield';
  }
  if (q.includes('research') || q.includes('paper') || q.includes('pls-sem') || q.includes('utaut') || q.includes('retail investor')) {
    return 'research_paper';
  }
  if (q.includes('certif') || q.includes('credential') || q.includes('power bi') || q.includes('pl-300') || q.includes('anthropic') || q.includes('mckinsey') || q.includes('deloitte') || q.includes('forage')) {
    return 'certifications';
  }
  if (q.includes('intern') || q.includes('oasis') || q.includes('creart') || q.includes('internsavy') || q.includes('experience') || q.includes('education') || q.includes('jagsom')) {
    return 'experience_education';
  }
  if (q.includes('why hire') || q.includes('hire') || q.includes('about you') || q.includes('who are you') || q.includes('resume') || q.includes('contact')) {
    return 'hiring_profile';
  }
  if (q.includes('skill') || q.includes('tech stack') || q.includes('stack') || q.includes('languages')) {
    return 'skills_stack';
  }
  return 'project_or_general';
}

/**
 * Resolves active LLM credentials from server-side environment
 */
export function getServerProviders() {
  return {
    groq: (process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '').trim(),
    openrouter: (process.env.OPENROUTER_API_KEY || process.env.VITE_OPENROUTER_API_KEY || '').trim(),
    gemini: (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '').trim(),
  };
}

/**
 * Ensures responses remain first-person, crisp, and clean
 */
export function enforceHumanFirstPerson(text = '') {
  return String(text)
    .replace(/\bParth Ahuja is\b/g, 'I am')
    .replace(/\bParth Ahuja has\b/g, 'I have')
    .replace(/\bParth Ahuja built\b/g, 'I built')
    .replace(/\bParth is\b/g, 'I am')
    .replace(/\bParth has\b/g, 'I have')
    .replace(/\bParth built\b/g, 'I built')
    .trim();
}
