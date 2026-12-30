"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import type { Project } from "@content/types";
import { showDrafts, getProjectNeighbors, visibleProjects } from "@/lib/content";
import { buildHash } from "@/lib/hash-router";

interface CaseStudyPageProps {
  project: Project;
  query: Record<string, string>;
}

function statusLabel(status: Project["status"]): string {
  if (status === "shipped") return "Shipped";
  if (status === "active") return "Active";
  if (status === "maintained") return "Maintained";
  if (status === "archived") return "Archived";
  return "Experimental";
}

export function CaseStudyPage({ project, query }: CaseStudyPageProps) {
  const study = project.caseStudy;
  const { previous, next } = getProjectNeighbors(project.slug);

  const sectionDefs = useMemo(() => {
    const defs: { id: string; label: string }[] = [];
    if (study?.context?.length) defs.push({ id: "context", label: "Context" });
    if (study?.approach?.length) defs.push({ id: "approach", label: "Approach" });
    if (study?.decisions?.length) {
      defs.push({ id: "decisions", label: "Decisions" });
    }
    if (study?.outcome?.length) defs.push({ id: "outcome", label: "Outcome" });
    return defs;
  }, [study]);

  const allSections = useMemo(
    () => [
      { id: "overview", label: "Overview" },
      ...sectionDefs,
    ],
    [sectionDefs],
  );

  const [activeSection, setActiveSection] = useState(() => {
    const requested = query.section;
    return requested && allSections.some((section) => section.id === requested)
      ? requested
      : "overview";
  });

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = allSections
      .map((section) => document.getElementById(`section-${section.id}`))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) {
          const id = visible[0].target.id.replace(/^section-/, "");
          setActiveSection(id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, [allSections]);

  return (
    <div className="view">
      <div className="shell case-layout">
        <aside className="case-rail" aria-label="Case study details">
          <div className="rail-sticky">
            <a className="rail-back" href={buildHash("/work")}>
              <ChevronLeft size={14} strokeWidth={1.8} aria-hidden="true" />
              All work
            </a>

            <nav
              className="rail-section-nav"
              aria-label="Case study sections"
            >
              {allSections.map((section) => (
                <a
                  key={section.id}
                  className="rail-section-link"
                  href={buildHash(`/work/${project.slug}`, {
                    section: section.id,
                  })}
                  data-active={activeSection === section.id ? "true" : undefined}
                  aria-current={
                    activeSection === section.id ? "location" : undefined
                  }
                  onClick={() => setActiveSection(section.id)}
                >
                  {section.label}
                </a>
              ))}
            </nav>

            <div className="rail-block">
              <p className="rail-label">Role</p>
              <div className="rail-meta">
                <p className="rail-value">{project.role}</p>
                <p className="rail-value">
                  {project.year}
                  <br />
                  <span className="muted">{statusLabel(project.status)}</span>
                </p>
              </div>
            </div>

            <div className="rail-block">
              <p className="rail-label">Stack</p>
              <div className="preview-tags">
                {project.stack.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {project.links.length > 0 ? (
              <div className="rail-block">
                <p className="rail-label">Links</p>
                <div className="rail-links">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="text-link"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ExternalLink size={13} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </aside>

        <article className="case-content">
          <header id="section-overview" className="case-head">
            <h1 className="case-title">{project.title}</h1>
            <p className="meta case-meta">
              {project.year} / {project.role} / {project.tags.join(" / ")}
              {showDrafts && project.draft ? (
                <>
                  {" "}
                  <span className="draft-chip">Draft</span>
                </>
              ) : null}
            </p>
            <p className="case-lede">{project.summary}</p>

            {project.outcome ? (
              <div className="case-outcome">
                <p className="case-outcome-label">Outcome</p>
                <p className="case-outcome-text">{project.outcome}</p>
              </div>
            ) : null}
          </header>

          <div className="case-sections">
            {study?.context?.length ? (
              <section
                id="section-context"
                className="case-section"
                aria-labelledby="section-context-title"
              >
                <h2
                  id="section-context-title"
                  className="case-section-title"
                >
                  Context
                </h2>
                {study.context.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ) : null}

            {study?.approach?.length ? (
              <section
                id="section-approach"
                className="case-section"
                aria-labelledby="section-approach-title"
              >
                <h2
                  id="section-approach-title"
                  className="case-section-title"
                >
                  Approach
                </h2>
                {study.approach.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ) : null}

            {study?.decisions?.length ? (
              <section
                id="section-decisions"
                className="case-section"
                aria-labelledby="section-decisions-title"
              >
                <h2
                  id="section-decisions-title"
                  className="case-section-title"
                >
                  Decisions
                </h2>
                <div className="case-decisions">
                  {study.decisions.map((decision) => (
                    <div key={decision.title} className="case-decision">
                      <h3 className="case-decision-title">{decision.title}</h3>
                      <p className="case-decision-text">{decision.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {study?.outcome?.length ? (
              <section
                id="section-outcome"
                className="case-section"
                aria-labelledby="section-outcome-title"
              >
                <h2
                  id="section-outcome-title"
                  className="case-section-title"
                >
                  Outcome
                </h2>
                {study.outcome.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {study.media && study.media.length > 0 ? (
                  <div className="case-gallery">
                    {study.media.map((media) => (
                      <figure key={media.src} className="case-figure">
                        <Image
                          src={media.src}
                          alt={media.alt}
                          width={media.width}
                          height={media.height}
                        />
                        {media.caption ? (
                          <figcaption>{media.caption}</figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}
          </div>

          <footer className="case-footer">
            <nav className="case-nav" aria-label="More projects">
              {previous ? (
                <a
                  className="case-nav-link"
                  href={buildHash(`/work/${previous.slug}`)}
                  aria-label={`Previous project: ${previous.title}`}
                >
                  <span className="case-nav-label">
                    <ChevronLeft
                      size={13}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      style={{ display: "inline", verticalAlign: "-2px" }}
                    />{" "}
                    Previous project
                  </span>
                  <span className="case-nav-title">{previous.title}</span>
                </a>
              ) : (
                <span />
              )}

              {next ? (
                <a
                  className="case-nav-link case-nav-link--next"
                  href={buildHash(`/work/${next.slug}`)}
                  aria-label={`Next project: ${next.title}`}
                >
                  <span className="case-nav-label">
                    Next project{" "}
                    <ChevronRight
                      size={13}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      style={{ display: "inline", verticalAlign: "-2px" }}
                    />
                  </span>
                  <span className="case-nav-title">{next.title}</span>
                </a>
              ) : null}
            </nav>

            <p className="meta" style={{ marginTop: "var(--space-6)" }}>
              {visibleProjects.length} projects in the work explorer.{" "}
              <a className="text-link" href={buildHash("/work")}>
                Back to all work
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
