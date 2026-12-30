"use client";

import { ArrowUpRight } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import { ContributionActivity } from "@/components/sections/ContributionActivity";
import { OpenSourceLedger } from "@/components/sections/OpenSourceSection";
import { siteProfile } from "@/lib/content";

export function OpenSourcePage() {
  const ossStat = siteProfile.stats.find(
    (stat) => stat.label === "Open source PRs",
  );

  return (
    <div className="view">
      <section className="shell page-head" aria-labelledby="open-source-title">
        <h1 id="open-source-title" className="page-title">
          Open source<span className="hero-dot">.</span>
        </h1>
        <p className="page-lede">
          {ossStat?.value ?? "103"} merged PRs across 20 upstream projects
          (2018 – 2026), plus documentation PRs, created tools and a selected
          unmerged proposal. Each card links to the repository or PR on
          GitHub.{" "}
          <a
            className="text-link"
            href="https://github.com/sumitparakh"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub profile
            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </p>
      </section>

      <div className="shell">
        <ContributionActivity />
        <h2 className="sr-only">Open source contributions</h2>
        <OpenSourceLedger />
      </div>

      <ContactCta />
    </div>
  );
}
