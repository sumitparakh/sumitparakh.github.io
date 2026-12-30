# Sumit Parakh: career portfolio (non-confidential)

A long-form, shareable record of my engineering work, kept alongside my resume. It is the public companion to a private evidence log. Everything here can be shared with recruiters, interviewers and hiring managers: it contains no internal ticket numbers, internal links, private repositories, codenames, customer details, colleague names, financial figures, unreleased roadmaps or details of unfixed vulnerabilities. Internal counts are rounded. Public facts (CVE IDs, open-source release versions, product launch dates and open-source figures) are exact.

Last updated: Dec 2026. Contact: github.com/sumitparakh | linkedin.com/in/[handle]

## Profile

Principal Software Engineer with 11+ years of experience building frontend products, Atlassian apps and AI-native developer tooling. I get up to speed fast on acquired products and ship what they need next: a web IDE to replace a Flash editor, a Forge-native Atlassian app, new long-term-support (LTS) lines for end-of-life open-source libraries, and now data masking and sensitive-data discovery at Delphix. Since 2025 I have led AI-assisted development with Claude Code, Model Context Protocol (MCP) and agentic CI/CD automation.

## Career timeline

| Period | Title | Company | Focus |
|---|---|---|---|
| Apr 2026 – Present | Principal Software Engineer I | Perforce Software, Pune | Delphix Continuous Compliance and Data Control Tower (DCT); Gliffy AI Champion (to Jul 2026); internal security tooling |
| May 2025 – Apr 2026 | Senior Software Engineer III | Perforce Software | Gliffy for Confluence (Cloud and Data Center); OpenLogic AngularJS LTS |
| Apr 2024 – May 2025 | Senior Software Engineer | Perforce Software | Gliffy Forge Native design; Gliffy Online end-of-sale analysis; OpenLogic LTS lines |
| Feb 2022 – Apr 2024 | Full Stack Developer - Perfecto | Perforce Software | Perfecto Reporting, Scriptless Mobile (21Labs), Gliffy, OpenLogic AngularJS |
| Oct 2021 – Jan 2022 | Technical Lead | Intelliswift Software, Pune | Google Apigee Edge Private Cloud |
| Jan 2021 – Sep 2021 | Senior Software Engineer | Intelliswift Software | Apigee Edge Private Cloud |
| Jul 2019 – Jan 2021 | Software Engineer | Amla Commerce (MRRSoft), Nagpur | Artifi product customization |
| May 2017 – Jun 2019 | Software Developer | Sugal & Damani, Gurugram | Payworld |
| Jul 2015 – May 2017 | .NET Software Developer | Ravi Solutions, Durg | Web and desktop business applications |

Promotions at Perforce: Senior Software Engineer (Apr 2024), Senior Software Engineer III (May 2025), Principal Software Engineer I (Apr 2026).

## Highlights

1. **Designed and led Gliffy's Forge-native app for Confluence Cloud**, from feasibility study and architecture to the Atlassian Marketplace launch (Nov 2025).
2. **Wrote the end-of-sale case for Gliffy Online.** I assessed what a full revamp would take (framework upgrades, security debt, blockers and effort) and made the case that end of sale was the better business decision. The product went end-of-sale in Feb 2025.
3. **Gliffy AI Champion:** built a Claude Code plugin marketplace (110+ merged pull requests), a hardened Claude Code sandbox and AI pre-review on every repository; over 60% of tracked pull requests became AI-assisted.
4. **OpenLogic AngularJS LTS:** fixed High- and Medium-severity public CVEs, and launched a new AngularJS 1.5.x LTS line (four releases in about six weeks, leading two engineers).
5. **Agentic CVE remediation at Delphix:** a Claude Code and Jenkins pipeline that finds, fixes, verifies and merges vulnerable dependencies.
6. **Sensitive-data discovery:** a framework that measures classifier accuracy without customer data, plus an architecture proposal for a unified data-profiling service.
7. **Internal security-findings platform:** grew it from a hackathon prototype to production in about seven months.
8. **Scriptless Mobile:** built the web IDE in React, Redux and TypeScript after Perforce acquired 21Labs, replacing a Flash-based editor.

