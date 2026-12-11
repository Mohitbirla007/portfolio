export type ProjectCategory =
  | 'Enterprise & GovTech'
  | 'Social & Commerce'
  | 'Health & Wellness';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  featured?: boolean;
  summary: string;
  impactMetric: string;
  stack: string[];
  image: string;
  imageAlt: string;
  aspect: '16:9' | '4:3';
  liveUrl: string;
  repoUrl: string;
  challenge: string;
  architecture: string;
  outcome: string;
  highlights: string[];
}

export interface DisciplineItem {
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  headlineImpact: string;
  deliverables: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  scope: string;
  message: string;
  submittedAt: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    location: string;
    phone: string;
    kicker: string;
    headline: string;
    lead: string;
    aboutHeading: string;
    aboutBio: string[];
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    xUrl: string;
    heroImage: string;
    heroImageAlt: string;
    education: EducationItem[];
  };
  metrics: MetricItem[];
  projects: ProjectItem[];
  disciplines: DisciplineItem[];
  experience: ExperienceItem[];
}
