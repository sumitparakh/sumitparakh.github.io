import fs from "node:fs";
import path from "node:path";
import { domains } from "../content/domains";
import { experience } from "../content/experience";
import { openSource } from "../content/openSource";
import { profile } from "../content/profile";
import { projects } from "../content/projects";
import { skills } from "../content/skills";
import { talks } from "../content/talks";
import { writing } from "../content/writing";

const SITE_URL = "https://sumit.abcl.ai";

const args = process.argv.slice(2);
const outputDir =
  args.find((arg) => !arg.startsWith("--")) ?? "public";
const includeDrafts = args.includes("--dev") || args.includes("--show-drafts");

function visible<T extends { draft?: boolean }>(items: T[]): T[] {
  return includeDrafts ? items : items.filter((item) => !item.draft);
}

const visibleProjects = visible(projects);
const visibleExperience = visible(experience);
const visibleTalks = visible(talks);
const visibleWriting = visible(writing);

function caseStudyUrl(slug: string): string {
  return `${SITE_URL}/#/work/${slug}`;
}

function projectMarkdown(project: (typeof visibleProjects)[number]): string {
  const lines: string[] = [];
  lines.push(`### ${project.title}`);
  lines.push("");
  lines.push(project.summary);
  lines.push("");
  lines.push(`- Year: ${project.year}`);
  lines.push(`- Role: ${project.role}`);
  lines.push(`- Status: ${project.status}`);
  if (project.outcome) lines.push(`- Outcome: ${project.outcome}`);
  lines.push(`- Tags: ${project.tags.join(", ")}`);
  lines.push(`- Stack: ${project.stack.join(", ")}`);
  lines.push(`- Case study: ${caseStudyUrl(project.slug)}`);
  for (const link of project.links) {
    lines.push(`- ${link.label}: ${link.href}`);
  }
  lines.push("");
  return lines.join("\n");
}

