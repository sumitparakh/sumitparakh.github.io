"use client";

import { ArrowRight, ArrowUpRight, TerminalSquare } from "lucide-react";
import { InstrumentPanel } from "@/components/hero/InstrumentPanel";
import { SignalHero } from "@/components/hero/SignalHero";
import { ContactCta } from "@/components/sections/ContactCta";
import { GitHubReadout } from "@/components/sections/GitHubReadout";
import { OpenSourceSection } from "@/components/sections/OpenSourceSection";
import {
  featuredProjects,
  featuredTalks,
  showDrafts,
  siteProfile,
  visibleProjects,
  visibleTalks,
  visibleWriting,
} from "@/lib/content";
import { buildHash } from "@/lib/hash-router";
import { openTerminal } from "@/lib/ui-events";

export function HomePage() {
  const workLog =
    featuredProjects.length > 0 ? featuredProjects : visibleProjects;
  const stageTalks = featuredTalks.length > 0 ? featuredTalks : visibleTalks;

  return (
    <div className="view">
      <SignalHero />

      <section
        className="section section-rule"
        aria-labelledby="work-log-title"
      >
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="work-log-title" className="section-title">
                Selected work<span className="hero-dot">.</span>
              </h2>
              <p className="section-intro">
                Platform launches, AI engineering programs, and security work
                shipped at Perforce. Each row opens a case study.
              </p>
            </div>
            <a className="section-link" href={buildHash("/work")}>
              All work
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="work-log">
            {workLog.map((project, index) => (
              <a
                key={project.slug}
                className="work-row"
                href={buildHash(`/work/${project.slug}`)}
              >
                <span className="work-row-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="work-row-year">{project.year}</span>
                <span className="work-row-main">
                  <h3 className="work-row-title">
                    {project.title}
                    {showDrafts && project.draft ? (
                      <span className="draft-chip">Draft</span>
                    ) : null}
                  </h3>
                  <p className="work-row-summary">{project.summary}</p>
                </span>
                <span className="work-row-tags">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </span>
                <ArrowUpRight
                  className="work-row-arrow"
                  size={19}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <OpenSourceSection preview />

      <section
        className="section section-rule"
        aria-labelledby="workbench-title"
      >
        <div className="shell workbench">
          <div className="workbench-copy">
            <h2 id="workbench-title" className="section-title">
              Workbench<span className="hero-dot">.</span>
            </h2>
            <p className="section-intro">
              A live signal monitor and terminal wired to this portfolio. Try{" "}
              <span className="mono">help</span>,{" "}
              <span className="mono">projects</span>, or{" "}
              <span className="mono">theme light</span>.
            </p>
            <button
              type="button"
              className="text-link workbench-open"
              onClick={openTerminal}
            >
              <TerminalSquare size={16} strokeWidth={1.8} aria-hidden="true" />
              Open full terminal
            </button>
          </div>
          <div className="workbench-panel">
            <InstrumentPanel />
          </div>
        </div>
      </section>

      <GitHubReadout />

      {stageTalks.length > 0 ? (
        <section
          className="section section-rule"
          aria-labelledby="stage-title"
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <h2 id="stage-title" className="section-title">
                  On stage<span className="hero-dot">.</span>
                </h2>
                <p className="section-intro">
                  Conference talks and internal trainings on AI-assisted
                  engineering, Claude Code and MCP.
                </p>
              </div>
              <a className="section-link" href={buildHash("/talks")}>
                All talks
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            {stageTalks.map((talk) => (
              <article key={talk.title} className="stage">
                <div className="stage-meta">
                  <span className="meta">{talk.date}</span>
                  <span
                    className={
                      talk.audience === "public"
                        ? "talk-event-highlight"
                        : "meta"
                    }
                  >
                    {talk.event}
                  </span>
                  {talk.location ? (
                    <span className="meta">{talk.location}</span>
                  ) : null}
                </div>
                <div>
                  <h3 className="stage-title">{talk.title}</h3>
                  <p className="stage-desc">{talk.description}</p>
                </div>
                {talk.links.length > 0 ? (
                  <div className="stage-links">
                    {talk.links.map((link) => (
                      <a
                        key={link.href}
                        className="text-link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section section-rule" aria-labelledby="now-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="now-title" className="section-title">
                Now<span className="hero-dot">.</span>
              </h2>
              <p className="section-intro">
                What I am exploring and building around at the moment.
              </p>
            </div>
          </div>

          <div className="interests">
            {siteProfile.interests.map((interest, index) => (
              <article key={interest.title} className="interest">
                <p className="interest-index">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="interest-title">{interest.title}</h3>
                <p className="interest-desc">{interest.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {visibleWriting.length > 0 ? (
        <section
          className="section section-rule"
          aria-labelledby="writing-title"
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <h2 id="writing-title" className="section-title">
                  Writing<span className="hero-dot">.</span>
                </h2>
              </div>
            </div>
            <div className="writing-list">
              {visibleWriting.map((item) => (
                <a
                  key={item.href}
                  className="writing-item"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="meta">
                    {item.date} / {item.outlet}
                  </span>
                  <span>
                    <span className="writing-title">{item.title}</span>
                    <span className="writing-desc">{item.description}</span>
                  </span>
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCta />
    </div>
  );
}
