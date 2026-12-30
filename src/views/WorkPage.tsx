"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  RotateCcw,
  Search,
} from "lucide-react";
import type { Project } from "@content/types";
import { projectTags, showDrafts, visibleProjects } from "@/lib/content";
import { buildHash, navigate } from "@/lib/hash-router";
import {
  buildProjectFilterQuery,
  filterProjects,
  parseProjectFilters,
  type ProjectFilters,
} from "@/lib/project-filter";

interface WorkPageProps {
  query: Record<string, string>;
}

interface EmptyStateProps {
  query: string;
  tag: string;
  onReset: () => void;
}

function EmptyState({ query, tag, onReset }: EmptyStateProps) {
  const detail = query
    ? `Nothing matches "${query}"${tag !== "all" ? ` with the tag "${tag}"` : ""}.`
    : `No projects carry the tag "${tag}".`;

  return (
    <div className="empty-state">
      <h2 className="empty-title">No projects in this signal.</h2>
      <p className="empty-text">
        {detail} Try clearing the filter or searching for &quot;Forge&quot;,
        &quot;CVE&quot;, or &quot;Apigee&quot;.
      </p>
      <button type="button" className="btn btn-secondary" onClick={onReset}>
        <RotateCcw size={15} strokeWidth={1.8} aria-hidden="true" />
        Reset filters
      </button>
    </div>
  );
}

