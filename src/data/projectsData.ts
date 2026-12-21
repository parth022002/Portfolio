import type { Project } from './portfolioData';

export const COMPLETED_PROJECTS: Project[] = [
  {
    "id": "opstrail-ai",
    "number": "01",
    "title": "OpsTrail AI",
    "tagline": "Local-First AI Process Intelligence, Process Mining & Operations Governance Platform",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 1",
    "projectType": "PERSONAL",
    "img": "/Feature Project/OpsTrail - AI Powered Process Intelligence/01_landing_hero.jpg",
    "images": [
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/01_landing_hero.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/03_process_discovery_map.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/08_operations_kpis_m01_m17.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/04_workspace_quarantine_upload.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/06_evidence_investigations.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/05_improvements_register.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/07_p1_gates_local_ai.jpg",
      "/Feature Project/OpsTrail - AI Powered Process Intelligence/02_agentic_rag_guide.jpg"
    ],
    "imageCaptions": [
      "OpsTrail AI — Landing Hero & Zero-Cost Local-First Architecture Schematic",
      "OpsTrail AI — Directly-Follows Process Discovery Map (1,200 Cases, 10,304 Events, 24 Variants)",
      "OpsTrail AI — Governed Operations KPI Dashboard (M01–M17 with Observed vs Computed Lineage)",
      "OpsTrail AI — Quarantine-First Secure Upload Staging Across 13+ Event Log Formats",
      "OpsTrail AI — Evidence-Backed Cohort Investigations (Ping-Pong vs SLA Breach & P90 Cycle Time)",
      "OpsTrail AI — Improvement Actions Register & Before/After Observational Comparison (12.79% → 4.78%)",
      "OpsTrail AI — Gated P1 Delay-Risk ML (scikit-learn), SimPy Queue Simulation & LangGraph Process Analyst",
      "OpsTrail AI — Floating Agentic RAG Project Guide (LangGraph + TF-IDF + Cited SOP Retrieval)"
    ],
    "liveUrl": "https://frontend-angular-lime.vercel.app/",
    "githubUrl": "https://github.com/parth022002/opstrail-ai",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Transforms raw multi-format IT incident logs into reproducible directly-follows process maps and 17 governed KPIs (M01–M17) at $0 default operating cost, isolating ping-pong rework bottlenecks tracked from 12.79% down to 4.78% across longitudinal cohorts.",
    "technicalSummary": "Full-stack local-first process intelligence POC built with Angular 21 (TypeScript strict, Plotly.js), FastAPI, PostgreSQL 16, SQLAlchemy 2, DuckDB, PyArrow, Pandera, and an AGPL-free defusedxml IEEE 1849 XES parser—pairing a human-approval LangGraph Process Analyst, TF-IDF Agentic RAG Guide, point-in-time scikit-learn delay-risk models, and multi-seed SimPy queue simulations.",
    "problemStatement": "IT service desks receive fragmented multi-format incident exports riddled with injection risks, opaque queue ping-pong loops, invented SLA numbers, and unsafe cloud LLM wrappers that leak ticket data or fabricate metrics.",
    "highlights": [
      "Turns 13+ event-log formats (CSV, TSV, .xlsx, JSON/JSONL/NDJSON, Parquet, YAML, XML/XES, .log/.txt, .gz) into deterministic DFGs, Pandera readiness audits & 17 versioned KPIs (M01–M17) via DuckDB & defusedxml XES.",
      "Quarantine-first uploads (magic-byte sniffing, XXE/DTD blocking, macro guards, CSV formula neutralization), 4-role RBAC, If-Match locking, HMAC exports, and LangGraph human-approval AI with <untrusted_event_data> prompt-injection delimiters.",
      "Validated on 1,200 baseline cases (10,304 events, 24 variants) & 1,000 follow-up cases; backed by 57 OpenAPI 3.1 paths, 14 ADRs, 5 Alembic migrations, 44/44 pytest backend tests, 7/7 Angular tests, and 3/3 Playwright E2E suites."
    ],
    "solutionArchitecture": "Angular 21 SPA -> FastAPI Monolith (RBAC, Quarantine Upload, Optimistic Locking, Cost Guard) -> opstrail_analytics (Pandera + DuckDB + PyArrow + defusedxml IEEE 1849 XES) -> PostgreSQL 16 / Neon + LangGraph Process Analyst (Ollama qwen3:4b / BYOK) & Agentic TF-IDF RAG + scikit-learn Delay-Risk ML + SimPy Queue Simulator.",
    "techStack": [
      "Angular 21",
      "FastAPI",
      "DuckDB",
      "PostgreSQL 16",
      "LangGraph",
      "Pandera & PyArrow",
      "scikit-learn & SimPy",
      "Ollama (qwen3:4b)"
    ],
    "keyMetrics": [
      {
        "label": "KPI & Format Coverage",
        "value": "M01–M17 · 13+ Formats"
      },
      {
        "label": "Verification Battery",
        "value": "44 API + 7 Unit + 3 E2E"
      },
      {
        "label": "M11 Ping-Pong Tracked",
        "value": "12.79% → 4.78%"
      }
    ],
    "relatedSkills": [
      "Process Intelligence",
      "Business Analysis",
      "Operations Analytics",
      "Python (Programming Language)",
      "FastAPI",
      "DuckDB",
      "PostgreSQL",
      "AI Agents",
      "LangGraph",
      "Machine Learning",
      "Angular",
      "TypeScript"
    ]
  },
  {
    "id": "metrichawk",
    "number": "02",
    "title": "MetricHawk",
    "tagline": "Product Intelligence, Experiment Governance & Telemetry Assurance Platform",
    "category": "Business Analytics & Strategy",
    "status": "Live Demo",
    "importanceLevel": "Level 1",
    "projectType": "PERSONAL",
    "img": "/Feature Project/MetricHawk - Product Intelligence Platform/01_landing_hero.jpg",
    "images": [
      "/Feature Project/MetricHawk - Product Intelligence Platform/01_landing_hero.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/02_workspace_overview.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/03_all_in_one_autopilot.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/04_web_audit_sdk.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/05_health_ml_cohorts.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/06_experiments_roi_attribution.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/07_event_quality_centre.jpg",
      "/Feature Project/MetricHawk - Product Intelligence Platform/08_experiment_preflight_gate.jpg"
    ],
    "imageCaptions": [
      "MetricHawk — Landing View & HawkTrace Schema & PII Guard",
      "MetricHawk — Workspace Control Center & Telemetry Volume Overview",
      "MetricHawk — All-in-One Studio Auto-Pilot & Verified Executive Summary",
      "MetricHawk — HawkAudit-Web Public Site Tracker & Contract Scanner",
      "MetricHawk — HawkPredict-sBG Cohort Survival Forecast & Activation Funnel",
      "MetricHawk — Experiment Integrity Check (SRM++, CACE, CUPED, mSPRT & Markov-Shapley Attribution)",
      "MetricHawk — Event Quality Centre (HawkTrace + HawkDrift-PSI Diagnostics)",
      "MetricHawk — Experiment Preflight Gate (Fail-Closed SRM++ Verification)"
    ],
    "liveUrl": "https://metrichawk.vercel.app/",
    "githubUrl": "https://github.com/parth022002/metrichawk",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Prevents flawed product decisions and false A/B winners by automatically suppressing unsafe variance reduction and blocking unreliable executive KPI summaries whenever upstream telemetry drift or instrumentation faults occur.",
    "technicalSummary": "End-to-end product analytics and experiment-governance platform (Next.js 15 frontend with 38 routes, FastAPI backend, PostgreSQL) orchestrating a 5-stage dependency pipeline (Data Quality → ML Cohorts → Causal Experimentation → Attribution → AI Synthesis) with a read-only AI claim verifier.",
    "problemStatement": "Product teams routinely ship bad rollouts because standard analytics suites render confident KPIs and A/B test winners over broken event schemas, sample ratio mismatch (SRM), peeking bias, and unverified AI summaries.",
    "highlights": [
      "5-stage dependency pipeline (Data Quality → ML Cohorts → Causal Experimentation → Attribution → AI Synthesis) that blocks downstream winner claims on upstream telemetry faults.",
      "Stratified SRM detection (Bonferroni-Holm chi-square), SMD covariate balance, ITT vs. CACE, CUPED/CUPAC variance reduction, mSPRT sequential testing, PSI/JS drift & Fader-Hardie sBG LTV forecasting.",
      "Read-only AI claim verifier failing closed against stored runs, secured with PostgreSQL RLS, HMAC-hashed keys, PII quarantine, SSRF-safe scanning, and 64 backend + 7 SDK tests."
    ],
    "solutionArchitecture": "Next.js 15 App Router (38 routes) -> FastAPI ASGI backend -> 5-Stage Governance Pipeline (HawkTrace Schema & PSI/JSD Drift, HawkPredict sBG LTV & L2 Logistic Drivers, HawkGuard-SRM++ & CUPED/CUPAC/mSPRT, Markov-Shapley Attribution, Read-Only AI Claim Verifier) -> PostgreSQL with Row-Level Security.",
    "techStack": [
      "Next.js 15",
      "FastAPI",
      "PostgreSQL (RLS)",
      "Python",
      "TypeScript",
      "Causal Inference",
      "ML & sBG LTV",
      "TailwindCSS"
    ],
    "keyMetrics": [
      {
        "label": "Frontend Routes",
        "value": "38 Routes"
      },
      {
        "label": "Test Coverage",
        "value": "64 Backend + 7 SDK"
      },
      {
        "label": "AI Brief Grounding",
        "value": "100% Fail-Closed"
      }
    ],
    "relatedSkills": [
      "Product Analytics",
      "Experimentation & A/B Testing",
      "Causal Inference",
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Data Quality",
      "Business Analytics"
    ]
  },
  {
    "id": "procurax",
    "number": "03",
    "title": "ProcuraX",
    "tagline": "Agentic AI for Supply Chain & Procurement Decision Intelligence",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 1",
    "projectType": "PERSONAL",
    "img": "/Feature Project/ProcuraX - Agentic AI for Supply Chain & Procurement Decision Intelligence/deployed_hero.png",
    "images": [
      "/Feature Project/ProcuraX - Agentic AI for Supply Chain & Procurement Decision Intelligence/deployed_hero.png",
      "/Feature Project/ProcuraX - Agentic AI for Supply Chain & Procurement Decision Intelligence/deployed_full.png",
      "/Feature Project/ProcuraX - Agentic AI for Supply Chain & Procurement Decision Intelligence/Screenshot 2026-11-24 225608.png",
      "/Feature Project/ProcuraX - Agentic AI for Supply Chain & Procurement Decision Intelligence/Screenshot 2026-11-24 225628.png"
    ],
    "imageCaptions": [
      "ProcuraX — Live Application Landing View",
      "ProcuraX — Full Platform Architecture & Interactive Interface",
      "ProcuraX — Live System Walkthrough & Feature View (225608)",
      "ProcuraX — Live System Walkthrough & Feature View (225628)"
    ],
    "liveUrl": "https://procurax-five.vercel.app/",
    "githubUrl": "https://github.com/parth022002/ProcuraX",
    "linkedinUrl": "https://lnkd.in/p/dgsGRphu",
    "businessImpact": "Assesses revenue exposure, mitigation costs, supplier risks, and operational continuity through executive KPI dashboards and explainable human-in-the-loop procurement workflows.",
    "technicalSummary": "Agentic AI platform integrating external disruption signals, predictive risk assessment, multi-tier BOM analysis, inventory runway calculations, scenario-based optimization, hybrid RAG, and human-in-the-loop approvals.",
    "problemStatement": "Supply chain and procurement teams struggle to anticipate cascading multi-tier BOM risks, calculate true inventory runway during disruptions, and balance switching costs with explainable auditability.",
    "highlights": [
      "Integrates external disruption signals, predictive risk assessment, and multi-tier Bill-of-Materials (BOM) analysis to pinpoint supply-chain vulnerabilities.",
      "Executes inventory runway calculations, scenario-based optimization, hybrid RAG grounding, and human-in-the-loop approval workflows for explainable procurement decisions.",
      "Surfaces executive KPI dashboards tracking revenue exposure, mitigation costs, supplier risks, and operational continuity."
    ],
    "solutionArchitecture": "FastAPI ASGI backend orchestrating multi-agent state graphs -> Neon Serverless PostgreSQL persistence -> Hybrid RAG document embedding -> React 19 / TypeScript responsive executive cockpit on Vercel.",
    "techStack": [
      "FastAPI",
      "Python",
      "LangGraph",
      "Neon PostgreSQL",
      "RAG",
      "React 19",
      "TypeScript",
      "TailwindCSS"
    ],
    "keyMetrics": [
      {
        "label": "Risk Scope",
        "value": "Multi-Tier BOM"
      },
      {
        "label": "Optimization",
        "value": "Scenario Engine"
      },
      {
        "label": "Governance",
        "value": "Human-in-the-Loop"
      }
    ],
    "relatedSkills": [
      "Python (Programming Language)",
      "FastAPI",
      "LangGraph",
      "AI Agents",
      "Supply Chain Management",
      "Procurement & Supplier Risk",
      "PostgreSQL",
      "React.js",
      "TypeScript"
    ]
  },
  {
    "id": "marketscope",
    "number": "04",
    "title": "MarketScope.io",
    "tagline": "AI-Powered Multi-Asset Investment Research & Decision Support",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 1",
    "projectType": "PERSONAL",
    "img": "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/deployed_hero.png",
    "images": [
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/deployed_hero.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/portfolio_featured.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/deployed_full.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/Screenshot 2026-11-24 224946.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/Screenshot 2026-11-24 224956.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/Screenshot 2026-11-24 225010.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/Screenshot 2026-11-24 225028.png",
      "/Feature Project/MarketScope.io - AI Powered Multi - Assest Investment Research & Decision Support/Screenshot 2026-11-24 225050.png"
    ],
    "imageCaptions": [
      "MarketScope.io — Live Application Landing View",
      "MarketScope.io — Feature Spotlight & UI Design Overview",
      "MarketScope.io — Full Platform Architecture & Interactive Interface",
      "MarketScope.io — Live System Walkthrough & Feature View (224946)",
      "MarketScope.io — Live System Walkthrough & Feature View (224956)",
      "MarketScope.io — Live System Walkthrough & Feature View (225010)",
      "MarketScope.io — Live System Walkthrough & Feature View (225028)",
      "MarketScope.io — Live System Walkthrough & Feature View (225050)"
    ],
    "liveUrl": "https://marketscope-two.vercel.app/",
    "githubUrl": "https://github.com/parth022002/marketscope",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Unifies market data, financial-statement analysis, peer valuation, DuPont ROE decomposition, and cited AI company research into a transparent quantitative scoring framework.",
    "technicalSummary": "Full-stack multi-asset investment research and decision-support platform pairing a weighted scoring engine (35% fundamental quality, 25% growth momentum, 20% technical trends, 20% sentiment) with interactive charts and virtual paper trading.",
    "problemStatement": "Equity and multi-asset analysts spend hours switching across disconnected market feeds, ratio spreadsheets, technical charts, and sentiment news without an integrated research workflow.",
    "highlights": [
      "Quantitative scoring engine weighting fundamental quality (35%), growth momentum (25%), technical trends (20%), and sentiment (20%) into a normalized research score.",
      "Brings together financial-statement analysis, peer valuation, DuPont analysis, technical screening, and interactive charting in one workspace.",
      "Integrates cited AI-assisted company research (Gemini & OpenRouter) alongside virtual paper trading over live WebSockets, Twelve Data, and Financial Modeling Prep feeds."
    ],
    "solutionArchitecture": "Next.js & React frontend -> FastAPI / Python quantitative engine -> PostgreSQL store + WebSockets -> Twelve Data, Financial Modeling Prep, Gemini & OpenRouter.",
    "techStack": [
      "Next.js",
      "React",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "WebSockets",
      "Twelve Data",
      "Financial Modeling Prep",
      "Gemini & OpenRouter"
    ],
    "keyMetrics": [
      {
        "label": "Scoring Engine",
        "value": "35 / 25 / 20 / 20"
      },
      {
        "label": "Research Toolkit",
        "value": "DuPont · Peer Comps"
      },
      {
        "label": "Simulation Mode",
        "value": "Paper Trading"
      }
    ],
    "relatedSkills": [
      "Data Analysis",
      "Business Intelligence (BI)",
      "Python (Programming Language)",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Generative AI"
    ]
  },
  {
    "id": "canteen-optimization",
    "number": "05",
    "title": "College Canteen Inventory, Sales & Wastage Optimization System",
    "tagline": "Operations Management & Demand Forecasting Capstone",
    "category": "Business Analytics & Strategy",
    "status": "Case Study",
    "importanceLevel": "Level 1",
    "projectType": "ACADEMIC",
    "img": "/Feature Project/College Canteen inventory, Sales and wastage optimization system/01_Canteen_ICMS_Introduction.png",
    "images": [
      "/Feature Project/College Canteen inventory, Sales and wastage optimization system/01_Canteen_ICMS_Introduction.png",
      "/Feature Project/College Canteen inventory, Sales and wastage optimization system/02_The_Canteen_Problem.png",
      "/Feature Project/College Canteen inventory, Sales and wastage optimization system/03_The_ICMS_Solution.png",
      "/Feature Project/College Canteen inventory, Sales and wastage optimization system/04_Key_Benefits.png",
      "/Feature Project/College Canteen inventory, Sales and wastage optimization system/05_Business_Impact.png"
    ],
    "imageCaptions": [
      "College Canteen Inventory, Sales & Wastage Optimization System — System Introduction & Core Framework",
      "College Canteen Inventory, Sales & Wastage Optimization System — Operational Problem & Demand Modeling",
      "College Canteen Inventory, Sales & Wastage Optimization System — Optimization Solution & Workflow Design",
      "College Canteen Inventory, Sales & Wastage Optimization System — Key Benefits & Execution Metrics",
      "College Canteen Inventory, Sales & Wastage Optimization System — Strategic Business Impact & Outcomes"
    ],
    "businessImpact": "Identified ₹3.96 lakh in annual food wastage across preparation categories and designed optimized AS-IS / TO-BE workflows with demand-driven inventory controls targeting >=50% waste reduction.",
    "technicalSummary": "Comprehensive Business Requirements Document (BRD), operational process analysis, Economic Order Quantity (EOQ) replenishment modeling, and executive KPI framework designed for institutional dining facilities.",
    "problemStatement": "High-volume college canteens suffer from unscientific procurement schedules, volatile student footfall, and poor shelf-life tracking, causing severe financial leakage and food waste.",
    "highlights": [
      "Quantified ₹3.96 lakh annual food spoilage through root-cause Pareto analysis and demand variation tracking.",
      "Engineered streamlined AS-IS and TO-BE workflows establishing safety stock buffers and batch preparation controls.",
      "Defined executive KPI monitoring frameworks tracking waste percentage, inventory turnover ratio, and food cost variance."
    ],
    "solutionArchitecture": "Audited multi-point sales & inventory data -> Applied ABC/XYZ classification on menu items -> Designed EOQ replenishment models -> Formulated BRD specifications for institutional ERP adoption.",
    "techStack": [
      "Business Requirements (BRD)",
      "Operations Management",
      "Inventory Control",
      "Process Mapping",
      "Excel Modeling",
      "KPI Dashboards"
    ],
    "keyMetrics": [
      {
        "label": "Annual Wastage Identified",
        "value": "₹3.96 Lakh"
      },
      {
        "label": "Target Waste Reduction",
        "value": "≥ 50%"
      },
      {
        "label": "Inventory Audit Accuracy",
        "value": "100% Mapped"
      }
    ],
    "relatedSkills": [
      "Business Analytics",
      "Operations Management",
      "Supply Chain",
      "BRD Writing",
      "Inventory Optimization",
      "Process Optimization"
    ]
  },
  {
    "id": "metro-crowd-management",
    "number": "06",
    "title": "Queue & Crowd Management System in Bengaluru Metro Yellow Line",
    "tagline": "Operations Management & Passenger Queue Study — Bengaluru Metro Yellow Line",
    "category": "Business Analytics & Strategy",
    "status": "Case Study",
    "importanceLevel": "Level 1",
    "projectType": "ACADEMIC",
    "img": "/Feature Project/Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line/Bengaluru Metro Yellow Line Insights-1.png",
    "images": [
      "/Feature Project/Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line/Bengaluru Metro Yellow Line Insights-1.png",
      "/Feature Project/Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line/Bengaluru Metro Crowd Management Infographic-2.png",
      "/Feature Project/Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line/Bengaluru Metro Queue Management Infographic-4.png",
      "/Feature Project/Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line/Bengaluru Metro Queue Management Infographic-5.png",
      "/Feature Project/Analysis of Queue & Crowd Management System in Bengaluru Metro Yellow Line/Bengaluru Metro Yellow Line Project Showcase-3.png"
    ],
    "imageCaptions": [
      "Queue & Crowd Management System in Bengaluru Metro Yellow Line — Bengaluru Metro Yellow Line Insights 1",
      "Queue & Crowd Management System in Bengaluru Metro Yellow Line — Bengaluru Metro Crowd Management Infographic 2",
      "Queue & Crowd Management System in Bengaluru Metro Yellow Line — Bengaluru Metro Queue Management Infographic 4",
      "Queue & Crowd Management System in Bengaluru Metro Yellow Line — Bengaluru Metro Queue Management Infographic 5",
      "Queue & Crowd Management System in Bengaluru Metro Yellow Line — Bengaluru Metro Yellow Line Project Showcase 3"
    ],
    "businessImpact": "Evaluated evening-peak ticket-counter, security, and platform bottlenecks at Electronic City station and framed actionable interventions spanning digital ticketing, queue layout, feeder coordination, and AI/sensor crowd monitoring.",
    "technicalSummary": "Operations Management study applying descriptive research, convenience sampling, passenger interactions, queue observations, and approximate wait-time checks to assess projected passenger demand versus train and station capacity.",
    "problemStatement": "Rapid transit corridors serving major tech hubs experience acute evening-peak congestion across ticketing, security screening, and platform boarding zones.",
    "highlights": [
      "Conducted focused observational fieldwork at Electronic City station during evening peak hours using convenience sampling, passenger interactions, and approximate wait-time checks.",
      "Examined bottlenecks across ticket counters, security checkpoints, and platform zones against projected passenger demand and train/station capacity.",
      "Recommended digital ticketing, improved queue layouts, peak-hour staffing, clearer wayfinding, feeder coordination, and sensor/AI-assisted crowd monitoring (noting observational scope and limited sampling duration)."
    ],
    "solutionArchitecture": "Evening-peak observational study & convenience sampling -> Ticket-counter/security/platform bottleneck analysis -> Capacity vs demand review -> Operational & sensor/AI recommendations.",
    "techStack": [
      "Operations Management",
      "Queuing Theory",
      "Process Engineering",
      "Capacity Planning",
      "Statistical Analysis",
      "Transportation Analytics"
    ],
    "keyMetrics": [
      {
        "label": "Study Site",
        "value": "Electronic City"
      },
      {
        "label": "Methodology",
        "value": "Observational Peak"
      },
      {
        "label": "Scope Note",
        "value": "Limited Sampling"
      }
    ],
    "relatedSkills": [
      "Operations Management",
      "Operations Analytics",
      "Statistical Analysis",
      "Business Analysis",
      "Stakeholder Management"
    ]
  },
  {
    "id": "kivo",
    "number": "07",
    "title": "KIVO Intelligence Platform",
    "tagline": "Evidence-First 4-Studio AI Workspace with Corrective Agentic RAG (CRAG)",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "PERSONAL",
    "img": "/Feature Project/KIVO - Intelligence Platform/01_deployed_hero.jpg",
    "images": [
      "/Feature Project/KIVO - Intelligence Platform/01_deployed_hero.jpg",
      "/Feature Project/KIVO - Intelligence Platform/02_four_studios_overview.png",
      "/Feature Project/KIVO - Intelligence Platform/03_deployed_full.jpg",
      "/Feature Project/KIVO - Intelligence Platform/04_project_architecture.jpg",
      "/Feature Project/KIVO - Intelligence Platform/05_user_journey.jpg"
    ],
    "imageCaptions": [
      "KIVO Intelligence Platform — Deployed Hero & Grounded AI Study Assistant Preview",
      "KIVO Intelligence Platform — Four Connected Studios (Learn, Research, Insight & Case)",
      "KIVO Intelligence Platform — Full Production Landing Showcase",
      "KIVO Intelligence Platform — Modular System Architecture Blueprint",
      "KIVO Intelligence Platform — End-to-End Learning & Knowledge User Journey"
    ],
    "liveUrl": "https://kivo-weld-sigma.vercel.app/",
    "githubUrl": "https://github.com/parth022002/kivo-intelligence-platform",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Eliminates unverified AI hallucinations for students, researchers, and analysts at $0/month operating cost by unifying 4 live intelligence studios with server-verified [S1] citations, deterministic CSV anomaly audits, and Best/Base/Worst expected-value scenario math.",
    "technicalSummary": "Full-stack AI workspace (v0.2.0) built with Next.js 15, FastAPI, PostgreSQL 18 (pgvector 0.8.7), Groq-to-OpenRouter failover, and local RapidOCR 1.4.4—shipping 20 web routes, 67 API handlers across 10 routers, and 33 database tables with cyclic LangGraph Corrective Agentic RAG (CRAG).",
    "problemStatement": "Conventional AI chatbots invent plausible answers with zero page-level provenance, skip active learning pedagogy, fabricate spreadsheet statistics, and leak uploaded private files due to weak multi-tenant isolation.",
    "highlights": [
      "Unites 4 live studios (Learn, Research, Insight, Case) with a self-correcting LangGraph CRAG copilot (Okapi BM25 + RRF retrieval, AST-only safe_calculate, server-verified [S1] citations & Best/Base/Worst EV modeling).",
      "Enforces FORCE ROW LEVEL SECURITY across 32 tenant tables via non-owner NOBYPASSRLS role (kivo_app), private Cloudflare R2 storage (public access verified HTTP 401), local RapidOCR 1.4.4, and <untrusted_source_evidence> prompt-injection boundaries.",
      "Deployed at $0/month on Vercel, Render, Neon, R2, and Upstash Redis; backed by 20 web routes, 67 API handlers, 9 ADRs, 4 Alembic migrations, 30 passing pytest tests, and clean secret scans across 140 files."
    ],
    "solutionArchitecture": "Next.js 15 App Router (20 routes) -> FastAPI Monolith (67 handlers / 10 routers, Upstash Redis rate limiting) -> LangGraph CRAG Workflow (Okapi BM25 + RRF, RapidOCR 1.4.4, Groq -> OpenRouter gateway, AST math & deterministic |z| > 3 CSV auditor) -> Neon PostgreSQL 18 (pgvector 0.8.7, 32 FORCE RLS tables) & private Cloudflare R2.",
    "techStack": [
      "Next.js 15",
      "FastAPI",
      "PostgreSQL 18 (pgvector & RLS)",
      "LangGraph CRAG",
      "RapidOCR",
      "Upstash Redis",
      "Cloudflare R2",
      "TypeScript"
    ],
    "keyMetrics": [
      {
        "label": "Routes & Handlers",
        "value": "20 Web · 67 API"
      },
      {
        "label": "Tenant DB Security",
        "value": "32 FORCE RLS Tables"
      },
      {
        "label": "Operating Cost & Tests",
        "value": "$0/mo · 30 Pytest"
      }
    ],
    "relatedSkills": [
      "Generative AI",
      "AI Agents",
      "Large Language Models (LLMs)",
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Python (Programming Language)",
      "Optical Character Recognition (OCR)",
      "Data Analysis"
    ]
  },
  {
    "id": "proctorshield",
    "number": "08",
    "title": "ProctorShield",
    "tagline": "AI-Powered Real-Time Remote Examination Integrity Platform",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "ACADEMIC",
    "img": "/Feature Project/ProctorShield/portfolio_featured.png",
    "images": [
      "/Feature Project/ProctorShield/portfolio_featured.png",
      "/Feature Project/ProctorShield/deployed_full.png"
    ],
    "imageCaptions": [
      "ProctorShield — Feature Spotlight & UI Design Overview",
      "ProctorShield — Full Platform Architecture & Interactive Interface"
    ],
    "liveUrl": "https://proctor-shield-phi.vercel.app/",
    "githubUrl": "https://github.com/parth022002/ProctorShield",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Strengthens online examination integrity by automating suspicious-activity detection across video streams using computer vision anomaly detection and Bayesian risk scoring.",
    "technicalSummary": "AI-powered online proctoring platform combining Flask, TensorFlow, MediaPipe FaceMesh, and WebRTC for real-time examination monitoring, anomaly detection, and Bayesian risk scoring.",
    "problemStatement": "Remote online assessments face impersonation and unmonitored malpractice risks when relying solely on manual invigilation.",
    "highlights": [
      "Real-time WebRTC video examination monitoring backed by Python Flask and TensorFlow models.",
      "Integrates MediaPipe FaceMesh facial landmark tracking to detect off-frame gaze and anomalous head/face patterns.",
      "Computes structured Bayesian risk scoring to flag potentially suspicious exam activities for integrity review."
    ],
    "solutionArchitecture": "WebRTC browser stream -> Flask server -> TensorFlow & MediaPipe FaceMesh inference -> Anomaly detection & Bayesian risk scoring.",
    "techStack": [
      "Python",
      "Flask",
      "TensorFlow",
      "MediaPipe FaceMesh",
      "WebRTC"
    ],
    "keyMetrics": [
      {
        "label": "Vision Pipeline",
        "value": "MediaPipe FaceMesh"
      },
      {
        "label": "Risk Engine",
        "value": "Bayesian Scoring"
      },
      {
        "label": "Transport",
        "value": "Real-Time WebRTC"
      }
    ],
    "relatedSkills": [
      "Python (Programming Language)",
      "TensorFlow",
      "Machine Learning",
      "WebRTC",
      "OpenCV"
    ]
  },
  {
    "id": "madirae",
    "number": "09",
    "title": "Madirae & Co",
    "tagline": "Digital Brand & Product-Intelligence Experience for Indian Spirits & Wines",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "ACADEMIC",
    "img": "/Feature Project/Madirae & Co - Alcohol Brand Analysis/deployed_full.png",
    "images": [
      "/Feature Project/Madirae & Co - Alcohol Brand Analysis/deployed_full.png",
      "/Feature Project/Madirae & Co - Alcohol Brand Analysis/Screenshot 2026-11-24 224625.png",
      "/Feature Project/Madirae & Co - Alcohol Brand Analysis/Screenshot 2026-11-24 224645.png",
      "/Feature Project/Madirae & Co - Alcohol Brand Analysis/Screenshot 2026-11-24 224700.png"
    ],
    "imageCaptions": [
      "Madirae & Co — Full Platform Architecture & Interactive Interface",
      "Madirae & Co — Live System Walkthrough & Feature View (224625)",
      "Madirae & Co — Live System Walkthrough & Feature View (224645)",
      "Madirae & Co — Live System Walkthrough & Feature View (224700)"
    ],
    "liveUrl": "https://madirae.vercel.app/",
    "githubUrl": "https://github.com/parth022002/madirae",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Transforms craft beverage discovery across 40 products in seven categories through interactive 3D bottle inspection, flavour matching, AI-assisted mixology, and location-aware age compliance.",
    "technicalSummary": "Premium digital brand and product-intelligence platform built with Next.js 15, React 19, Three.js, GSAP, Framer Motion, and Tailwind CSS for Indian wines, craft beverages, and artisanal spirits.",
    "problemStatement": "Artisanal Indian wine and spirit labels need engaging product storytelling, flavour discovery, cocktail guidance, and strict age/region compliance in one cohesive digital experience.",
    "highlights": [
      "Documents a curated 40-product catalog across 7 categories detailing pricing, regional origin, alcohol content, tasting profiles, and specifications.",
      "Delivers interactive Three.js 3D bottle visualizations, flavour matching, cocktail recommendations, and AI-assisted mixology.",
      "Enforces dedicated age-verification and location-aware compliance workflows alongside GSAP and Framer Motion transitions."
    ],
    "solutionArchitecture": "Next.js 15 & React 19 -> Three.js 3D Bottle Visualizer + GSAP / Framer Motion -> Age & Location Compliance Gate -> Tailwind CSS.",
    "techStack": [
      "Next.js 15",
      "React 19",
      "Three.js",
      "GSAP",
      "Framer Motion",
      "Tailwind CSS"
    ],
    "keyMetrics": [
      {
        "label": "Catalog Scope",
        "value": "40 Products · 7 Cats"
      },
      {
        "label": "3D Experience",
        "value": "Three.js + GSAP"
      },
      {
        "label": "Compliance",
        "value": "Age & Geo Gate"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "React",
      "Three.js",
      "GSAP",
      "TypeScript",
      "Frontend Engineering",
      "UI/UX"
    ]
  },
  {
    "id": "foodcue",
    "number": "10",
    "title": "FoodCue",
    "tagline": "Local-First Packaged-Food Label Intelligence Specification & Pantry Prototype",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "PERSONAL",
    "img": "/Feature Project/FoodCue - Food Understanding & Reminder/deployed_hero.png",
    "images": [
      "/Feature Project/FoodCue - Food Understanding & Reminder/deployed_hero.png",
      "/Feature Project/FoodCue - Food Understanding & Reminder/portfolio_featured.png",
      "/Feature Project/FoodCue - Food Understanding & Reminder/deployed_full.png"
    ],
    "imageCaptions": [
      "FoodCue — Live Application Landing View",
      "FoodCue — Feature Spotlight & UI Design Overview",
      "FoodCue — Full Platform Architecture & Interactive Interface"
    ],
    "liveUrl": "https://food-cue.vercel.app/",
    "githubUrl": "https://github.com/parth022002/FoodCue",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Establishes a privacy-first safety specification requiring explicit user confirmation of product identity and label version before displaying decoded ingredient, allergen, and nutrition data.",
    "technicalSummary": "Detailed product, technical, privacy, safety, and release specification (plus pantry prototype) designing camera/photo/gallery/manual SmartScan for barcode/QR/GS1 decoding and local OCR label extraction, with AI assistance and web research deferred to Phase 2.",
    "problemStatement": "Packaged-food scanning apps often trust noisy OCR parses blindly or upload household pantry photos to remote servers without verifying product/label accuracy.",
    "highlights": [
      "Authored comprehensive product, technical, privacy, safety, and release specification serving as the formal development baseline.",
      "SmartScan workflow designed for camera, photo, gallery, or manual input to decode barcodes/QR/GS1 data and extract text via local OCR with mandatory user confirmation before showing allergen/nutrition panels.",
      "Companion prototype covers pantry inventory, expiry dates, reminders, and shopping lists; AI assistance and web research are explicitly deferred to Phase 2."
    ],
    "solutionArchitecture": "Product/Safety Specification Baseline -> SmartScan Barcode/QR/GS1 & Local OCR Design -> Mandatory User Identity Confirmation -> Pantry/Expiry/Shopping Prototype (Phase 2: AI/Web Deferred).",
    "techStack": [
      "Product Specification",
      "Local OCR",
      "Barcode / QR / GS1",
      "Next.js",
      "React",
      "TypeScript"
    ],
    "keyMetrics": [
      {
        "label": "Safety Gate",
        "value": "User Confirm Label"
      },
      {
        "label": "Maturity Scope",
        "value": "Spec + Prototype"
      },
      {
        "label": "Phase 2 Roadmap",
        "value": "AI & Web Deferred"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "TypeScript",
      "Computer Vision",
      "OCR",
      "Product Design",
      "AI Engineering"
    ]
  },
  {
    "id": "unnati",
    "number": "11",
    "title": "UNNATI",
    "tagline": "AI Career-Development, Skill-Gap & Opportunity Growth Companion",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "PERSONAL",
    "img": "/Feature Project/UNNATI - Your Growth Companion/deployed_hero.png",
    "images": [
      "/Feature Project/UNNATI - Your Growth Companion/deployed_hero.png",
      "/Feature Project/UNNATI - Your Growth Companion/portfolio_featured.png",
      "/Feature Project/UNNATI - Your Growth Companion/homepage.png",
      "/Feature Project/UNNATI - Your Growth Companion/assessment-hub.png",
      "/Feature Project/UNNATI - Your Growth Companion/career-explorer.png",
      "/Feature Project/UNNATI - Your Growth Companion/deployed_full.png",
      "/Feature Project/UNNATI - Your Growth Companion/interview-studio.png",
      "/Feature Project/UNNATI - Your Growth Companion/learning-hub.png",
      "/Feature Project/UNNATI - Your Growth Companion/resume-management.png",
      "/Feature Project/UNNATI - Your Growth Companion/talent-marketplace.png"
    ],
    "imageCaptions": [
      "UNNATI — Live Application Landing View",
      "UNNATI — Feature Spotlight & UI Design Overview",
      "UNNATI — Platform Home & Learning Navigation",
      "UNNATI — Competency Assessment & Diagnostic Hub",
      "UNNATI — Market Opportunity & Skill Benchmark Explorer",
      "UNNATI — Full Platform Architecture & Interactive Interface",
      "UNNATI — Interactive Mock Interview Simulator Studio",
      "UNNATI — Curated Skill Development Pathways",
      "UNNATI — ATS Resume Parser & Keyword Scoring Cockpit",
      "UNNATI — Talent Capability & Employer Matching Arena"
    ],
    "liveUrl": "https://unnati-connect-learning-capability.vercel.app/",
    "githubUrl": "https://github.com/parth022002/UNNATI---Connect-learning-capability-and-opportunity.",
    "linkedinUrl": "https://lnkd.in/p/d3JZShRe",
    "businessImpact": "Evaluates candidate-role alignment and skill readiness by uniting resume analysis, job-description matching, competency assessments, personalized learning roadmaps, and AI interview simulations.",
    "technicalSummary": "AI-powered career-growth platform integrating resume analysis, JD matching, skill-gap assessment, job discovery, AI interview simulations, competency assessments, and guided learning pathways.",
    "problemStatement": "Candidates lack unified feedback connecting resume screening, objective competency evaluation, targeted upskilling, and relevant job discovery.",
    "highlights": [
      "Combines resume analysis and job-description matching to evaluate candidate-role alignment and skill readiness.",
      "Runs AI interview simulations, structured competency assessments, and personalized skill-gap learning roadmaps.",
      "Connects diagnostic skill readiness directly with targeted job discovery workflows."
    ],
    "solutionArchitecture": "Next.js App Router -> Python FastAPI NLP parser -> OpenAI / Gemini embeddings -> PostgreSQL user progress store -> Vercel edge.",
    "techStack": [
      "React 19",
      "Next.js",
      "Python",
      "FastAPI",
      "OpenAI API",
      "Tailwind CSS",
      "TypeScript"
    ],
    "keyMetrics": [
      {
        "label": "Core Modules",
        "value": "Resume · JD · Jobs"
      },
      {
        "label": "Readiness Suite",
        "value": "Assessments & Mocks"
      },
      {
        "label": "Learning Flow",
        "value": "Skill-Gap Roadmaps"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "React",
      "Python",
      "FastAPI",
      "NLP",
      "LLMs",
      "Product Strategy"
    ]
  },
  {
    "id": "rewindverse",
    "number": "12",
    "title": "RewindVerse",
    "tagline": "Interactive ML Training Replay & Optimizer Convergence Observatory",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "PERSONAL",
    "img": "/Feature Project/RewindVerse - Interactive Machine Learning Training Replay & Experiment Intelligence Platform/deployed_hero.png",
    "images": [
      "/Feature Project/RewindVerse - Interactive Machine Learning Training Replay & Experiment Intelligence Platform/deployed_hero.png",
      "/Feature Project/RewindVerse - Interactive Machine Learning Training Replay & Experiment Intelligence Platform/portfolio_featured.png",
      "/Feature Project/RewindVerse - Interactive Machine Learning Training Replay & Experiment Intelligence Platform/screencapture-rewindverse-vercel-app-2026-11-09-14_42_05.png",
      "/Feature Project/RewindVerse - Interactive Machine Learning Training Replay & Experiment Intelligence Platform/Screenshot 2026-11-24 225950.png",
      "/Feature Project/RewindVerse - Interactive Machine Learning Training Replay & Experiment Intelligence Platform/Screenshot 2026-11-24 230003.png"
    ],
    "imageCaptions": [
      "RewindVerse — Live Application Landing View",
      "RewindVerse — Feature Spotlight & UI Design Overview",
      "RewindVerse — Complete Live Web Storefront Capture",
      "RewindVerse — Live System Walkthrough & Feature View (225950)",
      "RewindVerse — Live System Walkthrough & Feature View (230003)"
    ],
    "liveUrl": "https://rewindverse.vercel.app/",
    "githubUrl": "https://github.com/parth022002/RewindVerse",
    "linkedinUrl": "https://lnkd.in/p/dgRJFeu4",
    "businessImpact": "Helps ML practitioners visualize optimization trajectories in synchronized 2D/3D views, compare optimizer stability side-by-side, and diagnose divergence, plateaus, vanishing, or exploding gradients.",
    "technicalSummary": "Interactive machine-learning experimentation platform built with Python, TypeScript, Next.js, React, Three.js, IndexedDB, Neon PostgreSQL, Drizzle ORM, and Web Workers supporting 6 optimizers, trace recording, Python SDK, and local-first reproducibility.",
    "problemStatement": "Static loss plots hide how optimizers navigate rugged loss landscapes, making divergence, plateaus, and gradient pathologies hard to inspect and reproduce.",
    "highlights": [
      "Optimization lab supporting SGD, Momentum, Adam, AdamW, RMSProp, and Adagrad with configurable learning parameters.",
      "Records training traces, synchronizes 2D/3D Three.js trajectory views, compares convergence, and diagnoses divergence, plateaus, vanishing gradients, and exploding gradients.",
      "Includes benchmark comparisons, local-first IndexedDB storage, Web Workers compute offloading, Python SDK, and optional Neon PostgreSQL / Drizzle ORM cloud sharing."
    ],
    "solutionArchitecture": "Next.js & React + Three.js 2D/3D Replay -> Web Workers & IndexedDB Local-First Store -> Python SDK -> Neon PostgreSQL & Drizzle ORM Optional Cloud Sharing.",
    "techStack": [
      "Python",
      "TypeScript",
      "Next.js",
      "React",
      "Three.js",
      "IndexedDB",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Web Workers"
    ],
    "keyMetrics": [
      {
        "label": "Optimizers",
        "value": "SGD · AdamW · 4 More"
      },
      {
        "label": "Trajectory Views",
        "value": "Synced 2D / 3D"
      },
      {
        "label": "Diagnostics",
        "value": "Gradient & Plateau"
      }
    ],
    "relatedSkills": [
      "Machine Learning",
      "Python (Programming Language)",
      "TypeScript & JavaScript",
      "Next.js",
      "React.js",
      "PostgreSQL",
      "Data Visualization"
    ]
  },
  {
    "id": "maskedmind",
    "number": "13",
    "title": "MaskedMind",
    "tagline": "Multi-Tenant SaaS Platform for Anonymous Campus Communities",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 2",
    "projectType": "PERSONAL",
    "img": "/Feature Project/MaskedMind – SaaS Platform for Anonymous Campus Communities/deployed_full.png",
    "images": [
      "/Feature Project/MaskedMind – SaaS Platform for Anonymous Campus Communities/deployed_full.png",
      "/Feature Project/MaskedMind – SaaS Platform for Anonymous Campus Communities/Screenshot 2026-11-24 225147.png",
      "/Feature Project/MaskedMind – SaaS Platform for Anonymous Campus Communities/Screenshot 2026-11-24 225201.png"
    ],
    "imageCaptions": [
      "MaskedMind — Full Platform Architecture & Interactive Interface",
      "MaskedMind — Live System Walkthrough & Feature View (225147)",
      "MaskedMind — Live System Walkthrough & Feature View (225201)"
    ],
    "liveUrl": "https://masked-mind.vercel.app/",
    "githubUrl": "https://github.com/parth022002/MaskedMind",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Gives educational institutions dedicated, tenant-isolated campus community spaces balancing anonymous student expression with AI-assisted safety moderation and centralized institutional admin controls.",
    "technicalSummary": "Multi-tenant campus community SaaS engineered with Next.js, React, Tailwind CSS, Cloudflare Turnstile, OpenAI, Google Gemini, and Recharts—featuring super-admin institutional approval, tenant isolation, AI moderation, QR codes, and story cards.",
    "problemStatement": "Generic social platforms lack institution-level tenant boundaries, verified campus onboarding, and proactive moderation for anonymous student communities.",
    "highlights": [
      "Supports institution registration, administrator authentication, super-admin approval, and tenant-level data isolation per campus.",
      "Powers anonymous posts, categorized feeds, reactions, nested comments, polls, QR-code generation, and social-media story cards.",
      "Applies OpenAI & Google Gemini AI-assisted moderation flagging harmful content, profanity, hate speech, and PII, backed by Recharts admin analytics and Cloudflare Turnstile protection."
    ],
    "solutionArchitecture": "Next.js & React Frontend -> Cloudflare Turnstile Bot Guard -> Multi-Tenant Institutional Backend + OpenAI / Gemini Moderation -> Recharts Admin Analytics.",
    "techStack": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Cloudflare Turnstile",
      "OpenAI",
      "Google Gemini",
      "Recharts"
    ],
    "keyMetrics": [
      {
        "label": "Architecture",
        "value": "Multi-Tenant SaaS"
      },
      {
        "label": "AI Moderation",
        "value": "OpenAI + Gemini"
      },
      {
        "label": "Ops Tools",
        "value": "QR · Story · Polls"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "React.js",
      "TypeScript & JavaScript",
      "Generative AI",
      "TailwindCSS",
      "Authentication & Authorization (RBAC)"
    ]
  },
  {
    "id": "data-visualization",
    "number": "14",
    "title": "Data Visualization",
    "tagline": "Executive BI Dashboards Across Workforce, Commerce, Finance & Energy",
    "category": "Business Analytics & Strategy",
    "status": "Case Study",
    "importanceLevel": "Level 2",
    "projectType": "PERSONAL",
    "img": "/Feature Project/Data Visualization/01-india-renewable-landscape-dashboard.png",
    "images": [
      "/Feature Project/Data Visualization/01-india-renewable-landscape-dashboard.png",
      "/Feature Project/Data Visualization/02-agel-2030-vision-forecast-dashboard.png",
      "/Feature Project/Data Visualization/05-amc-aum-market-share.png",
      "/Feature Project/Data Visualization/07-fund-performance-returns.png",
      "/Feature Project/Data Visualization/10-debt-regime-monetary-policy.png",
      "/Feature Project/Data Visualization/11-net-fund-flows-momentum.png",
      "/Feature Project/Data Visualization/12-fpi-capital-flows.png",
      "/Feature Project/Data Visualization/14-sip-market-stress-resilience.png",
      "/Feature Project/Data Visualization/Screenshot 2025-11-27 163058.png",
      "/Feature Project/Data Visualization/Screenshot 2025-11-27 163111.png",
      "/Feature Project/Data Visualization/Screenshot 2025-11-27 163121.png"
    ],
    "imageCaptions": [
      "Data Visualization — System Introduction & Core Framework",
      "Data Visualization — Operational Problem & Demand Modeling",
      "Data Visualization — Strategic Business Impact & Outcomes",
      "Data Visualization — 07 fund performance returns",
      "Data Visualization — 10 debt regime monetary policy",
      "Data Visualization — 11 net fund flows momentum",
      "Data Visualization — 12 fpi capital flows",
      "Data Visualization — 14 sip market stress resilience",
      "Data Visualization — Live System Walkthrough & Feature View (163058)",
      "Data Visualization — Live System Walkthrough & Feature View (163111)",
      "Data Visualization — Live System Walkthrough & Feature View (163121)"
    ],
    "githubUrl": "https://github.com/parth022002/Data-Visualization",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivers decision-ready visual analytics across 8,950 employee records and 10,372 commercial orders alongside mutual-fund flows, asset allocation, and renewable energy datasets.",
    "technicalSummary": "Business-intelligence portfolio crafted with Tableau, Power BI, and Python data preparation utilizing Level of Detail (LOD) expressions, table calculations, parameter actions, cohort analysis, and profitability segmentation.",
    "problemStatement": "Decision-makers across HR, retail commerce, energy, and capital markets need cohesive visual narratives rather than fragmented raw spreadsheets.",
    "highlights": [
      "Analyzes 8,950 workforce employee records and 10,372 commercial orders alongside financial markets and renewable energy portfolios.",
      "Explores customer lifetime value (CLV), revenue, profitability, retention, mutual-fund flows, asset allocation, and market participation.",
      "Applies advanced BI techniques including Level of Detail (LOD) expressions, table calculations, parameter actions, cohort analysis, and profitability segmentation."
    ],
    "solutionArchitecture": "Python Data Preparation -> Structured Analytical Tables -> Tableau & Power BI Dashboards (LOD Expressions, Parameter Actions & Cohorts).",
    "techStack": [
      "Tableau",
      "Power BI",
      "Python",
      "SQL",
      "Excel"
    ],
    "keyMetrics": [
      {
        "label": "Documented Datasets",
        "value": "8,950 HR · 10,372 Orders"
      },
      {
        "label": "BI Techniques",
        "value": "LOD · Cohort · Params"
      },
      {
        "label": "Domain Coverage",
        "value": "HR · Retail · Markets"
      }
    ],
    "relatedSkills": [
      "Tableau",
      "Power BI",
      "SQL",
      "Python",
      "Business Analytics",
      "ETL",
      "Executive Dashboards"
    ]
  },
  {
    "id": "omnirex",
    "number": "15",
    "title": "OmniRex",
    "tagline": "Full-Stack Multi-Agent AI Workspace with Document RAG & Speech",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/OmniRex - AI Chatbot/deployed_full.png",
    "images": [
      "/Feature Project/OmniRex - AI Chatbot/deployed_full.png",
      "/Feature Project/OmniRex - AI Chatbot/Screenshot 2026-11-24 225422.png"
    ],
    "imageCaptions": [
      "OmniRex — Full Platform Architecture & Interactive Interface",
      "OmniRex — Live System Walkthrough & Feature View (225422)"
    ],
    "liveUrl": "https://omni-rex.vercel.app/",
    "githubUrl": "https://github.com/parth022002/OmniRex",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Unites multi-agent reasoning, PDF/DOCX document RAG with source citations, parallel model responses, web research, and voice interaction inside privacy-oriented contextual memory controls.",
    "technicalSummary": "Modular multi-agent AI workspace built with React, TypeScript, Vite, Node.js, Express, and the OpenAI API spanning specialized planning, memory, research, tool execution, response, and verification roles.",
    "problemStatement": "Single-prompt chat interfaces mix retrieval, tool calls, and verification in one opaque loop while lacking parallel comparison and fine-grained memory controls.",
    "highlights": [
      "Modular agent pipeline separating planning, memory, research, tool execution, response, and verification roles.",
      "Supports PDF/DOCX ingestion and RAG with source citations, parallel model responses, web research, and knowledge retrieval.",
      "Includes speech-to-text, text-to-speech, contextual memory controls, and privacy-oriented interaction settings."
    ],
    "solutionArchitecture": "React & TypeScript (Vite) UI -> Node.js & Express API -> Modular Multi-Agent Orchestrator (OpenAI API, Document RAG, Web Search, STT/TTS).",
    "techStack": [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "OpenAI API"
    ],
    "keyMetrics": [
      {
        "label": "Agent Roles",
        "value": "6 Specialized Stages"
      },
      {
        "label": "Modalities",
        "value": "PDF/DOCX + STT/TTS"
      },
      {
        "label": "Privacy Controls",
        "value": "Memory Scoped"
      }
    ],
    "relatedSkills": [
      "AI Agents",
      "Generative AI",
      "React.js",
      "TypeScript & JavaScript",
      "REST API",
      "Large Language Models (LLMs)"
    ]
  },
  {
    "id": "nova",
    "number": "16",
    "title": "Nova",
    "tagline": "Voice-Controlled Desktop Assistant & System Telemetry Companion",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/Nova - Voice Assistant/portfolio_featured.png",
    "images": [
      "/Feature Project/Nova - Voice Assistant/portfolio_featured.png",
      "/Feature Project/Nova - Voice Assistant/deployed_full.png",
      "/Feature Project/Nova - Voice Assistant/Screenshot 2026-11-24 225343.png"
    ],
    "imageCaptions": [
      "Nova — Feature Spotlight & UI Design Overview",
      "Nova — Full Platform Architecture & Interactive Interface",
      "Nova — Live System Walkthrough & Feature View (225343)"
    ],
    "liveUrl": "https://nova-voice-assistant-one.vercel.app/",
    "githubUrl": "https://github.com/parth022002/NOVA-Voice-Assistant",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Enables hands-free execution of natural-language desktop commands—app launches, text entry, browser searches, and media controls—paired with live CPU, memory, and battery monitoring.",
    "technicalSummary": "Voice-driven desktop assistant engineered with Python, FastAPI, WebSockets, Neon PostgreSQL, PyAutoGUI, psutil, and browser speech APIs featuring wake-word activation, speech synthesis, agent command orchestration, and session logging.",
    "problemStatement": "Routine desktop app orchestration and hardware status checks interrupt focus when performed through repetitive manual switching.",
    "highlights": [
      "Combines voice recognition, wake-word activation, speech synthesis, and live WebSocket communication between browser UI and Python backend.",
      "Executes desktop automation via PyAutoGUI for application launch/termination, text entry, browser searches, and media controls.",
      "Monitors real-time CPU, memory, and battery telemetry via psutil alongside agent-based command orchestration and Neon PostgreSQL session logging."
    ],
    "solutionArchitecture": "Browser Speech APIs -> WebSockets -> FastAPI Agent Command Orchestrator -> PyAutoGUI & psutil -> Neon PostgreSQL Session Logs.",
    "techStack": [
      "Python",
      "FastAPI",
      "WebSockets",
      "Neon PostgreSQL",
      "PyAutoGUI",
      "psutil",
      "Browser Speech APIs"
    ],
    "keyMetrics": [
      {
        "label": "Interaction Loop",
        "value": "Wake Word + Speech"
      },
      {
        "label": "OS & Telemetry",
        "value": "PyAutoGUI + psutil"
      },
      {
        "label": "Transport & Store",
        "value": "WebSockets + Neon"
      }
    ],
    "relatedSkills": [
      "Python (Programming Language)",
      "FastAPI",
      "PostgreSQL",
      "AI Agents",
      "WebSockets"
    ]
  },
  {
    "id": "api-healthlab",
    "number": "17",
    "title": "API HealthLab",
    "tagline": "Evidence-Driven API Credential & Deterministic Policy Diagnostics",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/API HealthLab/portfolio_featured.png",
    "images": [
      "/Feature Project/API HealthLab/portfolio_featured.png",
      "/Feature Project/API HealthLab/deployed_full.png",
      "/Feature Project/API HealthLab/Screenshot 2026-11-24 223817.png",
      "/Feature Project/API HealthLab/Screenshot 2026-11-24 223849.png",
      "/Feature Project/API HealthLab/Screenshot 2026-11-24 223902.png",
      "/Feature Project/API HealthLab/Screenshot 2026-11-24 223924.png"
    ],
    "imageCaptions": [
      "API HealthLab — Feature Spotlight & UI Design Overview",
      "API HealthLab — Full Platform Architecture & Interactive Interface",
      "API HealthLab — Live System Walkthrough & Feature View (223817)",
      "API HealthLab — Live System Walkthrough & Feature View (223849)",
      "API HealthLab — Live System Walkthrough & Feature View (223902)",
      "API HealthLab — Live System Walkthrough & Feature View (223924)"
    ],
    "liveUrl": "https://api-health-lab.vercel.app/",
    "githubUrl": "https://github.com/parth022002/APIHealthLab",
    "linkedinUrl": "https://lnkd.in/p/dJC8uFpU",
    "businessImpact": "Eliminates guesswork around broken third-party AI/API keys by running intent-aware provider probes gated by a deterministic 128-state risk and cost policy engine under zero-retention handling.",
    "technicalSummary": "Evidence-driven API diagnostics platform built with TypeScript, React, Vite, Cloudflare Workers, Node.js, and pnpm—verifying credentials against intended provider operations rather than regex format checks.",
    "problemStatement": "Regex key validation misses revoked scopes, depleted quotas, and permission mismatches while naive probes risk unwanted side effects or credential leaks.",
    "highlights": [
      "Runs intent-aware probes for identity verification, model discovery, minimal chat, embeddings, and resource access rather than superficial format checks.",
      "Evaluates a deterministic 128-state policy engine covering risk, side effects, execution mode, and potential cost before issuing network requests.",
      "Delivers structured error classification, credential redaction, actionable remediation guidance, zero-retention handling, provider allowlisting, and bounded processing."
    ],
    "solutionArchitecture": "React & TypeScript (Vite) Console -> Cloudflare Workers & Node.js Monorepo -> 128-State Deterministic Policy Engine -> Allowlisted Provider Probes.",
    "techStack": [
      "TypeScript",
      "React",
      "Vite",
      "Cloudflare Workers",
      "Node.js",
      "pnpm"
    ],
    "keyMetrics": [
      {
        "label": "Policy Matrix",
        "value": "128-State Engine"
      },
      {
        "label": "Probe Coverage",
        "value": "Auth · Chat · Embed"
      },
      {
        "label": "Security Posture",
        "value": "Zero-Retention"
      }
    ],
    "relatedSkills": [
      "TypeScript & JavaScript",
      "React.js",
      "REST API",
      "Cloudflare Workers",
      "Authentication & Authorization (RBAC)"
    ]
  },
  {
    "id": "zentrix-ai",
    "number": "18",
    "title": "Zentrix AI",
    "tagline": "AI-Enabled Tech & Business Community, Code Review & Career Platform",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/Zentrix AI - Forum Tech & Business/deployed_hero.png",
    "images": [
      "/Feature Project/Zentrix AI - Forum Tech & Business/deployed_hero.png",
      "/Feature Project/Zentrix AI - Forum Tech & Business/portfolio_featured.png",
      "/Feature Project/Zentrix AI - Forum Tech & Business/deployed_full.png",
      "/Feature Project/Zentrix AI - Forum Tech & Business/Screenshot 2026-11-24 231803.png",
      "/Feature Project/Zentrix AI - Forum Tech & Business/Screenshot 2026-11-24 231814.png"
    ],
    "imageCaptions": [
      "Zentrix AI — Live Application Landing View",
      "Zentrix AI — Feature Spotlight & UI Design Overview",
      "Zentrix AI — Full Platform Architecture & Interactive Interface",
      "Zentrix AI — Live System Walkthrough & Feature View (231803)",
      "Zentrix AI — Live System Walkthrough & Feature View (231814)"
    ],
    "liveUrl": "https://zentrix-ai-forum.vercel.app/",
    "githubUrl": "https://github.com/parth022002/Zentrix---AI-Forum",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Unites technical discussions, AI discussion summaries, semantic search, automated code review, skill-matrix visualization, resume-to-job matching, mentor booking, and community analytics in one ecosystem.",
    "technicalSummary": "Full-stack community intelligence platform built with Next.js, React, TypeScript, PostgreSQL, Neon, Prisma, and pgvector spanning multi-community discussions, semantic discovery, collaboration workspaces, and structured data export.",
    "problemStatement": "Developers, researchers, founders, and students fragment discussions, code reviews, mentoring, and job discovery across disconnected tools.",
    "highlights": [
      "Supports multi-community discussions, user profiles, authentication, AI-assisted discussion summaries, and pgvector semantic search.",
      "Integrates automated code review, resume-to-job matching, skill-matrix visualization, job discovery, and mentor booking.",
      "Includes workspace task management, engagement analytics, and structured community-data exports backed by Neon PostgreSQL and Prisma."
    ],
    "solutionArchitecture": "Next.js & React TypeScript -> Prisma ORM -> Neon PostgreSQL + pgvector Semantic Index -> AI Summaries, Code Review & Career Matching.",
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Neon",
      "Prisma",
      "pgvector"
    ],
    "keyMetrics": [
      {
        "label": "Semantic Search",
        "value": "pgvector Index"
      },
      {
        "label": "AI Utilities",
        "value": "Summaries · Code Review"
      },
      {
        "label": "Growth Modules",
        "value": "Skills · Mentors · Jobs"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Full Stack"
    ]
  },
  {
    "id": "talentforge",
    "number": "19",
    "title": "TalentForge",
    "tagline": "Multi-Agent Career Intelligence, 7-Factor Fit Scoring & Job Discovery",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/TalentForge - AI Career Intelligence/portfolio_featured.png",
    "images": [
      "/Feature Project/TalentForge - AI Career Intelligence/portfolio_featured.png",
      "/Feature Project/TalentForge - AI Career Intelligence/Screenshot 2026-11-24 230123.png",
      "/Feature Project/TalentForge - AI Career Intelligence/Screenshot 2026-11-24 230135.png",
      "/Feature Project/TalentForge - AI Career Intelligence/Screenshot 2026-11-24 230149.png"
    ],
    "imageCaptions": [
      "TalentForge — Feature Spotlight & UI Design Overview",
      "TalentForge — Live System Walkthrough & Feature View (230123)",
      "TalentForge — Live System Walkthrough & Feature View (230135)",
      "TalentForge — Live System Walkthrough & Feature View (230149)"
    ],
    "liveUrl": "https://talentforge-three.vercel.app/",
    "githubUrl": "https://github.com/parth022002/Resume-Analyser",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivers explainable job-fit breakdowns via a seven-factor evaluation engine, multi-platform job discovery, tailored resume generation, application tracking, and human-review checkpoints.",
    "technicalSummary": "Multi-agent career-intelligence platform engineered with React 19, Python, FastAPI, PostgreSQL, Neon, LangGraph, pgvector, and Resend covering candidate profiling, job discovery, company research, ATS compatibility, and interview prep.",
    "problemStatement": "Generic job boards and opaque ATS scorers give candidates little insight into why roles fit, how companies compare, or how to tailor applications responsibly.",
    "highlights": [
      "Orchestrates a LangGraph multi-agent workflow spanning candidate profiling, job discovery across employment & ATS platforms, company research, ATS compatibility, and application strategy.",
      "Runs a seven-factor job-fit engine evaluating candidate-role alignment, identifying skill gaps, and generating explainable match breakdowns.",
      "Includes tailored resume generation, application tracking, interview preparation, automated Resend job alerts, and human-review checkpoints."
    ],
    "solutionArchitecture": "React 19 Frontend -> FastAPI & LangGraph Multi-Agent Orchestrator -> Neon PostgreSQL & pgvector -> Seven-Factor Fit Engine + Resend Alerts.",
    "techStack": [
      "React 19",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Neon",
      "LangGraph",
      "pgvector",
      "Resend"
    ],
    "keyMetrics": [
      {
        "label": "Scoring Engine",
        "value": "7-Factor Job Fit"
      },
      {
        "label": "Orchestration",
        "value": "LangGraph Multi-Agent"
      },
      {
        "label": "Safeguard",
        "value": "Human Review Gates"
      }
    ],
    "relatedSkills": [
      "LangGraph",
      "AI Agents",
      "Python (Programming Language)",
      "FastAPI",
      "React.js",
      "PostgreSQL"
    ]
  },
  {
    "id": "velixo",
    "number": "20",
    "title": "Velixo",
    "tagline": "AI Productivity Workspace with Multimodal Capture & Knowledge Graph",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/Velixo - Task Manager/portfolio_featured.png",
    "images": [
      "/Feature Project/Velixo - Task Manager/portfolio_featured.png",
      "/Feature Project/Velixo - Task Manager/Screenshot 2026-11-24 231602.png",
      "/Feature Project/Velixo - Task Manager/Screenshot 2026-11-24 231622.png",
      "/Feature Project/Velixo - Task Manager/Screenshot 2026-11-24 231633.png",
      "/Feature Project/Velixo - Task Manager/Screenshot 2026-11-24 231643.png"
    ],
    "imageCaptions": [
      "Velixo — Feature Spotlight & UI Design Overview",
      "Velixo — Live System Walkthrough & Feature View (231602)",
      "Velixo — Live System Walkthrough & Feature View (231622)",
      "Velixo — Live System Walkthrough & Feature View (231633)",
      "Velixo — Live System Walkthrough & Feature View (231643)"
    ],
    "liveUrl": "https://velixo-task-manager.vercel.app/",
    "githubUrl": "https://github.com/parth022002/Velixo-Task-Manager",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Converts ambiguous goals and unstructured inputs—docs, voice notes, emails, code snippets, screenshots, and web links—into structured tasks, daily plans, and connected context.",
    "technicalSummary": "AI-powered productivity and work-management platform built with React, Vite, Python, FastAPI, Gemini, Groq, OpenRouter, and PostgreSQL featuring persistent AI memory and an interconnected knowledge graph.",
    "problemStatement": "Conventional task managers force manual triage of scattered notes, screenshots, and messages without connecting tasks back to underlying knowledge and skills.",
    "highlights": [
      "Performs intent-based task breakdown turning high-level goals into structured tasks, priorities, and daily plans.",
      "Supports multimodal capture across documents, voice notes, emails, code snippets, screenshots, and web links.",
      "Maintains persistent AI memory and a knowledge graph linking projects, tasks, skills, and documents across Gemini, Groq, and OpenRouter."
    ],
    "solutionArchitecture": "React & Vite Client -> Python & FastAPI Backend -> Multi-Provider LLM Router (Gemini, Groq, OpenRouter) -> PostgreSQL Knowledge Graph & Persistent Memory.",
    "techStack": [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "Gemini",
      "Groq",
      "OpenRouter",
      "PostgreSQL"
    ],
    "keyMetrics": [
      {
        "label": "Capture Inputs",
        "value": "6 Input Formats"
      },
      {
        "label": "Context Engine",
        "value": "Knowledge Graph"
      },
      {
        "label": "AI Providers",
        "value": "Gemini · Groq · OR"
      }
    ],
    "relatedSkills": [
      "React.js",
      "Python (Programming Language)",
      "FastAPI",
      "PostgreSQL",
      "Generative AI",
      "Product Management"
    ]
  },
  {
    "id": "neurosync",
    "number": "21",
    "title": "NeuroSync AI",
    "tagline": "Multimodal Vision, Voice Telemetry & Ensemble Forecasting Dashboard",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 3",
    "projectType": "PERSONAL",
    "img": "/Feature Project/NeuroSync AI - Multimodal Intelligence Dashboard & Architecture/deployed_hero.png",
    "images": [
      "/Feature Project/NeuroSync AI - Multimodal Intelligence Dashboard & Architecture/deployed_hero.png",
      "/Feature Project/NeuroSync AI - Multimodal Intelligence Dashboard & Architecture/portfolio_featured.png",
      "/Feature Project/NeuroSync AI - Multimodal Intelligence Dashboard & Architecture/deployed_full.png"
    ],
    "imageCaptions": [
      "NeuroSync AI — Live Application Landing View",
      "NeuroSync AI — Feature Spotlight & UI Design Overview",
      "NeuroSync AI — Full Platform Architecture & Interactive Interface"
    ],
    "liveUrl": "https://neuro-sync-ai-cyan.vercel.app/",
    "githubUrl": "https://github.com/parth022002/NeuroSync-AI",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Unifies webcam landmark perception, speech instability analysis, and statistical time-series forecasting with downloadable session reports.",
    "technicalSummary": "Multimodal intelligence dashboard engineered with Python, FastAPI, MediaPipe, scikit-learn, NumPy, JavaScript, and browser speech APIs—combining 21 hand + 468 facial landmarks, vocal pitch/energy telemetry, and ensemble anomaly detection.",
    "problemStatement": "Multimodal analytics experiments often treat computer vision, vocal signals, and time-series anomaly detection as isolated scripts rather than fused live pipelines.",
    "highlights": [
      "MediaPipe computer-vision pipeline tracking 21 hand landmarks and 468 facial landmarks from live webcam input.",
      "Audio pipeline handling speech recognition, synthesis, and analysis of pitch, speech energy, and frequency instability.",
      "Ensemble analytics combining linear forecasting, exponential moving averages, momentum, and seasonal-naive models with signal fusion and downloadable reports."
    ],
    "solutionArchitecture": "JavaScript & Browser Speech UI -> Python & FastAPI Backend -> MediaPipe (21 Hand / 468 Face) + scikit-learn / NumPy Ensemble Fusion.",
    "techStack": [
      "Python",
      "FastAPI",
      "MediaPipe",
      "scikit-learn",
      "NumPy",
      "JavaScript",
      "Browser Speech APIs"
    ],
    "keyMetrics": [
      {
        "label": "Vision Tracking",
        "value": "21 Hand + 468 Face"
      },
      {
        "label": "Forecast Suite",
        "value": "4 Ensemble Models"
      },
      {
        "label": "Voice Telemetry",
        "value": "Pitch · Energy · Drift"
      }
    ],
    "relatedSkills": [
      "Computer Vision",
      "Python",
      "FastAPI",
      "MediaPipe",
      "Audio Processing",
      "React"
    ]
  },
  {
    "id": "vchat",
    "number": "22",
    "title": "VChat",
    "tagline": "Real-Time WebRTC Video Calling, Ratchet WebSocket Chat & Collaboration",
    "category": "Data & Real-time",
    "status": "Live Demo",
    "importanceLevel": "Level 4",
    "projectType": "ACADEMIC",
    "img": "/Feature Project/Vchat - Video Chatting/deployed_full.png",
    "images": [
      "/Feature Project/Vchat - Video Chatting/deployed_full.png",
      "/Feature Project/Vchat - Video Chatting/Screenshot 2026-11-24 230952.png"
    ],
    "imageCaptions": [
      "VChat — Full Platform Architecture & Interactive Interface",
      "VChat — Live System Walkthrough & Feature View (230952)"
    ],
    "liveUrl": "https://vchat-ruddy.vercel.app/",
    "githubUrl": "https://github.com/parth022002/Vchat",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Supports direct one-to-one browser video calling, screen sharing, contact management, and persistent real-time chat inside a unified PHP and Neon PostgreSQL architecture.",
    "technicalSummary": "Real-time communication platform built with PHP, JavaScript, WebRTC, Ratchet WebSockets, Neon PostgreSQL, and Tailwind CSS providing P2P audio/video calling, live messaging, and call history.",
    "problemStatement": "Team communication tools need synchronized WebRTC media controls alongside persistent WebSocket messaging and contact histories without client installs.",
    "highlights": [
      "WebRTC one-to-one audio/video calling featuring camera/microphone toggles, screen sharing, and call lifecycle controls.",
      "Ratchet WebSockets handling live messaging and real-time call-state synchronization across active sessions.",
      "Includes user authentication, contact management, call history, and persistent message storage in Neon PostgreSQL."
    ],
    "solutionArchitecture": "Browser WebRTC P2P Media & Screen Share -> Ratchet WebSockets Signaling/Chat -> PHP Backend -> Neon PostgreSQL & Tailwind CSS.",
    "techStack": [
      "PHP",
      "JavaScript",
      "WebRTC",
      "Ratchet WebSockets",
      "Neon PostgreSQL",
      "Tailwind CSS"
    ],
    "keyMetrics": [
      {
        "label": "Media Stack",
        "value": "1:1 WebRTC + Share"
      },
      {
        "label": "Realtime Engine",
        "value": "Ratchet WebSockets"
      },
      {
        "label": "Persistence",
        "value": "Neon PostgreSQL"
      }
    ],
    "relatedSkills": [
      "PHP",
      "WebRTC",
      "PostgreSQL",
      "TypeScript & JavaScript",
      "TailwindCSS"
    ]
  },
  {
    "id": "raagawave",
    "number": "23",
    "title": "RaagaWave",
    "tagline": "AI Music Creation, Raga Sequencer, Web Audio DSP & MCP Studio",
    "category": "AI & GenAI",
    "status": "Live Demo",
    "importanceLevel": "Level 4",
    "projectType": "PERSONAL",
    "img": "/Feature Project/RaagaWave - Song Player/deployed_hero.png",
    "images": [
      "/Feature Project/RaagaWave - Song Player/deployed_hero.png",
      "/Feature Project/RaagaWave - Song Player/Screenshot 2026-11-24 225738.png",
      "/Feature Project/RaagaWave - Song Player/Screenshot 2026-11-24 225755.png"
    ],
    "imageCaptions": [
      "RaagaWave — Live Application Landing View",
      "RaagaWave — Live System Walkthrough & Feature View (225738)",
      "RaagaWave — Live System Walkthrough & Feature View (225755)"
    ],
    "liveUrl": "https://raaga-wave.vercel.app/",
    "githubUrl": "https://github.com/parth022002/RaagaWave",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Blends Indian classical music concepts with generative multilingual lyrics, a 16-step raga sequencer, browser DSP effects, RAG music knowledge, and MCP tool integration.",
    "technicalSummary": "AI-powered music creation and audio-production platform built with Next.js, React, TypeScript, Gemini, Hugging Face, Web Audio API, and Neon PostgreSQL.",
    "problemStatement": "Western browser DAWs rarely support Indian classical raga scales, trilingual regional lyrics, or AI music knowledge assistants connected via open protocols.",
    "highlights": [
      "Supports multilingual lyric generation in Hindi, English, and Punjabi with configurable emotion, style, and raga preferences via Gemini & Hugging Face.",
      "Includes a 16-step sequencer with raga scales, BPM controls, synthesized sounds, humming input, 5-band EQ, spatial positioning, frequency visualization, and recording via Web Audio API.",
      "Integrates a retrieval-augmented Indian music knowledge assistant and an MCP server exposing music and raga context to external AI tools."
    ],
    "solutionArchitecture": "Next.js, React & TypeScript Studio -> Web Audio API 16-Step Raga DSP -> Gemini & Hugging Face Lyrics -> RAG Raga Assistant & MCP Server -> Neon PostgreSQL.",
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Gemini",
      "Hugging Face",
      "Web Audio API",
      "Neon PostgreSQL"
    ],
    "keyMetrics": [
      {
        "label": "Sequencer & DSP",
        "value": "16-Step Raga · 5-Band EQ"
      },
      {
        "label": "Multilingual AI",
        "value": "EN · HI · PA Lyrics"
      },
      {
        "label": "Interoperability",
        "value": "RAG + MCP Server"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "React.js",
      "TypeScript & JavaScript",
      "Generative AI",
      "AI Agents",
      "PostgreSQL"
    ]
  },
  {
    "id": "nexspace",
    "number": "24",
    "title": "NexSpace",
    "tagline": "AI-Powered Social Networking, Vector Discovery & Live Multimedia Platform",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 4",
    "projectType": "PERSONAL",
    "img": "/Feature Project/NexSpace - Social Media/portfolio_featured.png",
    "images": [
      "/Feature Project/NexSpace - Social Media/portfolio_featured.png",
      "/Feature Project/NexSpace - Social Media/deployed_full.png"
    ],
    "imageCaptions": [
      "NexSpace — Feature Spotlight & UI Design Overview",
      "NexSpace — Full Platform Architecture & Interactive Interface"
    ],
    "liveUrl": "https://nex-space-kappa.vercel.app/",
    "githubUrl": "https://github.com/parth022002/NexSpace",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Unites community feeds, creator-growth AI agents, vector similarity discovery, short-form video, live streaming, voice/screen share, RBAC, and MCP connectivity.",
    "technicalSummary": "AI-enabled social networking platform engineered with React 19, TypeScript, Google Gemini, Neon PostgreSQL, Appwrite, WebRTC, and Tailwind CSS.",
    "problemStatement": "Traditional social feeds lack semantic vector content matching, integrated creator/moderation agents, and open MCP extensibility alongside live multimedia.",
    "highlights": [
      "Full social graph featuring profiles, follow relationships, feeds, reactions, engagement counters, short-form video, stories, live streaming, voice calls, and screen sharing.",
      "Embeds AI agents for content creation, creator-growth recommendations, community management, and moderation alongside vector cosine-similarity semantic discovery.",
      "Extends platform capabilities with role-based administration and Model Context Protocol (MCP) connectivity backed by Neon PostgreSQL, Appwrite, and WebRTC."
    ],
    "solutionArchitecture": "React 19 & TypeScript UI -> Google Gemini AI Agents + Cosine Similarity Discovery + MCP -> WebRTC Live Media -> Neon PostgreSQL & Appwrite.",
    "techStack": [
      "React 19",
      "TypeScript",
      "Google Gemini",
      "Neon PostgreSQL",
      "Appwrite",
      "WebRTC",
      "Tailwind CSS"
    ],
    "keyMetrics": [
      {
        "label": "Discovery Engine",
        "value": "Cosine Vector Match"
      },
      {
        "label": "Live Media",
        "value": "WebRTC + Stories"
      },
      {
        "label": "Extensibility",
        "value": "RBAC + MCP Server"
      }
    ],
    "relatedSkills": [
      "React.js",
      "TypeScript & JavaScript",
      "Generative AI",
      "AI Agents",
      "WebRTC",
      "PostgreSQL"
    ]
  },
  {
    "id": "discord-clone",
    "number": "25",
    "title": "Discord Clone",
    "tagline": "Full-Stack Real-Time Servers, Socket.io Chat & LiveKit Video Platform",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 4",
    "projectType": "PERSONAL",
    "img": "/Feature Project/Discord Clone/Screenshot 2026-11-24 224358.png",
    "images": [
      "/Feature Project/Discord Clone/Screenshot 2026-11-24 224358.png",
      "/Feature Project/Discord Clone/Screenshot 2026-11-24 224423.png"
    ],
    "imageCaptions": [
      "Discord Clone — Live System Walkthrough & Feature View (224358)",
      "Discord Clone — Live System Walkthrough & Feature View (224423)"
    ],
    "liveUrl": "https://discord-clone-henna-tau.vercel.app/sign-in",
    "githubUrl": "https://github.com/parth022002/Discord-Clone",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivers structured multi-server team communication with role permissions, persistent messaging, real-time audio/video rooms, screen sharing, and customizable themes.",
    "technicalSummary": "Full-stack real-time community and communication platform built with Next.js, TypeScript, Neon PostgreSQL, Prisma, Socket.io, LiveKit, UploadThing, and Tailwind CSS.",
    "problemStatement": "Synchronizing structured channels, hierarchical moderation permissions, file attachments, and real-time audio/video calls demands coordinated state and media infrastructure.",
    "highlights": [
      "Supports server and channel management alongside role-based permissions for administrators, moderators, and members.",
      "Powers direct and channel messaging via Socket.io alongside audio/video sessions and screen sharing through LiveKit.",
      "Includes authentication, user profiles, UploadThing file/image attachments, persistent Neon PostgreSQL storage, and customizable themes."
    ],
    "solutionArchitecture": "Next.js & TypeScript -> Socket.io Real-Time Messaging + LiveKit Audio/Video -> UploadThing Media -> Prisma & Neon PostgreSQL.",
    "techStack": [
      "Next.js",
      "TypeScript",
      "Neon PostgreSQL",
      "Prisma",
      "Socket.io",
      "LiveKit",
      "UploadThing",
      "Tailwind CSS"
    ],
    "keyMetrics": [
      {
        "label": "Realtime Chat",
        "value": "Socket.io Channels"
      },
      {
        "label": "Audio / Video",
        "value": "LiveKit + Screen Share"
      },
      {
        "label": "Storage & RBAC",
        "value": "Neon + Prisma + Themes"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "TypeScript & JavaScript",
      "PostgreSQL",
      "Prisma ORM",
      "WebRTC",
      "Authentication & Authorization (RBAC)"
    ]
  },
  {
    "id": "flexconvert",
    "number": "26",
    "title": "FlexConvert",
    "tagline": "Privacy-Focused Hybrid WebAssembly File Converter & Developer API Portal",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 4",
    "projectType": "PERSONAL",
    "img": "/Feature Project/FlexConvert - File Converter/deployed_hero.png",
    "images": [
      "/Feature Project/FlexConvert - File Converter/deployed_hero.png",
      "/Feature Project/FlexConvert - File Converter/portfolio_featured.png",
      "/Feature Project/FlexConvert - File Converter/deployed_full.png"
    ],
    "imageCaptions": [
      "FlexConvert — Live Application Landing View",
      "FlexConvert — Feature Spotlight & UI Design Overview",
      "FlexConvert — Full Platform Architecture & Interactive Interface"
    ],
    "liveUrl": "https://flex-convert.vercel.app/",
    "githubUrl": "https://github.com/parth022002/FlexConvert",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Executes supported document, image, audio, video, and spreadsheet conversions locally in-browser via WebAssembly without uploading file contents, paired with an API-key developer portal.",
    "technicalSummary": "Hybrid browser-first and cloud-enabled file-conversion platform built with Next.js, TypeScript, WebAssembly, Tesseract.js, Three.js, Neon PostgreSQL, Prisma, Cloudflare R2, and Upstash Redis.",
    "problemStatement": "Conventional online converters force users to upload private files to opaque servers and offer no programmatic rate-limited developer tooling.",
    "highlights": [
      "Runs supported conversions locally in the browser through WebAssembly and Tesseract.js/Three.js, avoiding file-content uploads across 250+ advertised format combinations.",
      "Provides a developer portal with API-key management, configurable rate limits (Upstash Redis), and ready-to-run Python, Node.js, Go, and cURL examples.",
      "Supports external-file imports, developer authentication, and persistent accounts via Neon PostgreSQL, Prisma, and Cloudflare R2."
    ],
    "solutionArchitecture": "Next.js & TypeScript -> Client-Side WebAssembly, Tesseract.js & Three.js Workers -> Developer Portal (Neon PostgreSQL, Prisma, Upstash Redis & Cloudflare R2).",
    "techStack": [
      "Next.js",
      "TypeScript",
      "WebAssembly",
      "Tesseract.js",
      "Three.js",
      "Neon PostgreSQL",
      "Prisma",
      "Cloudflare R2",
      "Upstash Redis"
    ],
    "keyMetrics": [
      {
        "label": "Format Scope",
        "value": "250+ Combinations"
      },
      {
        "label": "Local Privacy",
        "value": "In-Browser WASM"
      },
      {
        "label": "Developer Portal",
        "value": "API Keys · 4 SDKs"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "TypeScript & JavaScript",
      "PostgreSQL",
      "Prisma ORM",
      "REST API"
    ]
  },
  {
    "id": "linkway",
    "number": "27",
    "title": "LinkWay",
    "tagline": "Centralized URL-Shortening & Link-Management Platform",
    "category": "Full Stack",
    "status": "Live Demo",
    "importanceLevel": "Level 4",
    "projectType": "PERSONAL",
    "img": "/Feature Project/LinkWay/deployed_hero.png",
    "images": [
      "/Feature Project/LinkWay/deployed_hero.png",
      "/Feature Project/LinkWay/portfolio_featured.png",
      "/Feature Project/LinkWay/deployed_full.png"
    ],
    "imageCaptions": [
      "LinkWay — Live Application Landing View",
      "LinkWay — Feature Spotlight & UI Design Overview",
      "LinkWay — Full Platform Architecture & Interactive Interface"
    ],
    "githubUrl": "https://github.com/parth022002/LinkWay",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Scoped as a centralized link creation and management platform extending beyond single one-off URL shortening workflows.",
    "technicalSummary": "URL-shortening and centralized link-management web application built on a modern Next.js and React stack; platform scope is documented at the category level pending full implementation audit.",
    "problemStatement": "Managing growing collections of shortened URLs requires centralized creation and organization rather than scattered one-off short links.",
    "highlights": [
      "Designed as a centralized URL-shortening and link-management hub rather than a single-use shortener.",
      "Documented strictly within confirmed platform category and intended scope without claiming unverified analytics or latency benchmarks."
    ],
    "solutionArchitecture": "Web Interface -> Centralized Link Creation & Redirection Management Scope.",
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS"
    ],
    "keyMetrics": [
      {
        "label": "Platform Scope",
        "value": "Link Management"
      },
      {
        "label": "Core Focus",
        "value": "Centralized URLs"
      },
      {
        "label": "Doc Basis",
        "value": "Verified Scope"
      }
    ],
    "relatedSkills": [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Analytics",
      "Full Stack"
    ],
    "liveUrl": "https://link-way.vercel.app/"
  },
  {
    "id": "shoesavvy",
    "number": "28",
    "title": "ShoeSavvy",
    "tagline": "WordPress E-Commerce Footwear Storefront Project",
    "category": "E-commerce",
    "status": "Case Study",
    "importanceLevel": "Level 5",
    "projectType": "PERSONAL",
    "img": "/Feature Project/ShoeSavvy - Ecommerce website/Screenshot 2024-08-04 203323.png",
    "images": [
      "/Feature Project/ShoeSavvy - Ecommerce website/Screenshot 2024-08-04 203323.png",
      "/Feature Project/ShoeSavvy - Ecommerce website/screencapture-shoesavvy-42web-io-2024-08-04-20_33_40.png"
    ],
    "imageCaptions": [
      "ShoeSavvy — Live System Walkthrough & Feature View (203323)",
      "ShoeSavvy — Complete Live Web Storefront Capture"
    ],
    "githubUrl": "https://github.com/parth022002/Wordpress/tree/main/ShoeSavvy",
    "linkedinUrl": "https://lnkd.in/p/dqwnH32S",
    "businessImpact": "Delivered a published WordPress e-commerce storefront within a multi-site portfolio of web projects with repository documentation and storefront capture.",
    "technicalSummary": "WordPress-based e-commerce website cataloged in the portfolio WordPress repository with verified storefront classification and visual capture.",
    "problemStatement": "Built to demonstrate end-to-end WordPress storefront publishing and catalog presentation for retail footwear browsing.",
    "highlights": [
      "Classified as a WordPress e-commerce storefront in the portfolio README alongside live capture screenshots.",
      "Documented conservatively to reflect the confirmed storefront platform and category."
    ],
    "solutionArchitecture": "WordPress CMS -> Storefront Theme & Product Pages.",
    "techStack": [
      "WordPress",
      "E-commerce"
    ],
    "keyMetrics": [
      {
        "label": "Platform",
        "value": "WordPress"
      },
      {
        "label": "Category",
        "value": "E-Commerce"
      },
      {
        "label": "Doc Basis",
        "value": "README Verified"
      }
    ],
    "relatedSkills": [
      "PHP",
      "MySQL",
      "E-commerce",
      "Database Design",
      "Web Development"
    ]
  },
  {
    "id": "energizewell",
    "number": "29",
    "title": "EnergizeWell",
    "tagline": "WordPress Health & Lifestyle Blog Project",
    "category": "Full Stack",
    "status": "Case Study",
    "importanceLevel": "Level 5",
    "projectType": "PERSONAL",
    "img": "/Feature Project/EnergizeWell - Health Blog/portfolio_featured.png",
    "images": [
      "/Feature Project/EnergizeWell - Health Blog/portfolio_featured.png",
      "/Feature Project/EnergizeWell - Health Blog/Screenshot 2024-07-18 224740.png",
      "/Feature Project/EnergizeWell - Health Blog/screencapture-energizewell-42web-io-2024-07-18-22_47_52.png"
    ],
    "imageCaptions": [
      "EnergizeWell — Feature Spotlight & UI Design Overview",
      "EnergizeWell — Live System Walkthrough & Feature View (224740)",
      "EnergizeWell — Complete Live Web Storefront Capture"
    ],
    "githubUrl": "https://github.com/parth022002/Wordpress/tree/main/EnergizeWell",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivered a published WordPress health blog website contributing to a portfolio of content-oriented web publications.",
    "technicalSummary": "WordPress-based blog website cataloged in the portfolio WordPress repository with verified publication classification and screenshot capture.",
    "problemStatement": "Built to present structured health-focused articles and clean web reading layouts on WordPress.",
    "highlights": [
      "Classified as a WordPress blog website in the portfolio README with captured site screens.",
      "Documented conservatively to reflect the verified WordPress platform and blog category."
    ],
    "solutionArchitecture": "WordPress CMS -> Editorial Blog Layout & Content Pages.",
    "techStack": [
      "WordPress",
      "Web Publishing"
    ],
    "keyMetrics": [
      {
        "label": "Platform",
        "value": "WordPress"
      },
      {
        "label": "Category",
        "value": "Health Blog"
      },
      {
        "label": "Doc Basis",
        "value": "README Verified"
      }
    ],
    "relatedSkills": [
      "WordPress",
      "PHP",
      "Content Strategy",
      "SEO",
      "UI/UX Design"
    ]
  },
  {
    "id": "techpulse",
    "number": "30",
    "title": "TechPulse",
    "tagline": "WordPress Technology Blog & Editorial Website",
    "category": "Full Stack",
    "status": "Case Study",
    "importanceLevel": "Level 5",
    "projectType": "PERSONAL",
    "img": "/Feature Project/TechPulse - Tech Blog/Screenshot 2024-07-17 201625.png",
    "images": [
      "/Feature Project/TechPulse - Tech Blog/Screenshot 2024-07-17 201625.png",
      "/Feature Project/TechPulse - Tech Blog/screencapture-personalblog-42web-io-2024-07-17-20_21_08.png"
    ],
    "imageCaptions": [
      "TechPulse — Live System Walkthrough & Feature View (201625)",
      "TechPulse — Complete Live Web Storefront Capture"
    ],
    "githubUrl": "https://github.com/parth022002/Wordpress/tree/main/TechPulse",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivered a published WordPress technology blog website showcasing content publishing in the portfolio WordPress collection.",
    "technicalSummary": "WordPress-based tech blog website cataloged in the portfolio WordPress repository with verified blog classification and visual captures.",
    "problemStatement": "Built to publish technology-focused web content using WordPress site architecture.",
    "highlights": [
      "Classified as a WordPress technology blog in the portfolio README with captured storefront screens.",
      "Documented conservatively to reflect the verified WordPress platform and blog category."
    ],
    "solutionArchitecture": "WordPress CMS -> Technology Blog Layout & Articles.",
    "techStack": [
      "WordPress",
      "Web Publishing"
    ],
    "keyMetrics": [
      {
        "label": "Platform",
        "value": "WordPress"
      },
      {
        "label": "Category",
        "value": "Tech Blog"
      },
      {
        "label": "Doc Basis",
        "value": "README Verified"
      }
    ],
    "relatedSkills": [
      "WordPress",
      "PHP",
      "Web Development",
      "Content Strategy",
      "Digital Media"
    ]
  },
  {
    "id": "urbanhaven",
    "number": "31",
    "title": "UrbanHaven",
    "tagline": "WordPress Interior & Lifestyle E-Commerce Storefront",
    "category": "E-commerce",
    "status": "Case Study",
    "importanceLevel": "Level 5",
    "projectType": "PERSONAL",
    "img": "/Feature Project/UrbanHaven - Ecommerce/Screenshot 2024-07-28 234652.png",
    "images": [
      "/Feature Project/UrbanHaven - Ecommerce/Screenshot 2024-07-28 234652.png",
      "/Feature Project/UrbanHaven - Ecommerce/screencapture-urbanhaven-42web-io-2024-07-28-23_46_24.png"
    ],
    "imageCaptions": [
      "UrbanHaven — Live System Walkthrough & Feature View (234652)",
      "UrbanHaven — Complete Live Web Storefront Capture"
    ],
    "githubUrl": "https://github.com/parth022002/Wordpress/tree/main/UrbanHaven",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivered a WordPress e-commerce storefront within a curated collection of retail and editorial web projects.",
    "technicalSummary": "WordPress-based e-commerce website cataloged in the portfolio WordPress repository with verified storefront classification and screenshot evidence.",
    "problemStatement": "Built to present an e-commerce catalog experience on WordPress.",
    "highlights": [
      "Classified as a WordPress e-commerce website in the portfolio README with storefront captures.",
      "Documented conservatively to reflect the verified WordPress platform and e-commerce category."
    ],
    "solutionArchitecture": "WordPress CMS -> E-Commerce Storefront Structure.",
    "techStack": [
      "WordPress",
      "E-commerce"
    ],
    "keyMetrics": [
      {
        "label": "Platform",
        "value": "WordPress"
      },
      {
        "label": "Category",
        "value": "E-Commerce"
      },
      {
        "label": "Doc Basis",
        "value": "README Verified"
      }
    ],
    "relatedSkills": [
      "E-commerce",
      "WordPress",
      "WooCommerce",
      "PHP",
      "UI/UX Design"
    ]
  },
  {
    "id": "easyshop",
    "number": "32",
    "title": "EazyShop",
    "tagline": "WordPress Multi-Category Academic E-Commerce Website",
    "category": "E-commerce",
    "status": "Case Study",
    "importanceLevel": "Level 5",
    "projectType": "ACADEMIC",
    "img": "/Feature Project/EazyShop - Ecommerce/portfolio_featured.png",
    "images": [
      "/Feature Project/EazyShop - Ecommerce/portfolio_featured.png",
      "/Feature Project/EazyShop - Ecommerce/screencapture-easyshop-liveblog365-2023-05-20-22_01_55.png"
    ],
    "imageCaptions": [
      "EazyShop — Feature Spotlight & UI Design Overview",
      "EazyShop — Complete Live Web Storefront Capture"
    ],
    "githubUrl": "https://github.com/parth022002/Wordpress/tree/main/Easyshop",
    "linkedinUrl": "https://www.linkedin.com/in/parth--ahuja/details/projects/",
    "businessImpact": "Delivered an academic WordPress e-commerce website (EasyShop / EazyShop) demonstrating digital storefront publishing.",
    "technicalSummary": "Academic WordPress-based e-commerce website listed as EasyShop in the WordPress repository README and EazyShop in the project inventory.",
    "problemStatement": "Built as an academic web project demonstrating an online storefront layout using WordPress.",
    "highlights": [
      "Classified as a WordPress e-commerce website in the repository README and project inventory.",
      "Documented conservatively to reflect the confirmed WordPress platform and academic storefront category."
    ],
    "solutionArchitecture": "WordPress CMS -> Academic E-Commerce Storefront.",
    "techStack": [
      "WordPress",
      "E-commerce"
    ],
    "keyMetrics": [
      {
        "label": "Platform",
        "value": "WordPress"
      },
      {
        "label": "Type",
        "value": "Academic Storefront"
      },
      {
        "label": "Doc Basis",
        "value": "README Verified"
      }
    ],
    "relatedSkills": [
      "E-commerce",
      "WordPress",
      "PHP",
      "MySQL",
      "Inventory Management",
      "Web Development"
    ]
  }
];