function caseStudyMarkdown(project: (typeof visibleProjects)[number]): string {
  const study = project.caseStudy;
  if (!study) return "";

  const lines: string[] = [];
  lines.push(`### ${project.title}`);
  lines.push("");
  lines.push(`URL: ${caseStudyUrl(project.slug)}`);
  lines.push("");

  const sections: [string, string[] | undefined][] = [
    ["Context", study.context],
    ["Approach", study.approach],
    ["Outcome", study.outcome],
  ];

  for (const [heading, paragraphs] of sections) {
    if (!paragraphs || paragraphs.length === 0) continue;
    lines.push(`#### ${heading}`);
    lines.push("");
    for (const paragraph of paragraphs) {
      lines.push(paragraph);
      lines.push("");
    }
  }

  if (study.decisions && study.decisions.length > 0) {
    lines.push("#### Decisions");
    lines.push("");
    for (const decision of study.decisions) {
      lines.push(`- ${decision.title}: ${decision.detail}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function buildLlmsTxt(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name}`);
  lines.push("");
  lines.push(
    `> ${profile.role} at ${profile.company}. ${profile.shortBio}`,
  );
  lines.push("");
  lines.push("## Profile");
  lines.push("");
  lines.push(`- Name: ${profile.name}`);
  lines.push(`- Role: ${profile.role} at ${profile.company}`);
  lines.push(`- Location: ${profile.location}`);
  for (const social of profile.socials) {
    lines.push(`- ${social.label}: ${social.href}`);
  }
  lines.push(`- Website: ${SITE_URL}/`);
  lines.push("");
  lines.push("## Domains");
  lines.push("");
  for (const domain of domains) {
    lines.push(
      `- ${domain.name} — ${domain.company} (${domain.products}), ${domain.period}: ${domain.summary}`,
    );
  }
  lines.push("");
  lines.push("## Open source");
  lines.push("");
  for (const entry of openSource.filter((item) =>
    ["core", "spotlight", "fixes"].includes(item.group),
  )) {
    lines.push(
      `- [${entry.name}](${entry.url}): ${entry.summary} (${entry.period}, ${entry.role}).`,
    );
  }
  lines.push(`- Full ledger with documentation, created tools, proposals and other merges: ${SITE_URL}/llms-full.txt`);
  lines.push("");
  lines.push("## Talks");
  lines.push("");
  for (const talk of visibleTalks) {
    lines.push(
      `- ${talk.title} — ${talk.event} (${talk.date}${talk.audience ? `, ${talk.audience}` : ""}): ${talk.description}`,
    );
  }
  lines.push("");
  lines.push("## Selected work");
  lines.push("");
  for (const project of visibleProjects) {
    lines.push(
      `- [${project.title}](${caseStudyUrl(project.slug)}): ${project.summary} (${project.year}, ${project.role}).`,
    );
  }
  lines.push("");
  lines.push("## Pages");
  lines.push("");
  lines.push(`- Home: ${SITE_URL}/`);
  lines.push(`- Work explorer: ${SITE_URL}/#/work`);
  lines.push(`- Open source, domains, and contributions: ${SITE_URL}/#/open-source`);
  lines.push(`- Talks and internal trainings: ${SITE_URL}/#/talks`);
  lines.push(`- About, experience, contact: ${SITE_URL}/#/about`);
  for (const project of visibleProjects) {
    lines.push(
      `- Case study: ${project.title}: ${caseStudyUrl(project.slug)}`,
    );
  }
  lines.push("");
  lines.push("## Machine-readable");
  lines.push("");
  lines.push(`- Full profile archive: ${SITE_URL}/llms-full.txt`);
  lines.push(`- Structured content (JSON): ${SITE_URL}/work.json`);
  lines.push(
    `- MCP discovery card: ${SITE_URL}/.well-known/mcp/server-card.json`,
  );
  lines.push("");
  lines.push("## WebMCP tools");
  lines.push("");
  lines.push(
    "In browsers that support the experimental WebMCP API, the site registers these read-only tools:",
  );
  lines.push("");
  lines.push("- `get_profile_summary`: profile, role, location, links, and interests");
  lines.push("- `get_work`: projects with optional tag filter");
  lines.push("- `get_case_study`: one case study by slug");
  lines.push("- `search_portfolio`: search across projects, skills, talks, and experience");
  lines.push("");
  lines.push("## Contact");
  lines.push("");
  if (profile.email) lines.push(`- Email: ${profile.email}`);
  lines.push(`- LinkedIn: ${profile.socials.find((social) => social.label === "LinkedIn")?.href ?? "https://www.linkedin.com/in/sumitparakh/"}`);
  lines.push(`- GitHub: ${profile.socials.find((social) => social.label === "GitHub")?.href ?? "https://github.com/sumitparakh"}`);
  lines.push("");
  return lines.join("\n");
}

function buildLlmsFull(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name}`);
  lines.push("");
  lines.push(`> ${profile.shortBio}`);
  lines.push("");
  lines.push("## Profile");
  lines.push("");
  lines.push(`- Name: ${profile.name}`);
  lines.push(`- Handle: ${profile.handle}`);
  lines.push(`- Role: ${profile.role} at ${profile.company}`);
  lines.push(`- Location: ${profile.location}`);
  for (const social of profile.socials) {
    lines.push(`- ${social.label}: ${social.href}`);
  }
  lines.push(`- Website: ${SITE_URL}/`);
  if (profile.email) lines.push(`- Email: ${profile.email}`);
  lines.push("");
  lines.push("## Bio");
  lines.push("");
  for (const paragraph of profile.longBio) {
    lines.push(paragraph);
    lines.push("");
  }

  lines.push("## Projects");
  lines.push("");
  for (const project of visibleProjects) {
    lines.push(projectMarkdown(project));
  }

  lines.push("## Case studies");
  lines.push("");
  for (const project of visibleProjects) {
    lines.push(caseStudyMarkdown(project));
  }

  lines.push("## Open source");
  lines.push("");
  for (const entry of openSource) {
    lines.push(`### ${entry.name} (${entry.repo})`);
    lines.push("");
    lines.push(`${entry.role}, ${entry.period}`);
    lines.push("");
    lines.push(entry.summary);
    const metrics = (entry.metrics ?? [])
      .map((metric) => `${metric.value} ${metric.label}`)
      .join(", ");
    if (metrics) lines.push(`- Metrics: ${metrics}`);
    lines.push(`- URL: ${entry.url}`);
    lines.push("");
  }

  lines.push("## Experience");
  lines.push("");
  if (visibleExperience.length === 0) {
    const role = `${profile.role} at ${profile.company} (${profile.location})`;
    lines.push(`- ${role}`);
  } else {
    for (const entry of visibleExperience) {
      lines.push(
        `### ${entry.role} at ${entry.company} (${entry.period})`,
      );
      lines.push("");
      if (entry.location) lines.push(`- Location: ${entry.location}`);
      lines.push(entry.summary);
      for (const highlight of entry.highlights ?? []) {
        lines.push(`- ${highlight}`);
      }
      lines.push("");
    }
  }
  lines.push("");

  lines.push("## Talks");
  lines.push("");
  if (visibleTalks.length === 0) {
    lines.push("No talks listed yet.");
  } else {
    for (const talk of visibleTalks) {
      lines.push(`### ${talk.title}`);
      lines.push("");
      lines.push(`${talk.event}, ${talk.date}${talk.location ? `, ${talk.location}` : ""}`);
      lines.push("");
      lines.push(talk.description);
      lines.push("");
      for (const link of talk.links) {
        lines.push(`- ${link.label}: ${link.href}`);
      }
      lines.push("");
    }
  }

  lines.push("## Skills");
  lines.push("");
  for (const group of skills) {
    lines.push(`- ${group.label}: ${group.items.join(", ")}`);
  }
  lines.push("");

  lines.push("## Writing");
  lines.push("");
  if (visibleWriting.length === 0) {
    lines.push("No external writing listed yet.");
  } else {
    for (const item of visibleWriting) {
      lines.push(`- [${item.title}](${item.href}) (${item.outlet}, ${item.date}): ${item.description}`);
    }
  }
  lines.push("");

  lines.push("## Contact");
  lines.push("");
  if (profile.email) lines.push(`- Email: ${profile.email}`);
  for (const social of profile.socials) {
    lines.push(`- ${social.label}: ${social.href}`);
  }
  lines.push("");

  return lines.join("\n");
}

