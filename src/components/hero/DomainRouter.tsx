import { ArrowUpRight } from "lucide-react";
import { domains } from "@content/domains";
import { buildHash } from "@/lib/hash-router";

export function DomainRouter() {
  return (
    <div
      className="domain-router"
      role="region"
      aria-labelledby="domain-router-title"
    >
      <div className="domain-router-head">
        <span className="instrument-title" id="domain-router-title">
          <span className="instrument-status-dot" aria-hidden="true" />
          signal.router // domains shipped
        </span>
        <span className="meta domain-router-count">
          {String(domains.length).padStart(2, "0")} domains · 11+ yrs
        </span>
      </div>

      <ol className="domain-grid">
        {domains.map((domain, index) => {
          const href = buildHash(`/work/${domain.projectSlugs[0]}`);

          return (
            <li key={domain.slug}>
              <a
                className="domain-card"
                href={href}
                data-channel={index}
                aria-label={`${domain.name} at ${domain.company} (${domain.products}), ${domain.period}. ${domain.summary} Open case study.`}
              >
                <span className="domain-card-head">
                  <span className="domain-port" aria-hidden="true">
                    {domain.code}
                  </span>
                  <span className="domain-period">{domain.period}</span>
                  <ArrowUpRight
                    className="domain-arrow"
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>

                <span className="domain-card-title">{domain.name}</span>
                <span className="domain-card-context">
                  {domain.company} · {domain.products}
                </span>
                <span className="domain-card-summary">{domain.summary}</span>

                <span className="domain-outcomes">
                  {domain.outcomes.map((outcome) => (
                    <span key={outcome} className="domain-outcome">
                      {outcome}
                    </span>
                  ))}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
