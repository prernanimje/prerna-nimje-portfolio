export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Data Analytics" | "AI & BI Systems" | "Cloud & Analytics";
  status: "Currently Building" | "Completed" | "Featured";
  featured: boolean;
  timeframe: string;
  overview: string;
  problemStatement: string;
  datasetDetails?: {
    totalRecords: string;
    fraudRecords?: string;
    nonFraudRecords?: string;
    fraudRate?: string;
    types?: string[];
    source: string;
  };
  myContribution: string[];
  toolsAndTech: string[];
  keyFindings: string[];
  outcomes: string[];
  sqlSnippets?: {
    title: string;
    query: string;
    explanation: string;
  }[];
  workflowSteps?: {
    step: string;
    title: string;
    description: string;
  }[];
  dashboardViews?: {
    id: string;
    title: string;
    businessQuestion: string;
    metrics: { label: string; value: string; delta?: string }[];
    chartType: string;
    insights: string[];
  }[];
  githubUrl?: string;
  liveDemoUrl?: string;
  image?: string;
  images?: string[];
  imageCaptions?: string[];
  disclaimer?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  badge?: string;
  isPrimary?: boolean;
  type: "Data Engineering / Analytics" | "Full Stack Development";
  summary: string;
  responsibilities: string[];
  impactMetrics: string[];
  technologies: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    isPrimary?: boolean;
    tag?: string;
    highlight?: boolean;
  }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "Completed" | "In Progress" | "Target / Planned";
  skillsLearned: string[];
  badgeColor?: string;
}
