"use client";

import { ArrowUpRight } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import type { Talk } from "@content/types";
import { visibleTalks } from "@/lib/content";

function TalkItem({ talk }: { talk: Talk }) {
  const isPublic = talk.audience === "public";

  return (
    <article className={`talk-item${isPublic ? " talk-item--featured" : ""}`}>
      <div className="talk-meta">
        <span className="meta">{talk.date}</span>
        <span className={isPublic ? "talk-event-highlight" : "meta"}>
          {talk.event}
        </span>
        {talk.location ? (
          <span className="meta">{talk.location}</span>
        ) : null}
        {talk.audience ? (
          <span className={`tag${isPublic ? " tag--accent" : ""}`}>
            {isPublic ? "Public" : "Internal"}
          </span>
        ) : null}
      </div>
      <h3 className="talk-title">{talk.title}</h3>
      <p className="talk-desc">{talk.description}</p>
      {talk.links.length > 0 ? (
        <div className="talk-links">
          {talk.links.map((link) => (
            <a
              key={link.href}
              className="text-link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function TalksPage() {
  const publicTalks = visibleTalks.filter(
    (talk) => talk.audience === "public",
  );
  const internalTalks = visibleTalks.filter(
    (talk) => talk.audience !== "public",
  );

  return (
    <div className="view">
      <section className="shell page-head" aria-labelledby="talks-title">
        <h1 id="talks-title" className="page-title">
          Talks<span className="hero-dot">.</span>
        </h1>
        <p className="page-lede">
          Public conference talks and internal trainings on AI-assisted
          engineering, Claude Code workflows and serverless MCP.
        </p>
      </section>

      <div className="shell">
        {publicTalks.length > 0 ? (
          <section
            className="about-section"
            aria-labelledby="public-talks-title"
          >
            <div className="about-section-head">
              <h2 id="public-talks-title" className="about-section-title">
                Public talks<span className="hero-dot">.</span>
              </h2>
              <span className="meta">
                {String(publicTalks.length).padStart(2, "0")}{" "}
                {publicTalks.length === 1 ? "session" : "sessions"}
              </span>
            </div>

            <div className="talks-list">
              {publicTalks.map((talk) => (
                <TalkItem key={talk.title} talk={talk} />
              ))}
            </div>
          </section>
        ) : null}

        {internalTalks.length > 0 ? (
          <section
            className="about-section"
            aria-labelledby="internal-talks-title"
          >
            <div className="about-section-head">
              <h2 id="internal-talks-title" className="about-section-title">
                Internal talks &amp; trainings
                <span className="hero-dot">.</span>
              </h2>
              <span className="meta">
                {String(internalTalks.length).padStart(2, "0")}{" "}
                {internalTalks.length === 1 ? "session" : "sessions"}
              </span>
            </div>

            <div className="talks-list">
              {internalTalks.map((talk) => (
                <TalkItem key={talk.title} talk={talk} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <ContactCta />
    </div>
  );
}
