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
    expect(parseHash("#/work/gliffy-forge-native?section=approach&tab=notes")).toEqual({
      name: "caseStudy",
      path: "/work/gliffy-forge-native",
      slug: "gliffy-forge-native",
      query: { section: "approach", tab: "notes" },
    });
  });

  it("decodes slugs and handles missing leading slash", () => {
    expect(parseHash("#work/apigee-edge-opdk")).toEqual({
      name: "caseStudy",
      path: "/work/apigee-edge-opdk",
      slug: "apigee-edge-opdk",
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

  it("parses open source and ignores trailing slash", () => {
    expect(parseHash("#/open-source/")).toEqual({
      name: "openSource",
      path: "/open-source",
      query: {},
    });
    expect(parseHash("#/open-source")).toEqual({
      name: "openSource",
      path: "/open-source",
      query: {},
    });
  });

  it("parses talks and ignores trailing slash", () => {
    expect(parseHash("#/talks/")).toEqual({
      name: "talks",
      path: "/talks",
      query: {},
    });
    expect(parseHash("#/talks")).toEqual({
      name: "talks",
      path: "/talks",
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
    expect(buildHash("/work/gliffy-forge-native", { section: "approach" })).toBe(
      "#/work/gliffy-forge-native?section=approach",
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