## Perforce footprint (2022 – 2026, rounded)

- 700+ tracked work items delivered across 5 product lines (Perfecto, Scriptless Mobile, OpenLogic, Gliffy, Delphix).
- About 600 pull requests authored and 300+ reviewed across product, tooling and open-source LTS repositories.
- 250+ wiki pages written or substantially edited: architecture and design docs, analyses, runbooks, onboarding guides and root-cause analyses.
- About 3,000 commits across product, platform and tooling repositories.

---

## Delphix: Continuous Compliance and Data Control Tower (Apr 2026 – Present)

**Product:** Delphix Continuous Compliance and Data Control Tower (DCT) discover sensitive data and mask it in non-production environments.
**Stack:** Java (Gradle, JUnit), Python (pytest), Angular and TypeScript, Groovy and Jenkins, protobuf and gRPC, Node.js, Docker, Dev Containers, Playwright, Mend, JFrog Xray, Claude Code and the Claude API.

### Agentic CVE remediation pipeline (Sep – Dec 2026)
- **What and why:** dependency CVEs reported by security scanners were triaged and fixed by hand across several repositories. I automated the cycle.
- **My role:** designed, built and own it.
- **How:** an orchestrator that turns scanner findings into tickets, runs Claude Code to attempt a fix, resolves merge conflicts with a dedicated skill, checks fixes against each Gradle project, and monitors merged changes. I also added routing to the right repository, detection of upstream fix versions, labels for CVEs with no upstream fix, and automatic closure of tickets that no longer match a scan.
- **Outcome:** about a dozen dependency CVEs fixed (for example in Apache MINA, undici and commons-codec), and less duplicate ticket noise from scans. Scan runtime came down by dropping redundant scan legs and running the rest in parallel.
- **Resume bullet:** Built an agentic CVE remediation pipeline on Claude Code and Jenkins that finds, fixes, verifies and merges vulnerable dependencies in a data-masking codebase.
- **Skills:** AI agents, security, CI/CD, Jenkins, Gradle

### Measuring sensitive-data discovery accuracy (Aug – Dec 2026)
- **What and why:** automated sensitive-data discovery needed an accuracy number that could be measured and defended, without using customer data.
- **My role:** owner and lead author of the benchmark and the accuracy work.
- **How:** a benchmark built on generated datasets shaped like real industry data, with evaluation, regression checks and reporting by industry. Fixed accuracy defects in rule-based classifiers, reduced false positives, and prototyped a similarity-search classifier.
- **Outcome:** a repeatable accuracy measurement, plus classifier fixes delivered to the product.
- **Resume bullet:** Designed a benchmarking framework that measures sensitive-data discovery accuracy without customer data, and drove classifier accuracy fixes in a production compliance engine.
- **Skills:** evaluation design, data quality, Python, Java, architecture

### Unified data-profiling architecture (Sep – Nov 2026)
- **What and why:** several profiling implementations had grown up separately. I proposed one architecture to replace them.
- **My role:** author of the architecture proposal, design documents and phased migration plan; built the proof of concept.
- **How:** compared the existing implementations, designed a polyglot connector model, and planned the migration in stages (contract freeze, walking skeleton, characterization tests, shadow runs to prove the outputs match, flag-gated cut-over). Prototyped routing existing jobs through the new service.
- **Resume bullet:** Authored the architecture proposal and phased migration plan for unifying data-profiling services in a compliance platform, with a working proof of concept.
- **Skills:** architecture, design documents, migration planning

### Human-in-the-loop review workflow, proof of concept (Nov – Dec 2026)
- **My role:** built it end to end: API, engine evidence fields and UI.
- **Resume bullet:** Built a proof-of-concept review and approval workflow for discovered sensitive-data rules, spanning a REST API, a processing engine and an Angular UI.
- **Skills:** full stack, product prototyping

