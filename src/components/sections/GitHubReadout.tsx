"use client";

import { ArrowUpRight } from "lucide-react";
import { useGitHubStats } from "@/hooks/useGitHubStats";
import { siteProfile } from "@/lib/content";

export function GitHubReadout() {
  const { status, stats, live, retry } = useGitHubStats();

  const experienceStat = siteProfile.stats.find(
    (stat) => stat.label === "Experience",
  );

  const items = [
    {
      label: "Experience",
      value: experienceStat?.value ?? "11+ yrs",
      note: experienceStat?.note ?? "building software",
      isLoading: false,
    },
    {
      label: "Public repos",
      value: String(stats.publicRepos),
      note: "on GitHub",
      isLoading: status === "loading",
    },
    {
      label: "Followers",
      value: String(stats.followers),
      note: "on GitHub",
      isLoading: status === "loading",
    },
    {
      label: "Open source",
      value: String(stats.joinedYear),
      note: "on GitHub since",
      isLoading: status === "loading",
    },
  ];

  return (
    <section
      className="section"
      aria-labelledby="readout-heading"
    >
      <div className="shell">
        <h2 id="readout-heading" className="sr-only">
          Signal readout
        </h2>

        <div className="readout-status" role="status">
          {status === "loading" ? (
            <span>Syncing GitHub numbers</span>
          ) : null}
          {status === "ready" ? (
            <span>Live from the GitHub API, cached for one hour</span>
          ) : null}
          {status === "error" ? (
            <>
              <span>
                GitHub is unreachable right now. Showing the snapshot from{" "}
                {siteProfile.statsUpdated}
              </span>
              <button
                type="button"
                className="readout-retry"
                onClick={retry}
              >
                Retry
              </button>
            </>
          ) : null}
          <a
            className="text-link"
            href="https://github.com/sumitparakh"
            target="_blank"
            rel="noopener noreferrer"
          >
            {live ? "GitHub profile" : "snapshot source"}
            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="readout">
          {items.map((item) => (
            <div key={item.label} className="readout-item">
              <p className="readout-value">
                {item.isLoading ? (
                  <>
                    <span className="skeleton" aria-hidden="true" />
                    <span className="sr-only">Loading</span>
                  </>
                ) : (
                  item.value
                )}
              </p>
              <p className="readout-label">{item.label}</p>
              <p className="readout-note">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
