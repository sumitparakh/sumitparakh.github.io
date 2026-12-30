"use client";

import { ArrowRight, ArrowUpRight, MapPin, TerminalSquare } from "lucide-react";
import { DomainRouter } from "@/components/hero/DomainRouter";
import { domains } from "@content/domains";
import { siteProfile } from "@/lib/content";
import { buildHash } from "@/lib/hash-router";
import { openTerminal } from "@/lib/ui-events";

export function SignalHero() {
  const experienceStat = siteProfile.stats.find(
    (stat) => stat.label === "Experience",
  );
  const ossStat = siteProfile.stats.find(
    (stat) => stat.label === "Open source PRs",
  );

  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-copy-main">
          <p className="hero-identity">
            <span className="instrument-status-dot" aria-hidden="true" />
            <span>
              <strong>{siteProfile.role}</strong> / {siteProfile.company}
            </span>
          </p>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">Sumit</span>
            <span className="hero-line hero-line-last">
              Parakh<span className="hero-dot">.</span>
            </span>
          </h1>
        </div>

        <div className="hero-copy-side">
          <p className="hero-positioning">{siteProfile.shortBio}</p>

          <p className="hero-meta meta">
            <span>
              <MapPin
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                style={{
                  display: "inline",
                  verticalAlign: "-2px",
                  marginRight: 4,
                }}
              />
              {siteProfile.location}
            </span>
            <span>{siteProfile.handle} on GitHub since 2013</span>
          </p>

          <p className="hero-bio">
            I ramp up quickly on new domains and ship the platform they need
            next — from Forge apps and open-source LTS lines to data masking.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={buildHash("/work")}>
              Read the case studies
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button type="button" className="text-link" onClick={openTerminal}>
              <TerminalSquare size={16} strokeWidth={1.8} aria-hidden="true" />
              Open terminal
            </button>
          </div>
        </div>

        <div className="hero-copy-foot">
          <div className="hero-proof" aria-label="Career proof points">
            <div className="hero-proof-item">
              <span className="hero-proof-value">
                {experienceStat?.value ?? "11+ yrs"}
              </span>
              <span className="hero-proof-label">building software</span>
            </div>
            <div className="hero-proof-item">
              <span className="hero-proof-value">{domains.length}</span>
              <span className="hero-proof-label">business domains shipped</span>
            </div>
            <a
              className="hero-proof-item"
              href="https://github.com/sumitparakh"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hero-proof-value">
                {ossStat?.value ?? "103"}
              </span>
              <span className="hero-proof-label">
                merged PRs across 20 upstream projects
              </span>
              <ArrowUpRight
                className="hero-proof-arrow"
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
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
            {siteProfile.resumeUrl ? (
              <a
                className="text-link"
                href={siteProfile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ) : null}
            <a className="text-link" href="/llms.txt">
              llms.txt
            </a>
          </div>
        </div>
      </div>

      <div className="hero-panel">
        <DomainRouter />
      </div>
    </section>
  );
}
