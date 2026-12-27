import { describe, expect, it } from "vitest";
import { buildHash, parseHash } from "./hash-router";

describe("parseHash", () => {
  it("treats empty, hash-only, and slash-only hashes as home", () => {
    expect(parseHash("")).toEqual({ name: "home", path: "/", query: {} });
    expect(parseHash("#")).toEqual({ name: "home", path: "/", query: {} });
    expect(parseHash("#/")).toEqual({ name: "home", path: "/", query: {} });
  });

  it("parses work", () => {
    expect(parseHash("#/work")).toEqual({
      name: "work",
      path: "/work",
      query: {},
    });
    expect(parseHash("#/work/")).toEqual({
      name: "work",
      path: "/work",
      query: {},
    });
  });

  it("parses a case study with query parameters", () => {
    expect(parseHash("#/work/ux-critic?section=approach&tab=notes")).toEqual({
      name: "caseStudy",
      path: "/work/ux-critic",
      slug: "ux-critic",
      query: { section: "approach", tab: "notes" },
    });
  });

  it("decodes slugs and handles missing leading slash", () => {
    expect(parseHash("#work/serverless-mcp-demo")).toEqual({
      name: "caseStudy",
      path: "/work/serverless-mcp-demo",
      slug: "serverless-mcp-demo",
      query: {},
    });
    expect(parseHash("#/work/my%20project").slug).toBe("my project");
  });

  it("parses about and ignores trailing slash", () => {
    expect(parseHash("#/about/")).toEqual({
      name: "about",
      path: "/about",
      query: {},
    });
  });

  it("returns notFound for unknown or extra segments", () => {
    expect(parseHash("#/unknown?x=1")).toEqual({
      name: "notFound",
      path: "/unknown",
      query: { x: "1" },
    });
    expect(parseHash("#/work/one/two")).toEqual({
      name: "notFound",
      path: "/work/one/two",
      query: {},
    });
  });

  it("drops empty query values", () => {
    expect(parseHash("#/work?q=&tag=ai-agents").query).toEqual({
      tag: "ai-agents",
    });
  });
});

describe("buildHash", () => {
  it("normalizes paths and query parameters", () => {
    expect(buildHash("/work", { q: "mcp", tag: "ai-agents" })).toBe(
      "#/work?q=mcp&tag=ai-agents",
    );
    expect(buildHash("", {})).toBe("#/");
    expect(buildHash("/work/ux-critic", { section: "approach" })).toBe(
      "#/work/ux-critic?section=approach",
    );
  });

  it("omits empty query entries and preserves typed search spacing", () => {
    expect(
      buildHash("/work", { q: "  ", tag: undefined, sort: "" }),
    ).toBe("#/work");

    const searchHash = buildHash("/work", { q: "mcp server " });
    expect(parseHash(searchHash).query.q).toBe("mcp server ");

    const hash = buildHash("/work/my project");
    expect(hash).toBe("#/work/my%20project");
    expect(parseHash(hash).slug).toBe("my project");
  });
});
