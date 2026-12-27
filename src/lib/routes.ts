import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { buildHash, type Route } from "./hash-router";

export const SITE_URL = "https://sumitparakh.github.io";
export const SITE_NAME = profile.name;
export const SITE_TITLE = `${profile.name} | ${profile.role}`;
export const SITE_DESCRIPTION = `${profile.name} is a ${profile.role} at ${profile.company} in ${profile.location}. Full-stack platforms, AI agents, MCP, and developer tooling.`;

export interface NavItem {
  label: string;
  href: string;
  route: "home" | "work" | "about";
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: buildHash("/"), route: "home" },
  { label: "Work", href: buildHash("/work"), route: "work" },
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

  return `Signal lost | ${profile.name}`;
}

export function getNavRouteName(routeName: Route["name"]): NavItem["route"] | null {
  if (routeName === "home") return "home";
  if (routeName === "work" || routeName === "caseStudy") return "work";
  if (routeName === "about") return "about";
  return null;
}