### Masking quality gates (Jul – Oct 2026)
- **What and why:** make masking API and UI tests mandatory before merge, and make the merge-queue checks reliable.
- **My role:** owned the initiative and built most of it.
- **How:** API and UI test suites became required merge-queue checks; a rerun that passes now reports success; per-job exclusions; Playwright UI automation with golden images; clearer CI notifications.
- **Resume bullet:** Made API and UI test suites mandatory merge-queue gates for a multi-repository product, adding Playwright UI automation and rerun-aware reporting.
- **Skills:** CI/CD, test automation, engineering quality

### Developer environment (Jun – Sep 2026)
- **Resume bullet:** Built and documented a Dev Containers developer environment with multi-repository and product-specific features, cutting onboarding friction for masking engineers.
- **Skills:** developer productivity, Docker

### File-based masking connectors (Apr – Jul 2026)
- **Resume bullet:** Delivered file-connector features for a data-masking product (a fetch-file-names API for mainframe datasets, mainframe rule-set support, data-format metadata, and validation surfaced in the Angular UI), and validated FTP/SFTP masking and tokenization end to end.
- **Skills:** REST APIs, Java, Angular

### Incident root-cause analysis (Nov 2026)
- **Resume bullet:** Reproduced a production data-masking job failure, traced it to a Java Virtual Machine (JVM) crash and wrote the root-cause analysis used to resolve the escalation.
- **Skills:** debugging, incident response

### Ramp-up and knowledge sharing (Aug – Oct 2026)
- Got up to speed on the discovery and masking engine in weeks, and wrote a walkthrough library for the team: architecture overview, discovery job lifecycle, adding a classifier end to end, gRPC request flow and appliance build.

### Shared Claude Code plugins (Jul – Dec 2026)
- **Resume bullet:** Published shared Claude Code plugins for an engineering organization, including a cost-optimization audit skill and CVE-remediation skills.

---

## Gliffy for Confluence: Cloud and Forge (2023 – 2026)

**Product:** Gliffy is a diagramming app for Confluence and Jira, sold for Data Center and Cloud. On Atlassian's Forge platform it ships in two forms: Forge Native, which keeps all diagram data inside the customer's Atlassian site, and Forge Remote.
**Stack:** Atlassian Forge and Connect, Ember.js, TypeScript and JavaScript, Node.js, Confluence Cloud APIs, GitHub Actions, Helm and Kubernetes, Mend, Playwright and Jest.

### Forge Native: feasibility to Atlassian Marketplace launch (Aug 2024 – Nov 2025)
- **What and why:** Atlassian is moving new platform capabilities to Forge, and customers with strict data-residency needs want apps that run on Atlassian. Gliffy needed a Forge-native editor and viewer.
- **My role:** designed and led the technical work, and was also a hands-on contributor.
- **How:** I evaluated Forge Native against Forge Remote and documented platform capabilities and limits (2024), then wrote the architecture, technical design and observability documents (2025). I broke the MVP into most of its 60+ tasks for a core team of three engineers and owned the security and Marketplace work: XSS verification, the Forge security questionnaire, alert rules and listing requirements. I also prepared the architecture-review package.
- **Outcome:** MVP built in about three months (Mar – May 2025). After stabilizing 90+ issues, the app launched on the Atlassian Marketplace in Nov 2025.
- **Resume bullet:** Designed and led Gliffy's Forge-native app for Confluence Cloud from feasibility study through architecture to its Atlassian Marketplace launch (Nov 2025), with a core team of 3 engineers.
- **Skills:** architecture, Atlassian Forge, technical leadership, security reviews, product launch

### Connect-to-Forge feasibility (Jul 2024 – Feb 2025)
- **Resume bullet:** Led the feasibility study and estimates for moving a long-running Atlassian Connect app to Forge, comparing Forge Native and Forge Remote; the result was a dual-path plan.
- **Skills:** technical analysis, estimation, migration planning

