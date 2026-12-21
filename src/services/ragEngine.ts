import { RAG_KNOWLEDGE_CORPUS, RAGDocumentChunk } from '../data/ragKnowledgeCorpus';
import { Project, PORTFOLIO_DATA } from '../data/portfolioData';

export interface RAGAnswerResult {
  text: string;
  sourceLink?: { label: string; url: string };
  matchedProjectId?: string;
  suggestedFollowUps: string[];
  retrievedChunks: RAGDocumentChunk[];
  providerUsed: 'groq' | 'openrouter' | 'gemini' | 'local-rag';
  latencyMs?: number;
}

export interface SimpleChatTurn {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'and', 'or', 'for', 'to', 'of', 'in', 'with',
  'about', 'tell', 'me', 'what', 'how', 'why', 'parth', 'ahuja', 'your', 'you', 'his', 'are', 'does', 'did', 'work'
]);

/**
 * Tokenize and normalize query strings for semantic retrieval
 */
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

/**
 * Expand common abbreviations and domain synonyms so short queries match deeply
 */
function expandQueryConcepts(qLower: string): string[] {
  const extra: string[] = [];
  if (qLower.includes('opstrail') || qLower.includes('process mining') || qLower.includes('process intelligence') || qLower.includes('xes') || qLower.includes('duckdb') || qLower.includes('simpy')) {
    extra.push('opstrail', 'duckdb', 'pandera', 'langgraph', 'm01', 'quarantine');
  }
  if (qLower.includes('kivo') || qLower.includes('crag') || qLower.includes('bm25') || qLower.includes('rrf') || qLower.includes('rapidocr') || qLower.includes('pgvector')) {
    extra.push('kivo', 'crag', 'bm25', 'pgvector', 'rls', 'rapidocr');
  }
  if (qLower.includes('mba') || qLower.includes('pgdm') || qLower.includes('college') || qLower.includes('degree')) {
    extra.push('jagsom', 'education', 'business analytics', 'gtu');
  }
  if (qLower.includes('a/b') || qLower.includes('ab test') || qLower.includes('experiment') || qLower.includes('metrics') || qLower.includes('telemetry')) {
    extra.push('metrichawk', 'srm', 'cuped', 'msprt', 'attribution');
  }
  if (qLower.includes('cert') || qLower.includes('credential') || qLower.includes('coursera') || qLower.includes('ibm') || qLower.includes('microsoft')) {
    extra.push('certifications', 'certificates', 'power bi', 'rag', 'product management');
  }
  if (qLower.includes('contact') || qLower.includes('email') || qLower.includes('reach') || qLower.includes('resume') || qLower.includes('cv')) {
    extra.push('contact', 'resume', 'parth022002@gmail.com');
  }
  if (qLower.includes('intern') || qLower.includes('work history') || qLower.includes('job') || qLower.includes('company')) {
    extra.push('oasis infobyte', 'creart', 'internsavy', 'experience');
  }
  if (qLower.includes('all projects') || qLower.includes('list project') || qLower.includes('level 1') || qLower.includes('flagship')) {
    extra.push('catalog', 'portfolio', 'level 1', 'live demos');
  }
  return extra;
}

/**
 * Resolves which project (out of all 30) is currently in focus using explicit query mentions,
 * recent chat history (for multi-turn "how does it work?" / "what stack?" follow-ups), or preloadedProject.
 */
