import type { CSSProperties } from "react";
import type { TechKey } from "@content/types";

export const TECH_LABELS: Record<TechKey, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  angular: "Angular",
  react: "React",
  nodejs: "Node.js",
  nx: "Nx",
  python: "Python",
  cypress: "Cypress",
  svelte: "Svelte",
  electron: "Electron",
  rust: "Rust",
  go: "Go",
  serverless: "Serverless",
  markdown: "Markdown",
  jest: "Jest",
  modelcontextprotocol: "Model Context Protocol",
};

export function TechIcon({ name }: { name: TechKey }) {
  const label = TECH_LABELS[name];

  return (
    <span
      className="tech-icon"
      role="img"
      aria-label={label}
      title={label}
      data-tech={name}
      style={{ "--tech-icon": `url(/tech-icons/${name}.svg)` } as CSSProperties}
    />
  );
}
