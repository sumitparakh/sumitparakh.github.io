import type { Talk } from "./types";

export const talks: Talk[] = [
  {
    title: "Serverless MCP servers, from laptop to production",
    event: "AI-India 2026",
    date: "2026",
    location: "Pune, India",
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
];