export function resolveActiveProject(
  query: string,
  chatHistory: SimpleChatTurn[] = [],
  preloadedProject?: Project | null
): Project | undefined {
  const qLower = query.toLowerCase();

  // 1. Direct mention in current query
  for (const p of PORTFOLIO_DATA.projects) {
    const titleLower = p.title.toLowerCase();
    const idLower = p.id.toLowerCase();
    const shortName = titleLower.split('.')[0].split('&')[0].trim();
    if (
      qLower.includes(titleLower) ||
      qLower.includes(idLower) ||
      (shortName.length >= 4 && qLower.includes(shortName))
    ) {
      return p;
    }
  }

  // 2. Ambiguous pronoun follow-up ("how does it work?", "its architecture", "security", "metrics", "stack")
  const isFollowUp =
    /\b(it|its|this|that|the project|the system|architecture|work|works|working|security|tests|testing|stack|metrics|impact|problem|demo|repo)\b/i.test(
      qLower
    );

  if (isFollowUp && chatHistory.length > 0) {
    for (let i = chatHistory.length - 1; i >= Math.max(0, chatHistory.length - 5); i--) {
      const turnText = chatHistory[i].content.toLowerCase();
      for (const p of PORTFOLIO_DATA.projects) {
        const titleLower = p.title.toLowerCase();
        const shortName = titleLower.split('.')[0].split('&')[0].trim();
        if (turnText.includes(titleLower) || (shortName.length >= 4 && turnText.includes(shortName))) {
          return p;
        }
      }
    }
  }

  // 3. Fallback to preloadedProject only if query asks project-level follow-up
  if (preloadedProject && isFollowUp) {
    return preloadedProject;
  }

  return undefined;
}

/**
 * High-precision hybrid BM25 + keyword + concept-boost semantic retrieval engine
 */
