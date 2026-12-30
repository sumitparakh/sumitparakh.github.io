import { contributions } from "../content/contributions";
import { domains } from "../content/domains";
import { experience } from "../content/experience";
import { openSource } from "../content/openSource";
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
  requireAny = false,
): void {
  if (!Array.isArray(links) || (requireAny && links.length === 0)) {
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
validateLinks(profile.socials, "profile.socials", slugs, true);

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

const domainSlugs = new Set<string>();

for (const [index, domain] of domains.entries()) {
  const label = `domains[${index}] (${domain.slug || "no-slug"})`;

  requireText(domain.slug, `${label}.slug`);
  if (!slugPattern.test(domain.slug)) {
    errors.push(`${label}.slug must be lowercase kebab-case.`);
  }
  if (domainSlugs.has(domain.slug)) {
    errors.push(`Duplicate domain slug: ${domain.slug}`);
  }
  domainSlugs.add(domain.slug);

  requireText(domain.code, `${label}.code`);
  requireText(domain.name, `${label}.name`);
  requireText(domain.company, `${label}.company`);
  requireText(domain.products, `${label}.products`);
  requireText(domain.period, `${label}.period`);
  requireText(domain.summary, `${label}.summary`);
  if (!Array.isArray(domain.outcomes) || domain.outcomes.length === 0) {
    errors.push(`${label}.outcomes must not be empty.`);
  }
  validateArray(domain.outcomes, `${label}.outcomes`);
  if (!Array.isArray(domain.projectSlugs) || domain.projectSlugs.length === 0) {
    errors.push(`${label}.projectSlugs must not be empty.`);
  }
  for (const [slugIndex, slug] of (domain.projectSlugs ?? []).entries()) {
    if (!requireText(slug, `${label}.projectSlugs[${slugIndex}]`)) continue;
    if (!slugs.has(slug)) {
      errors.push(`${label}.projectSlugs[${slugIndex}] points to an unknown project: ${slug}`);
    }
  }
}

const openSourceGroups = new Set(["core", "spotlight", "fixes", "docs", "also"]);
const techKeys = new Set([
  "typescript",
  "javascript",
  "angular",
  "react",
  "nodejs",
  "nx",
  "python",
  "cypress",
  "svelte",
  "electron",
  "rust",
  "go",
  "serverless",
  "markdown",
  "jest",
  "modelcontextprotocol",
]);
const openSourceRepos = new Set<string>();

for (const [index, entry] of openSource.entries()) {
  const label = `openSource[${index}] (${entry.repo || "no-repo"})`;

  requireText(entry.repo, `${label}.repo`);
  if (openSourceRepos.has(entry.repo)) {
    errors.push(`Duplicate open-source repo: ${entry.repo}`);
  }
  openSourceRepos.add(entry.repo);

  requireText(entry.name, `${label}.name`);
  if (requireText(entry.url, `${label}.url`) && !httpsPattern.test(entry.url)) {
    errors.push(`${label}.url must be an https URL.`);
  }
  requireText(entry.role, `${label}.role`);
  requireText(entry.period, `${label}.period`);
  requireText(entry.summary, `${label}.summary`);
  if (!Array.isArray(entry.tech) || entry.tech.length === 0) {
    errors.push(`${label}.tech must not be empty.`);
  }
  for (const [techIndex, tech] of (entry.tech ?? []).entries()) {
    if (!requireText(tech, `${label}.tech[${techIndex}]`)) continue;
    if (!techKeys.has(tech)) {
      errors.push(`${label}.tech[${techIndex}] is not a known tech key: ${tech}`);
    }
  }
  if (!openSourceGroups.has(entry.group)) {
    errors.push(`${label}.group is not a known group: ${entry.group}`);
  }
  for (const [metricIndex, metric] of (entry.metrics ?? []).entries()) {
    requireText(metric.value, `${label}.metrics[${metricIndex}].value`);
    requireText(metric.label, `${label}.metrics[${metricIndex}].label`);
  }
}

const contributionYears = new Set<number>();
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

for (const [index, year] of contributions.entries()) {
  const label = `contributions[${index}]`;
  if (!Number.isInteger(year.year) || year.year < 2000) {
    errors.push(`${label}.year must be a four-digit year.`);
  }
  if (contributionYears.has(year.year)) {
    errors.push(`Duplicate contribution year: ${year.year}`);
  }
  contributionYears.add(year.year);
  if (!Number.isInteger(year.total) || year.total < 0) {
    errors.push(`${label}.total must be a non-negative integer.`);
  }
  if (!Array.isArray(year.activeDays)) {
    errors.push(`${label}.activeDays must be an array.`);
    continue;
  }
  for (const [dayIndex, day] of year.activeDays.entries()) {
    const dayLabel = `${label}.activeDays[${dayIndex}]`;
    if (!datePattern.test(day.date)) {
      errors.push(`${dayLabel}.date must be YYYY-MM-DD.`);
    }
    if (!Number.isInteger(day.count) || day.count <= 0) {
      errors.push(`${dayLabel}.count must be a positive integer.`);
    }
    if (![1, 2, 3, 4].includes(day.level)) {
      errors.push(`${dayLabel}.level must be 1-4.`);
    }
  }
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
  if (
    talk.audience !== undefined &&
    talk.audience !== "public" &&
    talk.audience !== "internal"
  ) {
    errors.push(`${label}.audience must be public or internal.`);
  }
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
  `Content check passed: ${projects.length} projects, ${domains.length} domains, ${openSource.length} open-source entries, ${contributions.length} contribution years, ${experience.length} experience entries, ${talks.length} talks, ${writing.length} writing items.`,
);
