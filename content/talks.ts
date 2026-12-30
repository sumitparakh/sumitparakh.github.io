import type { Talk } from "./types";

export const talks: Talk[] = [
  {
    title: "Serverless MCP servers, from laptop to production",
    event: "AI-India 2026",
    date: "2026",
    location: "Pune, India",
    audience: "public",
    featured: true,
    description:
      "A talk on moving remote MCP servers from session-based demos to stateless production deployments on serverless infrastructure.",
    links: [
      {
        label: "Talk notes",
        href: "https://www.linkedin.com/posts/sumitparakh_aiindia2026-mcp-serverless-activity-7531922870424363008-q9XI",
        kind: "talk",
      },
      {
        label: "Demo repository",
        href: "https://github.com/sumitparakh/serverless-mcp-demo",
        kind: "repo",
      },
    ],
  },
  {
    title: "Claude Code knowledge-sharing series",
    event: "Perforce (internal)",
    date: "2026",
    audience: "internal",
    featured: true,
    description:
      "Five sessions covering Claude Code setup, CLAUDE.md and hooks, the hardened sandbox, skills and agents, and an AI development workflow.",
    links: [],
  },
  {
    title: "How Gliffy used AI to speed up its Forge migration",
    event: "Perforce Tech Buzz",
    date: "2025",
    audience: "internal",
    featured: true,
    description:
      "Guest on Perforce Tech Buzz, talking about how the Gliffy team used AI to speed up its Forge migration.",
    links: [],
  },
  {
    title: "Applying GitHub Copilot to a product migration",
    event: "Global Tech Summit (internal)",
    date: "2025",
    audience: "internal",
    description:
      "Presented on applying GitHub Copilot and a prompt library to accelerate a product migration.",
    links: [],
  },
  {
    title: "Perforce Pune Tech Talk series",
    event: "Perforce",
    date: "2024",
    location: "Pune, India",
    audience: "internal",
    description: "Organized the internal Pune Tech Talk series.",
    links: [],
  },
];
