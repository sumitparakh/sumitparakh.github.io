import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { buildHash, type Route } from "./hash-router";

export const SITE_URL = "https://sumit.abcl.ai";
export const SITE_NAME = profile.name;
export const SITE_TITLE = `${profile.name} | ${profile.role}`;
export const SITE_DESCRIPTION = `${profile.name} is a ${profile.role} at ${profile.company} in ${profile.location}. Platform migrations and AI-native developer tooling across six business domains: security remediation and open source, diagramming, testing automation, compliance, API management, and e-commerce.`;

export interface NavItem {
  label: string;
  href: string;
  route: "home" | "work" | "openSource" | "talks" | "about";
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: buildHash("/"), route: "home" },
  { label: "Work", href: buildHash("/work"), route: "work" },
  { label: "Open source", href: buildHash("/open-source"), route: "openSource" },
  { label: "Talks", href: buildHash("/talks"), route: "talks" },
  { label: "About", href: buildHash("/about"), route: "about" },
];

export function getRouteTitle(route: Route): string {
  if (route.name === "home") return SITE_TITLE;

  if (route.name === "work") return `Work | ${profile.name}`;

  if (route.name === "caseStudy") {
    const project = projects.find((item) => item.slug === route.slug);
    return project
      ? `${project.title} | ${profile.name}`
      : `Case study not found | ${profile.name}`;
  }

  if (route.name === "about") return `About | ${profile.name}`;

  if (route.name === "openSource") return `Open source | ${profile.name}`;

  if (route.name === "talks") return `Talks | ${profile.name}`;

  return `Signal lost | ${profile.name}`;
}

export function getNavRouteName(routeName: Route["name"]): NavItem["route"] | null {
  if (routeName === "home") return "home";
  if (routeName === "work" || routeName === "caseStudy") return "work";
  if (routeName === "openSource") return "openSource";
  if (routeName === "talks") return "talks";
  if (routeName === "about") return "about";
  return null;
}
