import type { Profile } from "./types";

export const profile: Profile = {
  name: "Sumit Parakh",
  handle: "sumitparakh",
  role: "Principal Software Engineer",
  company: "Perforce Software",
  location: "Pune, India",
  shortBio:
    "Principal Software Engineer with 11+ years shipping platform migrations, security work and AI-native developer tooling across six business domains.",
  longBio: [
    "I am a Principal Software Engineer at Perforce Software with 11+ years of experience building frontend products, Atlassian apps and AI-native developer tooling. I get up to speed fast on acquired products and ship what they need next: a web IDE to replace a Flash editor, a Forge-native Atlassian app, new long-term-support lines for end-of-life open-source libraries, and now data masking and sensitive-data discovery at Delphix.",
    "Since 2025 I have led AI-assisted engineering and built AI-native developer tooling with Claude Code, Model Context Protocol (MCP) and agentic CI/CD automation. I designed and led Gliffy's Forge-native app for Confluence Cloud from feasibility study to Atlassian Marketplace launch, and I am one of Gliffy's AI Champions.",
    "Outside of product work I contribute to open source and give talks on AI-assisted engineering and AI-native developer tooling. I care about tools that make engineering work clearer, faster, and easier to hand off.",
  ],
  email: "connectsumitparakh@gmail.com",
  resumeUrl: "/resume.pdf",
  avatar: "/avatar.webp",
  avatarAlt: "Portrait of Sumit Parakh",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/sumitparakh",
      handle: "@sumitparakh",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sumitparakh/",
      handle: "in/sumitparakh",
    },
    {
      label: "X",
      href: "https://x.com/sumitparak",
      handle: "@sumitparak",
    },
  ],
  stats: [
    { label: "Experience", value: "11+ yrs", note: "building software" },
    { label: "Public repos", value: "45", note: "on GitHub" },
    { label: "Open source", value: "2013", note: "on GitHub since" },
    {
      label: "Open source PRs",
      value: "103",
      note: "merged into 20 projects",
    },
  ],
  statsUpdated: "2026-12-30",
  interests: [
    {
      title: "Data masking and sensitive data",
      description:
        "Measuring sensitive-data discovery accuracy without customer data and building agentic CVE remediation at Delphix.",
    },
    {
      title: "AI-assisted engineering",
      description:
        "AI-native developer tooling (Claude Code plugins, skills, sandbox), agentic CI/CD, and the metrics that show whether AI-assisted changes hold up.",
    },
    {
      title: "Platform migrations and security",
      description:
        "Forge-native Atlassian apps, open-source LTS lines, and hardening the path from commit to production.",
    },
  ],
};