export function retrieveRelevantChunks(
  query: string,
  topK = 5,
  preloadedProject?: Project | null,
  chatHistory: SimpleChatTurn[] = []
): RAGDocumentChunk[] {
  const qLower = query.toLowerCase();
  const baseTokens = tokenize(query);
  const expandedTokens = expandQueryConcepts(qLower).flatMap((t) => tokenize(t));
  const queryTokens = Array.from(new Set([...baseTokens, ...expandedTokens]));
  const activeProj = resolveActiveProject(query, chatHistory, preloadedProject);

  const scored = RAG_KNOWLEDGE_CORPUS.map((chunk) => {
    let score = 0;

    if (activeProj && chunk.projectId === activeProj.id) {
      score += 80;
    } else if (preloadedProject && chunk.projectId === preloadedProject.id) {
      score += 45;
    }

    if (qLower.includes(chunk.title.toLowerCase())) {
      score += 55;
    }

    for (const kw of chunk.keywords) {
      const kwLower = kw.toLowerCase();
      if (kwLower.length >= 3 && qLower.includes(kwLower)) {
        score += 28;
      }
    }

    const titleKeywordTokens = new Set([
      ...tokenize(chunk.title),
      ...chunk.keywords.flatMap((k) => tokenize(k))
    ]);

    const contentLower = chunk.content.toLowerCase();
    for (const t of queryTokens) {
      if (titleKeywordTokens.has(t)) score += 10;
      if (contentLower.includes(t)) score += 3;
    }

    // Concept boosts
    if ((qLower.includes('opstrail') || qLower.includes('process intelligence') || qLower.includes('process mining') || qLower.includes('duckdb') || qLower.includes('pandera') || qLower.includes('defusedxml') || qLower.includes('xes') || qLower.includes('simpy') || qLower.includes('ping-pong')) && chunk.id === 'project-opstrail-ai') score += 65;
    if ((qLower.includes('kivo') || qLower.includes('crag') || qLower.includes('bm25') || qLower.includes('rrf') || qLower.includes('rapidocr') || qLower.includes('kivo_app')) && chunk.id === 'project-kivo') score += 65;
    if ((qLower.includes('metrichawk') || qLower.includes('srm') || qLower.includes('cuped') || qLower.includes('msprt')) && chunk.id === 'project-metrichawk') score += 60;
    if ((qLower.includes('procurax') || qLower.includes('supply chain') || qLower.includes('bom')) && chunk.id === 'project-procurax') score += 60;
    if ((qLower.includes('marketscope') || qLower.includes('valuation') || qLower.includes('dupont')) && chunk.id === 'project-marketscope') score += 60;
    if ((qLower.includes('proctor') || qLower.includes('vision') || qLower.includes('exam')) && chunk.id === 'project-proctorshield') score += 60;
    if ((qLower.includes('research') || qLower.includes('paper') || qLower.includes('pls-sem')) && chunk.id === 'research-paper-ai-advisory') score += 60;
    if ((qLower.includes('certificate') || qLower.includes('certification') || qLower.includes('power bi') || qLower.includes('pl-300')) && chunk.id === 'certifications-overview') score += 50;
    if ((qLower.includes('contact') || qLower.includes('email') || qLower.includes('resume')) && chunk.id === 'contact-resume-availability') score += 65;
    if ((qLower.includes('why') || qLower.includes('hire') || qLower.includes('introduce') || qLower.includes('yourself')) && chunk.id === 'why-hire-parth') score += 50;
    if ((qLower.includes('all project') || qLower.includes('list project') || qLower.includes('flagship')) && chunk.id === 'portfolio-catalog-summary') score += 55;

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const results = scored.filter((item) => item.score > 0).slice(0, topK);
  if (results.length === 0) {
    return [RAG_KNOWLEDGE_CORPUS[0], RAG_KNOWLEDGE_CORPUS[2], RAG_KNOWLEDGE_CORPUS[3]];
  }
  return results.map((item) => item.chunk);
}

/**
 * Generates contextual follow-up prompts tailored to the active topic
 */
export function buildContextualFollowUps(chunks: RAGDocumentChunk[], activeProject?: Project): string[] {
  if (activeProject) {
    return [
      `How does ${activeProject.title}'s architecture work end-to-end?`,
      `What measurable impact and metrics did ${activeProject.title} achieve?`,
      activeProject.id === 'opstrail-ai'
        ? 'How does OpsTrail AI handle upload security, RBAC & prompt injection?'
        : activeProject.id === 'kivo'
        ? 'How does KIVO enforce FORCE RLS, R2 privacy & CRAG citation checks?'
        : activeProject.id === 'metrichawk'
        ? 'How does MetricHawk secure data & prevent AI hallucinations?'
        : 'Tell me about OpsTrail AI vs MetricHawk'
    ];
  }

  const top = chunks[0];
  if (!top) {
    return [
      'Tell me about MetricHawk and experiment governance',
      'What are your top certifications?',
      'Why hire Parth Ahuja?'
    ];
  }

  if (top.category === 'research') {
    return [
      'How did Trust mediate AI adoption (VAF 80.5%)?',
      'Tell me about MarketScope.io valuation engine',
      'What statistical methods did you use at JAGSoM?'
    ];
  }
  if (top.category === 'certificate') {
    return [
      'Which IBM & Microsoft certificates are highest impact?',
      'How do these certifications map to your projects?',
      'Tell me about your OASIS Infobyte internship'
    ];
  }
  if (top.category === 'experience' || top.category === 'education') {
    return [
      'What dashboards did you build at OASIS Infobyte?',
      'Tell me about your PGDM coursework at JAGSoM',
      'Show me your Level 1 Flagship projects'
    ];
  }

  return [
    'How does MetricHawk prevent A/B false positives?',
    'Walk me through your 95 verified certifications',
    'How can I contact Parth or download his résumé?'
  ];
}

/**
 * Builds strict, grounded System Prompt injecting retrieved RAG context + formatting guardrails
 */
export function buildRAGSystemPrompt(retrievedChunks: RAGDocumentChunk[]): string {
  const contextString = retrievedChunks
    .map((chunk, idx) => `### DOCUMENT [${idx + 1}]: ${chunk.title}\n${chunk.content}`)
    .join('\n\n---\n\n');

  return `You are Parth Ahuja answering directly in the first person ("I", "my work", "my research", "my architecture") as a Full-Stack AI Engineer and Business Analytics Strategist based in Bengaluru, India.

YOUR MISSION:
Answer questions from recruiters, hiring managers, tech leads, and founders as Parth himself. Sound like an articulate, confident, thoughtful human engineer in a live technical interview.

SPEAKING & GROUNDING RULES:
1. ALWAYS speak in the first person ("I built...", "In my architecture...", "My research shows..."). NEVER refer to Parth in the third person.
2. Write in clean, natural conversational paragraphs (2–3 crisp paragraphs). Avoid robotic section headers or rigid bullet dumps.
3. Explain BOTH the engineering "how it works" AND the business "why it matters", citing verified facts only from the context below (32 systems, 95 unique credentials, OpsTrail AI's M01–M17 & 44+7+3 test suite, MetricHawk's 38 routes & 71 tests, KIVO's 67 handlers & 32 FORCE RLS tables, R² = 0.856, etc.).
4. If the user asks a follow-up referencing "it", "the architecture", or "security", stay anchored on the active project from conversation history.

VERIFIED PORTFOLIO KNOWLEDGE:
=======================================
${contextString}
=======================================`;
}

/**
 * Generates aspect-aware, human-sounding answers for ANY of Parth's 32 projects
 */
function buildProjectWorkingResponse(project: Project, query: string, retrievedChunks: RAGDocumentChunk[]): RAGAnswerResult {
  const qLower = query.toLowerCase();
  const followUps = buildContextualFollowUps(retrievedChunks, project);
  const metricsStr = project.keyMetrics.map((m) => `**${m.label}** at **${m.value}**`).join(', ');
  const sourceLink = project.liveUrl
    ? { label: `Open ${project.title} Live`, url: project.liveUrl }
    : project.githubUrl
    ? { label: `View ${project.title} Code`, url: project.githubUrl }
    : { label: 'View in Projects', url: '#projects' };

  const asksSecurityOrTests = /\b(secur|rls|hmac|pii|ssrf|auth|test|tests|testing|claim verifier|hallucinat|reliab)\b/i.test(qLower);
  const asksHowItWorks = /\b(how does|how did|work|works|working|architecture|pipeline|flow|design|built|implement|ml|algorithm|srm|cuped|msprt|langgraph|dupont|webrtc)\b/i.test(qLower);
  const asksMetricsOrImpact = /\b(metric|impact|result|roi|why|problem|outcome|accuracy|latency|performance)\b/i.test(qLower);

  // Tailored deep-dive for KIVO specific sub-questions
  if (project.id === 'kivo' && asksSecurityOrTests) {
    return {
      text: `In **KIVO Intelligence Platform**, I enforced zero-trust isolation right down to PostgreSQL and object storage while running on a \$0/month free-tier stack.\n\nAcross **33 database tables** on Neon PostgreSQL 18 (pgvector 0.8.7), **32 tenant-scoped tables** enforce ` + '`FORCE ROW LEVEL SECURITY`' + ` via a dedicated non-owner ` + '`NOBYPASSRLS`' + ` role (` + '`kivo_app`' + `). Private uploads sit in a locked Cloudflare R2 bucket verified to return HTTP ` + '`401`' + ` on public access, while scanned PDFs are processed locally via **RapidOCR 1.4.4**.\n\nInside the **LangGraph CRAG** copilot, retrieved text is fenced in ` + '`<untrusted_source_evidence>`' + ` boundaries, math runs exclusively through an AST-only evaluator, and a server-side citation verifier strips any unverified ` + '`[S1]`' + ` tags—backed by **9 ADRs**, **4 Alembic migrations**, **30 passing pytest tests**, and a clean secret scan across 140 files.`,
      sourceLink,
      matchedProjectId: project.id,
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // Tailored deep-dive for OpsTrail AI specific sub-questions
  if (project.id === 'opstrail-ai' && asksSecurityOrTests) {
    return {
      text: `In **OpsTrail AI**, I engineered defense-in-depth security, zero-cost AI controls, and full verification across the stack.\n\nEvery upload across 13+ formats lands in an isolated quarantine zone enforcing magic-byte sniffing, XML/XES XXE and DTD blocking (replacing AGPL pm4py with a pure-Python **defusedxml** IEEE 1849 XES parser), Excel macro guards, and CSV formula neutralization. Access and state integrity are guarded by **4-role workspace RBAC**, ` + '`If-Match`' + ` optimistic locking, HMAC-signed exports, and append-only audit logs.\n\nOn the AI side, the LangGraph Process Analyst runs local **Ollama (qwen3:4b)** at $0 cost over strictly allowlisted read-only tools and wraps log text in ` + '`<untrusted_event_data>`' + ` prompt-injection delimiters behind human-approval checkpoints. The system is verified by **4/4 analytics golden fixtures**, **44/44 backend pytest tests across 17 modules**, **7/7 Angular unit tests**, **3/3 Playwright E2E suites**, 57 OpenAPI 3.1 paths, and 5 Alembic migrations.`,
      sourceLink,
      matchedProjectId: project.id,
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // Tailored deep-dive for MetricHawk specific sub-questions
  if (project.id === 'metrichawk' && asksSecurityOrTests) {
    return {
      text: `To make **MetricHawk** trustworthy in production multi-tenant teams, I engineered security and reliability right into the core pipeline rather than bolting it on afterward.\n\nAt ingestion, I enforced **HMAC-hashed ingestion keys** paired with edge **PII quarantine** so sensitive fields never pollute warehouse tables, while keeping tenant boundaries isolated with **PostgreSQL Row-Level Security (RLS)**. For public website scanning in HawkAudit-Web, I added SSRF-safe URL validation alongside formula-injection-safe CSV exports.\n\nMost importantly, I built a fail-closed read-only **AI claim verifier** that cross-checks every numeric figure inside an executive summary against stored analysis results—eliminating numeric hallucinations completely. The entire platform is verified by **64 backend tests and 7 SDK tests**.`,
      sourceLink,
      matchedProjectId: project.id,
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // How It Works / Architecture focus for ANY project
  if (asksHowItWorks) {
    const stepHighlights = (project.highlights || []).slice(0, 3).join(' ');
    return {
      text: `Let me walk you through how **${project.title}** works under the hood. To solve a clear gap—${project.problemStatement.charAt(0).toLowerCase() + project.problemStatement.slice(1)}—I designed the end-to-end architecture around **${project.solutionArchitecture}**.\n\n${stepHighlights || project.technicalSummary} From a stack standpoint, it runs on **${project.techStack.join(', ')}**, keeping latency tight and outputs traceable.\n\nThe practical takeaway for teams is measurable: ${project.businessImpact} In benchmarks, it delivered ${metricsStr}.`,
      sourceLink,
      matchedProjectId: project.id,
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // Metrics & Business Impact focus
  if (asksMetricsOrImpact) {
    return {
      text: `When designing **${project.title}**, my primary focus was measurable reliability and business impact. ${project.problemStatement}\n\n${project.businessImpact} Technically, the system combines **${project.techStack.slice(0, 5).join(', ')}** to achieve ${metricsStr}.\n\nYou can explore the interactive case study modal directly from this chat or launch the live build to see those metrics in action.`,
      sourceLink,
      matchedProjectId: project.id,
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // Rich overview covering problem -> working -> stack -> impact
  return {
    text: `In **${project.title}** (*${project.tagline}*), I built a ${project.importanceLevel || 'production'} ${project.category} system to address a concrete challenge: ${project.problemStatement}\n\n${project.technicalSummary} Behind the scenes, the execution flow follows **${project.solutionArchitecture}** using **${project.techStack.slice(0, 6).join(', ')}**.\n\nIn practice, ${project.businessImpact} Key verified benchmarks include ${metricsStr}. Feel free to ask how any stage of it works or open the interactive case study right below!`,
    sourceLink,
    matchedProjectId: project.id,
    suggestedFollowUps: followUps,
    retrievedChunks,
    providerUsed: 'local-rag'
  };
}

/**
 * Intelligent Local Grounded RAG v3.5 Synthesizer
 * Handles multi-turn project follow-ups, catalog/stack queries, research, 95 certs, and interview Q&A
 */
export function synthesizeLocalGroundedRAGAnswer(
  query: string,
  retrievedChunks: RAGDocumentChunk[],
  preloadedProject?: Project | null,
  chatHistory: SimpleChatTurn[] = []
): RAGAnswerResult {
  const qLower = query.toLowerCase();
  const activeProj = resolveActiveProject(query, chatHistory, preloadedProject);
  const primary = retrievedChunks[0];

  // 1. Catalog / Filtered Stack / Flagship List Queries
  const asksCatalog =
    /\b(all projects|list projects|list of projects|how many projects|show me your projects|flagship|level 1|which projects|live demos)\b/i.test(
      qLower
    );
  if (asksCatalog && !activeProj) {
    const level1 = PORTFOLIO_DATA.projects.filter((p) => p.importanceLevel === 'Level 1');
    const liveCount = PORTFOLIO_DATA.projects.filter((p) => p.liveUrl).length;
    const names = level1.map((p) => `**${p.title}** (${p.category})`).join(', ');
    return {
      text: `I have architected **${PORTFOLIO_DATA.projects.length} verified engineering and analytics systems**, including **${liveCount} live deployed applications** and **30 open-source GitHub repositories**.\n\nAt the top tier, my **${level1.length} Level 1 Flagships** are ${names}. Across the broader portfolio, I have shipped specialized builds in Generative AI & Computer Vision (*KIVO Intelligence Platform*, *ProctorShield*, *FoodCue*, *RewindVerse*, *NeuroSync AI*), Full-Stack SaaS (*Madirae & Co*, *UNNATI*, *Velixo*, *TalentForge*, *MaskedMind*, *API HealthLab*, *NexSpace*), and Business Strategy.\n\nJust ask me *"How does OpsTrail AI work?"* or mention any project name and I can break down its exact architecture, tech stack, and verified scope!`,
      sourceLink: { label: 'Browse All 32 Projects', url: '#projects' },
      suggestedFollowUps: [
        'How does OpsTrail AI work?',
        'How does MetricHawk work?',
        'How does ProcuraX work?'
      ],
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 2. Tech-Filtered Project Lookup (e.g. "Which projects use FastAPI / PostgreSQL / Next.js?")
  const stackMatch = qLower.match(/\b(fastapi|postgresql|next\.js|angular|duckdb|pandera|simpy|langgraph|pgvector|redis|tensorflow|opencv|webrtc|python|react|pytorch|three\.js|flask|mediapipe|drizzle|prisma|socket\.io|livekit|workers)\b/i);
  if (stackMatch && (qLower.includes('project') || qLower.includes('built with') || qLower.includes('which'))) {
    const tech = stackMatch[1].toLowerCase();
    const matchingProjects = PORTFOLIO_DATA.projects.filter(
      (p) =>
        p.techStack.some((t) => t.toLowerCase().includes(tech)) ||
        p.solutionArchitecture.toLowerCase().includes(tech)
    );
    if (matchingProjects.length > 0) {
      const topOnes = matchingProjects.slice(0, 5).map((p) => `**${p.title}**`).join(', ');
      return {
        text: `I have used **${stackMatch[1].toUpperCase()}** extensively across **${matchingProjects.length}** of my verified builds—most notably ${topOnes}.\n\nFor example, in **${matchingProjects[0].title}**, ${matchingProjects[0].technicalSummary} Let me know which one you would like me to walk through in detail!`,
        matchedProjectId: matchingProjects[0].id,
        sourceLink: matchingProjects[0].liveUrl
          ? { label: `Open ${matchingProjects[0].title} Live`, url: matchingProjects[0].liveUrl }
          : { label: 'Explore Projects', url: '#projects' },
        suggestedFollowUps: buildContextualFollowUps(retrievedChunks, matchingProjects[0]),
        retrievedChunks,
        providerUsed: 'local-rag'
      };
    }
  }

  // 3. Direct or Multi-Turn Active Project Questions (covers ALL 30 projects!)
  if (activeProj) {
    return buildProjectWorkingResponse(activeProj, query, retrievedChunks);
  }

  // 4. Contact, Resume & Hiring Availability
  if (
    /\b(contact|email|reach|resume|cv|download|available|relocat|notice|location|based)\b/i.test(qLower) ||
    primary?.id === 'contact-resume-availability'
  ) {
    return {
      text: `You can reach me directly at **parth022002@gmail.com** or connect on LinkedIn and GitHub—all links are active right in the navigation bar and Contact section.\n\nI am currently based in **Bengaluru, India** while completing my PGDM in Business Analytics at JAGSoM (graduating May 2027), and I am open to full-time roles, high-impact internships, hybrid work, remote positions, and global relocation. You can also view or download my latest verified résumé directly via the link below.`,
      sourceLink: { label: 'Open Latest Résumé (PDF)', url: '/resume.pdf' },
      suggestedFollowUps: [
        'Why hire Parth Ahuja?',
        'Tell me about MetricHawk',
        'Walk me through your 95 certifications'
      ],
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 5. Certifications Overview or Specific Credential Queries
  if (
    primary?.category === 'certificate' ||
    /\b(certif|credential|power bi|pl-300|anthropic|mckinsey|ibm|coursera|hackerrank|pmi|oracle|amazon ads|deloitte|forage|cyber|forensic)\b/i.test(qLower)
  ) {
    const matchedHigh = PORTFOLIO_DATA.certificates
      .filter((c) => c.importance === 'High')
      .slice(0, 6)
      .map((c) => `**${c.title}** (${c.issuer})`)
      .join(', ');

    return {
      text: `I hold **${PORTFOLIO_DATA.certificates.length} unique verified credentials**—strictly deduplicated and ranked across **21 High-Impact**, **61 Core**, and **13 Foundation** tiers spanning AI & GenAI (22), Software Engineering (23), Data & BI Analytics (21), Product & Project Management (20), and Leadership & Extra-Curricular (9).\n\nMy flagship credentials include ${matchedHigh}, alongside **Deloitte Data Analytics & Cyber Job Simulations (Forage)**, **Anthropic AI Fluency: Framework & Foundations**, **Oracle Cloud Generative AI Professional**, **Accenture NAIO Advanced Category**, **McKinsey.org Forward**, and **HackerRank Software Engineer & SQL (Advanced)**.\n\nEvery credential in the Certifications section links directly to its corresponding ranked skills and production project proof!`,
      sourceLink: { label: 'Inspect 95 Certificates', url: '#certificates' },
      suggestedFollowUps: buildContextualFollowUps(retrievedChunks),
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 6. Empirical FinTech Research Paper
  if (
    /\b(research|paper|advisory|retail investor|pls-sem|utaut|tam|mediation|trust)\b/i.test(qLower) ||
    primary?.id === 'research-paper-ai-advisory'
  ) {
    return {
      text: `I am the primary and corresponding author of an empirical FinTech research study examining why Indian retail investors choose to adopt or resist AI-powered advisory platforms.\n\nSurveying **211 retail investors** and modeling active users via **PLS-SEM** (5,000 bootstrap resamples) combining TAM, UTAUT2, Trust Theory, and Risk Perception, we discovered that **Social Influence** (β = 0.489, p < 0.001) is the strongest driver of adoption while **Trust in AI** serves as an **80.5% full mediator** between perceived usefulness and behavioral intention.\n\nThe structural model explains **85.6% of adoption variance (R² = 0.856)** with strong psychometric fit (SRMR = 0.048, Cronbach's α ≥ 0.901). You can read or download the full PDF directly in the Research section.`,
      sourceLink: {
        label: 'Download Research Paper PDF',
        url: '/Research Paper/Understanding AI Advisory Adoption Among Indian Retail Investors.pdf'
      },
      suggestedFollowUps: buildContextualFollowUps(retrievedChunks),
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 7. Experience, Internships & Education
  if (
    /\b(oasis|creart|internsavy|intern|experience|work|jagsom|education|degree|college|gtu|marwadi)\b/i.test(qLower) ||
    primary?.category === 'experience' ||
    primary?.category === 'education'
  ) {
    return {
      text: `My background pairs formal engineering rigor—a **B.E. in Computer Science** graduated with Distinction—with quantitative management training through my **PGDM in Business Analytics** at **JAGSoM, Bengaluru** (2025–2027).\n\nMost recently, as a **Data Analytics Intern at OASIS Infobyte** (Feb–Mar 2026), I cleaned and modeled 5+ datasets exceeding 10,000 records using Python, SQL, and Excel, designing executive Tableau KPI dashboards and workflow optimization proposals. Before that, I built WebRTC communication modules and tuned SQL queries at **CreArt Solutions**, and shipped Java Android features in Agile sprints at **INTERNSAVY**.`,
      sourceLink: { label: 'Explore Career Timeline', url: '#journey' },
      suggestedFollowUps: buildContextualFollowUps(retrievedChunks),
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 8. Skills & Technical Stack
  if (/\b(skill|tech stack|technologies|tools|ranked|competenc)\b/i.test(qLower) || primary?.id === 'skills-technical-inventory') {
    return {
      text: `My **100 ranked competencies** integrate three core disciplines: **Full-Stack Software Engineering**, **AI & Causal Machine Learning**, and **Business Analytics & Product Strategy**.\n\nOn the engineering side, I build with Next.js 15, React 19, TypeScript, Tailwind CSS, Python, FastAPI (ASGI), Node.js, PostgreSQL (Neon & RLS), Prisma, and WebRTC. Across AI and data science, I work with LangGraph, LangChain, RAG & FAISS, MCP, PyTorch, OpenCV, Power BI (DAX/ETL), Tableau, SQL, causal inference (SRM++, CUPED/CUPAC, mSPRT), and PLS-SEM econometrics.\n\nInstead of subjective skill bars, you can click any of the 100 skills or 95 certifications on this site to inspect exact project codebases and proof.`,
      sourceLink: { label: 'Explore 100 Ranked Skills', url: '#evidence' },
      suggestedFollowUps: buildContextualFollowUps(retrievedChunks),
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 9. Why Hire Parth / Introduce Yourself / Behavioral Overview
  if (
    /\b(why hire|hire|who are you|about|yourself|introduce|strength|background)\b/i.test(qLower) ||
    primary?.id === 'why-hire-parth' ||
    primary?.id === 'parth-bio-overview'
  ) {
    return {
      text: `I bridge two worlds that rarely overlap cleanly: **hands-on AI & full-stack engineering** and **quantitative business analytics**—pairing my B.E. in Computer Science with a PGDM in Business Analytics from **JAGSoM, Bengaluru**.\n\nAcross **32 verified software systems** (including OpsTrail AI, MetricHawk, ProcuraX, MarketScope.io, KIVO Intelligence Platform, and ProctorShield), I write production Angular 21, Next.js 15, TypeScript, Python, FastAPI, DuckDB, LangGraph, and PostgreSQL code while modeling A/B test validity, process mining KPIs, LTV cohorts, and unit economics.\n\nBacked by **95 unique industry credentials** (IBM, Microsoft Power BI PL-300, Deloitte, Google, Anthropic, PMI, Oracle, HackerRank, McKinsey) and a published empirical FinTech paper (R² = 0.856), I step onto teams ready to build reliable, business-aligned products from day one.`,
      sourceLink: { label: 'Connect on LinkedIn', url: 'https://www.linkedin.com/in/parth--ahuja/' },
      suggestedFollowUps: buildContextualFollowUps(retrievedChunks),
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 10. Clean First-Person Fallback Synthesis from Top Matched Chunk
  const projChunkId = primary?.projectId;
  const fallbackProj = projChunkId ? PORTFOLIO_DATA.projects.find((p) => p.id === projChunkId) : undefined;
  if (fallbackProj) {
    return buildProjectWorkingResponse(fallbackProj, query, retrievedChunks);
  }

  const cleanLines = (primary?.content || '')
    .split('\n')
    .filter((l) => l.length > 24 && !l.includes('http') && !l.includes('Email:'))
    .slice(0, 3)
    .map((line) =>
      line
        .replace(/^[-*•]\s*/, '')
        .replace(/Parth Ahuja\b/g, 'I')
        .replace(/Parth\b/g, 'I')
        .replace(/\bHe\b/g, 'I')
        .replace(/\bhe\b/g, 'I')
    )
    .join(' ');

  return {
    text: `Regarding **${(primary?.title || 'my portfolio').split('—')[0].trim()}**, I focused on combining solid software architecture with measurable business outcomes.\n\n${cleanLines}\n\nFeel free to ask about how any specific project works, my 95 certifications, or my research findings!`,
    sourceLink: primary?.sourceUrl ? { label: primary.sourceLabel || 'View Verified Reference', url: primary.sourceUrl } : undefined,
    suggestedFollowUps: buildContextualFollowUps(retrievedChunks),
    retrievedChunks,
    providerUsed: 'local-rag'
  };
}
