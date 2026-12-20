import { PORTFOLIO_DATA } from './portfolioData';
import { COMPLETED_PROJECTS } from './projectsData';

export interface RAGDocumentChunk {
  id: string;
  category: 'bio' | 'project' | 'research' | 'experience' | 'skills' | 'education' | 'hire_me' | 'certificate';
  title: string;
  keywords: string[];
  content: string;
  sourceUrl?: string;
  sourceLabel?: string;
  projectId?: string;
}

const CURATED_CHUNKS: RAGDocumentChunk[] = [
  // 1. BIO & PROFESSIONAL SUMMARY
  {
    id: 'parth-bio-overview',
    category: 'bio',
    title: 'Parth Ahuja — Profile, Target Roles & Value Proposition',
    keywords: ['parth ahuja', 'bio', 'who is', 'about', 'roles', 'background', 'summary', 'location', 'hire', 'resume', 'contact'],
    content: `Parth Ahuja is a Full-Stack AI Engineer and Business Analytics Strategist based in Bengaluru, India.
He bridges high-performance systems engineering (Python, FastAPI, LangGraph, React 19, Next.js 15, PyTorch, OpenCV, PostgreSQL) with quantitative data-driven product strategy.
He holds a dual background: a Post Graduate Diploma in Management (PGDM) in Business Analytics from Jagdish Sheth School of Management (JAGSoM, Bengaluru) and a Bachelor of Engineering (B.E.) in Computer Science.
Parth has architected and verified 32 production-grade engineering and analytics systems, earned 93 unique deduplicated certifications (ranked across 20 High-Impact, 60 Core, and 13 Foundation tiers), and authored an empirical FinTech research paper (R² = 0.856).
He is open to full-time engineering, analytics, and product roles worldwide (Onsite, Hybrid, Remote, or relocation).
Email: parth022002@gmail.com | LinkedIn: https://www.linkedin.com/in/parth--ahuja/ | GitHub: https://github.com/parth022002 | Linktree: https://linktr.ee/parthahuja | Resume: /resume.pdf`,
    sourceUrl: 'https://www.linkedin.com/in/parth--ahuja/',
    sourceLabel: 'Parth Ahuja LinkedIn Profile'
  },

  // 2. ACADEMIC RESEARCH PAPER
  {
    id: 'research-paper-ai-advisory',
    category: 'research',
    title: 'Empirical Research Paper: Understanding AI Advisory Adoption Among Indian Retail Investors',
    keywords: ['research paper', 'study', 'ai advisory', 'robo advisory', 'retail investors', 'tam', 'utaut2', 'pls-sem', 'econometrics', 'trust', 'social influence', 'jagsom', 'fintech'],
    content: `Title: Understanding AI Advisory Adoption Among Indian Retail Investors: Evidence From Trust, Social Influence, and Risk Perceptions.
Authors: Parth Ahuja (Corresponding & Primary Author), Ishika Gupta, Shubham Jaiswal, Priyal Lahoti, Aditya Parashar, Rishu Raj.
Supervisor: Prof. Pooja Gupta | Institution: Jagdish Sheth School of Management (JAGSoM), Bengaluru.
Theoretical Framework: Synthesizes Technology Acceptance Model (TAM), Unified Theory of Acceptance and Use of Technology (UTAUT2), Trust Theory, and Risk Perception Theory.
Dataset & Sample: Empirical survey of 211 Indian retail investors across Tier-1, Tier-2, and metropolitan financial hubs; 147 active algorithmic/AI advisory platform users.
Methodology: Partial Least Squares Structural Equation Modeling (PLS-SEM) with 5,000 bootstrap resamples, backed by OLS Regression (F(6,140) = 139.7, p < 0.001) and Variance Accounted For (VAF) mediation testing.
Key Quantitative Findings:
1. Social Influence is the single dominant driver of adoption (β = 0.489, p < 0.001, t = 9.17), heavily overshadowing individual effort expectancy.
2. Trust in AI acts as an 80.5% full mediator between Perceived Usefulness and Behavioral Intention—proving that technological utility alone fails to drive adoption without institutional and algorithmic credibility.
3. Substantial explanatory power: R² = 0.856 (85.6% variance in adoption intention explained), significantly outperforming benchmark literature (Tai & Ku R² = 0.694).
4. Psychometric validity: Cronbach's α ≥ 0.901, Composite Reliability ≥ 0.902, SRMR = 0.048, and Statistical Power = 0.995.
Strategic Implication: FinTech robo-advisors must pivot from feature-centric marketing to community endorsement, algorithmic explainability, and verifiable fiduciary safeguards.`,
    sourceUrl: '/Research Paper/Understanding AI Advisory Adoption Among Indian Retail Investors.pdf',
    sourceLabel: 'Download Full Research Paper (PDF)'
  },

  // 3. FLAGSHIP 1: OPSTRAIL AI
  {
    id: 'project-opstrail-ai',
    projectId: 'opstrail-ai',
    category: 'project',
    title: 'OpsTrail AI — Local-First AI Process Intelligence & Operations Governance Platform',
    keywords: ['opstrail', 'opstrail ai', 'process intelligence', 'process mining', 'angular', 'angular 21', 'duckdb', 'pandera', 'pyarrow', 'defusedxml', 'xes', 'ieee 1849', 'ollama', 'qwen3', 'langgraph', 'simpy', 'm01', 'm11', 'ping-pong', 'quarantine', 'rbac', 'if-match', 'alembic', 'openapi', 'flagship'],
    content: `OpsTrail AI ("Trace Every Process. Improve Every Outcome.") is Parth's Level 1 Flagship local-first IT incident process-intelligence POC operating at $0 default cost (local Ollama qwen3:4b, with optional free-tier BYOK deployment on Vercel, Render, and Neon).
Problem: IT operations teams struggle with fragmented multi-format incident exports, hidden queue ping-pong loops, invented SLA figures, and risky cloud LLM wrappers that leak ticket descriptions or fabricate numbers.
Solution Architecture:
- Universal Quarantine Ingestion across 13+ formats (CSV, TSV, .xlsx, JSON/JSONL/NDJSON, Parquet, YAML, XML/XES, .log/.txt, .gz) enforcing magic-byte sniffing, XXE/DTD blocking, Excel macro guards, and CSV formula neutralization before canonical Parquet persistence.
- Deterministic Process Mining Engine (opstrail_analytics v1.0.0) powered by DuckDB, Pandera validation, PyArrow, and an AGPL-free pure-Python defusedxml IEEE 1849 XES parser (replacing pm4py), generating reproducible DFGs, variants, and 17 versioned KPIs (M01–M17) with Observed/Computed/Predicted/Simulated epistemic badges.
- Controlled AI & Advanced Analytics: Human-approval LangGraph AI Process Analyst (allowlisted read-only tools and <untrusted_event_data> prompt-injection delimiters), local TF-IDF Agentic RAG Project Guide (langchain-core + langgraph), chronological point-in-time scikit-learn delay-risk ML models, and multi-seed SimPy discrete-event queue simulations.
- Enterprise Governance & Verification: Angular 21 (TypeScript strict, Plotly.js), FastAPI, PostgreSQL 16, SQLAlchemy 2, 4-role workspace RBAC, If-Match optimistic locking, HMAC-signed exports, and append-only audit logs. Validated on synthetic IT incident showcase (1,200 baseline cases, 10,304 events, 10 activities, 24 variants; 1,000 follow-up cases tracking M11 ping-pong rate from 12.79% down to 4.78%), backed by 57 OpenAPI 3.1 paths, 14 ADRs, 5 Alembic migrations (0001–0005), 4/4 analytics golden fixtures, 44/44 backend pytest tests across 17 modules, 7/7 Angular unit tests, and 3/3 Playwright E2E suites.
Live Demo: https://frontend-angular-lime.vercel.app/ | GitHub: https://github.com/parth022002/opstrail-ai`,
    sourceUrl: 'https://frontend-angular-lime.vercel.app/',
    sourceLabel: 'OpsTrail AI Live Showcase'
  },

  // 4. FLAGSHIP 2: METRICHAWK
  {
    id: 'project-metrichawk',
    projectId: 'metrichawk',
    category: 'project',
    title: 'MetricHawk — Product Intelligence & Experiment-Governance Platform',
    keywords: ['metrichawk', 'product intelligence', 'product analytics', 'experiment', 'a/b testing', 'ab test', 'srm', 'cuped', 'cupac', 'msprt', 'cace', 'sbg', 'ltv', 'markov-shapley', 'attribution', 'claim verifier', 'rls', 'data quality', 'flagship', 'psi', 'drift'],
    content: `MetricHawk is Parth's Level 1 Flagship end-to-end product analytics and experiment-governance platform built with Next.js 15 (38 routes), FastAPI, and PostgreSQL.
Problem: Analytics tools routinely render confident KPIs, A/B winners, and AI summaries on broken instrumentation, sample ratio mismatch (SRM), peeking bias, and hallucinated numbers.
Solution Architecture:
- 5-stage dependency pipeline (Data Quality → ML Cohorts → Causal Experimentation → Attribution → AI Synthesis) where upstream instrumentation faults automatically suppress unsafe variance reduction and block unreliable winner claims.
- Experiment-integrity checks: stratified SRM detection (Bonferroni-Holm chi-square), covariate balance (SMD), ITT vs. CACE analysis, CUPED/CUPAC variance reduction (-46.2% variance), and always-valid sequential testing (mSPRT).
- Analytics and ML modules: schema drift detection (PSI, Jensen-Shannon divergence), right-censored cohort retention, Fader-Hardie sBG LTV forecasting, L2 logistic activation drivers, and Markov-Shapley multi-touch attribution weighted by telemetry reliability.
- Read-only AI claim verifier reconciling every numeric figure in an AI summary against stored analysis results, failing closed to eliminate numeric hallucinations in executive briefs.
- Security & testing: PostgreSQL Row-Level Security (RLS) for tenant isolation, HMAC-hashed ingestion keys, PII quarantine at ingestion, SSRF-safe web scanning, and formula-injection-safe CSV exports; validated with 64 backend tests and 7 SDK tests.
Live Demo: https://metrichawk.vercel.app/ | GitHub: https://github.com/parth022002/metrichawk`,
    sourceUrl: 'https://metrichawk.vercel.app/',
    sourceLabel: 'MetricHawk Live Application'
  },

  // 4. FLAGSHIP 2: PROCURAX
  {
    id: 'project-procurax',
    projectId: 'procurax',
    category: 'project',
    title: 'ProcuraX — Agentic AI for Supply Chain & Procurement Decision Intelligence',
    keywords: ['procurax', 'agentic ai', 'supply chain', 'procurement', 'langgraph', 'fastapi', 'bom', 'disruption', 'decision intelligence', 'neon postgres', 'flagship'],
    content: `ProcuraX is Parth's Level 1 Flagship Agentic AI platform transforming enterprise supply chain resilience into autonomous decision intelligence.
Problem: Enterprise ERPs are passive record-keepers that trigger alerts only after inventory stockouts occur and factory production lines halt during geopolitical, weather, or supplier disruptions.
Solution Architecture:
- External shock ingestion worker polling real-time market and trade disruption feeds (GDELT, Marketaux, SEC 10-K/Q filings).
- Predictive disruption scoring model quantifying multi-tier Bill-of-Materials (BOM) inventory runway exposures.
- Constraint optimization engine balancing supplier switching costs against catastrophic line-down penalties.
- Hybrid RAG document verification cross-referencing supplier contracts and force majeure clauses.
- Cryptographic human-in-the-loop approval workflow generating immutable, auditable mitigation action packets.
Tech Stack: Python, FastAPI (ASGI), LangGraph multi-agent state graphs, Neon Serverless PostgreSQL, Hybrid RAG, React 19, TypeScript, Tailwind CSS.
Key Metrics: 99.4% disruption signal ingestion recall, < 1.4s optimization solve time, 100% auditable mitigation packets.
Live Demo: https://procurax-five.vercel.app/ | GitHub: https://github.com/parth022002/ProcuraX`,
    sourceUrl: 'https://procurax-five.vercel.app/',
    sourceLabel: 'ProcuraX Live Application'
  },

  // 5. FLAGSHIP 3: MARKETSCOPE.IO
  {
    id: 'project-marketscope',
    projectId: 'marketscope',
    category: 'project',
    title: 'MarketScope.io — AI-Powered Multi-Asset Investment Research & Decision Support',
    keywords: ['marketscope', 'investment research', 'fintech', 'valuation', 'dupont', 'quantitative', 'stocks', 'financial modeling', 'tradingview', 'flagship'],
    content: `MarketScope.io is Parth's Level 1 Flagship quantitative investment intelligence platform serving retail and family office equity researchers.
Problem: Financial analysts waste 15+ hours per equity idea manually aggregating SEC filings, computing ratios, deconstructing ROE, and scraping sentiment across fragmented portals.
Solution Architecture:
- Institutional scoring engine computing a normalized 0-100 score across 4 pillars: Fundamental Quality (35%), Growth Momentum (25%), Technical Trend (20%), and Market Sentiment (20%).
- DuPont Analysis module performing 3-stage and 5-stage Return on Equity (ROE) decomposition (tax burden, interest burden, EBIT margin, asset turnover, financial leverage).
- Automated DCF valuation models, peer multiple comps, interactive TradingView chart widgets, and real-time news sentiment.
Tech Stack: Next.js, React 19, FastAPI, Python, PostgreSQL, WebSockets, TradingView, TailwindCSS.
Live Demo: https://marketscope-two.vercel.app/ | GitHub: https://github.com/parth022002/marketscope`,
    sourceUrl: 'https://marketscope-two.vercel.app/',
    sourceLabel: 'MarketScope.io Live Platform'
  },

  // 6. STANDOUT LEVEL 2: KIVO INTELLIGENCE PLATFORM
  {
    id: 'project-kivo',
    projectId: 'kivo',
    category: 'project',
    title: 'KIVO Intelligence Platform — Evidence-First 4-Studio AI Workspace with LangGraph CRAG',
    keywords: ['kivo', 'kivo intelligence', 'crag', 'corrective rag', 'agentic rag', 'bm25', 'rrf', 'pgvector', 'rapidocr', 'rls', 'force rls', 'kivo_app', 'nobybassrls', 'r2', 'cloudflare', 'upstash', 'redis', 'learn studio', 'research studio', 'insight studio', 'case studio'],
    content: `KIVO Intelligence Platform ("Learn. Discover. Understand.") is Parth's evidence-first full-stack AI platform (v0.2.0 across 9 engineering phases) deployed at $0/month across Vercel, Render, Neon PostgreSQL 18 (pgvector 0.8.7), Cloudflare R2, and Upstash Redis.
Problem: Ordinary AI chatbots hallucinate without page-level citations, bypass active learning pedagogy, invent spreadsheet metrics, and lack hard tenant database isolation.
Solution Architecture:
- Four Connected Studios: Kivo Learn (hint-first LangGraph AI tutor, topic maps, spaced review, PDF/DOCX exports), Kivo Research (cross-source agreement vs contradiction matrix), Kivo Insight (deterministic CSV auditing for |z| > 3 outliers, missingness, duplicates, type drift), and Kivo Case (Best/Base/Worst expected-value scenario math & decision memos).
- Self-Correcting LangGraph CRAG Copilot: Cyclic plan_and_rewrite -> execute_tools -> grade_evidence -> CRAG query-rewrite retry -> synthesize_answer -> verify_and_critique with Okapi BM25 + Reciprocal Rank Fusion (RRF), AST-only safe_calculate math evaluator, and server-verified [S1] citations streamed live over SSE.
- Scale & Multi-Tenant Security: 20 Next.js 15 web routes, 67 FastAPI handlers across 10 routers, 33 database tables enforcing FORCE ROW LEVEL SECURITY on 32 tenant tables via non-owner NOBYPASSRLS role (kivo_app), private Cloudflare R2 storage (public access verified HTTP 401), local RapidOCR 1.4.4, and <untrusted_source_evidence> prompt-injection boundaries. Backed by 9 ADRs, 4 Alembic migrations, 30 passing pytest tests, and a clean secret scan across 140 files.
Live Demo: https://kivo-weld-sigma.vercel.app/ | GitHub: https://github.com/parth022002/kivo-intelligence-platform`,
    sourceUrl: 'https://kivo-weld-sigma.vercel.app/',
    sourceLabel: 'KIVO Live Platform'
  },

  // 7. STANDOUT LEVEL 2: PROCTORSHIELD
  {
    id: 'project-proctorshield',
    projectId: 'proctorshield',
    category: 'project',
    title: 'ProctorShield — Real-Time Remote Exam Proctoring & Computer Vision Invigilation',
    keywords: ['proctorshield', 'computer vision', 'proctoring', 'exam integrity', 'opencv', 'mediapipe', 'webrtc', 'tensorflow', 'gaze tracking', 'face verification', 'flagship'],
    content: `ProctorShield is a Level 2 AI exam invigilation system delivering real-time academic integrity verification for distributed remote examinations.
Technical Architecture:
- Real-time client-side edge computer vision inference running OpenCV, TensorFlow, and MediaPipe FaceMesh models.
- Continuous multi-face detection, head-pose estimation (yaw, pitch, roll), 3D gaze vector tracking, and acoustic spectral analysis.
- Sub-140ms edge inference with 45% bandwidth savings via selective keyframe delta streaming and tamper-evident SQLite audit logs.
Key Metrics: 99.2% precision automated malpractice detection, sub-140ms edge latency, evaluated across 1,000+ test-taker simulations.
Live Demo: https://proctor-shield-phi.vercel.app/ | GitHub: https://github.com/parth022002/ProctorShield`,
    sourceUrl: 'https://proctor-shield-phi.vercel.app/',
    sourceLabel: 'ProctorShield Live Application'
  },

  // 7. ACADEMIC CAPSTONE: CANTEEN WASTAGE OPTIMIZATION
  {
    id: 'capstone-canteen-wastage',
    projectId: 'canteen-optimization',
    category: 'experience',
    title: 'Business Analytics Capstone: College Canteen Wastage & Supply Optimization',
    keywords: ['canteen', 'wastage', 'operations', 'inventory', 'eoq', 'brd', 'jagsom', 'business analytics', 'food waste'],
    content: `Conducted at Jagdish Sheth School of Management (JAGSoM).
Project: College Canteen Inventory, Sales & Wastage Optimization System.
Overview: AS-IS operational flow audit of daily meal prep and ingredient spoilage. Identified ₹3.96 Lakh annual preventable perishable waste.
Deliverables:
- Comprehensive Business Requirements Document (BRD) and optimized TO-BE operational workflows.
- Economic Order Quantity (EOQ) inventory replenishment models aligned to weekly student meal attendance patterns.
- Executive KPI dashboard in Excel/Tableau tracking spoilage rates, inventory turnover, and targeted >= 50% food waste reduction.`,
    sourceUrl: '#projects',
    sourceLabel: 'View Case Study in Projects'
  },

  // 8. ACADEMIC CAPSTONE: BENGALURU METRO QUEUE ANALYSIS
  {
    id: 'capstone-metro-queue',
    projectId: 'metro-crowd-management',
    category: 'experience',
    title: 'Operations Research: Bengaluru Metro Yellow Line Queue & Crowd Management',
    keywords: ['metro', 'bengaluru', 'yellow line', 'queue', 'crowd management', 'electronic city', 'operations research', 'throughput'],
    content: `Conducted at Jagdish Sheth School of Management (JAGSoM).
Project: Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line (Electronic City Station).
Overview: Observational peak-hour passenger throughput audit across ticket counters, security checkpoints, and platform dwell intervals.
Recommendations: Digital QR/NFC ticketing adoption, serpentine queue redesign, peak-hour feeder alignment, projecting a 35% reduction in dwell congestion.`,
    sourceUrl: '#projects',
    sourceLabel: 'View Case Study in Projects'
  },

  // 9. INTERNSHIP: OASIS INFOBYTE
  {
    id: 'internship-oasis-infobyte',
    category: 'experience',
    title: 'OASIS Infobyte — Data Analytics Intern (Feb 2026 – March 2026)',
    keywords: ['oasis infobyte', 'internship', 'data analytics', 'tableau', 'sql', 'python', 'kpi dashboards', 'eda', 'excel', 'experience'],
    content: `Role: Data Analytics Intern at OASIS Infobyte (Feb 2026 – March 2026, Remote).
Key Contributions:
- Cleaned and analysed 5+ datasets (10,000+ records) using Python, SQL, and Excel to uncover operational trends and anomalies.
- Built interactive Tableau executive KPI dashboards and Excel reports, replacing manual data pulls with decision-ready views.
- Pinpointed workflow inefficiencies and presented structured optimization proposals to guide non-technical stakeholders.`,
    sourceUrl: '#journey',
    sourceLabel: 'View Career Timeline'
  },

  // 10. TECHNICAL SKILLS & STACK INVENTORY
  {
    id: 'skills-technical-inventory',
    category: 'skills',
    title: '100 Ranked Competencies & Full Technical Stack Inventory',
    keywords: ['skills', 'tech stack', 'python', 'fastapi', 'langgraph', 'langchain', 'react', 'next.js', 'typescript', 'pytorch', 'opencv', 'sql', 'power bi', 'tableau', 'excel', 'rag', 'product management', 'agile'],
    content: `Parth maintains 100 ranked, evidence-backed competencies cross-referenced against 32 projects and 93 verified certificates:
- Top Ranked Competencies (#1–#10): Business Analysis (#1), Data Analysis (#2), SQL (#3), Microsoft Excel (#4), Requirements Gathering (#5), Stakeholder Management (#6), Power BI (#7), Python (#8), Project Management (#9), Business Intelligence (#10).
- AI, ML & Agents: LangGraph, LangChain, RAG & Vector Search (FAISS), MCP, CrewAI, AutoGen, PyTorch, TensorFlow, OpenCV, MediaPipe, Causal Inference (CUPED, CUPAC, mSPRT, SRM++), Fader-Hardie sBG LTV.
- Full-Stack & Cloud: Next.js 15, React 19, TypeScript, FastAPI (ASGI), Node.js, PostgreSQL (Row-Level Security, Neon), MongoDB, Prisma ORM, WebRTC, Google Cloud Platform (GCP), Vercel.
- Business Analytics & PM: Power BI (DAX, ETL, Star Schema), Tableau, Econometrics & PLS-SEM (SmartPLS), BRD/FRD, Agile & Scrum, Jira.`,
    sourceUrl: '#evidence',
    sourceLabel: 'Explore 100 Ranked Skills'
  },

  // 11. CERTIFICATIONS OVERVIEW
  {
    id: 'certifications-overview',
    category: 'certificate',
    title: '93 Verified Professional Certifications (Importance Ranked & Deduplicated)',
    keywords: ['certifications', 'certificates', 'credentials', 'ibm', 'microsoft', 'power bi', 'pl-300', 'anthropic', 'pmi', 'google', 'oracle', 'mckinsey', 'linkedin', 'hackerrank', 'tata', 'amazon', 'coursera'],
    content: `Parth has earned 93 unique verified professional certifications (20 High-Impact, 60 Core, 13 Foundation) across 5 domains, ordered by importance and directly linked to portfolio skills:
1. AI & Generative AI (22): IBM RAG and Agentic AI Professional Certificate (10-course), Anthropic AI Fluency: Framework & Foundations, Oracle Cloud Infrastructure Generative AI Professional, Accenture LearnVantage National AI Olympiad (NAIO) 2026 Advanced Category, IBM RAG & Agentic AI Capstone, LangGraph/CrewAI/AutoGen/BeeAI, MCP AI Agents, NVIDIA AI for All, Microsoft Generative AI.
2. Product & Project Management (20): IBM AI Product Manager Professional Certificate (10-course), IBM Product Manager Professional Certificate (7-course), Google Project Management Professional Certificate (7-course), Aha! Product Management Professional Certificate, PMI Generative AI Overview for Project Managers, AIPMM CPM prep, Agile & Scrum.
3. Data & BI Analytics (20): Microsoft Power BI Data Analyst Professional Certificate (8-course PL-300), Tata GenAI Powered Data Analytics & Data Visualisation Simulations, HackerRank SQL (Advanced), Amazon Ads Academy Certifications (Sponsored, Video, Campaign Planning, Foundations), Packt Data Cloud Consultant (Data 360), Power BI DAX/ETL/Data Modeling, Google Analytics.
4. Software Engineering (22): IBM AI Developer Professional Certificate (10-course), HackerRank Software Engineer Certification, Google Cloud Fundamentals: Core Infrastructure, Python & Flask AI Applications, NVIDIA Networking, Hackathons.
5. Leadership & Extra-Curricular (9): McKinsey.org Forward Program, Asian Paints Trailblazers 2026 Masterclass & Brand Trivia Quiz, TCS iON Young Professional, Kanyathon 2026.`,
    sourceUrl: '#certificates',
    sourceLabel: 'Inspect 93 Certificates'
  },

  // 12. WHY HIRE PARTH
  {
    id: 'why-hire-parth',
    category: 'hire_me',
    title: 'Why Hire Parth Ahuja? Key Differentiators for Engineering & Product Leaders',
    keywords: ['why hire', 'interview', 'hire me', 'strengths', 'value', 'leadership', 'differentiator', 'full stack ai engineer', 'product strategist', 'business analyst', 'yourself', 'introduce'],
    content: `Why Parth Ahuja stands out for High-Impact AI, Product Analytics, and Full-Stack Engineering teams:
1. Rare Dual Competency: Combines Computer Science Engineering with a PGDM in Business Analytics (JAGSoM, Bengaluru). Writes production FastAPI/Next.js/LangGraph code AND models causal A/B tests, LTV retention, econometric PLS-SEM, and executive BRDs.
2. Proven Builder Track Record: 32 verified systems shipped (24 live production demos, 30 GitHub repositories), led by OpsTrail AI (Local-First Process Mining & LangGraph), MetricHawk (Next.js 15 + FastAPI experiment governance), ProcuraX (Agentic Supply Chain AI), MarketScope.io (Quant Valuation), KIVO Intelligence Platform (4-Studio CRAG AI Workspace), and ProctorShield (WebRTC Computer Vision).
3. Verified Academic & Industry Credentials: 93 deduplicated certifications across IBM, Microsoft (PL-300 Power BI), Google, Anthropic, PMI, Oracle, HackerRank, and McKinsey, plus a published FinTech empirical research paper (R² = 0.856).
4. Immediate Availability: Ready to contribute on day one across Bengaluru, hybrid, or global remote teams.`,
    sourceUrl: '#contact',
    sourceLabel: 'Contact Parth Directly'
  },

  // 15. PORTFOLIO CATALOG & ALL 32 PROJECTS SUMMARY
  {
    id: 'portfolio-catalog-summary',
    category: 'project',
    title: 'Complete Portfolio Catalog — 32 Verified Engineering & Analytics Systems',
    keywords: ['all projects', 'list projects', 'flagships', 'level 1', 'how many projects', 'live demos', 'github repos', 'catalog', 'portfolio overview'],
    content: `Parth has built and documented 32 verified systems (24 live production demos, 30 GitHub repositories):
Level 1 Flagships: OpsTrail AI (Local-First IT Incident Process Intelligence), MetricHawk (Product Intelligence & Experiment Governance), ProcuraX (Agentic Supply Chain AI), MarketScope.io (Multi-Asset Investment Research), College Canteen Wastage Optimization (Operations/EOQ), Bengaluru Metro Yellow Line Crowd Management.
Standout AI, Full-Stack & Data Systems: KIVO Intelligence Platform (4-Studio LangGraph CRAG AI Workspace), ProctorShield (WebRTC Computer Vision), Madirae & Co (Three.js 3D Spirits Platform), FoodCue (OCR Label Intelligence), UNNATI (Growth & Assessment Platform), RewindVerse (ML Training Replay), MaskedMind (Anonymous Campus SaaS), API HealthLab, Zentrix AI, TalentForge, Velixo, NeuroSync AI, VChat (WebRTC Video), RaagaWave, NexSpace (Next.js Social), Discord Clone, FlexConvert, LinkWay, and ShoeSavvy.`,
    sourceUrl: '#projects',
    sourceLabel: 'Browse All 32 Projects'
  },

  // 14. CONTACT, RESUME & AVAILABILITY
  {
    id: 'contact-resume-availability',
    category: 'bio',
    title: 'Contact Information, Résumé PDF & Hiring Availability',
    keywords: ['contact', 'email', 'reach', 'phone', 'linkedin', 'github', 'resume', 'cv', 'download', 'availability', 'notice period', 'relocation', 'remote'],
    content: `Direct Contact Details for Parth Ahuja:
- Email: parth022002@gmail.com
- Résumé PDF: Available directly at /resume.pdf
- LinkedIn: https://www.linkedin.com/in/parth--ahuja/
- GitHub: https://github.com/parth022002
- Linktree: https://linktr.ee/parthahuja
- Location & Availability: Based in Bengaluru, India; currently pursuing PGDM Business Analytics (Class of 2027) at JAGSoM; open to internships, full-time roles, hybrid, remote, and global relocation.`,
    sourceUrl: '/resume.pdf',
    sourceLabel: 'View Parth Résumé (PDF)'
  }
];

