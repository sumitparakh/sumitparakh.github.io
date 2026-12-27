import type { Project } from "@content/types";

export type ProjectSort = "newest" | "oldest" | "name";
export type ProjectView = "index" | "timeline";

export interface ProjectFilters {
  query: string;
  tag: string;
  sort: ProjectSort;
  view: ProjectView;
}

export const DEFAULT_PROJECT_FILTERS: ProjectFilters = {
  query: "",
  tag: "all",
  sort: "newest",
  view: "index",
};

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\s+/g, " ")
    .trim();
}

export function projectSearchText(project: Project): string {
  const caseStudy = project.caseStudy;
  const caseStudyText = [
    ...(caseStudy?.context ?? []),
    ...(caseStudy?.approach ?? []),
    ...(caseStudy?.decisions?.flatMap((decision) => [
      decision.title,
      decision.detail,
    ]) ?? []),
    ...(caseStudy?.outcome ?? []),
  ];

  return normalizeSearch(
    [
      project.title,
      project.summary,
      project.outcome ?? "",
      project.year,
      project.role,
      project.tags.join(" "),
      project.stack.join(" "),
      ...caseStudyText,
    ].join(" "),
  );
}

function startYear(project: Project): number {
  const match = project.year.match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

export function filterProjects(
  projects: Project[],
  filters: Pick<ProjectFilters, "query" | "tag" | "sort">,
): Project[] {
  const terms = normalizeSearch(filters.query)
    .split(" ")
    .filter(Boolean);

  const filtered = projects.filter((project) => {
    if (filters.tag !== "all" && !project.tags.includes(filters.tag)) {
      return false;
    }
    if (terms.length === 0) return true;

    const text = projectSearchText(project);
    return terms.every((term) => text.includes(term));
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "name") {
      return a.title.localeCompare(b.title);
    }

    const yearDelta = startYear(a) - startYear(b);
    if (yearDelta !== 0) {
      return filters.sort === "newest" ? -yearDelta : yearDelta;
    }

    return a.title.localeCompare(b.title);
  });
}

export function parseProjectFilters(
  query: Record<string, string>,
  availableTags: string[],
): ProjectFilters {
  const tag =
    query.tag && availableTags.includes(query.tag) ? query.tag : "all";
  const sort: ProjectSort =
    query.sort === "oldest" || query.sort === "name"
      ? query.sort
      : "newest";
  const view: ProjectView = query.view === "timeline" ? "timeline" : "index";

  return {
    query: query.q ?? "",
    tag,
    sort,
    view,
  };
}

export function buildProjectFilterQuery(
  filters: ProjectFilters,
): Record<string, string | undefined> {
  return {
    q: filters.query.trim() === "" ? undefined : filters.query,
    tag: filters.tag !== "all" ? filters.tag : undefined,
    sort: filters.sort !== "newest" ? filters.sort : undefined,
    view: filters.view !== "index" ? filters.view : undefined,
  };
}
