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

export interface ProjectMilestone {
  label: string;
  date: string;
}

export interface ProjectSignal {
  code: string;
  label: string;
  milestones: ProjectMilestone[];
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
  signal?: ProjectSignal;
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
