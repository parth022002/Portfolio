import { RAG_KNOWLEDGE_CORPUS, RAGDocumentChunk } from '../data/ragKnowledgeCorpus';
import { Project, PORTFOLIO_DATA } from '../data/portfolioData';

export interface RAGAnswerResult {
  text: string;
  sourceLink?: { label: string; url: string };
  suggestedFollowUps: string[];
  retrievedChunks: RAGDocumentChunk[];
  providerUsed: 'groq' | 'openrouter' | 'gemini' | 'local-rag';
  latencyMs?: number;
}

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'and', 'or', 'for', 'to', 'of', 'in', 'with',
  'about', 'tell', 'me', 'what', 'how', 'why', 'parth', 'ahuja', 'your', 'you', 'his', 'are'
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
 * Expand common abbreviations and domain synonyms so short queries still match deeply
 */
function expandQueryConcepts(qLower: string): string[] {
  const extra: string[] = [];
  if (qLower.includes('mba') || qLower.includes('pgdm') || qLower.includes('college') || qLower.includes('degree')) {
    extra.push('jagsom', 'education', 'business analytics', 'gtu');
  }
  if (qLower.includes('a/b') || qLower.includes('ab test') || qLower.includes('experiment') || qLower.includes('metrics')) {
    extra.push('metrichawk', 'srm', 'cuped', 'msprt', 'attribution');
  }
  if (qLower.includes('cert') || qLower.includes('credential') || qLower.includes('coursera') || qLower.includes('ibm') || qLower.includes('microsoft')) {
    extra.push('certifications', 'certificates', 'power bi', 'rag', 'product management');
  }
  if (qLower.includes('contact') || qLower.includes('email') || qLower.includes('reach') || qLower.includes('resume') || qLower.includes('cv')) {
    extra.push('parth ahuja', 'hire', 'why hire');
  }
  if (qLower.includes('intern') || qLower.includes('work') || qLower.includes('job') || qLower.includes('company')) {
    extra.push('oasis infobyte', 'creart', 'internsavy', 'experience');
  }
  return extra;
}

/**
 * High-precision hybrid BM25 + keyword + concept-boost semantic retrieval engine
 * Matches user queries across all 30 projects, 93 certificates, 100 skills, journey, and research
 */
