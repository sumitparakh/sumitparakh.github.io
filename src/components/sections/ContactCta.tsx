"use client";

import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { siteProfile } from "@/lib/content";

export function ContactCta() {
  const email = siteProfile.email;

  return (
    <section
      id="contact"
      className="section section-rule contact-block"
      aria-labelledby="contact-heading"
    >
      <div className="shell">
        <div className="contact-callout">
          <div>
            <h2 id="contact-heading" className="contact-title">
              Get in touch<span className="hero-dot">.</span>
            </h2>
            <p className="contact-copy">
              Open to conversations about platform migrations, AI-assisted
              engineering, AI-native developer tooling, and security.
              {email
                ? " Email works well for longer notes."
                : " LinkedIn and GitHub are the fastest routes, and email is available on request."}
            </p>
          </div>
          <div className="contact-actions">
            {email ? (
              <>
                <a className="btn btn-primary" href={`mailto:${email}`}>
                  Email Sumit
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <CopyEmailButton email={email} />
                <p className="meta">{email}</p>
              </>
            ) : null}
            <div className="contact-links">
              {siteProfile.resumeUrl ? (
                <a
                  className="contact-link"
                  href={siteProfile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume (PDF)
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ) : null}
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
          </div>
        </div>
      </div>
    </section>
  );
}
