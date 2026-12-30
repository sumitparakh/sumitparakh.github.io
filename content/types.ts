export type ProjectStatus =
  | "active"
  | "shipped"
  | "maintained"
  | "archived"
  | "experimental";

export type LinkKind =
  | "repo"
  | "live"
  | "npm"
  | "talk"
  | "article"
  | "profile";

export interface LinkItem {
  label: string;
  href: string;
  kind?: LinkKind;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface CaseStudyDecision {
  title: string;
  detail: string;
}

export interface CaseStudy {
  context?: string[];
  approach?: string[];
  decisions?: CaseStudyDecision[];
  outcome?: string[];
  media?: ProjectMedia[];
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  status: ProjectStatus;
  featured?: boolean;
  summary: string;
  outcome?: string;
  tags: string[];
  stack: string[];
  links: LinkItem[];
  github?: {
    repo: string;
    stars?: number;
    forks?: number;
    language?: string;
  };
  caseStudy?: CaseStudy;
  draft?: boolean;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
  current?: boolean;
  url?: string;
  draft?: boolean;
}

export interface Talk {
  title: string;
  event: string;
  date: string;
  location?: string;
  description: string;
  audience?: "public" | "internal";
  featured?: boolean;
  links: LinkItem[];
  draft?: boolean;
}

export interface WritingItem {
  title: string;
  outlet: string;
  date: string;
  description: string;
  href: string;
  draft?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Stat {
  label: string;
  value: string;
  note?: string;
}

export interface Interest {
  title: string;
  description: string;
}

export interface Domain {
  slug: string;
  code: string;
  name: string;
  company: string;
  products: string;
  period: string;
  summary: string;
  outcomes: string[];
  projectSlugs: string[];
}

export type OpenSourceGroup = "core" | "spotlight" | "fixes" | "docs" | "also";

export type TechKey =
  | "typescript"
  | "javascript"
  | "angular"
  | "react"
  | "nodejs"
  | "nx"
  | "python"
  | "cypress"
  | "svelte"
  | "electron"
  | "rust"
  | "go"
  | "serverless"
  | "markdown"
  | "jest"
  | "modelcontextprotocol";

export interface OpenSourceMetric {
  value: string;
  label: string;
}

export interface OpenSourceContribution {
  repo: string;
  name: string;
  url: string;
  role: string;
  period: string;
  summary: string;
  metrics?: OpenSourceMetric[];
  tech: TechKey[];
  group: OpenSourceGroup;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 1 | 2 | 3 | 4;
}

export interface ContributionYear {
  year: number;
  total: number;
  activeDays: ContributionDay[];
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  company: string;
  location: string;
  shortBio: string;
  longBio: string[];
  email: string | null;
  resumeUrl: string | null;
  avatar: string;
  avatarAlt: string;
  socials: SocialLink[];
  stats: Stat[];
  statsUpdated: string;
  interests: Interest[];
}