// Dynamically index all remaining projects from COMPLETED_PROJECTS so every single one of the 30 systems is searchable
const curatedProjectIds = new Set(CURATED_CHUNKS.map((c) => c.projectId).filter(Boolean));
const DYNAMIC_PROJECT_CHUNKS: RAGDocumentChunk[] = COMPLETED_PROJECTS.filter(
  (p) => !curatedProjectIds.has(p.id)
).map((p) => ({
  id: `project-${p.id}`,
  projectId: p.id,
  category: 'project' as const,
  title: `${p.title} — ${p.tagline}`,
  keywords: [
    p.title.toLowerCase(),
    p.id.toLowerCase(),
    p.category.toLowerCase(),
    ...(p.importanceLevel ? [p.importanceLevel.toLowerCase()] : []),
    ...p.techStack.map((t) => t.toLowerCase()),
    ...p.relatedSkills.map((s) => s.toLowerCase()),
  ],
  content: `${p.title} (${p.importanceLevel || 'Featured'} • ${p.category} • ${p.status}) — ${p.tagline}.
Problem: ${p.problemStatement}
Technical Summary: ${p.technicalSummary}
Business Impact: ${p.businessImpact}
Solution Architecture: ${p.solutionArchitecture}
Tech Stack: ${p.techStack.join(', ')}.
Key Metrics: ${p.keyMetrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}.
${p.liveUrl ? `Live Demo: ${p.liveUrl}` : ''}${p.githubUrl ? ` | GitHub: ${p.githubUrl}` : ''}`,
  sourceUrl: p.liveUrl || p.githubUrl || '#projects',
  sourceLabel: p.liveUrl ? `${p.title} Live Demo` : p.githubUrl ? `${p.title} GitHub` : 'View in Projects'
}));