### Forge Remote migration (Dec 2024 – 2026)
- **My role:** drove the deployment mechanism and security requirements, and contributed editor and viewer work.
- **How:** separate Forge environments for staging and pre-production, GitHub Actions automation to install and deploy, upgrades to Ember.js 5 and 6, rendering changes in the editor and viewer, and a product overview for the move from Connect to Forge Remote (release 8.0.0 onward).
- **Resume bullet:** Drove Gliffy's move from Atlassian Connect to Forge Remote: deployment mechanism, multi-environment automation, security requirements and Ember.js upgrades.
- **Skills:** platform migration, DevOps, Ember.js

### Government Cloud eligibility (Mar – Apr 2025)
- **Resume bullet:** Investigated Atlassian Government Cloud (FedRAMP) eligibility for a Forge-based app and documented the platform prerequisites.

### Slack integration (Jul 2023 – Aug 2024)
- **Resume bullet:** Built features for the Gliffy Slack app service (Enterprise Grid support, token rotation, the move to the Confluence v2 API) and deployed it with Helm on Kubernetes.
- **Skills:** integrations, Node.js, Helm, Kubernetes

### Data-linked smart shapes (Nov 2023 – Apr 2024)
- **Resume bullet:** Top contributor among 7 engineers on data-linked smart shapes, a feature that binds table data to diagram shapes.
- **Skills:** frontend, Ember.js, feature delivery

### Dependency security and DevSecOps (2023 – 2026)
- **How:** rolled out Mend software composition analysis (SCA) and static application security testing (SAST) across the Gliffy repositories, automated Mend-to-Jira ticketing for four products, and fixed a dozen Critical and High dependency CVEs. Examples: CVE-2023-28154 (webpack), CVE-2024-29415 (ip), CVE-2023-37903 and CVE-2023-37466 (vm2), CVE-2024-4068 (braces) and CVE-2024-39338 (axios, in four services).
- **Resume bullet:** Rolled out SCA and SAST across a product line's repositories and fixed a dozen Critical and High dependency CVEs, automating vulnerability ticketing for four products.
- **Skills:** application security, DevSecOps

### Test coverage and release automation (2024)
- **Resume bullet:** Added coverage reporting on every pull request and automated semantic releases across Ember.js and Node.js repositories.

### Onboarding and code ownership (2023 – 2026)
- Ran onboarding sessions and code walkthroughs for new engineers (diagram engine, UI component library, Gliffy Online) and documented repository ownership across the product line.

---

## Gliffy Data Center apps and Gliffy Online (2023 – 2026)

**Products:** Gliffy for Confluence Data Center, Gliffy for Jira Data Center, and Gliffy Online, a standalone web diagramming app.
**Stack:** Java (Atlassian plugin SDK, OSGi), Play Framework and Scala, Ember.js, TypeScript, GitHub Actions, Mend.

### Gliffy Online end-of-sale analysis (Nov 2024 – Feb 2025)
- **What and why:** before deciding Gliffy Online's future, product leadership needed to know what it would take to keep it current and secure.
- **My role:** owner and author of the technical analysis.
- **How:** I mapped the challenges and blockers of a revamp (an outdated web framework, a frontend that needed a major upgrade, a security-fix backlog, an aging integration, local-environment problems) and costed two options: a bare-minimum upgrade and a recommended full upgrade. I then made the case that ending sales was justified over the revamp effort.
- **Outcome:** leadership said the analysis made the costs, pros and cons easy to articulate. New sign-ups were closed while existing accounts kept working, and the product went end-of-sale in Feb 2025 with security fixes in the final release.
- **Resume bullet:** Wrote the technical case for ending sales of a legacy web product, costing two revamp options across framework upgrades, security debt and blockers; the end-of-sale release shipped on schedule in Feb 2025.
- **Skills:** technical analysis, cost and effort estimation, decision support

