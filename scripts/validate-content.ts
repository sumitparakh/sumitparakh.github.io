import { experience } from "../content/experience";
import { profile } from "../content/profile";
import { projects } from "../content/projects";
import { skills } from "../content/skills";
import { talks } from "../content/talks";
import { writing } from "../content/writing";
import { parseHash } from "../src/lib/hash-router";

const errors: string[] = [];
const warnings: string[] = [];

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const httpsPattern = /^https:\/\/[^\s]+$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requireText(value: unknown, label: string): boolean {
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`${label} must be a non-empty string.`);
    return false;
  }
  return true;
}

function validateArray(value: string[] | undefined, label: string): void {
  if (!value) return;
  for (const [index, item] of value.entries()) {
    requireText(item, `${label}[${index}]`);
  }
}

function validateLinks(
  links: { label: string; href: string }[],
  label: string,
  slugs: Set<string>,
): void {
  if (!Array.isArray(links) || links.length === 0) {
    errors.push(`${label} must have at least one link.`);
    return;
  }

  for (const [index, link] of links.entries()) {
    const linkLabel = `${label}[${index}]`;
    requireText(link.label, `${linkLabel}.label`);
    if (!requireText(link.href, `${linkLabel}.href`)) continue;

    if (link.href.startsWith("#")) {
      const route = parseHash(link.href);
      if (route.name === "notFound") {
        errors.push(`${linkLabel}.href points to an unknown hash route: ${link.href}`);
      }
      if (route.name === "caseStudy" && route.slug && !slugs.has(route.slug)) {
        errors.push(`${linkLabel}.href points to an unknown project: ${link.href}`);
      }
      continue;
    }

    if (!httpsPattern.test(link.href)) {
      errors.push(`${linkLabel}.href must be an https URL or an internal hash route.`);
    }
  }
}

const slugs = new Set<string>();

requireText(profile.name, "profile.name");
requireText(profile.handle, "profile.handle");
requireText(profile.role, "profile.role");
requireText(profile.company, "profile.company");
requireText(profile.location, "profile.location");
requireText(profile.shortBio, "profile.shortBio");
validateArray(profile.longBio, "profile.longBio");
requireText(profile.avatarAlt, "profile.avatarAlt");
requireText(profile.statsUpdated, "profile.statsUpdated");

if (!profile.avatar.startsWith("/")) {
  errors.push("profile.avatar must be a local public path starting with /.");
}
if (profile.email !== null && !emailPattern.test(profile.email)) {
  errors.push("profile.email must be null or a valid email address.");
}
if (profile.resumeUrl !== null && !profile.resumeUrl.startsWith("/")) {
  errors.push("profile.resumeUrl must be null or a local public path starting with /.");
}
validateLinks(profile.socials, "profile.socials", slugs);

if (profile.email === null) {
  warnings.push("profile.email is null. Contact falls back to social links.");
}
if (profile.resumeUrl === null) {
  warnings.push("profile.resumeUrl is null. The resume action stays hidden.");
}

if (projects.length === 0) {
  errors.push("At least one project is required.");
}

for (const [index, project] of projects.entries()) {
  const label = `projects[${index}] (${project.slug || "no-slug"})`;

  requireText(project.slug, `${label}.slug`);
  if (!slugPattern.test(project.slug)) {
    errors.push(`${label}.slug must be lowercase kebab-case.`);
  }
  if (slugs.has(project.slug)) {
    errors.push(`Duplicate project slug: ${project.slug}`);
  }
  slugs.add(project.slug);

  requireText(project.title, `${label}.title`);
  requireText(project.year, `${label}.year`);
  requireText(project.role, `${label}.role`);
  requireText(project.summary, `${label}.summary`);
  requireText(project.outcome, `${label}.outcome`);
  if (!Array.isArray(project.tags) || project.tags.length === 0) {
    errors.push(`${label}.tags must have at least one tag.`);
  }
  if (!Array.isArray(project.stack) || project.stack.length === 0) {
    errors.push(`${label}.stack must have at least one entry.`);
  }

  if (project.draft) {
    warnings.push(`${label} is a draft and will be hidden from production builds.`);
  }

  const caseStudy = project.caseStudy;
  if (caseStudy) {
    validateArray(caseStudy.context, `${label}.caseStudy.context`);
    validateArray(caseStudy.approach, `${label}.caseStudy.approach`);
    validateArray(caseStudy.outcome, `${label}.caseStudy.outcome`);
    for (const [decisionIndex, decision] of (
      caseStudy.decisions ?? []
    ).entries()) {
      requireText(decision.title, `${label}.caseStudy.decisions[${decisionIndex}].title`);
      requireText(decision.detail, `${label}.caseStudy.decisions[${decisionIndex}].detail`);
    }
    for (const [mediaIndex, media] of (caseStudy.media ?? []).entries()) {
      if (!media.src.startsWith("/")) {
        errors.push(`${label}.caseStudy.media[${mediaIndex}].src must be a local public path.`);
      }
      requireText(media.alt, `${label}.caseStudy.media[${mediaIndex}].alt`);
    }
  }
}

for (const [index, project] of projects.entries()) {
  validateLinks(project.links, `projects[${index}].links`, slugs);
}

for (const [index, entry] of experience.entries()) {
  const label = `experience[${index}]`;
  requireText(entry.company, `${label}.company`);
  requireText(entry.role, `${label}.role`);
  requireText(entry.period, `${label}.period`);
  requireText(entry.summary, `${label}.summary`);
  validateArray(entry.highlights, `${label}.highlights`);
  if (entry.draft) {
    warnings.push(`${label} is a draft and will be hidden from production builds.`);
  }
}

for (const [index, talk] of talks.entries()) {
  const label = `talks[${index}]`;
  requireText(talk.title, `${label}.title`);
  requireText(talk.event, `${label}.event`);
  requireText(talk.date, `${label}.date`);
  requireText(talk.description, `${label}.description`);
  validateLinks(talk.links, `${label}.links`, slugs);
  if (talk.draft) {
    warnings.push(`${label} is a draft and will be hidden from production builds.`);
  }
}

for (const [index, item] of writing.entries()) {
  const label = `writing[${index}]`;
  requireText(item.title, `${label}.title`);
  requireText(item.outlet, `${label}.outlet`);
  requireText(item.date, `${label}.date`);
  requireText(item.description, `${label}.description`);
  if (!httpsPattern.test(item.href)) {
    errors.push(`${label}.href must be an https URL.`);
  }
  if (item.draft) {
    warnings.push(`${label} is a draft and will be hidden from production builds.`);
  }
}

if (skills.length === 0) {
  errors.push("At least one skills group is required.");
}
for (const [index, group] of skills.entries()) {
  requireText(group.label, `skills[${index}].label`);
  if (!Array.isArray(group.items) || group.items.length === 0) {
    errors.push(`skills[${index}].items must not be empty.`);
  }
}

for (const warning of warnings) {
  console.warn(`warn: ${warning}`);
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(`error: ${error}`);
  }
  console.error(`Content validation failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log(
  `Content check passed: ${projects.length} projects, ${experience.length} experience entries, ${talks.length} talks, ${writing.length} writing items.`,
);