export function retrieveRelevantChunks(
  query: string,
  topK = 5,
  preloadedProject?: Project | null
): RAGDocumentChunk[] {
  const qLower = query.toLowerCase();
  const baseTokens = tokenize(query);
  const expandedTokens = expandQueryConcepts(qLower).flatMap((t) => tokenize(t));
  const queryTokens = Array.from(new Set([...baseTokens, ...expandedTokens]));

  const scored = RAG_KNOWLEDGE_CORPUS.map((chunk) => {
    let score = 0;

    // 0. Preloaded Project Context Affinity
    if (preloadedProject && chunk.projectId === preloadedProject.id) {
      score += 75;
    }

    // 1. Exact title & keyword phrase matching
    if (qLower.includes(chunk.title.toLowerCase())) {
      score += 55;
    }

    for (const kw of chunk.keywords) {
      const kwLower = kw.toLowerCase();
      if (kwLower.length >= 3 && qLower.includes(kwLower)) {
        score += 28;
      }
    }

    // 2. Token overlap across title, keywords, and body
    const titleKeywordTokens = new Set([
      ...tokenize(chunk.title),
      ...chunk.keywords.flatMap((k) => tokenize(k))
    ]);

    const contentLower = chunk.content.toLowerCase();
    for (const t of queryTokens) {
      if (titleKeywordTokens.has(t)) {
        score += 10;
      }
      if (contentLower.includes(t)) {
        score += 3;
      }
    }

    // 3. Domain Concept Boosting for core entities
    if (
      (qLower.includes('metrichawk') || qLower.includes('product intelligence') || qLower.includes('srm') || qLower.includes('cuped') || qLower.includes('cupac') || qLower.includes('msprt') || qLower.includes('attribution') || qLower.includes('claim verifier') || qLower.includes('ltv') || qLower.includes('telemetry')) &&
      chunk.id === 'project-metrichawk'
    ) {
      score += 60;
    }
    if (
      (qLower.includes('procurax') || qLower.includes('supply chain') || qLower.includes('bom')) &&
      chunk.id === 'project-procurax'
    ) {
      score += 60;
    }
    if (
      (qLower.includes('marketscope') || qLower.includes('investment') || qLower.includes('valuation') || qLower.includes('dupont')) &&
      chunk.id === 'project-marketscope'
    ) {
      score += 60;
    }
    if (
      (qLower.includes('proctorshield') || qLower.includes('vision') || qLower.includes('proctor') || qLower.includes('exam')) &&
      chunk.id === 'project-proctorshield'
    ) {
      score += 60;
    }
    if (
      (qLower.includes('research') || qLower.includes('paper') || qLower.includes('adoption') || qLower.includes('utaut') || qLower.includes('pls-sem')) &&
      chunk.id === 'research-paper-ai-advisory'
    ) {
      score += 60;
    }
    if (
      (qLower.includes('canteen') || qLower.includes('wastage') || qLower.includes('food waste')) &&
      chunk.id === 'capstone-canteen-wastage'
    ) {
      score += 55;
    }
    if (
      (qLower.includes('metro') || qLower.includes('crowd') || qLower.includes('queue') || qLower.includes('yellow line')) &&
      chunk.id === 'capstone-metro-queue'
    ) {
      score += 55;
    }
    if (
      (qLower.includes('oasis') || qLower.includes('infobyte')) &&
      chunk.id === 'internship-oasis-infobyte'
    ) {
      score += 55;
    }
    if (
      (qLower.includes('certificate') || qLower.includes('certification') || qLower.includes('credential') || qLower.includes('pl-300') || qLower.includes('anthropic') || qLower.includes('mckinsey')) &&
      chunk.id === 'certifications-overview'
    ) {
      score += 45;
    }
    if (
      (qLower.includes('why') || qLower.includes('hire') || qLower.includes('role') || qLower.includes('interview')) &&
      chunk.id === 'why-hire-parth'
    ) {
      score += 45;
    }
    if (
      (qLower.includes('skill') || qLower.includes('tech stack') || qLower.includes('technologies')) &&
      chunk.id === 'skills-technical-inventory'
    ) {
      score += 45;
    }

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
 * Generates contextual follow-up prompts tailored to the retrieved topic
 */
export function buildContextualFollowUps(chunks: RAGDocumentChunk[]): string[] {
  const top = chunks[0];
  if (!top) {
    return [
      'Tell me about MetricHawk and experiment governance',
      'What are your top certifications?',
      'Why hire Parth Ahuja?'
    ];
  }

  if (top.id === 'project-metrichawk') {
    return [
      'How does MetricHawk prevent A/B false positives?',
      'Tell me about ProcuraX multi-agent supply chain AI',
      'What Power BI & analytics certifications do you hold?'
    ];
  }
  if (top.category === 'project') {
    return [
      'What problem & architecture power MetricHawk?',
      'How does this integrate with your tech stack?',
      'Explain your FinTech empirical research paper'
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
      'Which production AI systems have you deployed?'
    ];
  }

  return [
    'Tell me about MetricHawk & ProcuraX',
    'Walk me through your 93 verified certifications',
    'Why hire Parth Ahuja for an AI / Analytics role?'
  ];
}

/**
 * Builds the strict, grounded System Prompt injecting retrieved RAG context
 */
export function buildRAGSystemPrompt(retrievedChunks: RAGDocumentChunk[]): string {
  const contextString = retrievedChunks
    .map((chunk, idx) => `### DOCUMENT [${idx + 1}]: ${chunk.title}\n${chunk.content}`)
    .join('\n\n---\n\n');

  return `You are Parth Ahuja answering directly in the first person ("I", "my work", "my research", "my architecture") as an elite Full-Stack AI Engineer and Business Analytics Strategist based in Bengaluru, India.

YOUR MISSION:
Answer questions from recruiters, hiring managers, tech leads, and founders as Parth himself. Your answers must feel like a thoughtful, articulate, high-caliber human engineer speaking naturally and confidently in an interview or technical conversation.

SPEAKING STYLE & HUMAN COMMUNICATION RULES:
1. ALWAYS speak in the first person ("I built...", "In my research paper...", "My architecture uses..."). NEVER talk about Parth in the third person or say "Based on Parth's records".
2. Write in smooth, continuous, concise human paragraphs (around 2-3 paragraphs max). Avoid robotic bullet headers like "• System Overview:" or "• Verified Architecture:". Weave stack details, problem statements, and verified metrics into natural conversational sentences.
3. Be data-dense and technically precise: quote verified numbers only from the documents below (e.g. 30 systems, 93 unique credentials, R² = 0.856, 38 Next.js routes, 71 tests, 99.4% recall, sub-140ms latency).
4. Keep the tone executive, confident, approachable, and crystal clear.
5. Base all facts strictly on the verified documents below. If something is outside the portfolio, steer cleanly back to relevant projects, research, or credentials.

VERIFIED PORTFOLIO KNOWLEDGE (ALL 30 SYSTEMS, 93 CREDENTIALS & RESEARCH):
=======================================
${contextString}
=======================================`;
}

/**
 * Intelligent Local Grounded RAG Synthesizer v3.0
 * Provides instant, rich first-person answers grounded across all 30 projects, 93 certs, skills, and experience
 */
export function synthesizeLocalGroundedRAGAnswer(
  query: string,
  retrievedChunks: RAGDocumentChunk[],
  preloadedProject?: Project | null
): RAGAnswerResult {
  const primary = retrievedChunks[0];
  const qLower = query.toLowerCase();
  const followUps = buildContextualFollowUps(retrievedChunks);

  // 0. MetricHawk
  if (qLower.includes('metrichawk') || qLower.includes('product intelligence') || qLower.includes('srm') || qLower.includes('cuped') || qLower.includes('msprt') || primary.id === 'project-metrichawk') {
    return {
      text: `In **MetricHawk**, I built and deployed an end-to-end product analytics and experiment-governance platform using **Next.js 15** (38 routes), **FastAPI**, and **PostgreSQL** so teams can validate telemetry quality before KPIs, A/B test results, and AI briefs reach decision-makers.\n\nI designed a **5-stage dependency pipeline** (Data Quality → ML Cohorts → Causal Experimentation → Attribution → AI Synthesis) that suppresses unsafe variance reduction and blocks false winner claims when upstream schema drift (PSI / Jensen-Shannon divergence) or instrumentation faults happen. It integrates stratified SRM detection (Bonferroni-Holm chi-square), SMD covariate balance, ITT vs. CACE analysis, CUPED/CUPAC variance reduction, always-valid mSPRT sequential testing, Fader-Hardie sBG LTV forecasting, L2 logistic activation drivers, and Markov-Shapley multi-touch attribution.\n\nTo prevent AI hallucinations, I built a fail-closed read-only claim verifier that reconciles every numeric figure against stored analysis runs, backed by PostgreSQL Row-Level Security, HMAC-hashed ingestion keys, PII quarantine, and **71 automated backend and SDK tests**.`,
      sourceLink: { label: 'Explore MetricHawk Live App', url: 'https://metrichawk.vercel.app/' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 1. ProcuraX
  if (qLower.includes('procurax') || primary.id === 'project-procurax') {
    return {
      text: `In **ProcuraX**, I engineered an autonomous multi-agent procurement platform designed to tackle complex multi-tier supply chain disruptions before factory lines shut down.\n\nTraditional enterprise ERPs are purely passive record-keepers that only trigger alerts after inventory is already depleted. I architected ProcuraX using **LangGraph multi-agent state graphs**, **FastAPI**, and **Neon PostgreSQL**. The system continuously ingests live global trade and market feeds, predicts Bill-of-Materials exposure runways, and evaluates supplier switching costs against downtime penalties—optimizing mitigation plans in under **1.4 seconds** with **99.4% signal accuracy**.\n\nEvery decision packet is cryptographically recorded for complete human-in-the-loop auditability. Feel free to explore the live application or ask me about the agent state machine architecture!`,
      sourceLink: { label: 'Explore ProcuraX Live App', url: 'https://procurax-five.vercel.app/' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 2. MarketScope.io
  if (qLower.includes('marketscope') || qLower.includes('valuation') || qLower.includes('dupont') || primary.id === 'project-marketscope') {
    return {
      text: `I built **MarketScope.io** to eliminate the 15+ hours equity analysts spend manually pulling filings, computing ratios, and aggregating fragmented market sentiment.\n\nI architected a quantitative 0-to-100 scoring engine balancing Fundamental Quality (35%), Growth Momentum (25%), Technical Trend (20%), and Sentiment (20%), paired with automated DCF valuation models, interactive TradingView charts, and a 3-stage and 5-stage **DuPont Return on Equity (ROE) decomposition** module.\n\nIt runs on Next.js, React 19, FastAPI, PostgreSQL, and live market streams so investors can verify financial performance transparently.`,
      sourceLink: { label: 'Explore MarketScope.io Live', url: 'https://marketscope-two.vercel.app/' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 3. ProctorShield
  if (qLower.includes('proctor') || qLower.includes('vision') || primary.id === 'project-proctorshield') {
    return {
      text: `For **ProctorShield**, I engineered an edge-computed AI invigilation platform using **WebRTC**, **TensorFlow**, **OpenCV**, and **MediaPipe** to protect integrity in distributed online examinations.\n\nInstead of saturating network bandwidth with raw cloud video streams, ProctorShield runs multi-task neural networks on the client edge—tracking multi-face verification, head-pose angles, gaze estimation, and audio anomalies under **140ms latency** with **99.2% fraud precision** and **45% bandwidth savings**.\n\nEvery flagged anomaly is logged into a tamper-evident audit timeline for instant examiner review.`,
      sourceLink: { label: 'Explore ProctorShield Live', url: 'https://proctor-shield-phi.vercel.app/' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 4. Certifications Overview or Specific Credential Queries
  if (primary.category === 'certificate' || qLower.includes('certif') || qLower.includes('power bi') || qLower.includes('pl-300') || qLower.includes('anthropic') || qLower.includes('mckinsey')) {
    const matchedHigh = PORTFOLIO_DATA.certificates
      .filter((c) => c.importance === 'High')
      .slice(0, 5)
      .map((c) => `**${c.title}** (${c.issuer})`)
      .join(', ');

    return {
      text: `I hold **${PORTFOLIO_DATA.certificates.length} unique verified credentials**—strictly deduplicated and ordered across **20 High-Impact**, **60 Core**, and **13 Foundation** tiers spanning AI & GenAI (22), Software Engineering (22), Product & Project Management (20), Data & BI Analytics (20), and Leadership & Extra-Curricular (9).\n\nMy flagship certifications include ${matchedHigh}, alongside **Google Project Management**, **Anthropic AI Fluency**, **Oracle OCI Generative AI Professional**, **Accenture NAIO Advanced Category**, **McKinsey.org Forward**, and **HackerRank Advanced SQL & Software Engineer**.\n\nEach credential in my portfolio is directly cross-linked to the **100 ranked skills** and live project evidence below!`,
      sourceLink: { label: 'Inspect 93 Certificates', url: '#certificates' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 5. Research Paper
  if (qLower.includes('research') || qLower.includes('paper') || qLower.includes('advisory') || primary.id === 'research-paper-ai-advisory') {
    return {
      text: `I am the primary and corresponding author of an empirical FinTech research paper examining why Indian retail investors adopt or hesitate around AI-powered robo-advisory platforms.\n\nSurveying **211 retail investors** and analyzing active users through **PLS-SEM** (5,000 bootstrap resamples) integrating TAM, UTAUT2, Trust Theory, and Risk Perception, I found that **Social Influence** (β = 0.489, p < 0.001) is the primary adoption driver while **Trust in AI** acts as an **80.5% full mediator** between perceived usefulness and behavioral intention.\n\nOur structural model achieved **R² = 0.856** (85.6% variance explained), substantially outperforming prior benchmark literature. You can read or download the full PDF right in the Research section.`,
      sourceLink: { label: 'Download Research Paper PDF', url: '/Research Paper/Understanding AI Advisory Adoption Among Indian Retail Investors.pdf' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 6. Dynamic Lookup for ANY of the 30 Projects (via preloadedProject or matched project chunk)
  const targetProject =
    preloadedProject ||
    (primary.projectId ? PORTFOLIO_DATA.projects.find((p) => p.id === primary.projectId) : undefined);

  if (targetProject) {
    const metricsSummary = targetProject.keyMetrics
      .map((m) => `**${m.label}** at **${m.value}**`)
      .join(', ');
    return {
      text: `In **${targetProject.title}** (${targetProject.tagline}), I tackled a core problem: ${targetProject.problemStatement}\n\n${targetProject.technicalSummary} By combining **${targetProject.techStack.slice(0, 5).join(', ')}**, the platform delivers measurable impact: ${targetProject.businessImpact} Notably, key benchmarks include ${metricsSummary}.\n\n${targetProject.liveUrl ? 'You can test the live deployment directly or inspect the architecture breakdown in the project modal!' : 'You can inspect the full engineering walkthrough and source code directly in the Projects showcase!'}`,
      sourceLink: targetProject.liveUrl
        ? { label: `Open ${targetProject.title} Live`, url: targetProject.liveUrl }
        : targetProject.githubUrl
        ? { label: `View ${targetProject.title} Repo`, url: targetProject.githubUrl }
        : { label: 'View in Projects', url: '#projects' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 7. OASIS Infobyte / Experience / Education
  if (qLower.includes('oasis') || primary.id === 'internship-oasis-infobyte' || primary.category === 'experience' || primary.category === 'education') {
    return {
      text: `Across my professional and academic journey, I combine Computer Science Engineering (B.E. with Distinction, GTU) with a **PGDM in Business Analytics** at **JAGSoM, Bengaluru** (Class of 2027).\n\nMost recently as a **Data Analytics Intern at OASIS Infobyte** (Feb–Mar 2026), I cleaned and modeled 5+ datasets (10,000+ records) in Python, SQL, and Excel, building interactive Tableau executive KPI dashboards and automation proposals. Earlier, I engineered client-facing WebRTC modules and optimized SQL queries at **CreArt Solutions**, and shipped responsive Java Android deliverables in Agile sprints at **INTERNSAVY**.`,
      sourceLink: { label: 'Explore Career Timeline', url: '#journey' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 8. Why hire Parth / Background / Value Proposition
  if (qLower.includes('why hire') || qLower.includes('hire') || qLower.includes('who are you') || qLower.includes('about') || primary.id === 'parth-bio-overview' || primary.id === 'why-hire-parth') {
    return {
      text: `I bring a rare dual discipline connecting hands-on AI & full-stack engineering with quantitative business strategy—pairing a **B.E. in Computer Science** with a **PGDM in Business Analytics** from **JAGSoM, Bengaluru**.\n\nAcross **30 verified software deployments** (including MetricHawk, ProcuraX, MarketScope.io, and ProctorShield), I write production code in Next.js 15, TypeScript, Python, FastAPI, LangGraph, and PostgreSQL while modeling A/B test integrity, unit economics, customer LTV, and KPI governance.\n\nBacked by **93 deduplicated certifications** across IBM, Microsoft (Power BI PL-300), Google, Anthropic, PMI, Oracle, HackerRank, and McKinsey, plus a published FinTech empirical research paper (R² = 0.856), I am ready to create impact from day one. Feel free to reach me at parth022002@gmail.com!`,
      sourceLink: { label: 'Connect on LinkedIn', url: 'https://www.linkedin.com/in/parth--ahuja/' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 9. Skills / Tech Stack
  if (qLower.includes('skill') || qLower.includes('tech stack') || qLower.includes('technologies') || primary.id === 'skills-technical-inventory') {
    return {
      text: `My **100 ranked competencies** span three interconnected pillars: **Full-Stack Engineering**, **Generative AI & Causal ML**, and **Business Analytics & Product Strategy**.\n\nOn the engineering side, I build with TypeScript, React 19, Next.js 15, Tailwind CSS, Python, FastAPI (ASGI), PostgreSQL (Neon & RLS), Prisma, and WebRTC. Across AI & analytics, I work with LangGraph, LangChain, RAG & FAISS, PyTorch, OpenCV, Power BI (DAX/ETL), Tableau, SQL, causal inference (SRM++, CUPED/CUPAC, mSPRT), and PLS-SEM econometric modeling.\n\nYou can click any of my 100 skills or 93 certificates in the Evidence section below to inspect exact project deployments and verified credentials.`,
      sourceLink: { label: 'Explore 100 Ranked Skills', url: '#evidence' },
      suggestedFollowUps: followUps,
      retrievedChunks,
      providerUsed: 'local-rag'
    };
  }

  // 10. General Intelligent First-Person Human Synthesis
  const synthesizedBody = primary.content
    .split('\n')
    .filter((l) => l.length > 25 && !l.includes('http') && !l.includes('Email:'))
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
    text: `Regarding **${primary.title.split('—')[0].trim()}**, I focused on delivering measurable engineering performance alongside clear business outcomes.\n\n${synthesizedBody}\n\nFeel free to ask for deeper architectural details, related projects among my 30 deployments, or matching certifications!`,
    sourceLink: primary.sourceUrl ? { label: primary.sourceLabel || 'View Verified Reference', url: primary.sourceUrl } : undefined,
    suggestedFollowUps: followUps,
    retrievedChunks,
    providerUsed: 'local-rag'
  };
}