### Gliffy Online security hardening (Jul 2024 – Jan 2025)
- **Resume bullet:** Fixed CSRF, session-invalidation and CORS weaknesses in a production web application and about a dozen regressions after a hotfix release, within a week.
- **Skills:** web security, release support

### Confluence Data Center plugin releases and compatibility (2023 – 2026)
- **How:** owned the 10.1.6 release (Data Center upgrade and security fixes). Fixed migration regressions on Confluence 9 (four issues in 9 days) and investigated a classloader conflict with the host application. Estimated and helped deliver Confluence 9.2 and 10 compatibility, and automated plugin installs on six test servers through the Marketplace REST API.
- **Resume bullet:** Owned releases and Confluence 9, 9.2 and 10 compatibility for a Confluence Data Center plugin, and automated test-server deployment through the Marketplace REST API.
- **Skills:** Java, Atlassian Data Center, release management, automation

### Release ownership (2023 – 2025)
- Owned several release builds across the Gliffy products, including a Gliffy Online security hotfix.

### Gliffy Data Center onboarding (Apr 2023)
- Wrote the team's onboarding notes on the Confluence Data Center plugin: architecture, backend code, release and QA process, and the move from Travis CI to GitHub Actions.

---

## Gliffy AI engineering (2025 – 2026)

**Program:** made Claude Code the default development tool for a multi-repository product line, with shared plugins, guardrails, evaluations, cost awareness and automated CVE remediation.
**Stack:** Claude Code (plugins, skills, subagents, hooks, MCP), Claude API, TypeScript, Python, Bash, GitHub Actions, Docker, iptables and ipset, OpenTelemetry.

### AI Champion and AI maturity program (Mar – Aug 2026)
- **My role:** one of two AI Champions. I wrote the AI maturity assessment and the strategy for measuring it.
- **How:** rated the engineering organization on 10 dimensions (test coverage, architecture docs, CI/CD, Claude configuration, pre-review loop, developer environment and others), built a dashboard that tracks AI-assisted pull requests, cycle time, rework and reverts, and set coverage gates and CLAUDE.md baselines.
- **Outcome (rounded):** over 60% of merged pull requests were AI-assisted, every contributor used AI tools, and AI-assisted pull requests were reverted no more often than human-written ones. About three-quarters of repositories had Claude Code configuration.
- **Resume bullet:** As AI Champion, led an engineering team's move to AI-assisted development: maturity assessment, metrics dashboard, AI pre-review on every repository, and more than 60% of pull requests AI-assisted.
- **Skills:** AI enablement, metrics, change management

### Claude Code plugin marketplace (Mar – Jul 2026)
- **My role:** author and maintainer (110+ merged pull requests).
- **What it includes:** a code-review agent; security hooks that block dangerous shell commands, protect sensitive files and detect prompt injection; brainstorming and planning skills; a configuration-sync plugin with a deny-rule baseline; a skill-evaluation framework (lint, trigger suites for 20+ skills, a CI gate and a weekly dashboard); a spec-driven AI development workflow; vulnerability triage plugins; and a pre-PR review gate.
- **Resume bullet:** Built and maintained a Claude Code plugin marketplace (110+ merged pull requests) with shared agents, security hooks, skills and a skill-evaluation framework with CI gating.
- **Skills:** developer tooling, AI agents, evaluation, TypeScript, Python

### Hardened Claude Code sandbox (Apr – May 2026)
- **Resume bullet:** Designed a hardened Claude Code container for engineers, with a mandatory allowlist-only egress firewall, governance hooks and OpenTelemetry usage telemetry.
- **Skills:** security engineering, containers, observability

### Claude-driven CVE remediation (Apr 2026 onward)
- **Resume bullet:** Automated dependency-CVE fixes with Claude Code in GitHub Actions (one pull request per repository, with validation that only manifest and lock files change), and analyzed agent cost drivers to cut the cost of each run.
- **Skills:** AI automation, GitHub Actions, security

