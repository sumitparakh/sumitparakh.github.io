import { experience } from "@content/experience";
import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { skills } from "@content/skills";
import { talks } from "@content/talks";
import { writing } from "@content/writing";
import type {
  ExperienceEntry,
  Profile,
  Project,
  SkillGroup,
  Talk,
  WritingItem,
} from "@content/types";

export const showDrafts =
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

export const siteProfile: Profile = profile;
export const siteSkills: SkillGroup[] = skills;

export const visibleProjects: Project[] = projects.filter(
  (project) => showDrafts || !project.draft,
);

export const featuredProjects: Project[] = visibleProjects.filter(
  (project) => project.featured,
);

export const visibleExperience: ExperienceEntry[] = experience.filter(
  (entry) => showDrafts || !entry.draft,
);

export const visibleTalks: Talk[] = talks.filter(
  (talk) => showDrafts || !talk.draft,
);

export const featuredTalks: Talk[] = visibleTalks.filter(
  (talk) => talk.featured,
);

export const visibleWriting: WritingItem[] = writing.filter(
  (item) => showDrafts || !item.draft,
);

const TAG_ORDER = [
  "AI engineering",
  "Security",
  "Platform",
  "Leadership",
  "Data",
  "Frontend",
  "Open source",
];

export const projectTags: string[] = TAG_ORDER.filter((tag) =>
  visibleProjects.some((project) => project.tags.includes(tag)),
);

export function getProjectBySlug(slug: string): Project | undefined {
  return visibleProjects.find((project) => project.slug === slug);
}

export function getProjectNeighbors(slug: string): {
  previous: Project | undefined;
  next: Project | undefined;
} {
  const index = visibleProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };

  return {
    previous: visibleProjects[(index - 1 + visibleProjects.length) % visibleProjects.length],
    next: visibleProjects[(index + 1) % visibleProjects.length],
  };
}
