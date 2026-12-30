import {
  siteProfile,
  siteSkills,
  visibleExperience,
  visibleProjects,
  visibleTalks,
  visibleWriting,
} from "@/lib/content";
import { domains } from "@content/domains";
import { openSource } from "@content/openSource";
import { normalizeSearch } from "@/lib/project-filter";

export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
  execute: (input?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: WebMcpToolDefinition) => void | Promise<void>;
  provideContext?: (context: { tools: WebMcpToolDefinition[] }) => void | Promise<void>;
}

let registered = false;

function getModelContext(): ModelContextLike | undefined {
  if (typeof document === "undefined") return undefined;

  const doc = document as Document & { modelContext?: ModelContextLike };
  const nav = navigator as Navigator & { modelContext?: ModelContextLike };

  return doc.modelContext ?? nav.modelContext;
}

function getWork(input?: Record<string, unknown>) {
  const rawTag = typeof input?.tag === "string" ? input.tag.trim() : "";
  const projects = rawTag
    ? visibleProjects.filter((project) =>
        project.tags.some(
          (tag) => normalizeSearch(tag) === normalizeSearch(rawTag),
        ),
      )
    : visibleProjects;

  return {
    count: projects.length,
    tag: rawTag || null,
    projects,
  };
}

function getCaseStudy(input?: Record<string, unknown>) {
  const slug = typeof input?.slug === "string" ? input.slug.trim() : "";
  const project = visibleProjects.find((item) => item.slug === slug);

  if (!project) {
    return {
      found: false,
      slug,
      availableSlugs: visibleProjects.map((item) => item.slug),
    };
  }

  return { found: true, project };
}

function searchPortfolio(input?: Record<string, unknown>) {
  const query =
    typeof input?.query === "string" ? normalizeSearch(input.query) : "";

  if (!query) {
    return { query: "", results: [] };
  }

  const terms = query.split(" ").filter(Boolean);
  const matches = (text: string) => {
    const normalized = normalizeSearch(text);
    return terms.every((term) => normalized.includes(term));
  };

  const results: { type: string; title: string; detail: string; url?: string }[] =
    [];

  for (const project of visibleProjects) {
    const caseStudy = project.caseStudy;
    const text = [
      project.title,
      project.summary,
      project.outcome ?? "",
      project.tags.join(" "),
      project.stack.join(" "),
      ...(caseStudy?.context ?? []),
      ...(caseStudy?.approach ?? []),
      ...(caseStudy?.outcome ?? []),
    ].join(" ");

    if (matches(text)) {
      results.push({
        type: "project",
        title: project.title,
        detail: project.summary,
        url: `https://sumit.abcl.ai/#/work/${project.slug}`,
      });
    }
  }

  for (const group of siteSkills) {
    if (matches(`${group.label} ${group.items.join(" ")}`)) {
      results.push({
        type: "skill",
        title: group.label,
        detail: group.items.join(", "),
      });
    }
  }

  for (const talk of visibleTalks) {
    if (matches(`${talk.title} ${talk.event} ${talk.description}`)) {
      results.push({
        type: "talk",
        title: talk.title,
        detail: `${talk.event}, ${talk.date}`,
      });
    }
  }

  for (const entry of visibleExperience) {
    if (
      matches(
        `${entry.company} ${entry.role} ${entry.summary} ${(entry.highlights ?? []).join(" ")}`,
      )
    ) {
      results.push({
        type: "experience",
        title: `${entry.role} at ${entry.company}`,
        detail: entry.summary,
      });
    }
  }

  for (const domain of domains) {
    if (
      matches(
        `${domain.name} ${domain.company} ${domain.products} ${domain.summary} ${domain.outcomes.join(" ")}`,
      )
    ) {
      results.push({
        type: "domain",
        title: domain.name,
        detail: `${domain.company} — ${domain.products}: ${domain.summary}`,
      });
    }
  }

  for (const entry of openSource) {
    if (matches(`${entry.name} ${entry.repo} ${entry.role} ${entry.summary}`)) {
      results.push({
        type: "open-source",
        title: entry.name,
        detail: `${entry.repo}: ${entry.summary}`,
        url: entry.url,
      });
    }
  }

  for (const item of visibleWriting) {
    if (matches(`${item.title} ${item.outlet} ${item.description}`)) {
      results.push({
        type: "writing",
        title: item.title,
        detail: `${item.outlet}, ${item.date}`,
        url: item.href,
      });
    }
  }

  return { query, results };
}

function buildTools(): WebMcpToolDefinition[] {
  return [
    {
      name: "get_profile_summary",
      description:
        "Return Sumit Parakh's profile summary, role, location, links, and interests.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => ({
        name: siteProfile.name,
        handle: siteProfile.handle,
        role: siteProfile.role,
        company: siteProfile.company,
        location: siteProfile.location,
        shortBio: siteProfile.shortBio,
        longBio: siteProfile.longBio,
        socials: siteProfile.socials,
        interests: siteProfile.interests,
      }),
    },
    {
      name: "get_work",
      description:
        "Return projects, optionally filtered by tag such as 'AI engineering', 'Security', 'Platform', 'Leadership', 'Data', 'Frontend', or 'Open source'.",
      inputSchema: {
        type: "object",
        properties: { tag: { type: "string" } },
        additionalProperties: false,
      },
      execute: getWork,
    },
    {
      name: "get_case_study",
      description: "Return one project case study by slug.",
      inputSchema: {
        type: "object",
        properties: { slug: { type: "string" } },
        required: ["slug"],
        additionalProperties: false,
      },
      execute: getCaseStudy,
    },
    {
      name: "search_portfolio",
      description:
        "Search projects, skills, talks, experience, domains, open source, and writing for a query string.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string" } },
        required: ["query"],
        additionalProperties: false,
      },
      execute: searchPortfolio,
    },
  ];
}

export async function registerPortfolioWebMcpTools(): Promise<void> {
  if (registered) return;
  const modelContext = getModelContext();
  if (!modelContext) return;

  registered = true;

  try {
    const tools = buildTools();

    if (typeof modelContext.registerTool === "function") {
      for (const tool of tools) {
        await modelContext.registerTool(tool);
      }
      return;
    }

    if (typeof modelContext.provideContext === "function") {
      await modelContext.provideContext({ tools });
    }
  } catch {
    // WebMCP is experimental; ignore registration failures.
  }
}
