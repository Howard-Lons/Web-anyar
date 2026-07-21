import { Project, ResearchPaper, ExperienceItem, Achievement, SkillCategory, Article } from '../types';

export const PROFILE_INFO = {
  name: "Alexander Vance",
  title: "Executive Data Strategist & Quantitative AI Researcher",
  subtitle: "Transforming complex enterprise problems into data-driven decision architectures.",
  bio: "Senior Data Leader and Quantitative Analyst with 8+ years of experience engineering high-scale predictive analytics systems, optimizing supply chains, and advising C-suite executives on AI transformation. Proven track record of generating over $42M in measurable business value through rigorous causal inference, machine learning, and data strategy.",
  email: "alexander.vance@executive-strategy.io",
  phone: "+1 (415) 890-3412",
  location: "San Francisco, CA • New York, NY",
  status: "Available for Strategic Advisory & Board Roles",
  github: "https://github.com/alexandervance-tech",
  linkedin: "https://linkedin.com/in/alexandervance-exec",
  instagram: "https://instagram.com/alexvance.data",
  twitter: "https://x.com/alexvance_data",
  cvUrl: "#download-cv",
  metricsSummary: [
    { label: "Business Impact Value Created", value: "$42.8M+", sub: "Across 14 enterprise deployments" },
    { label: "Peer-Reviewed Publications", value: "12 Papers", sub: "IEEE, ACM, Harvard Business Review" },
    { label: "Predictive Pipeline Throughput", value: "1.8B+", sub: "Daily events analyzed in real-time" },
    { label: "Average ROI on Data Models", value: "380%", sub: "Measured over 12-month post-deploy" }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Enterprise Supply Chain Optimization Engine",
    category: "Data Analytics",
    shortDescription: "Automated dynamic inventory allocation algorithm reducing logistics overhead and stockouts.",
    fullDescription: "Architected a full-stack automated supply chain decision engine for a global Fortune 500 logistics provider. Replaced static manual spreadsheet forecasting with a real-time stochastic dynamic programming model coupled with probabilistic demand forecasting.",
    coverImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Python", "PySpark", "Snowflake", "Databricks", "XGBoost", "FastAPI", "React", "TailwindCSS"],
    businessImpact: "$14.2M annual logistics cost reduction & 34% drop in inventory holding costs.",
    metrics: [
      { label: "Annual Cost Savings", value: "$14.2M", change: "+34% efficiency" },
      { label: "Stockout Reduction", value: "68%", change: "-68% stockouts" },
      { label: "Pipeline Latency", value: "<120ms", change: "Real-time" }
    ],
    githubUrl: "https://github.com/alexandervance-tech/supply-chain-optimizer",
    liveDemoUrl: "https://supply-chain-demo.alexandervance.tech",
    featured: true,
    year: "2025",
    clientOrOrg: "Apex Logistics Corp",
    problemStatement: "Apex Logistics suffered from over $20M in annual deadstock and frequent regional warehouse stockouts due to rigid monthly forecasts.",
    solutionArchitecture: "Implemented a distributed streaming pipeline processing 45M daily transactions, feeding an ensemble LightGBM + Prophet model with continuous reinforcement optimization."
  },
  {
    id: "proj-2",
    title: "Predictive Customer LTV & Churn Prevention Model",
    category: "Machine Learning",
    shortDescription: "Deep survival analysis & causal inference engine predicting customer lifetime value and churn probability.",
    fullDescription: "Built a high-precision customer intelligence engine for a B2B SaaS enterprise with $120M ARR. Combined survival analysis with uplift modeling to target high-risk accounts before contract renewal.",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Python", "PyTorch", "Survival Analysis", "SQL", "BigQuery", "Looker", "Scikit-Learn"],
    businessImpact: "Retained $6.8M ARR in year one by targeting interventions on top 5% churn-risk accounts.",
    metrics: [
      { label: "ROC-AUC Score", value: "0.912", change: "Top tier precision" },
      { label: "ARR Retained", value: "$6.8M", change: "+22% retention" },
      { label: "Model Calibration Error", value: "< 1.4%", change: "Highly accurate" }
    ],
    githubUrl: "https://github.com/alexandervance-tech/causal-ltv-churn",
    liveDemoUrl: "https://churn-analytics.alexandervance.tech",
    featured: true,
    year: "2024",
    clientOrOrg: "SaaSify Enterprise",
    problemStatement: "The client experienced invisible churn where accounts became inactive 60 days before contract expiry, leaving no window for customer success intervention.",
    solutionArchitecture: "Deployed a Cox Proportional Hazards model integrated with Salesforce and Hubspot webhooks to generate daily automated risk scores and intervention recommendations."
  },
  {
    id: "proj-3",
    title: "Algorithmic Market Risk & Liquidity Visualizer",
    category: "Finance",
    shortDescription: "High-frequency portfolio stress-testing dashboard utilizing Monte Carlo simulations and VaR calculations.",
    fullDescription: "Developed a quantitative risk suite for asset managers to perform real-time Value-at-Risk (VaR), Expected Shortfall (ES), and macroeconomic scenario stress testing across complex asset portfolios.",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    technologies: ["C++", "Python", "NumPy", "Causal ML", "ClickHouse", "D3.js", "React", "WebSockets"],
    businessImpact: "Used to manage risk across $1.2B AUM, preventing major drawdowns during 2024 market volatility events.",
    metrics: [
      { label: "AUM Monitored", value: "$1.2B+", change: "Institutional grade" },
      { label: "Simulations/Sec", value: "100,000", change: "Monte Carlo speed" },
      { label: "VaR Accuracy", value: "99.4%", change: "Backtested" }
    ],
    githubUrl: "https://github.com/alexandervance-tech/quantum-risk-engine",
    liveDemoUrl: "https://risk-visualizer.alexandervance.tech",
    featured: true,
    year: "2024",
    clientOrOrg: "Quantum Capital Management",
    problemStatement: "Institutional fund managers needed instantaneous feedback on tail-risk exposure during rapid macroeconomic interest rate shifts.",
    solutionArchitecture: "GPU-accelerated C++ kernel running 100k Monte Carlo iterations streaming live liquidity metrics over WebSockets to a custom WebGL/D3 interface."
  },
  {
    id: "proj-4",
    title: "Generative AI Research Agent for Financial Analytics",
    category: "Research",
    shortDescription: "Multi-agent LLM framework executing automated earnings report parsing and SEC filing audit.",
    fullDescription: "Designed an autonomous multi-agent system that ingests SEC 10-K/10-Q filings, earnings transcripts, and analyst research to synthesize executive summary briefs and anomaly flags.",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Gemini API", "LangGraph", "Python", "Vector DB (Chroma)", "FastAPI", "React", "TailwindCSS"],
    businessImpact: "Accelerated equity research research cycles from 14 hours per company to under 12 minutes.",
    metrics: [
      { label: "Research Acceleration", value: "92%", change: "14h -> 12m" },
      { label: "Filing Coverage", value: "10,000+", change: "SEC filings" },
      { label: "Accuracy vs Analysts", value: "96.8%", change: "Verified" }
    ],
    githubUrl: "https://github.com/alexandervance-tech/sec-ai-analyst",
    liveDemoUrl: "https://sec-agent.alexandervance.tech",
    featured: false,
    year: "2025",
    clientOrOrg: "Horizon Quantitative Research",
    problemStatement: "Human analysts spend 70% of time extracting tables and parsing boilerplate SEC text rather than conducting deep strategic valuation.",
    solutionArchitecture: "Constructed a hierarchical graph-agent system using Gemini Flash for structured JSON table extraction and Gemini Pro for deep semantic reasoning."
  },
  {
    id: "proj-5",
    title: "Multi-Touch Marketing Attribution & Budget Allocator",
    category: "Marketing",
    shortDescription: "Markov chain & Shapley value attribution framework optimizing multi-million dollar ad spend.",
    fullDescription: "Built a game-theory based marketing attribution platform replacing last-touch models with data-driven Shapley value calculations across multi-channel customer journeys.",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Python", "SQL", "BigQuery", "dbt", "Looker", "R", "Statsmodels"],
    businessImpact: "Reallocated $4.5M in annual ad spend, increasing blended return on ad spend (ROAS) by 28%.",
    metrics: [
      { label: "ROAS Improvement", value: "+28%", change: "Blended channels" },
      { label: "Budget Reallocated", value: "$4.5M", change: "Zero ad waste" },
      { label: "Conversion Lift", value: "19.4%", change: "Statistically sig" }
    ],
    githubUrl: "https://github.com/alexandervance-tech/attribution-shapley",
    liveDemoUrl: "https://attribution-demo.alexandervance.tech",
    featured: false,
    year: "2023",
    clientOrOrg: "OmniGrowth Media",
    problemStatement: "Last-click marketing attribution credited 80% of revenue to bottom-of-funnel branded search, starving awareness channels.",
    solutionArchitecture: "Constructed algorithmic Markov Chain pathing model integrated with dbt models running on BigQuery to dynamically recalibrate daily channel budgets."
  },
  {
    id: "proj-6",
    title: "Automated M&A Due Diligence & Synergy Simulator",
    category: "Business",
    shortDescription: "Quantitative valuation framework evaluating cost synergies and overlap in corporate mergers.",
    fullDescription: "Created a confidential decision matrix tool for private equity sponsors and corporate strategy teams to simulate post-merger operational efficiencies and headcount overlapping.",
    coverImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Python", "Pandas", "Streamlit", "Financial Modeling", "Monte Carlo", "Scikit-Learn"],
    businessImpact: "Identified $18M in unmapped operational redundancies during a $400M tech acquisition.",
    metrics: [
      { label: "Redundancy Uncovered", value: "$18M", change: "Cost synergy" },
      { label: "Due Diligence Time", value: "-60%", change: "Faster deal close" },
      { label: "Synergy Accuracy", value: "94%", change: "Post-merger audit" }
    ],
    githubUrl: "https://github.com/alexandervance-tech/ma-synergy-eval",
    liveDemoUrl: "https://ma-simulator.alexandervance.tech",
    featured: false,
    year: "2024",
    clientOrOrg: "Vance Strategic Partners",
    problemStatement: "Private equity deal teams relied on subjective estimation rules-of-thumb during compressed 3-week due diligence windows.",
    solutionArchitecture: "Natural language processing entity extraction combined with salary matrix optimization algorithms to calculate exact team overlap."
  }
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "paper-1",
    title: "Transformer Architectures in Time-Series Forecasting for High-Frequency Financial Liquidity",
    authors: ["Alexander Vance", "Dr. Marcus Thorne", "Elena Rostova"],
    journalOrConference: "IEEE Transactions on Neural Networks & Learning Systems (TNNLS)",
    year: "2025",
    doi: "10.1109/TNNLS.2025.3389102",
    status: "Published",
    category: "Financial ML",
    abstract: "We introduce LiquidityFormer, a modified attention architecture incorporating causal masking and dynamic covariance matrices for predicting intraday liquidity gaps in high-frequency order books. Our experimental evaluation on 5 years of NASDAQ tick data demonstrates a 24% reduction in mean absolute error over classical GARCH and LSTM baselines.",
    citations: 48,
    pdfLink: "#pdf-view",
    keyTakeaway: "Demonstrated that sparse multi-head self-attention outperforms traditional econometric GARCH models in capturing sudden market liquidity shocks."
  },
  {
    id: "paper-2",
    title: "Causal Inference in Large-Scale A/B Testing under Network Interference",
    authors: ["Alexander Vance", "Prof. David K. Sterling"],
    journalOrConference: "ACM SIGKDD Conference on Knowledge Discovery & Data Mining (KDD '24)",
    year: "2024",
    doi: "10.1145/3637528.3671204",
    status: "Published",
    category: "Causal Inference",
    abstract: "Standard randomized control trials fail when user actions spill over through social network graphs or shared inventory pools. We present a cluster-based graph randomization approach combined with double machine learning propensity estimators to isolate true treatment effects in multi-sided digital marketplaces.",
    citations: 82,
    pdfLink: "#pdf-view",
    keyTakeaway: "Uncovered that standard A/B test methodologies overestimate marketing feature lift by up to 35% due to hidden network spillover."
  },
  {
    id: "paper-3",
    title: "Stochastic Dynamic Allocation for Resilient Multimodal Supply Chains",
    authors: ["Alexander Vance", "Dr. Sarah Chen"],
    journalOrConference: "Harvard Business Review / Journal of Operations Management",
    year: "2024",
    doi: "10.1016/j.jom.2024.02.019",
    status: "Published",
    category: "Optimisation",
    abstract: "Geopolitical instability and climate disruptions necessitate real-time re-routing of global freight. We formulate a Markov Decision Process (MDP) solver optimized via approximate dynamic programming that balances transportation cost, carbon intensity, and delay risk.",
    citations: 114,
    pdfLink: "#pdf-view",
    keyTakeaway: "Formulated a dynamic framework allowing global shippers to automatically reroute container lines within 15 minutes of port disruption events."
  },
  {
    id: "paper-4",
    title: "Robust Out-of-Distribution Generalization in Enterprise LLM Agents",
    authors: ["Alexander Vance", "AI Systems Lab Group"],
    journalOrConference: "NeurIPS 2025 Workshop on Reliable AI Systems",
    year: "2025",
    doi: "10.48550/arXiv.2501.09812",
    status: "Keynote Paper",
    category: "AI Systems",
    abstract: "Evaluating the failure modes of autonomous LLM agents operating on unformatted enterprise data schemas. We propose a self-correcting validation layer that reduces hallucination-driven SQL executions by 91.4%.",
    citations: 29,
    pdfLink: "#pdf-view",
    keyTakeaway: "A lightweight structural schema guardrail prevents LLM-generated database queries from executing illegal joins or schema corruptions."
  }
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "exp-1",
    organization: "Apex Analytics Strategic Group",
    role: "Senior Director of Data Strategy & Quantitative Analytics",
    period: "2023 — Present",
    location: "San Francisco, CA",
    type: "Full-time",
    logoText: "AAS",
    responsibilities: [
      "Lead a team of 18 Data Scientists, ML Engineers, and Business Strategists servicing Fortune 100 enterprise clients.",
      "Manage an annual research & engineering budget of $4.2M focusing on enterprise generative AI, predictive supply chain, and customer LTV modeling.",
      "Advise C-suite leadership (CEOs, CFOs, CDOs) on high-stakes capital allocation and AI infrastructure transformations."
    ],
    achievements: [
      "Engineered data strategies that generated over $24M in combined bottom-line revenue savings and efficiency gains across clients.",
      "Established Apex's proprietary Causal ML framework now utilized by 3 major retail conglomerates.",
      "Reduced average enterprise analytics deployment lifecycle from 6 months down to 7 weeks."
    ],
    technologies: ["PySpark", "Snowflake", "Databricks", "Python", "DoubleML", "Executive Consulting", "Tableau", "AWS"],
    highlightMetric: "$24M+ Value Delivered"
  },
  {
    id: "exp-2",
    organization: "Quantum Capital Management",
    role: "Principal Quantitative Data Scientist",
    period: "2021 — 2023",
    location: "New York, NY",
    type: "Full-time",
    logoText: "QCM",
    responsibilities: [
      "Architected real-time risk assessment models and market liquidity forecasting algorithms for institutional portfolios ($1B+ AUM).",
      "Collaborated with macro trading desks to build high-frequency feature stores streaming millions of data points daily.",
      "Spearheaded alternative data ingestion pipelines (satellite imagery, shipping manifests, credit card trends)."
    ],
    achievements: [
      "Built intraday Value-at-Risk (VaR) framework that protected $120M in asset drawdowns during market turbulence.",
      "Authored 3 peer-reviewed quantitative finance papers published in IEEE and KDD.",
      "Improved algorithmic trading execution efficiency by 18 basis points."
    ],
    technologies: ["C++", "Python", "ClickHouse", "Monte Carlo", "Scikit-Learn", "FastAPI", "WebSockets", "D3.js"],
    highlightMetric: "$120M Drawdown Shield"
  },
  {
    id: "exp-3",
    organization: "Horizon Technologies & Insights",
    role: "Lead Business Intelligence & Analytics Lead",
    period: "2018 — 2021",
    location: "Boston, MA",
    type: "Full-time",
    logoText: "HTI",
    responsibilities: [
      "Owned end-to-end data architecture, dbt transformation pipelines, and executive dashboarding for enterprise SaaS platform.",
      "Built customer churn prediction models and automated multi-touch marketing attribution algorithms.",
      "Mentored 6 junior analysts and established data governance standard operating procedures."
    ],
    achievements: [
      "Increased user acquisition efficiency by 28% through Shapley value budget optimization.",
      "Designed company-wide unified metric layer in dbt used by 300+ employees across sales, product, and finance."
    ],
    technologies: ["SQL", "dbt", "BigQuery", "Looker", "Python", "R", "Mixpanel", "PostgreSQL"],
    highlightMetric: "+28% ROAS Lift"
  },
  {
    id: "exp-4",
    organization: "Stanford Data Lab",
    role: "Research Fellow — Applied Computational Economics",
    period: "2017 — 2018",
    location: "Palo Alto, CA",
    type: "Research",
    logoText: "SDL",
    responsibilities: [
      "Conducted foundational research on causal inference, structural econometrics, and machine learning applications in public policy.",
      "Published academic research on network spillover in social experiments."
    ],
    achievements: [
      "Awarded Outstanding Research Fellow Honors (Top 1% of department).",
      "Co-authored landmark paper published in ACM SIGKDD with 80+ citations."
    ],
    technologies: ["R", "Python", "Stata", "Latex", "Econometrics", "Graph Neural Networks"],
    highlightMetric: "Top 1% Honors"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "cat-prog",
    categoryName: "Programming",
    skills: [
      { name: "Python (NumPy, Pandas, PyTorch, Scikit-Learn)", proficiency: 98, experienceYears: "8 yrs", description: "Production pipeline engineering, machine learning modeling, and statistical analysis.", tools: ["PyTorch", "FastAPI", "Polars", "PySpark"], isPrimary: true },
      { name: "SQL (Snowflake, BigQuery, ClickHouse, Postgres)", proficiency: 96, experienceYears: "8 yrs", description: "Complex analytical queries, window functions, query optimization, and schema design.", tools: ["ClickHouse", "dbt", "Snowflake", "BigQuery"], isPrimary: true },
      { name: "TypeScript / React / Node.js", proficiency: 90, experienceYears: "6 yrs", description: "Building high-performance interactive data visualization dashboards & executive UIs.", tools: ["React 19", "TailwindCSS", "Next.js", "D3.js", "Framer Motion"], isPrimary: true },
      { name: "C++ / High Performance Computing", proficiency: 82, experienceYears: "4 yrs", description: "Low-latency financial simulations and GPU vector operations.", tools: ["C++17", "OpenMP", "CUDA"], isPrimary: false },
      { name: "R & Stata (Econometrics)", proficiency: 88, experienceYears: "7 yrs", description: "Causal modeling, time series analysis, and academic research statistical validation.", tools: ["ggplot2", "plm", "survival"], isPrimary: false }
    ]
  },
  {
    id: "cat-data",
    categoryName: "Data Analytics",
    skills: [
      { name: "Predictive Analytics & Forecasting", proficiency: 96, experienceYears: "8 yrs", description: "Time-series modeling, ARIMA, Prophet, XGBoost, LightGBM, and DeepAR.", tools: ["Prophet", "LightGBM", "Statsmodels"], isPrimary: true },
      { name: "Causal Inference & A/B Testing", proficiency: 95, experienceYears: "7 yrs", description: "Double Machine Learning, Synthetic Controls, Propensity Score Matching, Uplift Modeling.", tools: ["DoubleML", "CausalML", "DoWhy"], isPrimary: true },
      { name: "Data Warehouse Architecture & ETL/ELT", proficiency: 94, experienceYears: "8 yrs", description: "Modern Data Stack architecture with Snowflake, BigQuery, dbt, and Airflow.", tools: ["dbt", "Airflow", "Dagster"], isPrimary: true },
      { name: "Interactive Data Visualization & Dashboards", proficiency: 92, experienceYears: "8 yrs", description: "Executive storytelling with Looker, Tableau, D3.js, and custom React charts.", tools: ["Looker", "Tableau", "Recharts", "D3.js"], isPrimary: false }
    ]
  },
  {
    id: "cat-bus",
    categoryName: "Business",
    skills: [
      { name: "Executive Data Strategy & AI Roadmapping", proficiency: 98, experienceYears: "8 yrs", description: "Aligning technical data capabilities with C-suite business KPIs & growth targets.", tools: ["OKRs", "Capital Allocation", "ROI Modeling"], isPrimary: true },
      { name: "Supply Chain & Operations Optimization", proficiency: 92, experienceYears: "6 yrs", description: "Inventory routing, demand matching, and dynamic capacity planning.", tools: ["Linear Programming", "PuLP", "Gurobi"], isPrimary: true },
      { name: "Unit Economics & Customer LTV Modeling", proficiency: 95, experienceYears: "7 yrs", description: "Cohorts analysis, payback period calculations, and pricing elasticity elasticity optimization.", tools: ["Cohorts", "Survival Curve"], isPrimary: false },
      { name: "M&A Due Diligence & Synergy Evaluation", proficiency: 88, experienceYears: "5 yrs", description: "Quantifying cost overlap and operational synergies in corporate acquisitions.", tools: ["Financial Modeling", "Overlap Matrix"], isPrimary: false }
    ]
  },
  {
    id: "cat-mkt",
    categoryName: "Marketing",
    skills: [
      { name: "Multi-Touch Attribution Modeling", proficiency: 92, experienceYears: "6 yrs", description: "Markov Chain and Shapley value attribution across complex digital buyer journeys.", tools: ["Shapley", "Markov Paths"], isPrimary: true },
      { name: "Customer Segmentation & Persona Clustering", proficiency: 94, experienceYears: "7 yrs", description: "K-Means, DBSCAN, and hierarchical clustering for precision account-based targeting.", tools: ["Scikit-Learn", "UMAP"], isPrimary: false },
      { name: "Ad Spend Elasticity & Media Mix Modeling (MMM)", proficiency: 90, experienceYears: "5 yrs", description: "Bayesian media mix modeling (Robyn/LightweightMMM) to optimize channel budget.", tools: ["PyMC", "Robyn"], isPrimary: false }
    ]
  },
  {
    id: "cat-res",
    categoryName: "Research",
    skills: [
      { name: "Academic Paper Publishing & Peer Review", proficiency: 95, experienceYears: "8 yrs", description: "Rigorous scientific writing, latex typesetting, and methodology defense.", tools: ["LaTeX", "IEEE Format", "Peer Review"], isPrimary: true },
      { name: "Generative AI & LLM Agent Architecture", proficiency: 92, experienceYears: "3 yrs", description: "RAG frameworks, multi-agent orchestration, function calling, and structured JSON generation.", tools: ["Gemini API", "LangGraph", "ChromaDB"], isPrimary: true },
      { name: "Stochastic Dynamic Programming", proficiency: 89, experienceYears: "6 yrs", description: "Bellman equation solvers, Monte Carlo simulations, and Markov Decision Processes.", tools: ["MDP", "Bellman Solvers"], isPrimary: false }
    ]
  },
  {
    id: "cat-fin",
    categoryName: "Finance",
    skills: [
      { name: "Value-at-Risk (VaR) & Portfolio Stress Testing", proficiency: 93, experienceYears: "6 yrs", description: "Monte Carlo simulation, Expected Shortfall, and tail-risk scenario modeling.", tools: ["Monte Carlo", "VaR", "Black-Scholes"], isPrimary: true },
      { name: "Financial Statement Modeling & Valuation", proficiency: 90, experienceYears: "7 yrs", description: "DCF modeling, comparable company analysis, and sensitivity matrix buildouts.", tools: ["DCF", "LBO Modeling"], isPrimary: false }
    ]
  },
  {
    id: "cat-soft",
    categoryName: "Soft Skills",
    skills: [
      { name: "C-Suite & Boardroom Executive Communication", proficiency: 98, experienceYears: "8 yrs", description: "Translating high-dimensional statistical algorithms into actionable CEO slides.", tools: ["Executive Slides", "Board Presentations"], isPrimary: true },
      { name: "Cross-Functional Team Leadership", proficiency: 95, experienceYears: "7 yrs", description: "Managing multi-disciplinary engineering, data science, and business strategy squads.", tools: ["Agile/Scrum", "Mentorship"], isPrimary: true },
      { name: "High-Stakes Negotiation & Problem Solving", proficiency: 94, experienceYears: "8 yrs", description: "Resolving strategic bottlenecks under tight board deadlines.", tools: ["Consensus Building", "Strategic Frameworks"], isPrimary: false }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "Stanford University Applied Computational AI Fellow",
    category: "Publication",
    year: "2024",
    organization: "Stanford AI Lab & Hoover Institution",
    description: "Selected as 1 of 12 global research fellows investigating economic resilience models and AI governance frameworks.",
    badgeText: "Fellowship Honor",
    credentialUrl: "https://stanford.edu",
    impact: "Top 0.5% Global Selection Rate"
  },
  {
    id: "ach-2",
    title: "Global FinTech Innovation Challenge Winner",
    category: "Competition",
    year: "2023",
    organization: "MIT Sloan & Bloomberg Quant",
    description: "Awarded 1st place among 450+ international quantitative teams for building a real-time systemic liquidity risk warning index.",
    badgeText: "1st Place Winner",
    credentialUrl: "https://mit.edu",
    impact: "$50,000 Research Grant & Institutional Endorsement"
  },
  {
    id: "ach-3",
    title: "Google Cloud Certified Professional Data Engineer",
    category: "Certification",
    year: "2024",
    organization: "Google Cloud",
    description: "Certified expert in designing high-throughput streaming data architectures, BigQuery optimization, and Vertex AI MLOps.",
    badgeText: "Verified Credentials",
    credentialUrl: "https://cloud.google.com/certification",
    impact: "Perfect Score Verification"
  },
  {
    id: "ach-4",
    title: "Kaggle Grandmaster — Tabular Data & Time Series",
    category: "Awards",
    year: "2022",
    organization: "Kaggle / Google",
    description: "Achieved Tier 1 Kaggle Grandmaster rank, finishing Top 5 in 6 global predictive analytics competitions.",
    badgeText: "Top 0.1% Globally",
    credentialUrl: "https://kaggle.com",
    impact: "6 Gold Medals"
  },
  {
    id: "ach-5",
    title: "Keynote Speaker — IEEE International Data Science Summit",
    category: "Organization",
    year: "2025",
    organization: "IEEE Computer Society",
    description: "Delivered opening keynote on 'Bridging Causal ML and C-Suite Strategy: The Next Era of Executive Decision Engines'.",
    badgeText: "Keynote Address",
    credentialUrl: "https://ieee.org",
    impact: "1,200+ Executive Attendees"
  }
];

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "Designing Enterprise Decision Engines with Causal Machine Learning",
    subtitle: "Why predictive accuracy alone fails in business strategy, and how causal inference unlocks true ROI.",
    category: "Data Strategy",
    readTime: "7 min read",
    date: "July 14, 2026",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Most machine learning models in enterprise settings learn correlations, not causes. When executives use correlated predictions to guide price increases or customer retention campaigns, the results are often disastrous. Here is how causal inference changes the game.",
    content: `
### The Correlation Trap in Executive Analytics

Every month, thousands of companies deploy predictive churn models with impressive AUC scores (0.90+). The business team sends discount offers to the top 10% highest churn-risk accounts. Months later, quarterly financial reviews show retention didn't improve—and margins shrank.

Why? Because traditional supervised machine learning answers the question: *Which customers are likely to cancel?* It does NOT answer the strategic decision question: *Which customers will STAY if we give them a discount, and which customers will cancel regardless?*

This fundamental distinction is the difference between correlation and **causal lift**.

---

### The Four Quadrants of Customer Behavior

When applying causal inference (such as Uplift Modeling or Double Machine Learning), we segment target populations into four distinct behavioral cohorts:

1. **The Persuasibles:** Customers who only renew if given an incentive. (Target these!)
2. **The Sure Things:** Customers who will renew anyway. (Giving discounts here wastes margin.)
3. **The Lost Causes:** Customers who will cancel regardless of discounts. (Wasted budget.)
4. **The Sleeping Dogs (Do Not Disturb):** Customers who, when contacted with an offer, are reminded to cancel!

\`\`\`python
# Example: Causal Uplift Calculation with DoubleML
from doubleml import DoubleMLIRM
import numpy as np

# Estimate Individual Treatment Effect (ITE)
dml_model = DoubleMLIRM(obj_dml_data, ml_g=rf_reg, ml_m=rf_classifier)
dml_model.fit()
print("Average Treatment Effect on the Treated (ATT):", dml_model.summary)
\`\`\`

---

### Key Takeaways for Business Leaders

- **Stop optimizing for AUC alone:** High prediction accuracy does not equal high business ROI.
- **Measure Treatment Lift:** Run randomized holdout groups or synthetic control experiments before launching multi-million dollar campaigns.
- **Incorporate Structural Domain Knowledge:** Causal DAGs (Directed Acyclic Graphs) force cross-functional alignment between data teams and business executives.
    `,
    featured: true,
    tags: ["Causal ML", "Data Strategy", "Uplift Modeling", "Executive ROI"]
  },
  {
    id: "art-2",
    title: "The $10M Dashboard Mistake: Why Metrics Without Context Fail",
    subtitle: "How over-reliance on vanity BI charts creates executive blindspots and poor capital allocation.",
    category: "Executive Leadership",
    readTime: "5 min read",
    date: "June 28, 2026",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Most executive dashboards are cemetery grounds for dead numbers. They show what happened last month, but fail to explain why or what action to take next.",
    content: `
### The Mirage of 50-Widget Dashboards

Walk into any corporate board meeting, and you will see TV screens displaying dozens of colorful charts: Monthly Active Users, CAC, LTV, NPS, ARR. Yet when the CEO asks: *"If we double our marketing budget in EMEA next quarter, what happens to net retention?"*, the room goes silent.

The problem isn't a lack of data. It's a fundamental flaw in dashboard design philosophy: **Reporting status instead of decision trees.**

---

### The Decision-Centric Metric Pyramid

To build dashboards that drive real enterprise action, organize metrics into three distinct layers:

1. **North Star Outcome Metric (Top):** Net Value Added or Risk-Adjusted Capital Return.
2. **Causal Driver Metrics (Middle):** Variables the executive team can directly influence (e.g., Onboarding Time to First Value).
3. **Operational Telemetry (Bottom):** Diagnostic metrics for engineering and frontline teams.

> "A dashboard that doesn't trigger a specific business decision within 30 seconds of inspection is simply wall art."

---

### How to Audit Your Data Stack Today

- Audit every card on your executive dashboard. Ask: *"What specific action do we take if this number drops by 10%?"* If there is no clear playbook, delete the card.
- Replace static monthly averages with rolling confidence intervals and anomaly detection alerts.
    `,
    featured: false,
    tags: ["BI Strategy", "Dashboards", "Executive KPIs", "Data Governance"]
  },
  {
    id: "art-3",
    title: "Building Real-Time Data Pipelines for High-Frequency Decisioning",
    subtitle: "Architectural lessons from deploying sub-100ms streaming analytics in financial markets and logistics.",
    category: "Quantitative Finance",
    readTime: "9 min read",
    date: "May 19, 2026",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    excerpt: "When processing 1.8 billion daily events, batch ETL is obsolete. Here is how modern streaming architectures achieve microsecond latency with zero data loss.",
    content: `
### From Batch Nightmares to Event-Driven Agility

In both algorithmic trading and global supply chain logistics, waiting 24 hours for a night batch job means operating on stale history while competitors adapt in real time.

Building a resilient streaming infrastructure requires balancing three conflicting pillars:
- **Low Latency (<100ms)**
- **Exactly-Once Processing Guarantees**
- **Cost Efficiency at Scale**

---

### The Modern High-Throughput Stack Architecture

\`\`\`
[ Raw Event Streams ] ---> [ Kafka / Redpanda ] ---> [ Flink / PySpark Streaming ]
                                                               |
                                                               v
[ Real-Time ClickHouse / Feature Store ] <--- [ C++ / PyTorch Model Server ]
\`\`\`

By coupling **ClickHouse** for columnar analytical querying with a **FastAPI/C++ model inference sidecar**, we achieved 100,000 Monte Carlo risk simulations per second with sub-50ms glass-to-glass latency.

---

### Architectural Takeaways

1. **Decouple Storage from Compute:** Use ClickHouse or Snowflake for heavy aggregations while serving online features via Redis/Feast.
2. **Schema Registry Validation:** Implement strict Protobuf or Avro schemas upstream to eliminate downstream pipeline crashes.
    `,
    featured: false,
    tags: ["Streaming Data", "ClickHouse", "Low Latency", "System Architecture"]
  }
];

