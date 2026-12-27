"use client";

import { ArrowRight, ArrowUpRight, MapPin, TerminalSquare } from "lucide-react";
import { InstrumentPanel } from "@/components/hero/InstrumentPanel";
import { ContactCta } from "@/components/sections/ContactCta";
import { GitHubReadout } from "@/components/sections/GitHubReadout";
import {
  featuredProjects,
  showDrafts,
  siteProfile,
  visibleProjects,
  visibleTalks,
  visibleWriting,
} from "@/lib/content";
import { buildHash } from "@/lib/hash-router";
import { openTerminal } from "@/lib/ui-events";

export function HomePage() {
  const workLog = visibleProjects.length > 0 ? visibleProjects : featuredProjects;

  return (
    <div className="view">
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">Sumit</span>
            <span className="hero-line hero-line-last">
              Parakh<span className="hero-dot">.</span>
            </span>
          </h1>

          <p className="hero-role">
            <strong>{siteProfile.role}</strong> at {siteProfile.company}
          </p>

          <p className="hero-meta meta">
            <span>
              <MapPin
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }}
              />
              {siteProfile.location}
            </span>
            <span aria-hidden="true">/</span>
            <span>{siteProfile.handle} on GitHub since 2013</span>
          </p>

          <p className="hero-bio">
            {siteProfile.shortBio} I care about tools that make engineering
            work clearer, faster, and easier to hand off.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={buildHash("/work")}>
              Read the case studies
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="text-link"
              onClick={openTerminal}
            >
              <TerminalSquare size={16} strokeWidth={1.8} aria-hidden="true" />
              Open terminal
            </button>
          </div>

          <div className="hero-socials">
            {siteProfile.socials.map((social) => (
              <a
                key={social.label}
                className="text-link"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ))}
            <a className="text-link" href="/llms.txt">
              llms.txt
            </a>
          </div>
        </div>

        <div className="hero-panel">
          <InstrumentPanel />
        </div>
      </section>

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
                Agent skills, MCP demos, and tools built while shipping
                full-stack platforms. Each row opens a case study.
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

      <GitHubReadout />

      {visibleTalks.length > 0 ? (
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
                  Talks about the parts of agent infrastructure that get harder
                  after the demo.
                </p>
              </div>
              <a className="section-link" href={buildHash("/about")}>
                About
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            {visibleTalks.map((talk) => (
              <article key={talk.title} className="stage">
                <div className="stage-meta">
                  <span className="meta">{talk.date}</span>
                  <span className="meta">{talk.event}</span>
                  {talk.location ? (
                    <span className="meta">{talk.location}</span>
                  ) : null}
                </div>
                <div>
                  <h3 className="stage-title">{talk.title}</h3>
                  <p className="stage-desc">{talk.description}</p>
                </div>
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
