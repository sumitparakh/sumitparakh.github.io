import { describe, expect, it } from "vitest";
import type { Project } from "@content/types";
import {
  buildProjectFilterQuery,
  filterProjects,
  parseProjectFilters,
  projectSearchText,
} from "./project-filter";

const sampleProjects: Project[] = [
  {
    slug: "alpha",
    title: "Alpha MCP server",
    year: "2026",
    role: "Speaker",
    status: "shipped",
    summary: "A stateless MCP demo for serverless platforms.",
    outcome: "Shipped a public demo.",
    tags: ["AI agents", "MCP"],
    stack: ["TypeScript", "Serverless"],
    links: [{ label: "Repo", href: "https://example.com/alpha" }],
    caseStudy: {
      context: ["Agents need tool access that holds up in production."],
      decisions: [{ title: "Make requests stateless", detail: "Dialogue state lives outside the server." }],
    },
  },
  {
    slug: "beta",
    title: "Beta design skill",
    year: "2024",
    role: "Creator",
    status: "active",
    summary: "A UX review skill for coding agents.",
    tags: ["Design"],
    stack: ["Markdown"],
    links: [{ label: "Repo", href: "https://example.com/beta" }],
  },
  {
    slug: "gamma",
    title: "Gamma build plugin",
    year: "2020 - 2023",
    role: "Contributor",
    status: "shipped",
    summary: "Python apps inside a monorepo.",
    tags: ["Developer tools"],
    stack: ["Nx", "Python"],
    links: [{ label: "Repo", href: "https://example.com/gamma" }],
  },
];

describe("filterProjects", () => {
  it("searches titles, stacks and case-study narrative", () => {
    expect(filterProjects(sampleProjects, { query: "mcp", tag: "all", sort: "newest" }).map((p) => p.slug)).toEqual(["alpha"]);
    expect(filterProjects(sampleProjects, { query: "python", tag: "all", sort: "newest" }).map((p) => p.slug)).toEqual(["gamma"]);
    expect(filterProjects(sampleProjects, { query: "stateless", tag: "all", sort: "newest" }).map((p) => p.slug)).toEqual(["alpha"]);
  });

  it("requires all search terms and supports tags", () => {
    expect(filterProjects(sampleProjects, { query: "mcp serverless", tag: "all", sort: "newest" }).map((p) => p.slug)).toEqual(["alpha"]);
    expect(filterProjects(sampleProjects, { query: "", tag: "Design", sort: "newest" }).map((p) => p.slug)).toEqual(["beta"]);
    expect(filterProjects(sampleProjects, { query: "", tag: "MCP", sort: "newest" }).map((p) => p.slug)).toEqual(["alpha"]);
  });

  it("sorts by newest start year, oldest, and title", () => {
    expect(filterProjects(sampleProjects, { query: "", tag: "all", sort: "newest" }).map((p) => p.slug)).toEqual(["alpha", "beta", "gamma"]);
    expect(filterProjects(sampleProjects, { query: "", tag: "all", sort: "oldest" }).map((p) => p.slug)).toEqual(["gamma", "beta", "alpha"]);
    expect(filterProjects(sampleProjects, { query: "", tag: "all", sort: "name" }).map((p) => p.slug)).toEqual(["alpha", "beta", "gamma"]);
  });

  it("builds a normalized search corpus from case study decisions", () => {
    expect(projectSearchText(sampleProjects[0])).toContain("make requests stateless");
    expect(projectSearchText(sampleProjects[0])).toContain("dialogue state lives outside the server");
  });
});

describe("parseProjectFilters and buildProjectFilterQuery", () => {
  it("falls back for unknown tags, sorts, and views", () => {
    const filters = parseProjectFilters(
      { q: "mcp ", tag: "unknown", sort: "bad", view: "bad" },
      ["AI agents", "MCP"],
    );
    expect(filters).toEqual({
      query: "mcp ",
      tag: "all",
      sort: "newest",
      view: "index",
    });
  });

  it("keeps valid filters and preserves trailing spaces in the query", () => {
    const filters = parseProjectFilters(
      { q: "mcp server ", tag: "MCP", sort: "oldest", view: "timeline" },
      ["MCP"],
    );
    expect(filters).toEqual({
      query: "mcp server ",
      tag: "MCP",
      sort: "oldest",
      view: "timeline",
    });
    expect(buildProjectFilterQuery(filters)).toEqual({
      q: "mcp server ",
      tag: "MCP",
      sort: "oldest",
      view: "timeline",
    });
  });

  it("drops default and whitespace-only values", () => {
    expect(
      buildProjectFilterQuery({
        query: "   ",
        tag: "all",
        sort: "newest",
        view: "index",
      }),
    ).toEqual({
      q: undefined,
      tag: undefined,
      sort: undefined,
      view: undefined,
    });
  });
});