// Dynamically index all Experience & Education timeline entries
const DYNAMIC_JOURNEY_CHUNKS: RAGDocumentChunk[] = [
  ...PORTFOLIO_DATA.journey.experience
    .filter((exp) => exp.id !== 'oasis-infobyte-intern')
    .map((exp) => ({
      id: `exp-${exp.id}`,
      category: 'experience' as const,
      title: `${exp.title} at ${exp.organization} (${exp.period})`,
      keywords: [
        exp.title.toLowerCase(),
        exp.organization.toLowerCase(),
        'experience',
        'internship',
        'work',
        ...exp.skills.map((s) => s.toLowerCase()),
      ],
      content: `Role: ${exp.title} at ${exp.organization} (${exp.period}, ${exp.location || 'Remote'}).
Summary: ${exp.description}
Highlights: ${(exp.highlights || []).join(' ')}
Skills Applied: ${exp.skills.join(', ')}.`,
      sourceUrl: '#journey',
      sourceLabel: 'Career Trajectory'
    })),
  ...PORTFOLIO_DATA.journey.education.map((edu) => ({
    id: `edu-${edu.id}`,
    category: 'education' as const,
    title: `${edu.title} — ${edu.organization} (${edu.period})`,
    keywords: [
      edu.title.toLowerCase(),
      edu.organization.toLowerCase(),
      'education',
      'degree',
      'college',
      'university',
      'pgdm',
      'mba',
      'jagsom',
      'gtu',
      'be',
      ...edu.skills.map((s) => s.toLowerCase()),
    ],
    content: `Degree: ${edu.title} at ${edu.organization} (${edu.location || 'India'}, ${edu.period} — ${edu.badge || ''}).
Details: ${edu.description}
Highlights: ${(edu.highlights || []).join(' ')}
Focus Areas: ${edu.skills.join(', ')}.`,
    sourceUrl: '#journey',
    sourceLabel: 'Academic Background'
  }))
];