### AI enablement and training (2025 – 2026)
- Ran a weekly AI sync and five Claude Code knowledge-sharing sessions (setup, CLAUDE.md and hooks, the sandbox, skills and agents, an AI development workflow). Wrote setup guides, a prompt library and cost-optimization guides.
- Led early GitHub Copilot adoption and documented its features and limits.

---

## OpenLogic: open-source long-term support (Jun 2022 – Sep 2025)

**Product:** OpenLogic by Perforce provides long-term support (LTS) for end-of-life open-source packages, including AngularJS, Bootstrap and angular-translate.
**Role:** shared resource alongside my main team; later owned the Bootstrap LTS launch and the new AngularJS 1.5.x line.
**Stack:** AngularJS 1.5, 1.6 and 1.8; Bootstrap; Karma and Protractor; Node.js and npm; Mend; SonarQube; NVD and Snyk feeds.

### Public CVE record (AngularJS)

Severity is the first score published for each CVE (NVD or the reporting authority), since some were re-scored later.

| CVE | First-reported severity | My role |
|---|---|---|
| CVE-2023-26116 | High (7.5) | Fixed (angular.copy ReDoS), with tests; shipped in 1.8.6 and 1.6.13 |
| CVE-2023-26117 | High (7.5) | Fixed (ReDoS in URL trailing-slash handling); the fix ran about 35% faster on a 1-million-character input |
| CVE-2024-21490 | High (7.5) | Found the root cause (ReDoS in ng-srcset sanitization); the team released 1.8.7 and 1.6.14 within 5 days |
| CVE-2019-10768 | High (7.5) | Verified the fix on 1.8.x and 1.6.x; planned the 1.5.x backport |
| CVE-2023-26118 | High (7.5) | Planned the 1.5.x backport |
| CVE-2025-0716 | Medium (4.8) | Fixed on 1.8.x and 1.6.x with new tests; released 1.8.9 and 1.6.16 within 17 days |
| CVE-2025-2336 | Medium (4.8) | Fixed (angular-sanitize) |
| CVE-2024-8372, CVE-2024-8373 | Medium (4.8) | Reported and tracked; planned the 1.5.x backports |
| CVE-2025-4690 | Medium (4.3) | Reported for three LTS branches; reviewed the fixes |
| CVE-2020-7676, CVE-2022-25869 | Medium (5.4, 6.1) | Planned the 1.5.x backports |

Totals: 12 public AngularJS CVEs (5 High, 7 Medium at first scoring). I fixed 4 myself and found the root cause of a fifth.

### AngularJS 1.5.x LTS line (Apr – May 2025)
- **Resume bullet:** Launched a new AngularJS 1.5.x LTS line: planned 17 security backports, led 2 engineers, reviewed their fixes, adapted the build pipeline and shipped releases 1.5.12 to 1.5.15 in about 6 weeks.
- **Skills:** technical leadership, release management, security patching

### Bootstrap LTS launch (Jan – Mar 2024)
- **Resume bullet:** Owned readiness for OpenLogic's Bootstrap LTS offering (repository, build, test and release pipelines, package registry, scanning and documentation) through the first v3 and v4 releases in 6 weeks.

### Security tooling and standards (2023 – 2025)
- Rolled out SCA and SAST scanning on the AngularJS, Bootstrap and angular-translate repositories.
- Started a CVE documentation standard, with a history of each version's vulnerabilities and acceptance criteria for every CVE fix.
- Ran static analysis on AngularJS and triaged regular-expression denial of service (ReDoS) and code-injection hotspots.
- Assessed the scope of an angular-translate CVE (CVE-2024-33665) and evaluated third-party AngularJS libraries for LTS coverage.
- Wrote the migration plan to move the LTS browser-test suites to Perfecto.
- Wrote install documentation for private registries, and supported enterprise customers installing the LTS packages.

Footprint: about 50 pull requests authored and 60+ reviewed across the OpenLogic repositories.

---

