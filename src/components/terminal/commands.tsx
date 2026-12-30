import type { ReactNode } from "react";
import {
  siteProfile,
  siteSkills,
  visibleExperience,
  visibleProjects,
  visibleTalks,
} from "@/lib/content";
import { buildHash, navigate } from "@/lib/hash-router";
import {
  cycleMotion,
  motionLabel,
  setMotionPreference,
  type MotionPreference,
} from "@/lib/motion-preference";
import {
  cycleTheme,
  setThemePreference,
  type ThemePreference,
} from "@/lib/theme";
import { openPalette, toggleSignalMode } from "@/lib/ui-events";

export interface CommandResult {
  output?: ReactNode;
  clear?: boolean;
}

export const TERMINAL_COMMAND_NAMES = [
  "help",
  "whoami",
  "about",
  "projects",
  "ls",
  "open",
  "work",
  "experience",
  "skills",
  "talk",
  "socials",
  "links",
  "contact",
  "theme",
  "motion",
  "palette",
  "date",
  "echo",
  "music",
  "resume",
  "clear",
  "sudo",
];

function Line({
  children,
  tone,
}: {
  children: ReactNode;
  tone?: "muted" | "accent" | "amber" | "error";
}) {
  return (
    <p className={`terminal-line${tone ? ` terminal-line--${tone}` : ""}`}>
      {children}
    </p>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      className="terminal-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function HashLink({
  to,
  query,
  children,
}: {
  to: string;
  query?: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <a className="terminal-link" href={buildHash(to, query)}>
      {children}
    </a>
  );
}

