import type { Project } from "./types";

/*
  Professional work case studies only. Open-source contributions and personal
  projects live in content/openSource.ts. Keep internal names, ticket IDs,
  customer details, and unreferenced links out of this file.
*/

export const projects: Project[] = [
  {
    slug: "gliffy-forge-native",
    title: "Gliffy Forge-native app for Confluence Cloud",
    year: "2024 - 2025",
    role: "Technical lead and contributor",
    status: "shipped",
    featured: true,
    summary:
      "Designed and led Gliffy's Forge-native app for Confluence Cloud from feasibility study and architecture to its Atlassian Marketplace launch in November 2025.",
    outcome:
      "MVP built by a core team of 3 in about 3 months; after stabilizing 90+ issues, the app launched on the Atlassian Marketplace in Nov 2025.",
    tags: ["Platform", "Leadership"],
    stack: [
      "Atlassian Forge",
      "Ember.js",
      "TypeScript",
      "Node.js",
      "GitHub Actions",
    ],
    links: [],
    caseStudy: {
      context: [
        "Atlassian is moving new platform capabilities to Forge, and customers with strict data-residency needs want apps that run on Atlassian. Gliffy needed a Forge-native editor and viewer that keeps all diagram data inside the customer's Atlassian site.",
        "The team had a long-running Atlassian Connect app and needed to compare Forge Native with Forge Remote before committing to a path.",
      ],
      approach: [
        "I evaluated Forge Native against Forge Remote and documented platform capabilities and limits (2024), then wrote the architecture, technical design and observability documents (2025).",
        "I broke the MVP into most of its 60+ tasks for a core team of 3 engineers and owned the security and Marketplace work: XSS verification, the Forge security questionnaire, alert rules and listing requirements. I also prepared the architecture-review package.",
        "I stayed hands-on as a contributor while leading the technical work, then drove stabilization through 90+ issues to launch.",
      ],
      decisions: [
        {
          title: "Forge Native over Forge Remote",
          detail:
            "Forge Native keeps all diagram data inside the customer's Atlassian site, which matched data-residency requirements; Forge Remote stayed a separate path for existing Connect customers.",
        },
        {
          title: "Feasibility and architecture before estimation",
          detail:
            "Documenting platform capabilities and limits first gave the team a shared picture of what Forge could support and where the MVP needed to draw boundaries.",
        },
        {
          title: "Security and Marketplace ownership",
          detail:
            "XSS verification, the security questionnaire, alert rules and listing requirements were treated as part of the deliverable rather than launch cleanup.",
        },
      ],
      outcome: [
        "MVP built in about three months (Mar – May 2025) by a core team of 3. After stabilizing 90+ issues, the app launched on the Atlassian Marketplace in Nov 2025.",
        "The feasibility work also fed a dual-path plan for moving the existing Atlassian Connect app to Forge.",
      ],
    },
  },
  {
    slug: "ai-engineering-program",
    title: "AI engineering program and Claude Code platform",
    year: "2025 - 2026",
    role: "AI Champion",
    status: "active",
    featured: true,
    summary:
      "Made Claude Code the default development tool for a multi-repository product line, with shared AI-native developer tooling (plugins, guardrails, evaluations) and an AI maturity program.",
    outcome:
      "Over 60% of merged pull requests became AI-assisted, every contributor used AI tools, and a Claude Code plugin marketplace grew to 110+ merged pull requests.",
    tags: ["AI engineering", "Leadership"],
    stack: [
      "Claude Code",
      "TypeScript",
      "Python",
      "GitHub Actions",
      "Docker",
      "OpenTelemetry",
    ],
    links: [],
    caseStudy: {
      context: [
        "The product line spans many repositories and teams, and AI-assisted changes were uneven: some engineers used coding assistants, others did not, and there was no shared way to measure whether AI-assisted work held up.",
        "As one of two AI Champions, I needed to turn scattered experiments into a repeatable program with guardrails and evidence.",
      ],
      approach: [
        "I wrote the AI maturity assessment and the strategy for measuring it, rating the engineering organization on 10 dimensions including test coverage, architecture docs, CI/CD, Claude configuration, the pre-review loop and developer environment.",
        "I built a dashboard that tracks AI-assisted pull requests, cycle time, rework and reverts, and set coverage gates and CLAUDE.md baselines across repositories.",
        "I authored and maintained a Claude Code plugin marketplace (110+ merged pull requests): a code-review agent; security hooks that block dangerous shell commands, protect sensitive files and detect prompt injection; brainstorming and planning skills; a configuration-sync plugin with a deny-rule baseline; a skill-evaluation framework with lint, trigger suites for 20+ skills, a CI gate and a weekly dashboard; a spec-driven workflow; vulnerability triage plugins; and a pre-PR review gate.",
        "I also designed a hardened Claude Code container with a mandatory allowlist-only egress firewall, governance hooks and OpenTelemetry usage telemetry, and ran a weekly AI sync plus five Claude Code knowledge-sharing sessions.",
      ],
      decisions: [
        {
          title: "Measure outcomes, not tool adoption",
          detail:
            "The dashboard tracked AI-assisted pull requests, cycle time, rework and reverts so the program could show whether AI-assisted changes were holding up rather than counting installs.",
        },
        {
          title: "Guardrails before open access",
          detail:
            "Security hooks, deny-rule baselines and the hardened sandbox came first so engineers could use agents broadly without exposing the product line.",
        },
        {
          title: "Shared plugins over per-repo scripts",
          detail:
            "A plugin marketplace kept review, planning, evaluation and triage workflows consistent across repositories and turned repeated fixes into reusable tooling.",
        },
      ],
      outcome: [
        "Over 60% of merged pull requests were AI-assisted, every contributor used AI tools, and AI-assisted pull requests were reverted no more often than human-written ones. About three-quarters of repositories had Claude Code configuration.",
        "The plugin marketplace reached 110+ merged pull requests and the skill-evaluation framework added CI gating to shared skills.",
      ],
    },
  },
  {
    slug: "agentic-cve-remediation",
    title: "Agentic CVE remediation pipeline",
    year: "2026",
    role: "Designer, builder and owner",
    status: "active",
    featured: true,
    summary:
      "A Claude Code and Jenkins pipeline that turns scanner findings into tickets, attempts fixes, verifies them per Gradle project and merges vulnerable dependencies in a data-masking codebase.",
    outcome:
      "About a dozen dependency CVEs fixed, including in Apache MINA, undici and commons-codec, with less duplicate ticket noise and lower scan runtime.",
    tags: ["AI engineering", "Security"],
    stack: ["Claude Code", "Jenkins", "Groovy", "Gradle", "Python"],
    links: [],
    caseStudy: {
      context: [
        "Dependency CVEs reported by security scanners were triaged and fixed by hand across several repositories. The work was repetitive, easy to drop, and noisy when scans kept reopening the same findings.",
        "The codebase spans multiple Gradle projects, so a fix had to be validated against each project rather than assumed from a single build.",
      ],
      approach: [
        "I designed, built and own an orchestrator that turns scanner findings into tickets, runs Claude Code to attempt a fix, resolves merge conflicts with a dedicated skill, checks fixes against each Gradle project and monitors merged changes.",
        "I added routing to the right repository, detection of upstream fix versions, labels for CVEs with no upstream fix, and automatic closure of tickets that no longer match a scan.",
        "I also reduced scan runtime by dropping redundant scan legs and running the rest in parallel.",
      ],
      decisions: [
        {
          title: "Agent attempts, pipeline verifies",
          detail:
            "Claude Code proposes dependency fixes, but the pipeline validates them against each Gradle project before merge so an agent cannot silently skip a failing build.",
        },
        {
          title: "Route every finding to the right repo",
          detail:
            "Repository routing and upstream fix-version detection removed the manual triage step that used to sit between a scanner report and a pull request.",
        },
        {
          title: "Close scans that no longer match",
          detail:
            "Automatic ticket closure and labels for CVEs with no upstream fix reduced duplicate noise from repeated scans.",
        },
      ],
      outcome: [
        "About a dozen dependency CVEs were fixed, for example in Apache MINA, undici and commons-codec, with less duplicate ticket noise and lower scan runtime.",
      ],
    },
  },
  {
    slug: "sensitive-data-discovery",
    title: "Measuring sensitive-data discovery accuracy",
    year: "2026",
    role: "Owner and lead author",
    status: "active",
    featured: true,
    summary:
      "Designed a benchmarking framework that measures sensitive-data discovery accuracy without customer data, and drove classifier accuracy fixes in a production compliance engine.",
    outcome:
      "A repeatable accuracy measurement with regression checks and reporting by industry, plus classifier fixes delivered to the product and a proof-of-concept similarity-search classifier.",
    tags: ["Data", "Security"],
    stack: ["Python", "Java", "Angular", "TypeScript"],
    links: [],
    caseStudy: {
      context: [
        "Automated sensitive-data discovery needed an accuracy number that could be measured and defended, without using customer data.",
        "Rule-based classifiers had accuracy defects and false positives, and there was no repeatable way to compare changes across industries.",
      ],
      approach: [
        "I built a benchmark on generated datasets shaped like real industry data, with evaluation, regression checks and reporting by industry.",
        "I fixed accuracy defects in rule-based classifiers, reduced false positives, and prototyped a similarity-search classifier.",
        "Alongside the benchmark, I authored the architecture proposal and phased migration plan for unifying data-profiling services, with a proof of concept routing existing jobs through the new service (contract freeze, walking skeleton, characterization tests, shadow runs and flag-gated cut-over).",
      ],
      decisions: [
        {
          title: "Generated datasets over customer data",
          detail:
            "Synthetic inputs shaped like real industry data let the team measure accuracy and defend the result without touching customer records.",
        },
        {
          title: "Regression checks by industry",
          detail:
            "Reporting by industry kept accuracy changes visible where they mattered, rather than averaging improvements across unrelated classifiers.",
        },
        {
          title: "Prove the profiling migration in shadow runs",
          detail:
            "The phased plan compares new outputs against existing jobs before any flag-gated cut-over, so a unified service can be validated without a risky switch.",
        },
      ],
      outcome: [
        "Delivered a repeatable accuracy measurement and classifier fixes to the production compliance engine, and prototyped a similarity-search classifier.",
        "The unified data-profiling proposal included a working proof of concept and a staged migration path.",
      ],
    },
  },
  {
    slug: "security-findings-platform",
    title: "Internal security-findings platform",
    year: "2026",
    role: "Co-lead and main builder",
    status: "shipped",
    featured: true,
    summary:
      "Co-led and built an internal security-findings platform, from hackathon prototype to production, that normalizes findings from multiple security tools.",
    outcome:
      "Grew from a hackathon entry to production in about seven months with 100+ pull requests, adding role-based access control, an audit trail and an AI assistant.",
    tags: ["Security", "Platform"],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Google Cloud Run",
      "GitHub Actions",
    ],
    links: [],
    caseStudy: {
      context: [
        "Product security teams need one place to see findings from many security tools, with risk context and access control.",
        "The platform started as my team's hackathon entry and needed to become a trusted production system.",
      ],
      approach: [
        "I co-led the platform and was its main builder. Collectors ingest findings from multiple security tools into one normalized schema, with enrichment and an ingestion audit trail.",
        "The platform added role-based access control, single sign-on, an AI assistant over the findings, and CI quality gates covering lint, tests, dependency and code scanning.",
        "It is built with Python (FastAPI), React and TypeScript, PostgreSQL, Google Cloud Run and GitHub Actions.",
      ],
      decisions: [
        {
          title: "Normalize once, query everywhere",
          detail:
            "A single normalized schema with enrichment and an ingestion audit trail let security teams compare findings across tools without learning each scanner's export format.",
        },
        {
          title: "Production controls from the start",
          detail:
            "Role-based access control, single sign-on and an audit trail were built into the platform rather than bolted on after the hackathon prototype.",
        },
        {
          title: "Quality gates on the platform itself",
          detail:
            "Lint, tests, dependency and code scanning run in CI so the security tooling meets the same bar it is meant to enforce.",
        },
      ],
      outcome: [
        "About seven months from hackathon prototype to production, with 100+ pull requests.",
      ],
    },
  },
  {
    slug: "openlogic-angularjs-lts",
    title: "OpenLogic AngularJS and Bootstrap LTS",
    year: "2022 - 2025",
    role: "Security contributor and LTS owner",
    status: "shipped",
    featured: true,
    summary:
      "Fixed High- and Medium-severity AngularJS CVEs, launched a new AngularJS 1.5.x LTS line and owned readiness for OpenLogic's Bootstrap LTS offering.",
    outcome:
      "Fixed 4 of 12 public AngularJS CVEs, found the root cause of a fifth, shipped AngularJS 1.5.12 to 1.5.15 in about 6 weeks, and took Bootstrap v3 and v4 through first releases.",
    tags: ["Security", "Open source", "Leadership"],
    stack: [
      "AngularJS",
      "Bootstrap",
      "Node.js",
      "Karma",
      "Protractor",
      "Mend",
      "SonarQube",
    ],
    links: [],
    caseStudy: {
      context: [
        "OpenLogic by Perforce provides long-term support for end-of-life open-source packages, including AngularJS, Bootstrap and angular-translate.",
        "The AngularJS CVE record needed fixes and backports across 1.5.x, 1.6.x and 1.8.x branches, and the LTS lines needed a repeatable security process.",
      ],
      approach: [
        "I fixed CVE-2023-26116 (angular.copy ReDoS) with tests, shipped in 1.8.6 and 1.6.13, and CVE-2023-26117 (ReDoS in URL trailing-slash handling), whose fix ran about 35% faster on a 1-million-character input.",
        "I found the root cause of CVE-2024-21490 (ReDoS in ng-srcset sanitization), and the team released 1.8.7 and 1.6.14 within 5 days. I also fixed CVE-2025-0716 on 1.8.x and 1.6.x with new tests (released 1.8.9 and 1.6.16 within 17 days) and CVE-2025-2336 in angular-sanitize.",
        "I planned 17 security backports for a new AngularJS 1.5.x LTS line, led 2 engineers, reviewed their fixes, adapted the build pipeline and shipped releases 1.5.12 to 1.5.15 in about 6 weeks.",
        "For Bootstrap LTS I owned readiness — repository, build, test and release pipelines, package registry, scanning and documentation — through the first v3 and v4 releases in 6 weeks. I also rolled out SCA and SAST scanning on the AngularJS, Bootstrap and angular-translate repositories and started a CVE documentation standard.",
      ],
      decisions: [
        {
          title: "Fix, backport and document each CVE",
          detail:
            "A CVE documentation standard records each version's vulnerabilities and acceptance criteria, so fixes on one LTS branch can be repeated on another.",
        },
        {
          title: "Lead the 1.5.x line through review",
          detail:
            "Planning the 17 backports and reviewing two engineers' fixes kept a new branch moving without lowering the review bar.",
        },
        {
          title: "Automate readiness for Bootstrap LTS",
          detail:
            "Readying pipelines, registry, scanning and docs before the first v3 and v4 releases made a new LTS offering repeatable.",
        },
      ],
      outcome: [
        "12 public AngularJS CVEs tracked (5 High and 7 Medium at first scoring): I fixed 4 and found the root cause of a fifth. AngularJS 1.5.x shipped four releases in about six weeks.",
        "Bootstrap LTS reached its first v3 and v4 releases in 6 weeks; across OpenLogic repositories about 50 pull requests were authored and 60+ reviewed.",
      ],
    },
  },
  {
    slug: "scriptless-mobile-ide",
    title: "Scriptless Mobile web IDE",
    year: "2022 - 2023",
    role: "Core team member",
    status: "shipped",
    featured: true,
    summary:
      "Designed and built the Scriptless Mobile web IDE in React, Redux and TypeScript after Perforce acquired 21Labs, replacing a Flash-based editor.",
    outcome:
      "Delivered a browser-based IDE with live script execution over WebSockets, Object Spy navigation and log analysis, released behind feature flags.",
    tags: ["Platform", "Frontend"],
    stack: ["React", "Redux", "TypeScript", "WebSockets", "Cypress"],
    links: [],
    caseStudy: {
      context: [
        "Scriptless Mobile, a low-code mobile test automation product, came to Perfecto with the 21Labs acquisition and needed a browser-based IDE to replace its Flash-based editor.",
        "The IDE needed to feel responsive for test authors while controlling execution on remote devices.",
      ],
      approach: [
        "As a member of the core team, I designed and built web IDE components and co-wrote their technical designs: a tree view with live status, script execution over WebSockets (with a mock endpoint for integration tests), Object Spy navigation, a text-analysis widget, a secure-text widget and log analysis.",
        "The components were built as TypeScript functional components with Redux state and feature flags.",
      ],
      decisions: [
        {
          title: "WebSocket execution with a mock endpoint",
          detail:
            "Streaming script execution over WebSockets kept the UI live, while a mock endpoint let integration tests run without a device lab.",
        },
        {
          title: "Feature flags for each IDE surface",
          detail:
            "Releasing components behind flags let the team ship incrementally after the acquisition without exposing unfinished editor features.",
        },
      ],
      outcome: [
        "Replaced the Flash-based editor with a React, Redux and TypeScript IDE created from scratch.",
        "The team also stabilized Cypress end-to-end suites and introduced a frontend pull-request checklist.",
      ],
    },
  },
  {
    slug: "apigee-edge-opdk",
    title: "Apigee Edge OPDK: Classic to new UI migration",
    year: "2021 - 2022",
    role: "Technical Lead",
    status: "shipped",
    summary:
      "Technical lead across both Apigee Edge Private Cloud (OPDK) UIs: P1 issues, bug and security fixes, and the migration plan from the Classic Edge UI to the new Edge UI.",
    outcome:
      "Led the Classic-to-new Edge UI migration plan (Play Framework/AngularJS to Golang/Angular 10) while handling P1, bug and security fixes across both UIs.",
    tags: ["Platform", "Leadership", "Security"],
    stack: ["Golang", "Angular", "AngularJS", "Play Framework"],
    links: [],
    caseStudy: {
      context: [
        "Apigee Edge Private Cloud (OPDK) had two generations of its management UI: the Classic Edge UI built with Play Framework and AngularJS, and the new Edge UI written in Golang and Angular 10.",
        "Production P1 issues, bug fixes and security issues had to keep moving alongside the migration planning.",
      ],
      approach: [
        "As Technical Lead, I worked across both the Classic Edge UI and the new Edge UI, handling P1 issues, bug fixes and security fixes and leading a team of 3 developers.",
        "I led the migration plan from the Classic Edge UI (Play Framework, AngularJS) to the new Edge UI (Golang, Angular 10).",
        "I also contributed a fix to the open-source Apigee microgateway.",
      ],
      decisions: [
        {
          title: "Map the Classic UI onto the new stack",
          detail:
            "The migration plan translated Classic Edge UI capabilities in Play Framework and AngularJS into the new Golang and Angular 10 application.",
        },
        {
          title: "Keep production fixes moving during migration",
          detail:
            "P1 issues, bug fixes and security fixes continued in both UIs while the migration plan was prepared.",
        },
      ],
      outcome: [
        "Led the migration plan from the Classic Edge UI to the new Edge UI, and handled P1 issues, bug fixes and security fixes across both UIs.",
      ],
    },
  },
  {
    slug: "artifi-labs",
    title: "Artifi Labs: product customization migration to React",
    year: "2019 - 2021",
    role: "Software Engineer",
    status: "shipped",
    summary:
      "Led the migration of Artifi Labs' vanilla JavaScript product-customization codebase into a React monorepo and led end-to-end delivery.",
    outcome:
      "Delivered framework-agnostic React, Redux and FabricJS customization components from a Lerna monorepo into multiple e-commerce storefronts.",
    tags: ["Platform", "Frontend", "Leadership"],
    stack: ["React", "Redux", "FabricJS", "Lerna"],
    links: [],
    caseStudy: {
      context: [
        "Artifi Labs provides product customization embedded in e-commerce storefronts. Its customization codebase was built in vanilla JavaScript and needed a component architecture that could ship across storefronts.",
      ],
      approach: [
        "I led the migration of the vanilla JavaScript customization codebase into a React monorepo and led end-to-end delivery.",
        "The components were framework-agnostic, built with React, Redux and FabricJS, and shipped from a Lerna monorepo into multiple e-commerce platforms.",
      ],
      decisions: [
        {
          title: "A React monorepo over separate codebases",
          detail:
            "Consolidating customization code into a React monorepo gave one component system that could ship into multiple e-commerce storefronts.",
        },
        {
          title: "Framework-agnostic components",
          detail:
            "The components were kept independent of any single e-commerce platform so they could embed across storefronts.",
        },
      ],
      outcome: [
        "Completed the React monorepo migration end to end and shipped framework-agnostic customization components into e-commerce storefronts.",
      ],
    },
  },
  {
    slug: "payworld",
    title: "Payworld: CakePHP to Laravel and AngularJS to Angular",
    year: "2017 - 2019",
    role: "Software Developer",
    status: "shipped",
    summary:
      "Led Payworld's migration from CakePHP to Laravel and AngularJS to Angular, and built three Angular business applications from scratch.",
    outcome:
      "Migrated the product stack and delivered an accounting CRM, a server-monitoring app and an agent back-office application.",
    tags: ["Platform", "Frontend", "Leadership"],
    stack: ["Laravel", "Angular", "AngularJS", "CakePHP"],
    links: [],
    caseStudy: {
      context: [
        "Payworld's product ran on CakePHP and AngularJS and needed a move to current frameworks, alongside three Angular business applications.",
      ],
      approach: [
        "I led the migration of Payworld's backend from CakePHP to Laravel and its frontend from AngularJS to Angular.",
        "I built three Angular applications from scratch: an accounting CRM, a server-monitoring app and an agent back-office application.",
      ],
      decisions: [
        {
          title: "Migrate the full stack together",
          detail:
            "Moving CakePHP to Laravel and AngularJS to Angular as one product migration kept the backend and frontend on a consistent transition path.",
        },
      ],
      outcome: [
        "Delivered the CakePHP-to-Laravel and AngularJS-to-Angular migrations and three Angular business applications.",
      ],
    },
  },
];