function PreviewPanel({ project }: { project: Project | undefined }) {
  if (!project) {
    return (
      <aside className="explorer-preview" aria-label="Project preview">
        <div className="project-preview">
          <div className="preview-empty">
            <p className="preview-block-label">Preview</p>
            <p className="preview-summary">
              Pick a project from the list to preview its summary, outcome, and
              stack.
            </p>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="explorer-preview" aria-label="Project preview">
      <div className="project-preview">
        <div className="preview-kicker">
          <span className="tag">{project.tags[0] ?? "Project"}</span>
          <span className="meta">{project.year}</span>
        </div>

        <h2 className="preview-title">{project.title}</h2>
        <p className="preview-summary">{project.summary}</p>

        {project.outcome ? (
          <div className="preview-block">
            <p className="preview-block-label">Outcome</p>
            <p className="preview-outcome">{project.outcome}</p>
          </div>
        ) : null}

        <div className="preview-block">
          <p className="preview-block-label">Stack</p>
          <div className="preview-tags">
            {project.stack.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="preview-block">
          <p className="preview-block-label">Role</p>
          <p className="preview-outcome">{project.role}</p>
        </div>

        <div className="preview-links">
          <a
            className="btn btn-primary"
            href={buildHash(`/work/${project.slug}`)}
          >
            Read case study
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
          {project.links.slice(0, 2).map((link) => (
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
    </aside>
  );
}

export function WorkPage({ query }: WorkPageProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const filters = useMemo(
    () => parseProjectFilters(query, projectTags),
    [query],
  );

  const filteredProjects = useMemo(
    () => filterProjects(visibleProjects, filters),
    [filters],
  );

  const activeProject =
    filteredProjects.find((project) => project.slug === activeSlug) ??
    filteredProjects[0];

  const timelineGroups = useMemo(() => {
    const groups = new Map<string, Project[]>();
    for (const project of filteredProjects) {
      const existing = groups.get(project.year) ?? [];
      existing.push(project);
      groups.set(project.year, existing);
    }
    return Array.from(groups.entries());
  }, [filteredProjects]);

  function updateFilters(patch: Partial<ProjectFilters>) {
    const next: ProjectFilters = { ...filters, ...patch };
    navigate("/work", buildProjectFilterQuery(next), { replace: true });
  }

  function resetFilters() {
    updateFilters({ query: "", tag: "all" });
  }

  const hasActiveFilters = filters.query.trim() !== "" || filters.tag !== "all";

  return (
    <div className="view">
      <section className="shell page-head" aria-labelledby="work-title">
        <h1 id="work-title" className="page-title">
          Work<span className="hero-dot">.</span>
        </h1>
        <p className="page-lede">
          Case studies from product, platform and security work across six
          business domains. Search by title, stack, or the story behind a
          project.
        </p>
      </section>

      <div className="shell">
        <div
          className="explorer-toolbar"
          role="search"
          aria-label="Project filters"
        >
          <div className="explorer-row">
            <div className="field search-field">
              <label htmlFor="project-search" className="field-label">
                Search projects
              </label>
              <div className="search-wrap">
                <Search
                  className="search-icon"
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <input
                  id="project-search"
                  className="search-input"
                  type="text"
                  value={filters.query}
                  onChange={(event) =>
                    updateFilters({ query: event.target.value })
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && filters.query) {
                      event.preventDefault();
                      updateFilters({ query: "" });
                    }
                  }}
                  placeholder="Search titles, stacks, case studies"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="search"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="project-sort" className="field-label">
                Sort
              </label>
              <select
                id="project-sort"
                className="select"
                value={filters.sort}
                onChange={(event) =>
                  updateFilters({
                    sort: event.target.value as ProjectFilters["sort"],
                  })
                }
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="name">Title A to Z</option>
              </select>
            </div>

            <div className="field">
              <span className="field-label" id="view-toggle-label">
                View
              </span>
              <div
                className="segmented"
                role="group"
                aria-labelledby="view-toggle-label"
              >
                <button
                  type="button"
                  className="segment"
                  aria-pressed={filters.view === "index"}
                  onClick={() => updateFilters({ view: "index" })}
                >
                  Index
                </button>
                <button
                  type="button"
                  className="segment"
                  aria-pressed={filters.view === "timeline"}
                  onClick={() => updateFilters({ view: "timeline" })}
                >
                  Timeline
                </button>
              </div>
            </div>
          </div>

          <div className="explorer-row">
            <div
              className="filter-group"
              role="group"
              aria-label="Filter by tag"
            >
              <span className="filter-label">Tag</span>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={filters.tag === "all"}
                onClick={() => updateFilters({ tag: "all" })}
              >
                All
              </button>
              {projectTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="filter-chip"
                  aria-pressed={filters.tag === tag}
                  onClick={() => updateFilters({ tag })}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="toolbar-meta">
            <p
              className="result-count"
              role="status"
              aria-live="polite"
            >
              Showing {filteredProjects.length} of {visibleProjects.length}{" "}
              projects
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                className="clear-filters"
                onClick={resetFilters}
              >
                Reset filters
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="shell">
          <EmptyState
            query={filters.query}
            tag={filters.tag}
            onReset={resetFilters}
          />
        </div>
      ) : filters.view === "timeline" ? (
        <div className="shell timeline">
          {timelineGroups.map(([year, projectsInYear]) => (
            <div key={year} className="timeline-group">
              <h2 className="timeline-year">{year}</h2>
              <div className="timeline-list">
                {projectsInYear.map((project) => (
                  <a
                    key={project.slug}
                    className="timeline-item"
                    href={buildHash(`/work/${project.slug}`)}
                  >
                    <h3 className="timeline-title">
                      {project.title}
                      {showDrafts && project.draft ? (
                        <span className="draft-chip">Draft</span>
                      ) : null}
                    </h3>
                    <p className="timeline-summary">{project.summary}</p>
                    <div className="preview-tags">
                      <span className="tag">{project.role}</span>
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="shell explorer-grid">
          <div className="explorer-list">
            {filteredProjects.map((project, index) => {
              const isActive = activeProject?.slug === project.slug;
              return (
                <a
                  key={project.slug}
                  className="explorer-row-link"
                  href={buildHash(`/work/${project.slug}`)}
                  data-active={isActive ? "true" : undefined}
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                >
                  <span className="explorer-row-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="explorer-row-meta">
                      <span className="meta">{project.year}</span>
                      <span className="meta">{project.role}</span>
                      {showDrafts && project.draft ? (
                        <span className="draft-chip">Draft</span>
                      ) : null}
                    </span>
                    <h3 className="explorer-row-title">{project.title}</h3>
                    <p className="explorer-row-summary">{project.summary}</p>
                    <span className="preview-tags explorer-row-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </span>
                    <ArrowUpRight
                      className="work-row-arrow"
                      size={17}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </a>
              );
            })}
          </div>
          <PreviewPanel project={activeProject} />
        </div>
      )}
    </div>
  );
}
