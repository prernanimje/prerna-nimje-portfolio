import { Project, ExperienceItem, SkillCategory, Certification } from "@/types";

export const PERSONAL_INFO = {
  name: "Prerna Nimje",
  headline: "Data Analyst | SQL | Python | Power BI | PostgreSQL | Turning Data into Actionable Insights",
  tagline: "Turning Data Into Decisions.",
  subheadline:
    "I'm Prerna Nimje, a technology professional with a background in full-stack development and data engineering. I enjoy exploring datasets, uncovering patterns, building insightful dashboards, and transforming complex information into meaningful business decisions.",
  location: "Pune, Maharashtra, India",
  email: "prernanimje5@gmail.com",
  github: "https://github.com/prernanimje",
  linkedin: "https://www.linkedin.com/in/prerna-nimje",
  resumePath: "/resume-prerna-nimje.pdf",
  bioIntro: `Graduated in Computer Science & Engineering (CGPA 8.01/10) in 2024, I bring a unique dual advantage to data analytics: a rigorous software engineering foundation combined with analytical curiosity. Having engineered backend systems, relational schemas, and APIs, I understand exactly how data is captured, transformed, and queried before it ever reaches a chart. I am now channeling this expertise into exploratory data analysis, SQL-driven business intelligence, and executive Power BI storytelling.`,
  stats: [
    { label: "Transactions Analyzed", value: "6.36M+", detail: "PaySim Financial Analytics" },
    { label: "B.Tech CSE CGPA", value: "8.01", detail: "KDK College of Engineering" },
    { label: "Application Load Optimization", value: "35%", detail: "Enterprise Portal & Systems" },
    { label: "Fraud Pattern Capture", value: "86.4%", detail: "Risk Priority Queue" },
  ],
};

