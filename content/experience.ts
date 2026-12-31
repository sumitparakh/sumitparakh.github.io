import type { ExperienceEntry } from "./types";

export const experience: ExperienceEntry[] = [
  {
    company: "Perforce Software",
    role: "Principal Software Engineer I",
    period: "Apr 2026 – Present",
    location: "Pune, India",
    summary:
      "Delphix Continuous Compliance and Data Control Tower (DCT) data masking; Gliffy AI Champion through Jul 2026; internal security tooling.",
    highlights: [
      "Build a Claude Code and Jenkins pipeline that finds, fixes, verifies and merges vulnerable dependencies in the masking codebase; fixed 12 dependency CVEs (Apache MINA, undici and others).",
      "Automated dependency-CVE fixes with Claude Code in GitHub Actions (one pull request per repository, validating that only manifest and lock files change) and analyzed agent cost drivers to reduce run cost.",
      "Collaborated with the ProdSec team to co-lead and build an internal security-findings platform (FastAPI, React, PostgreSQL, Google Cloud Run) unifying findings from multiple security tools, with role-based access and an AI assistant; took the hackathon prototype through its production build in about a quarter.",
      "Designed a benchmarking framework that measures the accuracy of automated sensitive-data discovery without customer data, and delivered classifier accuracy fixes.",
      "Authored the architecture proposal and phased migration plan to unify several profiling implementations, with a working proof of concept.",
      "Made API and UI test suites required merge-queue checks for masking pull requests; added Playwright UI automation and a shared Dev Containers setup.",
      "As AI Champion, led the AI enablement program: built a Claude Code plugin marketplace (110+ merged pull requests) with skills, hooks, evaluations and a hardened sandbox, added AI pre-review to every repository and ran 5 trainings; over 60% of pull requests became AI-assisted.",
      "Reproduced a production masking failure, traced it to a Java Virtual Machine (JVM) crash and wrote the root-cause analysis.",
    ],
    current: true,
  },
  {
    company: "Perforce Software",
    role: "Senior Software Engineer III",
    period: "May 2025 – Apr 2026",
    location: "Pune, India",
    summary:
      "Gliffy for Confluence Cloud and Data Center; OpenLogic AngularJS LTS (shared resource).",
    highlights: [
      "Took the Forge-native Gliffy app to its Atlassian Marketplace launch (Nov 2025) after 90+ stabilization issues, opening a cloud path for customers with strict data-security needs.",
      "Investigated and designed the architecture for Gliffy's move off Atlassian Connect and delegated the work to other engineers; released two months before a Marketplace fee increase for Connect apps.",
      "Fixed two vulnerabilities in LTS AngularJS with new tests, shipping one fix across 2 LTS branches (releases 1.8.9 and 1.6.16) within 17 days.",
    ],
  },
  {
    company: "Perforce Software",
    role: "Senior Software Engineer",
    period: "Apr 2024 – May 2025",
    location: "Pune, India",
    summary:
      "Gliffy for Confluence Cloud and Data Center; OpenLogic AngularJS, Bootstrap and angular-translate LTS (shared).",
    highlights: [
      "Designed and led the Forge-native Gliffy app from feasibility study to a Minimum Viable Product (MVP) built by a core team of 3 in 3 months.",
      "Investigated Atlassian Government Cloud eligibility for the Forge-native Gliffy app and documented the platform prerequisites.",
      "Assessed what a full revamp of Gliffy Online would take (framework upgrades, security debt, blockers and effort) and made the case for end of sale; the product went end-of-sale in Feb 2025.",
      "Fixed CSRF, session-invalidation and CORS weaknesses in Gliffy Online and about a dozen post-hotfix regressions within a week.",
      "Owned the 10.1.6 release, fixed 4 Confluence 9 migration regressions in 9 days and scoped the Confluence 9.2 upgrade.",
      "Introduced GitHub Copilot and a prompt library to speed up the Forge migration; presented it on Perforce's Tech Buzz show.",
      "Launched a new OpenLogic AngularJS 1.5.x LTS line: planned 17 security backports (12 public CVEs, 5 High), led 2 engineers, reviewed their fixes and shipped releases 1.5.12 to 1.5.15 in about 6 weeks.",
      "Fixed 3 Critical and 9 High dependency CVEs (webpack, vm2, ip, braces, axios) and security-audit findings; enabled Static Application Security Testing (SAST) on all Gliffy repositories.",
    ],
  },
  {
    company: "Perforce Software",
    role: "Full Stack Developer - Perfecto",
    period: "Feb 2022 – Apr 2024",
    location: "Pune, India",
    summary:
      "Perfecto Reporting and Scriptless Mobile (Testing business unit), then Gliffy; OpenLogic AngularJS LTS.",
    highlights: [
      "Joined the core team after Perforce acquired 21Labs; designed and built web IDE components in React, Redux and TypeScript to replace a Flash-based editor.",
      "Delivered report filters, comparison reports, a device grid, a lab-admin role and secure video downloads; added security headers that met enterprise security-audit requirements.",
      "Fixed CVE-2023-26116 and CVE-2023-26117 (both High when first scored), cutting a 1-million-character URL trim from 2.5 s to 1.6 s; root-caused CVE-2024-21490 (High) for a fix released in 5 days.",
      "Owned readiness for OpenLogic's Bootstrap LTS offering (pipelines, Nexus registry, docs) through first v3 and v4 releases in 6 weeks.",
      "Added Enterprise Grid support and token rotation to the Gliffy Slack app and moved it to the Confluence v2 API; top contributor among 7 engineers on data-linked smart shapes.",
    ],
  },
  {
    company: "Intelliswift Software",
    role: "Technical Lead",
    period: "Oct 2021 – Jan 2022",
    location: "Pune, India",
    summary:
      "Technical lead on Google Apigee Edge Private Cloud (OPDK), working across the Classic Edge UI (Play Framework, AngularJS) and the new Edge UI (Golang, Angular 10).",
    highlights: [
      "Handled P1 issues, bug fixes and security fixes across both UIs while leading 3 developers and owning releases, production issues and SLO escalations.",
      "Led the migration plan from the Classic Edge UI to the new Edge UI.",
    ],
  },
  {
    company: "Intelliswift Software",
    role: "Senior Software Engineer",
    period: "Jan 2021 – Sep 2021",
    location: "Pune, India",
    summary:
      "Built features, fixes and backward-compatibility tests for Google Apigee Edge Private Cloud in AngularJS and Golang.",
    highlights: ["Contributed to the open-source Apigee microgateway."],
  },
  {
    company: "Amla Commerce (MRRSoft)",
    role: "Software Engineer",
    period: "Jul 2019 – Jan 2021",
    location: "Nagpur, India",
    summary:
      "Led the migration of Artifi Labs' vanilla JavaScript product-customization codebase into a React monorepo and led end-to-end delivery.",
    highlights: [
      "Built framework-agnostic React, Redux and FabricJS web components that embed into multiple e-commerce platforms.",
      "Shipped components from a Lerna monorepo into e-commerce storefronts.",
    ],
  },
  {
    company: "Sugal & Damani",
    role: "Software Developer",
    period: "May 2017 – Jun 2019",
    location: "Gurugram, India",
    summary:
      "Led Payworld's migration from CakePHP to Laravel and AngularJS to Angular; built 3 Angular apps from scratch.",
    highlights: [
      "Built an accounting CRM, a server-monitoring app and an agent back-office application.",
    ],
  },
  {
    company: "Ravi Solutions",
    role: ".NET Software Developer",
    period: "Jul 2015 – May 2017",
    location: "Durg, India",
    summary:
      "Built web and desktop business applications in C#, ASP.NET and jQuery for government and retail clients.",
    highlights: ["Trained new developers."],
  },
];