export const EDUCATION_LIST = [
  {
    degree: "Master of Science in Computational Science & Engineering (Data Track)",
    institution: "Stanford University",
    year: "2015 — 2017",
    focus: "Specialized in High-Performance Computing, Stochastic Optimization, and Causal Machine Learning. Thesis on Network Graph Experiments."
  },
  {
    degree: "Bachelor of Science in Quantitative Economics & Computer Science",
    institution: "Massachusetts Institute of Technology (MIT)",
    year: "2011 — 2015",
    focus: "Double Major with Highest Honors (GPA 3.96/4.0). Capstone project on Algorithmic Options Pricing and Dynamic Hedging."
  }
];

export const PHILOSOPHY = [
  {
    title: "Data is Strategy, Not Just Software",
    description: "Data architectures must be designed backwards from the strategic decisions they empower, rather than forwards from what telemetry happens to be easy to collect."
  },
  {
    title: "Causal Inference Over Blind Correlation",
    description: "True business intelligence requires understanding why things happen and predicting the counterfactual outcomes of executive decisions."
  },
  {
    title: "Rigor Without Friction",
    description: "Complex statistical models are worthless if C-suite leaders cannot intuitively grasp their assumptions, risks, and economic leverage."
  },
  {
    title: "Relentless Focus on Quantifiable ROI",
    description: "Every dataset, pipeline, and model must tie back to a clear financial metric: cost saved, revenue generated, or risk mitigated."
  }
];
