import type { Project } from "./types";

/*
  Seeded from public repository metadata and descriptions.
  Review the case-study wording and add outcomes or media when ready.
*/

export const projects: Project[] = [
  {
    slug: "ux-critic",
    title: "ux-critic: a platform-aware UX/UI agent skill",
    year: "2026",
    role: "Creator and maintainer",
    status: "active",
    featured: true,
    summary:
      "A platform-aware UX/UI review skill that helps AI agents design, audit, and redesign products across Android, Web, iOS, Desktop, and AI experiences.",
    outcome:
      "Packages design heuristics, accessibility checks, and platform conventions into a reusable agent skill.",
    signal: {
      code: "01",
      label: "UX Critic",
      milestones: [
        { date: "2026", label: "Agent skill" },
        { date: "2026", label: "MIT release" },
      ],
    },
    tags: ["AI agents", "Design", "Open source"],
    stack: ["Agent skills", "UX heuristics", "Accessibility"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/sumitparakh/ux-critic",
        kind: "repo",
      },
    ],
    github: {
      repo: "sumitparakh/ux-critic",
      stars: 0,
      forks: 0,
      language: "Markdown",
    },
    caseStudy: {
      context: [
        "Coding agents can produce screens that compile, look plausible, and still feel wrong. They rarely carry a working model of platform conventions, accessibility requirements, or the evidence behind a design decision.",
        "That gap shows up in greenfield builds and in audits of existing products, where feedback tends to be generic instead of grounded in a specific platform and interface.",
      ],
      approach: [
        "ux-critic packages a platform-aware UX/UI workflow as an agent skill. It covers greenfield design, audits of existing products, and evidence-based redesigns for Android, Web, iOS, Desktop, and AI experiences.",
        "The skill gives an agent a structured review path: establish the platform, inspect the interface, apply heuristics and accessibility checks, then propose changes with reasons attached.",
      ],
      decisions: [
        {
          title: "Platform-aware over one generic checklist",
          detail:
            "Android, iOS, desktop, web, and AI interfaces have different interaction models. The skill asks the agent to pick the platform first so recommendations fit the surface.",
        },
        {
          title: "Evidence before redesign",
          detail:
            "A redesign starts with an audit of the existing product, which keeps suggestions tied to observed problems rather than a fresh coat of paint.",
        },
      ],
      outcome: [
        "Released as an MIT-licensed skill with public topics covering accessibility, agent skills, design systems, heuristic evaluation, usability, and UX research.",
        "The skill works as a standalone design partner in agent workflows and as a reference for teams building design-oriented skills.",
      ],
    },
  },
  {
    slug: "serverless-mcp-demo",
    title: "Serverless MCP servers, from laptop to production",
    year: "2026",
    role: "Speaker and author",
    status: "shipped",
    featured: true,
    summary:
      "Demos from a talk on running MCP servers on serverless infrastructure, comparing stateful sessions with the stateless 2026-07-28 spec revision.",
    outcome:
      "Turns the MCP spec change into runnable stateful and stateless MCP server demos.",
    signal: {
      code: "02",
      label: "Serverless MCP",
      milestones: [
        { date: "2026", label: "AI-India talk" },
        { date: "2026", label: "Stateless demos" },
      ],
    },
    tags: ["AI agents", "MCP", "Open source"],
    stack: ["TypeScript", "MCP", "Serverless"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/sumitparakh/serverless-mcp-demo",
        kind: "repo",
      },
      {
        label: "Talk notes on LinkedIn",
        href: "https://www.linkedin.com/posts/sumitparakh_aiindia2026-mcp-serverless-activity-7531922870424363008-q9XI",
        kind: "talk",
      },
    ],
    github: {
      repo: "sumitparakh/serverless-mcp-demo",
      stars: 0,
      forks: 1,
      language: "TypeScript",
    },
    caseStudy: {
      context: [
        "Remote MCP servers are moving from demos to production. Session-based state makes scaling harder: servers need sticky routing and shared session stores, restarts can drop work, and serverless platforms fit awkwardly.",
        "The MCP spec revision 2026-07-28 moved the protocol to stateless request handling, where version and client information travel with each request and state lives in a store the server controls.",
      ],
      approach: [
        "The repository contains demos from the AI-India 2026 talk \"Serverless MCP servers, from laptop to production\". It compares stateful and stateless MCP server implementations against the new spec revision.",
        "The talk used a restaurant analogy: before, a waiter remembered your order; now you carry an order slip that any waiter can read.",
      ],
      outcome: [
        "Delivered the talk at AI-India 2026 in Pune and published the demo code alongside the talk notes.",
      ],
    },
  },
  {
    slug: "nx-python",
    title: "Nx Python: Python apps inside an Nx workspace",
    year: "2020 - 2023",
    role: "Contributor",
    status: "shipped",
    featured: true,
    summary:
      "An Nx plugin for generating, building, linting, serving, and testing Python applications in an Nx workspace.",
    outcome:
      "Available as @nx-python/nx-python with 10 forks on GitHub.",
    signal: {
      code: "03",
      label: "Nx Python",
      milestones: [
        { date: "2020", label: "Nx plugin" },
        { date: "2023", label: "npm · 10 forks" },
      ],
    },
    tags: ["Developer tools", "Open source"],
    stack: ["TypeScript", "Nx", "Python", "Flake8"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/sumitparakh/nx-python",
        kind: "repo",
      },
      {
        label: "npm package",
        href: "https://www.npmjs.com/package/@nx-python/nx-python",
        kind: "npm",
      },
    ],
    github: {
      repo: "sumitparakh/nx-python",
      stars: 0,
      forks: 10,
      language: "TypeScript",
    },
    caseStudy: {
      context: [
        "Teams using Nx for JavaScript and TypeScript workspaces wanted Python apps to benefit from the same generators, task runner, and workspace conventions.",
      ],
      approach: [
        "The plugin adds a Python application generator and Nx executors for build, lint, serve, and test. Builds compile files with py_compile, linting delegates to Flake8, serving runs the main module, and tests use Python unittest.",
      ],
      outcome: [
        "Made Python a workspace citizen in Nx: a single nx command can generate and run a Python app next to the rest of a monorepo.",
      ],
    },
  },
  {
    slug: "sqleditor",
    title: "SQL Editor for data geeks",
    year: "2018 - 2023",
    role: "Creator",
    status: "shipped",
    featured: false,
    summary:
      "A browser-based SQL editor and workspace aimed at people who spend their day writing queries.",
    outcome:
      "An Angular and Material Design experiment that grew into a 4-star open source editor with 31 tracked issues.",
    signal: {
      code: "04",
      label: "SQL Editor",
      milestones: [
        { date: "2018", label: "Shipped" },
        { date: "2023", label: "4 stars · 31 issues" },
      ],
    },
    tags: ["Developer tools", "Open source"],
    stack: ["Angular", "TypeScript", "Material Design"],
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/sumitparakh/sqleditor",
        kind: "repo",
      },
    ],
    github: {
      repo: "sumitparakh/sqleditor",
      stars: 4,
      forks: 0,
      language: "HTML",
    },
    caseStudy: {
      context: [
        "Most SQL editors are either tied to one database or buried inside a heavy desktop tool. sqleditor started as an attempt to make a lightweight editor for everyday query work in the browser.",
      ],
      approach: [
        "Built with Angular and Material Design, focused on a direct editor surface and a small set of data-oriented interactions.",
      ],
      outcome: [
        "Published as open source in 2018 and maintained through 2023, with 4 stars and 31 issues tracking follow-up ideas.",
      ],
    },
  },
];
