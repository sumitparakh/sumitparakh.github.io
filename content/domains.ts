import type { Domain } from "./types";

export const domains: Domain[] = [
  {
    slug: "compliance",
    code: "01",
    name: "Compliance",
    company: "Perforce",
    products: "Delphix Continuous Compliance · DCT",
    period: "2026 – Present",
    summary:
      "Build data masking and sensitive-data discovery at Delphix: measure classifier accuracy without customer data, fix discovery defects and design a unified data-profiling service.",
    outcomes: ["Accuracy benchmark", "Profiling architecture"],
    projectSlugs: ["sensitive-data-discovery"],
  },
  {
    slug: "security-open-source",
    code: "02",
    name: "Security remediation & open source",
    company: "Perforce",
    products: "OpenLogic LTS · Gliffy · Delphix",
    period: "2022 – 2026",
    summary:
      "Fixed and backported public AngularJS CVEs, launched a 1.5.x LTS line, rolled out SCA/SAST, built an internal security-findings platform and an agentic CVE remediation pipeline.",
    outcomes: ["4 CVEs fixed", "1.5.x LTS line"],
    projectSlugs: [
      "openlogic-angularjs-lts",
      "agentic-cve-remediation",
      "security-findings-platform",
    ],
  },
  {
    slug: "diagramming",
    code: "03",
    name: "Diagramming",
    company: "Perforce",
    products: "Gliffy for Confluence · Gliffy Online",
    period: "2023 – 2026",
    summary:
      "Designed and led Gliffy's Forge-native app from feasibility to Marketplace launch, and drove the Connect-to-Forge Remote migration.",
    outcomes: ["MVP in 3 months", "Marketplace launch"],
    projectSlugs: ["gliffy-forge-native"],
  },
  {
    slug: "testing-automation",
    code: "04",
    name: "Testing automation",
    company: "Perforce",
    products: "Perfecto · Scriptless Mobile",
    period: "2022 – 2024",
    summary:
      "Delivered Perfecto reporting and device-lab features, and built the Scriptless Mobile web IDE to replace a Flash-based editor.",
    outcomes: ["Web IDE shipped", "Reporting + device lab"],
    projectSlugs: ["scriptless-mobile-ide"],
  },
  {
    slug: "api-management",
    code: "05",
    name: "API management",
    company: "Google (via Intelliswift)",
    products: "Apigee Edge OPDK",
    period: "2021 – 2022",
    summary:
      "Technical lead across the Classic and new Apigee Edge UIs: P1 issues, bug and security fixes, and the migration plan from Play Framework/AngularJS to Golang/Angular 10.",
    outcomes: ["Classic → new UI", "P1 + security fixes"],
    projectSlugs: ["apigee-edge-opdk"],
  },
  {
    slug: "e-commerce",
    code: "06",
    name: "E-commerce",
    company: "Amla Commerce · Sugal & Damani",
    products: "Artifi Labs · Payworld",
    period: "2017 – 2021",
    summary:
      "Led Artifi's vanilla JS customization codebase into a React monorepo, and Payworld's migration from CakePHP/AngularJS to Laravel/Angular.",
    outcomes: ["React monorepo", "Laravel + Angular"],
    projectSlugs: ["artifi-labs", "payworld"],
  },
];
