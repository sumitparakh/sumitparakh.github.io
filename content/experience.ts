import type { ExperienceEntry } from "./types";

/*
  Draft entry seeded from public profile data. Confirm dates and details, then set draft: false.
  Draft entries appear only in development with a Draft marker.
*/

export const experience: ExperienceEntry[] = [
  {
    company: "Perforce Software",
    role: "Principal Software Engineer",
    period: "Add start date to present",
    location: "Pune, India",
    summary:
      "Build and scale full-stack platforms with Angular, React, Node.js, Java, and Python. Add team scope and platform names here.",
    highlights: [
      "Add one or two outcomes with concrete scope or metrics.",
    ],
    current: true,
    draft: true,
  },
];