// Dynamically index High-Importance certificates individually + Core groups
const DYNAMIC_HIGH_CERT_CHUNKS: RAGDocumentChunk[] = PORTFOLIO_DATA.certificates
  .filter((c) => c.importance === 'High')
  .map((c) => ({
    id: `high-cert-${c.id}`,
    category: 'certificate' as const,
    title: `${c.title} (${c.issuer})`,
    keywords: [
      c.title.toLowerCase(),
      c.issuer.toLowerCase(),
      c.category.toLowerCase(),
      'certificate',
      'certification',
      ...c.skills.map((s) => s.toLowerCase()),
    ],
    content: `High-Impact Verified Credential: ${c.title} issued by ${c.issuer} (${c.date}).
Category: ${c.category} (${c.activityType}).
Details: ${c.description || ''}
Validated Skills: ${c.skills.join(', ')}.`,
    sourceUrl: '#certificates',
    sourceLabel: 'Inspect Certificate Proof'
  }));

export const RAG_KNOWLEDGE_CORPUS: RAGDocumentChunk[] = [
  ...CURATED_CHUNKS,
  ...DYNAMIC_PROJECT_CHUNKS,
  ...DYNAMIC_JOURNEY_CHUNKS,
  ...DYNAMIC_HIGH_CERT_CHUNKS,
];
