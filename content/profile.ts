import type { Profile } from "./types";

/*
  Seeded from public profile data checked on 2026-12-27.
  Confirm the current title, company, and dates before publishing.
  Email and resumeUrl stay null until you provide them.
*/

export const profile: Profile = {
  name: "Sumit Parakh",
  handle: "sumitparakh",
  role: "Principal Software Engineer",
  company: "Perforce Software",
  location: "Pune, India",
  shortBio:
    "I build full-stack platforms and spend my time exploring how AI agents change the way we build software.",
  longBio: [
    "I am a Principal Software Engineer at Perforce Software, where I build and scale full-stack platforms with Angular, React, Node.js, Java, and Python.",
    "Outside of product work I explore AI agents, the Model Context Protocol, developer tooling, and interface design. I care about tools that make engineering work clearer, faster, and easier to hand off.",
    "I have been on GitHub since 2013 and still describe myself the same way: a programmer, a music lover, an open source fan, and someone who never stops learning.",
  ],
  email: null,
  resumeUrl: null,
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
    { label: "Experience", value: "12+ yrs", note: "building software" },
    { label: "Public repos", value: "44", note: "on GitHub" },
    { label: "Open source", value: "2013", note: "on GitHub since" },
    { label: "Forks", value: "10", note: "on nx-python" },
  ],
  statsUpdated: "2026-12-27",
  interests: [
    {
      title: "AI agents and MCP",
      description:
        "Designing agent skills and serverless Model Context Protocol servers that hold up outside the demo.",
    },
    {
      title: "Developer tooling",
      description:
        "Nx, build tooling, and small tools that remove repeated work from a team.",
    },
    {
      title: "Interface quality",
      description:
        "Platform-aware UX reviews, accessibility, and evidence-based redesigns.",
    },
  ],
};