function helpOutput(): ReactNode {
  return (
    <>
      <Line tone="accent">Available commands</Line>
      <Line>
        help, whoami, about, projects (ls), open &lt;slug&gt;, work, experience,
        skills, talk, socials (links), contact, theme [dark|light|system],
        motion [standard|reduced|off], palette, date, echo, music, resume,
        clear, sudo
      </Line>
      <Line tone="muted">
        Shortcuts: Cmd/Ctrl+K opens the palette, Ctrl+` toggles this terminal.
        Use Up/Down for history and Tab to complete commands.
      </Line>
    </>
  );
}

function whoamiOutput(): ReactNode {
  return (
    <>
      <Line>
        {siteProfile.name} <span className="terminal-line--muted">/ {siteProfile.handle}</span>
      </Line>
      <Line>
        {siteProfile.role} at {siteProfile.company}
      </Line>
      <Line tone="muted">{siteProfile.location}</Line>
      <Line>{siteProfile.shortBio}</Line>
    </>
  );
}

function aboutOutput(): ReactNode {
  return (
    <>
      {siteProfile.longBio.map((paragraph) => (
        <Line key={paragraph}>{paragraph}</Line>
      ))}
      <Line>
        <HashLink to="/about">Open the about page</HashLink>
      </Line>
    </>
  );
}

function projectsOutput(): ReactNode {
  if (visibleProjects.length === 0) {
    return <Line tone="muted">No projects are listed yet.</Line>;
  }

  return (
    <>
      <Line tone="muted">Case studies</Line>
      {visibleProjects.map((project) => (
        <Line key={project.slug}>
          <HashLink to={`/work/${project.slug}`}>{project.slug}</HashLink>{" "}
          <span className="terminal-line--muted">
            {project.year} / {project.role}
          </span>{" "}
          {project.title}
        </Line>
      ))}
      <Line tone="muted">Run open &lt;slug&gt; to jump to a case study.</Line>
    </>
  );
}

function experienceOutput(): ReactNode {
  if (visibleExperience.length === 0) {
    return (
      <>
        <Line>
          {siteProfile.role} at {siteProfile.company}
        </Line>
        <Line tone="muted">{siteProfile.location}</Line>
        <Line tone="muted">
          Full role history is being added. Ask for details on LinkedIn.
        </Line>
      </>
    );
  }

  return (
    <>
      {visibleExperience.map((entry) => (
        <div key={`${entry.company}-${entry.role}`}>
          <Line>
            {entry.role} at {entry.company}{" "}
            <span className="terminal-line--muted">({entry.period})</span>
          </Line>
          <Line tone="muted">
            {entry.location ? `${entry.location} / ` : ""}
            {entry.summary}
          </Line>
        </div>
      ))}
    </>
  );
}

function skillsOutput(): ReactNode {
  return (
    <>
      {siteSkills.map((group) => (
        <Line key={group.label}>
          <span className="terminal-line--accent">{group.label}:</span>{" "}
          {group.items.join(", ")}
        </Line>
      ))}
    </>
  );
}

function talkOutput(): ReactNode {
  if (visibleTalks.length === 0) {
    return <Line tone="muted">No talks are listed yet.</Line>;
  }

  return (
    <>
      {visibleTalks.map((talk) => (
        <div key={talk.title}>
          <Line>
            {talk.title}{" "}
            <span className="terminal-line--muted">
              / {talk.event}, {talk.date}
            </span>
          </Line>
          <Line tone="muted">{talk.description}</Line>
          <Line>
            {talk.links.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? " / " : ""}
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </span>
            ))}
          </Line>
        </div>
      ))}
    </>
  );
}

function socialsOutput(): ReactNode {
  return (
    <>
      {siteProfile.socials.map((social) => (
        <Line key={social.label}>
          {social.label}:{" "}
          <ExternalLink href={social.href}>{social.href}</ExternalLink>
        </Line>
      ))}
    </>
  );
}

function contactOutput(): ReactNode {
  return (
    <>
      {siteProfile.email ? (
        <Line>
          Email: <span className="terminal-line--accent">{siteProfile.email}</span>
        </Line>
      ) : (
        <Line tone="muted">
          No public email is configured yet. LinkedIn and GitHub are the fastest
          routes.
        </Line>
      )}
      {socialsOutput()}
      <Line>
        <HashLink to="/about" query={{ to: "contact" }}>
          Open the contact section
        </HashLink>
      </Line>
    </>
  );
}

const VALID_THEMES: ThemePreference[] = ["dark", "light", "system"];
const VALID_MOTIONS: MotionPreference[] = ["standard", "reduced", "off"];

export function runTerminalCommand(raw: string): CommandResult {
  const trimmed = raw.trim();
  if (!trimmed) return { output: null };

  const [first, ...rest] = trimmed.split(/\s+/);
  const command = first.toLowerCase();
  const args = rest.join(" ");
  const slug = args.trim();

  switch (command) {
    case "help":
      return { output: helpOutput() };
    case "whoami":
      return { output: whoamiOutput() };
    case "about":
      return { output: aboutOutput() };
    case "projects":
    case "ls":
      return { output: projectsOutput() };
    case "open": {
      if (!slug) {
        return {
          output: (
            <Line tone="error">
              usage: open &lt;slug&gt;. Try open gliffy-forge-native.
            </Line>
          ),
        };
      }
      const project = visibleProjects.find((item) => item.slug === slug);
      if (!project) {
        return {
          output: (
            <>
              <Line tone="error">
                No case study named &quot;{slug}&quot;.
              </Line>
              <Line tone="muted">
                Available slugs:{" "}
                {visibleProjects.map((item) => item.slug).join(", ")}
              </Line>
            </>
          ),
        };
      }
      navigate(`/work/${project.slug}`);
      return {
        output: <Line tone="accent">Opening {project.title}</Line>,
      };
    }
    case "work": {
      navigate("/work");
      return { output: <Line tone="accent">Opening the work explorer</Line> };
    }
    case "experience":
      return { output: experienceOutput() };
    case "skills":
      return { output: skillsOutput() };
    case "talk":
      return { output: talkOutput() };
    case "socials":
    case "links":
      return { output: socialsOutput() };
    case "contact":
      return { output: contactOutput() };
    case "theme": {
      if (!args) {
        const next = cycleTheme();
        return {
          output: (
            <Line tone="accent">Theme preference: {next}</Line>
          ),
        };
      }
      const next = args.toLowerCase();
      if (!VALID_THEMES.includes(next as ThemePreference)) {
        return {
          output: (
            <Line tone="error">
              usage: theme [dark|light|system]
            </Line>
          ),
        };
      }
      setThemePreference(next as ThemePreference);
      return {
        output: <Line tone="accent">Theme preference: {next}</Line>,
      };
    }
    case "motion": {
      if (!args) {
        const next = cycleMotion();
        return {
          output: (
            <Line tone="accent">Motion preference: {motionLabel(next)}</Line>
          ),
        };
      }
      const next = args.toLowerCase();
      if (!VALID_MOTIONS.includes(next as MotionPreference)) {
        return {
          output: (
            <Line tone="error">
              usage: motion [standard|reduced|off]
            </Line>
          ),
        };
      }
      setMotionPreference(next as MotionPreference);
      return {
        output: (
          <Line tone="accent">
            Motion preference: {motionLabel(next as MotionPreference)}
          </Line>
        ),
      };
    }
    case "palette":
      openPalette();
      return {
        output: <Line tone="accent">Opening the command palette</Line>,
      };
    case "date":
      return { output: <Line>{new Date().toString()}</Line> };
    case "echo":
      return { output: <Line>{args}</Line> };
    case "music": {
      const next = toggleSignalMode();
      return {
        output: (
          <Line tone="accent">
            Signal mode: {next ? "music" : "default"}. No audio plays. This
            changes the oscilloscope waveform.
          </Line>
        ),
      };
    }
    case "resume":
      return {
        output: siteProfile.resumeUrl ? (
          <Line>
            Resume:{" "}
            <ExternalLink href={siteProfile.resumeUrl}>
              Download PDF
            </ExternalLink>
          </Line>
        ) : (
          <Line tone="muted">
            No resume file is configured yet. Ask Sumit for a copy.
          </Line>
        ),
      };
    case "clear":
      return { clear: true };
    case "sudo":
      return {
        output: (
          <Line tone="amber">
            {args.toLowerCase().includes("sandwich")
              ? "Okay."
              : "sudo: permission denied. Nice try."}
          </Line>
        ),
      };
    default:
      return {
        output: (
          <>
            <Line tone="error">command not found: {command}</Line>
            <Line tone="muted">Type help to see available commands.</Line>
          </>
        ),
      };
  }
}