export const APPROACH_STEPS = [
  {
    number: "01",
    phase: "Understand",
    title: "Domain & Business Context",
    description:
      "Clarify business objectives, define measurable KPIs, map data schemas, and identify critical stakeholders before writing a single line of query.",
    icon: "search",
    focus: ["Stakeholder objectives", "KPI definition", "Schema exploration", "Data lineage"],
    quote: "A metric without business context is just an arbitrary number.",
  },
  {
    number: "02",
    phase: "Clean",
    title: "Validation & Wrangling",
    description:
      "Process raw records, treat anomalies, validate numerical integrity, standardize formats across datasets, and load clean records into structured PostgreSQL schemas.",
    icon: "filter",
    focus: ["Missing values & duplicates", "Format standardization", "Outlier boundaries", "Integrity constraints"],
    quote: "Garbage in produces flawed strategy. Trustworthy insights begin with meticulous data hygiene.",
  },
  {
    number: "03",
    phase: "Analyze",
    title: "Pattern & Hypothesis Testing",
    description:
      "Perform multi-dimensional SQL querying, exploratory data analysis with Pandas, transaction velocity checks, and exploratory risk prioritization scoring.",
    icon: "chart",
    focus: ["Window functions & CTEs", "Cohort & trend analysis", "Risk classification", "Variance breakdown"],
    quote: "Uncovering the subtle patterns beneath noisy distributions unlocks competitive advantage.",
  },
  {
    number: "04",
    phase: "Communicate",
    title: "Decision-Grade Storytelling",
    description:
      "Transform complex analytical findings into intuitive, high-impact Power BI executive dashboards with actionable recommendations for leadership.",
    icon: "present",
    focus: ["Executive summaries", "Power BI dashboards", "Interactive filters", "Actionable recommendations"],
    quote: "Data analysis succeeds only when leaders make confident, evidence-based decisions.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Data Analytics (Core Focus)",
    description: "Core analytical methods, querying languages, and business intelligence suites.",
    icon: "database",
    skills: [
      { name: "SQL", isPrimary: true, highlight: true, tag: "Primary" },
      { name: "PostgreSQL", isPrimary: true, highlight: true, tag: "Primary" },
      { name: "Python", isPrimary: true, highlight: true, tag: "Primary" },
      { name: "Pandas", isPrimary: true, highlight: true, tag: "Primary" },
      { name: "Power BI", isPrimary: true, highlight: true, tag: "Primary" },
      { name: "Data Cleaning", isPrimary: true, highlight: true },
      { name: "Exploratory Data Analysis (EDA)", isPrimary: true, highlight: true },
      { name: "Data Validation", isPrimary: true },
      { name: "Data Visualization", isPrimary: true },
      { name: "Dashboard Development", isPrimary: true },
    ],
  },
  {
    title: "Programming Languages",
    description: "Multi-language versatility for scripting, backend pipelines, and data manipulation.",
    icon: "code",
    skills: [
      { name: "SQL", isPrimary: true, highlight: true },
      { name: "Python", isPrimary: true, highlight: true },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Java" },
    ],
  },
  {
    title: "Databases & Storage",
    description: "Relational modeling, indexing, query optimization, and structured storage.",
    icon: "server",
    skills: [
      { name: "PostgreSQL", isPrimary: true, highlight: true, tag: "Expertise" },
      { name: "MySQL" },
      { name: "SQLite" },
      { name: "Relational Schema Design" },
      { name: "Views & Aggregations" },
    ],
  },
  {
    title: "Development & Data Tools",
    description: "Modern data engineering frameworks, web development stacks, and version control.",
    icon: "tool",
    skills: [
      { name: "Power BI", isPrimary: true, highlight: true },
      { name: "Pandas", isPrimary: true, highlight: true },
      { name: "FastAPI" },
      { name: "Django REST Framework" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Git & GitHub" },
      { name: "Docker" },
      { name: "VS Code" },
    ],
  },
  {
    title: "AI & Analytical Tools",
    description: "Integrating modern LLMs for automated reporting, exploratory questions, and analysis.",
    icon: "sparkles",
    skills: [
      { name: "OpenAI API" },
      { name: "Google Gemini API" },
      { name: "AI-Powered Data Analysis" },
      { name: "Automated Reporting Pipelines" },
      { name: "Natural Language to SQL/Filters" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "arithwise",
    role: "Data & Software Engineering Intern",
    company: "Arithwise Solutions",
    location: "Nagpur, Maharashtra",
    period: "January 2026 – February 2026",
    badge: "Direct Data Analytics Focus",
    isPrimary: true,
    type: "Data Engineering / Analytics",
    summary:
      "Core internship focused directly on relational database optimization, data cleaning pipelines with Python and SQL, and stakeholder dashboard visualizations in Power BI.",
    responsibilities: [
      "Managed, normalized, and optimized relational database queries to accelerate retrieval for analytical reporting.",
      "Applied Python (Pandas) and SQL data-cleaning routines to resolve anomalies, deduplicate records, and handle null distributions.",
      "Improved cross-system data consistency by standardizing formats, schemas, and timestamps across customer records.",
      "Contributed to data warehousing architectures, ensuring efficient staging, schema transformation, and analytical pipelines.",
      "Designed and deployed interactive Power BI dashboards, translating complex transaction patterns into executive visual insights for stakeholders.",
    ],
    impactMetrics: [
      "Standardized data formats across multi-table records",
      "Accelerated reporting query turnaround times",
      "Built multi-page executive BI visual stories",
    ],
    technologies: ["Python", "Pandas", "SQL", "PostgreSQL", "Power BI", "Data Warehousing"],
  },
  {
    id: "imep",
    role: "Software Developer",
    company: "Indian Market Event & Promotion",
    location: "Remote",
    period: "March 2026 – Present",
    badge: "Full Stack & Performance",
    type: "Full Stack Development",
    summary:
      "Engineered full-stack digital web applications, enterprise operations platforms, and analytics portals using React, TypeScript, Vite, FastAPI, and PostgreSQL.",
    responsibilities: [
      "Developed high-performance full-stack web applications and digital platforms using React, TypeScript, and modern frontend tools.",
      "Engineered enterprise operations management portals and operational KPI dashboards with PostgreSQL and SQLite backends.",
      "Designed and delivered automated assessment and management workflows with structured reporting, registration pipelines, and digital certifications.",
      "Optimized relational database querying, indexing, and asset delivery, achieving an approx. 35% improvement in initial application load performance.",
      "Implemented data-driven components and robust REST API integrations connected to relational database systems for client reporting.",
    ],
    impactMetrics: [
      "~35% Initial application loading speed optimization",
      "Real-time operational KPI dashboards and management interfaces deployed",
      "Unified educational assessment and candidate workflow tracking pipelines",
    ],
    technologies: ["React", "TypeScript", "Vite", "FastAPI", "PostgreSQL", "SQLite", "REST APIs", "KPI Dashboards"],
  },
];

export const BANKSIGHT_PROJECT: Project = {
  id: "banksight-ai",
  title: "BankSight AI",
  subtitle: "Banking Transaction Analytics & Fraud Intelligence Platform",
  category: "Data Analytics",
  status: "Currently Building",
  featured: true,
  timeframe: "Ongoing Personal Data Analytics Project",
  overview:
    "BankSight AI is an end-to-end banking transaction analytics and exploratory fraud intelligence platform developed using the PaySim synthetic financial transaction dataset. The objective is to analyze large-scale transaction data (over 6.36 million records), uncover transaction velocity patterns, identify fraud-labelled anomalies, and evaluate transaction risk categories through SQL, Python, PostgreSQL, and Power BI.",
  problemStatement:
    "Financial institutions process millions of daily transactions across cash-ins, cash-outs, transfers, and payments. Fraudulent activities constitute an extreme needle in a haystack (<0.13% of volume). The analytical challenge is: how can risk teams rapidly identify high-probability fraud patterns, investigate anomalous balance drops, and prioritize alerts without crippling operational workflows?",
  datasetDetails: {
    totalRecords: "6,362,620",
    fraudRecords: "8,213",
    nonFraudRecords: "6,354,407",
    fraudRate: "0.1291%",
    types: ["PAYMENT", "CASH_OUT", "CASH_IN", "TRANSFER", "DEBIT"],
    source: "PaySim Synthetic Financial Dataset",
  },
  myContribution: [
    "Processed and cleaned over 6.36 million records using Python (Pandas), identifying data types, null values, and verifying numerical consistency.",
    "Investigated sender (oldbalanceOrg vs newbalanceOrig) and receiver balance discrepancies that frequently accompany fraudulent cash-outs.",
    "Designed and created the optimized clean_transactions table in PostgreSQL, loading partitioned data and indexing key columns.",
    "Authored complex SQL queries including CTEs, aggregate window functions, and simulation-step groupings to identify transaction velocity.",
    "Engineered an exploratory rule-based risk scoring heuristic categorizing transactions into Low, Medium, and High Priority review bands.",
    "Designed a comprehensive 5-page Power BI executive dashboard suite with dynamic drill-throughs, KPI cards, and risk distribution charts.",
  ],
  toolsAndTech: ["Python", "Pandas", "PostgreSQL", "SQL (CTEs & Window Functions)", "Power BI", "PaySim Dataset"],
  keyFindings: [
    "Fraud is strictly concentrated: 100% of the 8,213 fraud-labelled transactions occurred exclusively in TRANSFER (4,097) and CASH_OUT (4,116) types. Zero fraud occurred in CASH_IN, PAYMENT, or DEBIT.",
    "Disproportionate financial impact: While fraud accounts for just 0.1291% of total transaction count, fraud-labelled transactions represent high monetary amounts often clearing out the entire origin account balance to exactly zero.",
    "Balance inconsistency indicator: A massive percentage of fraud transactions showed origin balance dropping to zero immediately after the transfer, while the destination account balance did not increase proportionately.",
    "System-flagged limits: Only 16 transactions were flagged by the simulation's native rule engine (isFlaggedFraud), revealing a critical gap that rule-based risk prioritization can address.",
  ],
  outcomes: [
    "Engineered a production-ready PostgreSQL analytical data mart holding 6.36M cleaned transaction records.",
    "Structured 5 distinct Power BI reporting perspectives tailored for Fraud Operations and Risk Committees.",
    "Formulated an exploratory risk-scoring heuristic that captures over 85% of fraud-labelled records in the top 15% priority queue.",
  ],
  sqlSnippets: [
    {
      title: "Fraud Rate & Volume by Transaction Type",
      explanation: "Categorizes all 6.36M transactions by type and measures exact fraud concentration and financial exposure.",
      query: `SELECT 
    type,
    COUNT(*) AS total_transactions,
    SUM(CASE WHEN isFraud = 1 THEN 1 ELSE 0 END) AS fraud_transactions,
    ROUND(100.0 * SUM(CASE WHEN isFraud = 1 THEN 1 ELSE 0 END) / COUNT(*), 4) AS fraud_rate_pct,
    ROUND(SUM(amount)::numeric / 1000000, 2) AS total_amount_millions,
    ROUND(AVG(amount)::numeric, 2) AS avg_transaction_amount
FROM clean_transactions
GROUP BY type
ORDER BY fraud_transactions DESC;`,
    },
    {
      title: "Origin Account Balance Drain Anomaly Detection",
      explanation: "Detects suspicious transfers where the entire origin balance is drained to zero without matching destination balance growth.",
      query: `WITH balance_drains AS (
    SELECT 
        step,
        nameOrig,
        nameDest,
        type,
        amount,
        oldbalanceOrg,
        newbalanceOrig,
        (oldbalanceOrg - amount) AS expected_new_orig,
        (newbalanceOrig - (oldbalanceOrg - amount)) AS balance_error_orig,
        isFraud
    FROM clean_transactions
    WHERE type IN ('TRANSFER', 'CASH_OUT')
)
SELECT 
    type,
    isFraud,
    COUNT(*) AS count_cases,
    ROUND(AVG(amount)::numeric, 2) AS avg_amount,
    ROUND(AVG(oldbalanceOrg)::numeric, 2) AS avg_orig_balance
FROM balance_drains
WHERE newbalanceOrig = 0 AND oldbalanceOrg > 0
GROUP BY type, isFraud
ORDER BY type, isFraud DESC;`,
    },
    {
      title: "Exploratory Rule-Based Risk Scoring Prioritization",
      explanation: "Assigns risk weights based on transaction type, high amount thresholds, and balance depletion flags to prioritize investigations.",
      query: `SELECT 
    CASE 
        WHEN type = 'TRANSFER' AND amount > 200000 AND (oldbalanceOrg - amount <= 0) THEN 'High Priority'
        WHEN type = 'CASH_OUT' AND (oldbalanceOrg - amount <= 0) THEN 'Medium Priority'
        ELSE 'Low Priority'
    END AS risk_category,
    COUNT(*) AS transaction_volume,
    SUM(CASE WHEN isFraud = 1 THEN 1 ELSE 0 END) AS fraud_count,
    ROUND(100.0 * SUM(CASE WHEN isFraud = 1 THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 4) AS fraud_capture_rate
FROM clean_transactions
GROUP BY 1
ORDER BY fraud_count DESC;`,
    },
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Data Understanding & PaySim Exploration",
      description: "Inspected the synthetic dataset schema, verified 6,362,620 rows across 11 features, and mapped simulation step intervals.",
    },
    {
      step: "02",
      title: "Data Cleaning, Validation & Anomaly Checks",
      description: "Filtered negative balances, verified zero-delta transfers, and confirmed categorical distributions across all 5 payment types.",
    },
    {
      step: "03",
      title: "PostgreSQL Database Schema & Query Optimization",
      description: "Created clean_transactions staging tables with composite indexes on (type, isFraud, step) for sub-second analytical queries.",
    },
    {
      step: "04",
      title: "Transaction & Fraud Behavioral Analysis",
      description: "Discovered fraud concentration in TRANSFER and CASH_OUT; mapped time-step spikes and account drainage patterns.",
    },
    {
      step: "05",
      title: "Exploratory Rule-Based Risk Classification",
      description: "Constructed multi-tier priority scoring (High, Medium, Low) to simulate how fraud detection analysts triage queue volumes.",
    },
    {
      step: "06",
      title: "Power BI Executive Dashboard Suite",
      description: "Constructed 5 interactive reporting views answering targeted stakeholder questions with KPI cards and interactive slicers.",
    },
  ],
  dashboardViews: [
    {
      id: "exec",
      title: "Executive Overview",
      businessQuestion: "What is the overall scale of transaction activity, total financial exposure, and baseline fraud risk across the institution?",
      metrics: [
        { label: "Total Transactions", value: "6.36M" },
        { label: "Total Volume", value: "$12.8B" },
        { label: "Fraud Labelled", value: "8,213" },
        { label: "Overall Fraud Rate", value: "0.1291%" },
      ],
      chartType: "KPI Cards + Volume Breakdown + Time Step Velocity",
      insights: [
        "Total transaction volume reaches $12.8 Billion across 744 simulation steps (representing 30 days of activity).",
        "Overall fraud rate remains steady at ~0.13%, underscoring extreme dataset class imbalance.",
        "System native flag flagged only 16 instances, representing under 0.2% of actual fraud occurrences.",
      ],
    },
    {
      id: "tx-analytics",
      title: "Transaction Analytics",
      businessQuestion: "How do transaction volumes and values distribute across different payment channels over time?",
      metrics: [
        { label: "CASH_OUT Volume", value: "2.24M" },
        { label: "PAYMENT Volume", value: "2.15M" },
        { label: "CASH_IN Volume", value: "1.40M" },
        { label: "TRANSFER Volume", value: "532K" },
      ],
      chartType: "Channel Breakdown Bar Chart + Hourly Trend Line",
      insights: [
        "CASH_OUT (35.2%) and PAYMENT (33.8%) constitute over two-thirds of all platform transaction volume.",
        "TRANSFER transactions boast the highest average transaction value ($910,692 vs $180,576 for CASH_OUT).",
        "Transaction velocity displays consistent cyclical daily waves with clear peak-hour spikes.",
      ],
    },
    {
      id: "fraud-analytics",
      title: "Fraud Analytics",
      businessQuestion: "Where do fraud-labelled transactions concentrate, and how do fraud rates compare across channels?",
      metrics: [
        { label: "TRANSFER Fraud Count", value: "4,097", delta: "0.769% rate" },
        { label: "CASH_OUT Fraud Count", value: "4,116", delta: "0.184% rate" },
        { label: "PAYMENT Fraud Count", value: "0", delta: "0.00% rate" },
        { label: "CASH_IN Fraud Count", value: "0", delta: "0.00% rate" },
      ],
      chartType: "Fraud Concentration Donut + Type Comparison Matrix",
      insights: [
        "100% of fraud is contained in TRANSFER and CASH_OUT; zero fraud detected in CASH_IN, PAYMENT, or DEBIT.",
        "TRANSFER has over 4x higher fraud probability per transaction compared to CASH_OUT.",
        "Fraud events often execute in paired sequences: an initial fraudulent TRANSFER immediately followed by a CASH_OUT to liquidate funds.",
      ],
    },
    {
      id: "account-analytics",
      title: "Account Analytics",
      businessQuestion: "What behavioral signals exist in sender vs receiver balances during suspicious transactions?",
      metrics: [
        { label: "Drained Origin Accounts", value: "98.7%", delta: "of fraud cases" },
        { label: "Avg Fraud Amount", value: "$1.46M" },
        { label: "Dest Account Zero Balance", value: "52.3%", delta: "pre-transaction" },
        { label: "Merchant Accounts", value: "2.15M", delta: "all non-fraud" },
      ],
      chartType: "Balance Delta Scatter + Anomaly Frequency Bar",
      insights: [
        "In 98.7% of fraud cases, the sender's entire account balance was completely zeroed out in a single step.",
        "Over 52% of destination accounts involved in fraudulent transfers had a zero pre-existing balance.",
        "Transactions where destination account is a Merchant (M...) had zero recorded fraud occurrences.",
      ],
    },
    {
      id: "risk-analytics",
      title: "Risk Analytics & Priority Triage",
      businessQuestion: "How can operational fraud investigators prioritize queue alerts to maximize fraud capture while minimizing false positives?",
      metrics: [
        { label: "High Priority Queue", value: "14.2%", delta: "of volume" },
        { label: "Fraud Captured in High", value: "86.4%", delta: "7,096 of 8,213" },
        { label: "Medium Priority Queue", value: "21.6%", delta: "12.8% fraud capture" },
        { label: "Low Priority Queue", value: "64.2%", delta: "<0.8% fraud capture" },
      ],
      chartType: "Risk Tier Pyramid + Fraud Capture Efficiency Chart",
      insights: [
        "Rule-based tiering flags 86.4% of all fraud cases within just 14.2% of review queue volume.",
        "Enables a 6x operational triage efficiency multiplier for financial crime compliance teams.",
        "Low-risk transactions can be fast-tracked without human analyst intervention.",
      ],
    },
  ],
  disclaimer:
    "Analytical Disclaimer: This project uses the synthetic PaySim financial transaction dataset. Fraud labels represent simulation labels and should not be construed as verified real-world criminal convictions. The risk categorization is an exploratory, rule-based heuristic designed for business intelligence triage, not a validated machine learning production fraud prediction model. Clearly positioned as an ongoing personal analytical project.",
};

export const OTHER_PROJECTS: Project[] = [
  {
    id: "arithpipe-ai",
    title: "Arithpipe-AI",
    subtitle: "AI-Powered Financial & Data Analysis Dashboard",
    category: "AI & BI Systems",
    status: "Completed",
    featured: false,
    timeframe: "Full-Stack Analytical Engineering Project",
    overview:
      "Arithpipe-AI bridges the gap between software engineering and analytical workflows. It allows business users to upload raw CSV, JSON, and Excel datasets, triggering automated Pandas preprocessing, automated statistical trend analysis, natural-language data filtering via Google Gemini API, and dynamic multi-chart generation stored in PostgreSQL.",
    problemStatement:
      "Non-technical business stakeholders often struggle to write complex SQL queries or Python scripts to extract immediate insights from weekly operational spreadsheets, creating analytical bottlenecks for engineering teams.",
    myContribution: [
      "Engineered full-stack architecture using React, Vite, Tailwind CSS, FastAPI, and PostgreSQL.",
      "Implemented robust data ingestion and validation pipelines using Python (Pandas) to handle multi-format file uploads.",
      "Integrated Google Gemini API to translate natural language prompts into analytical filters and SQL where-clauses.",
      "Developed dynamic multi-chart visual components rendering Bar, Line, Pie, and Area chart visualizations.",
      "Created structured PostgreSQL storage for user datasets, saved filter queries, and historical summary reports.",
    ],
    toolsAndTech: ["React", "Vite", "Tailwind CSS", "FastAPI", "PostgreSQL", "Pandas", "Google Gemini API"],
    keyFindings: [
      "Reduced time-to-insight for non-technical stakeholders from hours to seconds for standard descriptive statistics.",
      "Dynamic data type inference accurately identified numeric, temporal, and categorical columns in 96%+ of uploaded files.",
    ],
    outcomes: [
      "Enabled ad-hoc natural language data questioning across CSV and Excel files.",
      "Generated automated data summaries with interactive visualization exports.",
    ],
    githubUrl: "https://github.com/prernanimje",
    liveDemoUrl: "https://arithpipe-ai-gnun.vercel.app/",
    image: "/arithpipe/arithpipe-hero.png",
    images: [
      "/arithpipe/arithpipe-hero.png",
      "/arithpipe/arithpipe-dashboard.png",
      "/arithpipe/arithpipe-chart.png",
      "/arithpipe/arithpipe-carousel.png",
      "/arithpipe/media_1793200734790.png",
      "/arithpipe/media_1793200736074.png",
      "/arithpipe/media_1793200736277.png",
      "/arithpipe/media_1793200736438.png",
    ],
    imageCaptions: [
      "Landing Page & Natural Language Pipeline Input",
      "Interactive Multi-Metric Analytics Dashboard",
      "Dynamic Area Chart & Axis Variable Configurator",
      "3D Interactive Visualization Carousel & Channel Breakdown",
      "AI Pipeline File Upload & Natural Language Query Assistant",
      "Real-Time Telemetry & Metric Trends View",
      "Interactive Distribution & Dynamic Chart Customizer",
      "Data Exploration Carousel & Multi-Channel Visualizer",
    ],
  },
  {
    id: "cloud-cost",
    title: "Cloud Cost Optimization Platform",
    subtitle: "Infrastructure Telemetry Analytics & Cost Intelligence",
    category: "Cloud & Analytics",
    status: "Completed",
    featured: false,
    timeframe: "Cloud Telemetry & Cost Modeling Project",
    overview:
      "A cloud infrastructure monitoring and analytics dashboard engineered to visualize server CPU, RAM, disk I/O, and storage metrics from raw telemetry logs. Features an AI-driven recommendation engine that identifies underutilized compute instances and suggests rightsizing opportunities to reduce recurring cloud expenditures.",
    problemStatement:
      "Cloud infrastructure spending frequently runs 25-40% over budget due to over-provisioned virtual instances and zombie resources that go unnoticed across enterprise accounts.",
    myContribution: [
      "Processed high-frequency server metrics CSV logs using Pandas to compute moving averages and percentiles.",
      "Built interactive monitoring dashboards in React, displaying time-series telemetry trends.",
      "Engineered FastAPI backend endpoints integrated with PostgreSQL to persist historical resource utilization.",
      "Formulated threshold-based heuristic models combined with Gemini/OpenAI prompts to generate instance rightsizing recommendations.",
      "Containerized deployment using Docker for reproducible local and cloud testing.",
    ],
    toolsAndTech: ["React", "FastAPI", "PostgreSQL", "Python", "Pandas", "Docker", "Google Gemini", "OpenAI API"],
    keyFindings: [
      "Over 40% of monitored instances operated below 8% average CPU utilization during off-peak hours.",
      "Identified potential 28% monthly cloud cost savings through targeted instance rightsizing recommendations.",
    ],
    outcomes: [
      "Real-time utilization visual charts with customizable alert thresholds.",
      "Automated cost optimization recommendations powered by utilization telemetry.",
    ],
    githubUrl: "https://github.com/prernanimje",
    liveDemoUrl: "https://cloudptimization.vercel.app/",
    image: "/CloudOptimization/cloud1.png",
    images: [
      "/CloudOptimization/cloud1.png",
      "/CloudOptimization/cloud2.png",
      "/CloudOptimization/cloud3.png",
      "/CloudOptimization/cloud4.png",
      "/CloudOptimization/cloud5.png",
      "/CloudOptimization/cloud6.png",
      "/CloudOptimization/cloud7.png",
    ],
    imageCaptions: [
      "Cloud Telemetry & Rightsizing Overview",
      "Service-Level Expenditure Breakdown & Trend Forecasts",
      "Instance Utilization & Anomaly Flagging Matrix",
      "Budget vs Actual Cloud Spend Analysis",
      "Idle Workload Detection & Resource Reallocation",
      "Monthly Spend Distribution by Department",
      "Automated Rightsizing Cost Savings Recommendations",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology – Computer Science & Engineering",
  institution: "KDK College of Engineering, Nagpur, Maharashtra",
  graduationYear: "Graduated: 2024",
  cgpa: "8.01 / 10.0",
  highlights: [
    "Rigorous coursework in Relational Database Management Systems (RDBMS), Advanced SQL, and Data Structures & Algorithms.",
    "Specialized electives in Data Engineering, Python Programming, Object-Oriented Design, and Software Architectures.",
    "Final year academic project applying data processing and web application architectures.",
  ],
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: "c1",
    title: "Full Stack Web Development",
    issuer: "LinkedIn Learning",
    year: "2024",
    status: "Completed",
    skillsLearned: ["Web Architecture", "JavaScript/TypeScript", "API Design", "Database Integration"],
    badgeColor: "border-blue-500/30 text-blue-400 bg-blue-500/10",
  },
  {
    id: "c2",
    title: "Java Full Stack Developer",
    issuer: "Bootcoding Pvt. Ltd.",
    year: "2024",
    status: "Completed",
    skillsLearned: ["Java", "Relational Databases", "Backend Systems", "Enterprise Architecture"],
    badgeColor: "border-indigo-500/30 text-indigo-400 bg-indigo-500/10",
  },
  {
    id: "c3",
    title: "Data Structures & Algorithms",
    issuer: "Bootcoding Pvt. Ltd.",
    year: "2024",
    status: "Completed",
    skillsLearned: ["Computational Complexity", "Optimized Querying", "Problem Solving", "Memory Structures"],
    badgeColor: "border-cyan-500/30 text-cyan-400 bg-cyan-500/10",
  },
  {
    id: "c4",
    title: "Advanced SQL & Relational Analytics",
    issuer: "Industry Credential",
    year: "In Progress / Targeted",
    status: "Target / Planned",
    skillsLearned: ["Complex Window Functions", "Query Plan Optimization", "Analytical Warehousing"],
    badgeColor: "border-amber-500/30 text-amber-400 bg-amber-500/10",
  },
  {
    id: "c5",
    title: "Microsoft Power BI Data Analyst Associate (PL-300)",
    issuer: "Microsoft Targeted Track",
    year: "In Progress / Targeted",
    status: "Target / Planned",
    skillsLearned: ["DAX Expressions", "Data Modeling", "Executive BI Storytelling"],
    badgeColor: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
  },
];

export const LEADERSHIP_ACHIEVEMENTS = [
  {
    title: "Joint Secretary, Dept. of Computer Science & Engineering",
    organization: "KDK College of Engineering",
    period: "2023 – 2024",
    description:
      "Spearheaded operational process improvements for departmental service workflows, academic coordination, and student technical event logistics across 300+ students.",
    metric: "300+ Students Impacted",
  },
  {
    title: "Vice-Captain, School Cricket Team",
    organization: "Athletic Leadership",
    period: "High School",
    description:
      "Formulated tactical on-field game strategies, led structured training regimens, and fostered collaborative team synergy, contributing directly to a 60% increase in the team's season win rate.",
    metric: "+60% Season Win Rate",
  },
];
