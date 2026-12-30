import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TechIcon } from "@/components/ui/TechIcon";
import { openSource } from "@content/openSource";
import type { OpenSourceGroup } from "@content/types";
import { siteProfile } from "@/lib/content";
import { buildHash } from "@/lib/hash-router";

const GROUPS: { id: OpenSourceGroup; label: string }[] = [
  { id: "core", label: "Core and sustained" },
  { id: "spotlight", label: "Selected upstream proposal" },
  { id: "fixes", label: "Merged fixes and features" },
  { id: "docs", label: "Documentation" },
  { id: "also", label: "Also merged" },
];

function metricText(entry: (typeof openSource)[number]): string {
  return (entry.metrics ?? [])
    .map((metric) => `${metric.value} ${metric.label}`)
    .join(" · ");
}

export function OpenSourceLedger({ preview = false }: { preview?: boolean }) {
  const groups = preview ? GROUPS.filter((group) => group.id === "core") : GROUPS;

  return (
    <div className="oss-ledger">
      {groups.map((group) => {
        const allEntries = openSource.filter(
          (entry) => entry.group === group.id,
        );
        const entries = preview ? allEntries.slice(0, 6) : allEntries;
        if (entries.length === 0) return null;

        const compact = group.id === "also";

        return (
          <div className="oss-group" key={group.id} data-group={group.id}>
            <div className="oss-group-head">
              <h3 className="oss-group-title">{group.label}</h3>
              <span className="meta">
                {String(entries.length).padStart(2, "0")}
              </span>
            </div>

            {compact ? (
              <ul className="oss-compact-list">
                {entries.map((entry) => (
                  <li key={entry.repo}>
                    <a
                      className="oss-compact-row"
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="oss-compact-title">
                        <span className="oss-compact-name">{entry.name}</span>
                        <span
                          className="oss-tech"
                          role="group"
                          aria-label="Technologies"
                        >
                          {entry.tech.map((tech) => (
                            <TechIcon key={tech} name={tech} />
                          ))}
                        </span>
                      </span>
                      <span className="oss-compact-summary">
                        {entry.summary}
                      </span>
                      <span className="oss-compact-meta meta">
                        {entry.period} · {metricText(entry)}
                      </span>
                      <ArrowUpRight
                        className="oss-arrow"
                        size={14}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="oss-grid">
                {entries.map((entry) => (
                  <a
                    key={entry.repo}
                    className="oss-card"
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="oss-card-head">
                      <span className="oss-repo meta">{entry.repo}</span>
                      <span className="oss-period meta">{entry.period}</span>
                      <ArrowUpRight
                        className="oss-arrow"
                        size={15}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="oss-card-title">{entry.name}</h4>
                    <p className="oss-role meta">{entry.role}</p>
                    <p className="oss-summary">{entry.summary}</p>

                    <div
                      className="oss-tech"
                      role="group"
                      aria-label="Technologies"
                    >
                      {entry.tech.map((tech) => (
                        <TechIcon key={tech} name={tech} />
                      ))}
                    </div>

                    {entry.metrics && entry.metrics.length > 0 ? (
                      <div className="oss-metrics">
                        {entry.metrics.map((metric) => (
                          <span
                            key={`${metric.value}-${metric.label}`}
                            className="oss-metric"
                          >
                            <strong>{metric.value}</strong> {metric.label}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </a>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function OpenSourceSection({ preview = false }: { preview?: boolean }) {
  const ossStat = siteProfile.stats.find(
    (stat) => stat.label === "Open source PRs",
  );

  return (
    <section
      className="section section-rule"
      aria-labelledby="open-source-title"
    >
      <div className="shell">
        <div className="section-head">
          <div>
            <h2 id="open-source-title" className="section-title">
              Open source<span className="hero-dot">.</span>
            </h2>
            <p className="section-intro">
              {ossStat?.value ?? "103"} merged PRs across 20 upstream projects
              (2018 – 2026), plus documentation PRs, created tools and a
              selected unmerged proposal.
              {preview
                ? " Core contributions below."
                : " Each card links to the repository or PR on GitHub."}
            </p>
          </div>
          {preview ? (
            <a className="section-link" href={buildHash("/open-source")}>
              All open source
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ) : (
            <a
              className="section-link"
              href="https://github.com/sumitparakh"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          )}
        </div>

        <OpenSourceLedger preview={preview} />
      </div>
    </section>
  );
}