function buildWorkJson(): string {
  return JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      siteUrl: `${SITE_URL}/`,
      routes: [
        { path: "/", hash: "#/", title: "Home" },
        { path: "/work", hash: "#/work", title: "Work explorer" },
        { path: "/work/:slug", hash: "#/work/:slug", title: "Case study" },
        { path: "/open-source", hash: "#/open-source", title: "Open source" },
        { path: "/talks", hash: "#/talks", title: "Talks" },
        { path: "/about", hash: "#/about", title: "About and contact" },
      ],
      profile: {
        name: profile.name,
        handle: profile.handle,
        role: profile.role,
        company: profile.company,
        location: profile.location,
        shortBio: profile.shortBio,
        longBio: profile.longBio,
        email: profile.email,
        avatar: `${SITE_URL}${profile.avatar}`,
        socials: profile.socials,
        stats: profile.stats,
        statsUpdated: profile.statsUpdated,
        interests: profile.interests,
      },
      projects: visibleProjects,
      domains,
      openSource,
      experience: visibleExperience,
      talks: visibleTalks,
      writing: visibleWriting,
      skills,
    },
    null,
    2,
  );
}

function buildServerCard(): string {
  return JSON.stringify(
    {
      name: `${profile.name} portfolio`,
      description:
        "Read-only tools for the portfolio of Sumit Parakh, covering profile, projects, case studies, and search.",
      url: `${SITE_URL}/`,
      tools: [
        {
          name: "get_profile_summary",
          description:
            "Return the profile summary, role, location, links, and interests.",
          inputSchema: { type: "object", properties: {}, additionalProperties: false },
        },
        {
          name: "get_work",
          description:
            "Return projects, optionally filtered by a tag such as 'AI engineering', 'Security', 'Platform', 'Leadership', 'Data', 'Frontend', or 'Open source'.",
          inputSchema: {
            type: "object",
            properties: { tag: { type: "string" } },
            additionalProperties: false,
          },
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
        },
      ],
      resources: {
        llmsTxt: `${SITE_URL}/llms.txt`,
        llmsFullTxt: `${SITE_URL}/llms-full.txt`,
        workJson: `${SITE_URL}/work.json`,
      },
    },
    null,
    2,
  );
}

const resolvedOutput = path.resolve(process.cwd(), outputDir);
fs.mkdirSync(path.join(resolvedOutput, ".well-known", "mcp"), {
  recursive: true,
});

fs.writeFileSync(path.join(resolvedOutput, "llms.txt"), buildLlmsTxt(), "utf8");
fs.writeFileSync(
  path.join(resolvedOutput, "llms-full.txt"),
  buildLlmsFull(),
  "utf8",
);
fs.writeFileSync(
  path.join(resolvedOutput, "work.json"),
  buildWorkJson(),
  "utf8",
);
fs.writeFileSync(
  path.join(resolvedOutput, ".well-known", "mcp", "server-card.json"),
  buildServerCard(),
  "utf8",
);

console.log(
  `Generated agent files in ${path.relative(process.cwd(), resolvedOutput) || "."} (${includeDrafts ? "including drafts" : "drafts hidden"}).`,
);
