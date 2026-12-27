"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import {
  showDrafts,
  siteProfile,
  siteSkills,
  visibleExperience,
  visibleTalks,
  visibleWriting,
} from "@/lib/content";

export function AboutPage() {
  const facts = [
    { label: "Role", value: siteProfile.role },
    { label: "Company", value: siteProfile.company },
    { label: "Location", value: siteProfile.location },
    { label: "GitHub", value: `@${siteProfile.handle}` },
  ];

  return (
    <div className="view">
      <section className="shell page-head" aria-labelledby="about-title">
        <h1 id="about-title" className="page-title">
          About<span className="hero-dot">.</span>
        </h1>
        <p className="page-lede">
          Engineer, tinkerer, music lover, and open-source fan. I build
          full-stack platforms and explore how AI agents change software work.
        </p>
      </section>

      <div className="shell about-layout">
        <div className="about-bio">
          {siteProfile.longBio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside className="about-aside" aria-label="Profile facts">
          <div className="about-avatar-row">
            <Image
              className="avatar"
              src={siteProfile.avatar}
              alt={siteProfile.avatarAlt}
              width={76}
              height={76}
            />
            <div>
              <p className="meta">GitHub avatar</p>
              <p className="lead-name">{siteProfile.name}</p>
              <p className="muted" style={{ fontSize: "0.9rem" }}>
                {siteProfile.role} at {siteProfile.company}
              </p>
            </div>
          </div>

          <dl className="facts-list">
            {facts.map((fact) => (
              <div key={fact.label} className="fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="contact-links">
            {siteProfile.socials.map((social) => (
              <a
                key={social.label}
                className="contact-link"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ))}
          </div>
        </aside>
      </div>

      <div className="shell">
        <section className="about-section" aria-labelledby="skills-title">
          <div className="about-section-head">
            <h2 id="skills-title" className="about-section-title">
              Skills<span className="hero-dot">.</span>
            </h2>
          </div>
          <div className="skills-list">
            {siteSkills.map((group) => (
              <div key={group.label} className="skill-group">
                <h3 className="skill-label">{group.label}</h3>
                <div className="skill-items">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {visibleExperience.length > 0 ? (
          <section className="about-section" aria-labelledby="experience-title">
            <div className="about-section-head">
              <h2 id="experience-title" className="about-section-title">
                Experience<span className="hero-dot">.</span>
              </h2>
            </div>
            <div className="log-list">
              {visibleExperience.map((entry) => (
                <article
                  key={`${entry.company}-${entry.role}-${entry.period}`}
                  className="log-item"
                >
                  <div className="log-head">
                    <h3 className="log-role">
                      {entry.role}{" "}
                      <span className="log-company">at {entry.company}</span>
                      {showDrafts && entry.draft ? (
                        <span className="draft-chip">Draft</span>
                      ) : null}
                    </h3>
                    <p className="log-period">
                      {entry.period}
                      {entry.location ? ` / ${entry.location}` : ""}
                    </p>
                  </div>
                  <p className="log-summary">{entry.summary}</p>
                  {entry.highlights && entry.highlights.length > 0 ? (
                    <ul className="log-highlights">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {visibleTalks.length > 0 ? (
          <section className="about-section" aria-labelledby="talks-title">
            <div className="about-section-head">
              <h2 id="talks-title" className="about-section-title">
                Talks<span className="hero-dot">.</span>
              </h2>
            </div>
            <div className="talks-list">
              {visibleTalks.map((talk) => (
                <article key={talk.title} className="talk-item">
                  <div className="talk-meta">
                    <span className="meta">{talk.date}</span>
                    <span className="meta">{talk.event}</span>
                    {talk.location ? (
                      <span className="meta">{talk.location}</span>
                    ) : null}
                    {showDrafts && talk.draft ? (
                      <span className="draft-chip">Draft</span>
                    ) : null}
                  </div>
                  <h3 className="talk-title">{talk.title}</h3>
                  <p className="talk-desc">{talk.description}</p>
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

        {visibleWriting.length > 0 ? (
          <section className="about-section" aria-labelledby="writing-title">
            <div className="about-section-head">
              <h2 id="writing-title" className="about-section-title">
                Writing<span className="hero-dot">.</span>
              </h2>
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
          </section>
        ) : null}
      </div>

      <ContactCta />
    </div>
  );
}