## Perfecto and Scriptless Mobile (Feb 2022 – Mar 2023)

**Products:** Perfecto is a cloud platform for testing mobile and web apps on real and virtual devices. Scriptless Mobile, a low-code mobile test automation product, came to Perfecto with the 21Labs acquisition.
**Stack:** React, Redux, TypeScript, Cypress, feature flags.

### Scriptless Mobile web IDE (Oct 2022 – Jan 2023)
- **What and why:** the product needed a browser-based IDE to replace its Flash-based editor.
- **My role:** member of the core team after the acquisition. Designed and built web IDE components and co-wrote their technical designs.
- **How:** a tree view with live status, script execution over WebSockets (with a mock endpoint for integration tests), Object Spy navigation, a text-analysis widget, a secure-text widget and log analysis, all as TypeScript functional components with Redux state and feature flags.
- **Resume bullet:** Designed and built the Scriptless Mobile web IDE in React, Redux and TypeScript after Perforce acquired 21Labs, replacing a Flash-based editor.
- **Skills:** frontend architecture, React, TypeScript

### Perfecto Reporting and device lab (Mar – Dec 2022)
- **Resume bullet:** Delivered report filters and grouping, comparison reports, device-availability controls, a lab-administrator role and secure video downloads in a cloud mobile-testing platform, each released behind a feature flag.

### Security headers (2022)
- **Resume bullet:** Implemented security headers and a Content Security Policy (CSP) to close findings from enterprise customers' penetration tests.

### Frontend quality (Dec 2022 – Mar 2023)
- Stabilized Cypress end-to-end suites and introduced a frontend pull-request checklist.

---

## Perforce-wide initiatives

### Internal security-findings platform (May – Dec 2026)
- **What and why:** product security teams need one place to see findings from many security tools, with risk context and access control.
- **My role:** co-led the platform and was its main builder. It started as my team's hackathon entry.
- **How:** collectors ingest findings from multiple security tools into one normalized schema, with enrichment, an ingestion audit trail, role-based access control, single sign-on, an AI assistant over the findings, and CI quality gates (lint, tests, dependency and code scanning). Built with Python (FastAPI), React and TypeScript, PostgreSQL, Google Cloud Run and GitHub Actions.
- **Outcome:** about seven months from hackathon prototype to production; 100+ pull requests.
- **Resume bullet:** Co-led and built an internal security-findings platform, from hackathon prototype to production, that normalizes findings from multiple security tools, with role-based access control, an audit trail and an AI assistant.
- **Skills:** full stack, security engineering, cloud, product ownership

### AI agent orchestration requirements (Jul 2026)
- Represented two product lines in requirements interviews for a company-wide AI agent orchestration platform: on-demand skill loading, per-phase model routing, human approval gates and audit logging.

### Claude Code cost guides (Jul – Aug 2026)
- Wrote company guides on cutting Claude Code token use and cost, including an evaluation of an external context-optimization tool.

### Hackathons
- 2025: used AI coding assistants to deliver an end-to-end Forge migration flow during a company hackathon.
- 2026: led the team whose hackathon prototype became the internal security-findings platform.

### Talks and community
- Global Tech Summit 2025 (internal): presented on applying GitHub Copilot to a product migration.
- Perforce Tech Buzz (internal show, 2025): guest on how the Gliffy team used AI to speed up its Forge migration.
- Organized the Perforce Pune Tech Talk series (2024).
- Gave five Claude Code knowledge-sharing sessions and a Perfecto AI testing walkthrough (2026).
- Gave a talk on serverless MCP servers, with public demo code: github.com/sumitparakh/serverless-mcp-demo (2026).
- Interviewed candidates on several hiring panels (2026).

### Recognition
- Promoted three times at Perforce (2024, 2025, 2026).
- Named Gliffy AI Champion (2026).
- Peer and manager recognition, including thanks from a manager for taking over a colleague's product area at short notice and running it as my own (2025).

---

