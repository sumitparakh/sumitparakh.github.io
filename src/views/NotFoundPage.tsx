"use client";

import { ArrowRight, House, Search } from "lucide-react";
import { visibleProjects } from "@/lib/content";
import { buildHash } from "@/lib/hash-router";
import { openPalette } from "@/lib/ui-events";

interface NotFoundPageProps {
  path?: string;
  missingCaseStudy?: boolean;
}

export function NotFoundPage({
  path,
  missingCaseStudy = false,
}: NotFoundPageProps) {
  return (
    <div className="view">
      <div className="shell not-found">
        <p className="not-found-code">
          error / route not found{path ? ` / ${path}` : ""}
        </p>
        <h1 className="not-found-title">
          Signal lost<span className="hero-dot">.</span>
        </h1>
        <p className="not-found-text">
          {missingCaseStudy
            ? "That case study is not in the work log. Try one of the projects below or open the work explorer."
            : "That hash route does not match a page on this portfolio. Pick a known route below or search from the command palette."}
        </p>

        <div className="not-found-actions">
          <a className="btn btn-primary" href={buildHash("/")}>
            <House size={16} strokeWidth={1.8} aria-hidden="true" />
            Back home
          </a>
          <a className="btn btn-secondary" href={buildHash("/work")}>
            Work explorer
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={openPalette}
          >
            <Search size={16} strokeWidth={1.8} aria-hidden="true" />
            Open palette
          </button>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="not-found-projects">
            <p className="meta">Known case studies</p>
            <div className="contact-links">
              {visibleProjects.map((project) => (
                <a
                  key={project.slug}
                  className="contact-link"
                  href={buildHash(`/work/${project.slug}`)}
                >
                  {project.slug}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