## Open source (github.com/sumitparakh)

103 merged pull requests to 20 upstream projects (2018 – 2026).

| Project | Role | Years | Contribution |
|---|---|---|---|
| Angular Klingon (angular-klingon/klingon) | Core team member, top contributor | 2018 – 2020 | 65 commits, 24 merged PRs; UI companion for the Angular CLI (187 stars) |
| @types/react-image-magnify (DefinitelyTyped) | Author | 2019 | TypeScript definitions; about 1.06 million npm downloads in the past year |
| xLayers (xlayers/xlayers) | Contributor | 2019 – 2021 | 12 merged PRs, including the Svelte code generator; design-to-code tool (819 stars) |
| nx-python (sumitparakh/nx-python) | Creator | 2020 – 2023 | Nx plugin for Python projects (10 forks) |
| Azure-Samples/contoso-real-estate | Contributor | 2023 | 4 merged PRs: Angular 16 upgrade, signals migration, routed inputs |
| angular/angular-cli | Contributor | 2023 | Schematics fix (merged) |
| nrwl/nx | Contributor | 2021 | 2 merged PRs (Cypress 8 support, directory alias fix) |
| Scully, NgRx, Operation Code, Play Framework, chokidar, http-server, boa, others | Contributor | 2018 – 2026 | Merged fixes and documentation |

Recent personal projects: a serverless MCP server demo (2026), a UX-critique agent skill (2026) and a portfolio site built with Next.js (2026).

---

## Earlier career

- **Technical Lead, Intelliswift Software (Oct 2021 – Jan 2022):** promoted to lead 3 developers on Google's Apigee Edge Private Cloud (releases, production issues, SLO escalations) in AngularJS, Angular, Golang and Play Framework.
- **Senior Software Engineer, Intelliswift Software (Jan – Sep 2021):** features, fixes and backward-compatibility tests for Apigee Edge Private Cloud; contributed to the open-source Apigee microgateway.
- **Software Engineer, Amla Commerce (Jul 2019 – Jan 2021):** framework-agnostic React, Redux and FabricJS web components for the Artifi product-customization platform, shipped from a Lerna monorepo into e-commerce storefronts.
- **Software Developer, Sugal & Damani (May 2017 – Jun 2019):** led the Payworld migration from CakePHP to Laravel and AngularJS, and built three Angular business applications from scratch (accounting CRM, server monitoring, agent back office).
- **.NET Software Developer, Ravi Solutions (Jul 2015 – May 2017):** web and desktop applications in C#, ASP.NET and jQuery for government and retail clients; trained new developers.

## Education

- Postgraduate Diploma in Computer Applications (PGDCA), Indira Gandhi National Open University, 2011 – 2012
- B.Sc. Computer Science, Pt. Ravishankar Shukla University, 2008 – 2011

## Skills

- **Languages:** TypeScript, JavaScript, Java, Python, Groovy, Golang, Scala (working knowledge), SQL, HTML, CSS, SCSS, Bash, C#
- **Frontend:** Angular, AngularJS, React, Redux, Ember.js, RxJS, Next.js, FabricJS
- **Platforms:** Atlassian Forge and Connect, Confluence and Jira (Cloud and Data Center), Node.js, Play Framework, Laravel
- **AI tooling:** Claude Code (plugins, skills, subagents, hooks), Model Context Protocol (MCP), Claude API, GitHub Copilot, LLM evaluation, spec-driven development
- **DevOps and security:** GitHub Actions, Jenkins, Docker, Dev Containers, Helm, Kubernetes, Google Cloud Run, Amazon Web Services (AWS), Mend (SCA and SAST), SonarQube, JFrog Xray, Nexus, OpenTelemetry
- **Testing:** Playwright, Cypress, Jest, Karma, Protractor, pytest, JUnit
- **Practices:** system design, architecture reviews, technical analysis and estimation, code review, CVE triage and patching, release management, root-cause analysis, mentoring and onboarding, technical interviewing
