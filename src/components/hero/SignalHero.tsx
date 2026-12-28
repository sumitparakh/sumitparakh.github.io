"use client";

import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Pause,
  Play,
  TerminalSquare,
} from "lucide-react";
import { siteProfile, visibleProjects } from "@/lib/content";
import { buildHash } from "@/lib/hash-router";
import { openTerminal } from "@/lib/ui-events";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import type { Project } from "@content/types";

const ORIGIN_X = 94;
const NOW_X = 860;
const TRACK_START = ORIGIN_X;
const TRACK_WIDTH = NOW_X - ORIGIN_X;

interface Lane {
  y: number;
  riser: number;
  startY: number;
  endX: number;
  stations: number[];
}

const LANES: Lane[] = [
  { y: 60, riser: 138, startY: 234, endX: NOW_X, stations: [510, 670] },
  { y: 142, riser: 166, startY: 242, endX: 704, stations: [430, 570] },
  { y: 358, riser: 166, startY: 258, endX: 648, stations: [380, 520] },
  { y: 440, riser: 138, startY: 266, endX: 578, stations: [310, 450] },
];

interface ChannelMilestone {
  label: string;
  date: string;
  x: number;
}

interface Channel {
  project: Project;
  index: number;
  code: string;
  label: string;
  lane: Lane;
  path: string;
  milestones: ChannelMilestone[];
}

function lanePath(lane: Lane): string {
  const radius = 12;
  const goingUp = lane.y < lane.startY;
  const startCornerY = goingUp ? lane.startY - radius : lane.startY + radius;
  const laneCornerY = goingUp ? lane.y + radius : lane.y - radius;

  return [
    `M ${ORIGIN_X} ${lane.startY}`,
    `H ${lane.riser - radius}`,
    `Q ${lane.riser} ${lane.startY} ${lane.riser} ${startCornerY}`,
    `V ${laneCornerY}`,
    `Q ${lane.riser} ${lane.y} ${lane.riser + radius} ${lane.y}`,
    `H ${lane.endX}`,
  ].join(" ");
}

function trackPct(x: number): number {
  return Math.min(100, Math.max(0, ((x - TRACK_START) / TRACK_WIDTH) * 100));
}

function statusLabel(status: Project["status"]): string {
  switch (status) {
    case "active":
      return "LIVE · NOW";
    case "shipped":
      return "SHIPPED";
    case "maintained":
      return "MAINTAINED";
    case "archived":
      return "ARCHIVED";
    case "experimental":
      return "EXPERIMENTAL";
  }
}

const channels: Channel[] = visibleProjects
  .slice(0, LANES.length)
  .map((project, index) => {
    const lane = LANES[index];
    const signal = project.signal;
    const milestones = (signal?.milestones ?? [
      { date: project.year, label: project.status },
    ])
      .slice(0, lane.stations.length)
      .map((milestone, milestoneIndex) => ({
        ...milestone,
        x: lane.stations[milestoneIndex],
      }));

    return {
      project,
      index,
      code: signal?.code ?? String(index + 1).padStart(2, "0"),
      label: signal?.label ?? project.title,
      lane,
      path: lanePath(lane),
      milestones,
    };
  });

const publicRepos =
  siteProfile.stats.find((stat) => stat.label.toLowerCase() === "public repos")
    ?.value ?? "44";

export function SignalHero() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const { effective } = useMotionPreference();

  const running = effective === "standard" && !paused;
  const activeChannel =
    channels.find((channel) => channel.project.slug === activeSlug) ?? null;

  function activate(slug: string) {
    setActiveSlug(slug);
  }

  function deactivate(slug: string) {
    setActiveSlug((current) => (current === slug ? null : current));
  }

  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-copy">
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

        <p className="hero-positioning">{siteProfile.shortBio}</p>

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
          <span>{siteProfile.handle} on GitHub since 2013</span>
        </p>

        <p className="hero-bio">
          I care about tools that make engineering work clearer, faster, and
          easier to hand off.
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
        <figure
          className="signal-map"
          aria-labelledby="signal-map-title"
          data-active={activeSlug ?? undefined}
          data-running={running ? "true" : "false"}
        >
          <div className="signal-map-head">
            <span className="instrument-title">
              <span className="instrument-status-dot" aria-hidden="true" />
              signal.router // lines of work
            </span>
            <span className="signal-map-controls">
              <span className="meta signal-map-count">
                {String(channels.length).padStart(2, "0")} channels
              </span>
              <button
                type="button"
                className="instrument-control"
                aria-label={
                  paused
                    ? "Resume signal pulses"
                    : "Pause signal pulses"
                }
                aria-pressed={paused}
                title={paused ? "Resume signal pulses" : "Pause signal pulses"}
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? (
                  <Play size={14} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Pause size={14} strokeWidth={1.8} aria-hidden="true" />
                )}
              </button>
            </span>
          </div>

          <div className="signal-map-canvas">
            <svg
              className="signal-svg"
              viewBox="0 0 960 500"
              role="group"
              aria-labelledby="signal-map-title signal-map-desc"
            >
              <title id="signal-map-title">
                Map of Sumit Parakh&apos;s lines of work
              </title>
              <desc id="signal-map-desc">
                A signal routing schematic. A career line arrives at a GitHub
                source from 2013, where {channels.length} channels branch out:{" "}
                {channels
                  .map(
                    (channel) =>
                      `${channel.code} ${channel.label} (${channel.project.year})`,
                  )
                  .join(", ")}
                . A neutral career line runs to now with {publicRepos} public
                repos.
              </desc>

              <g className="signal-now" aria-hidden="true">
                <path d={`M ${NOW_X} 34 V 486`} />
                <text
                  x={NOW_X}
                  y="22"
                  textAnchor="middle"
                  className="signal-lbl-now"
                >
                  NOW
                </text>
              </g>

              <g className="signal-origin" aria-hidden="true">
                <path className="signal-origin-line" d="M 0 250 H 40" />
                <text
                  x="2"
                  y="236"
                  textAnchor="start"
                  className="signal-lbl-date"
                >
                  career
                </text>
                <text
                  x="68"
                  y="204"
                  textAnchor="middle"
                  className="signal-lbl-strong"
                >
                  GitHub
                </text>
                <text
                  x="68"
                  y="302"
                  textAnchor="middle"
                  className="signal-lbl-date"
                >
                  since 2013
                </text>
                <rect
                  className="signal-origin-block"
                  x="42"
                  y="218"
                  width="52"
                  height="64"
                  rx="12"
                />
                <path
                  className="signal-origin-glyph"
                  d="M 52 250 C 58 237 63 237 68 250 S 78 263 84 250"
                />
              </g>

              <g className="signal-base" aria-hidden="true">
                <path
                  className="signal-base-line"
                  d={`M ${ORIGIN_X} 250 H ${NOW_X}`}
                />
                <text
                  x={NOW_X - 10}
                  y="230"
                  textAnchor="end"
                  className="signal-metric"
                >
                  {publicRepos} public repos
                </text>
                <circle
                  className="signal-base-dot"
                  cx={NOW_X}
                  cy="250"
                  r="4"
                />
              </g>

              {channels.map((channel) => {
                const isActive = activeSlug === channel.project.slug;
                const projectHref = buildHash(`/work/${channel.project.slug}`);
                const routeStyle = { "--i": channel.index } as CSSProperties;

                return (
                  <a
                    key={channel.project.slug}
                    href={projectHref}
                    className={`signal-route${isActive ? " is-active" : ""}`}
                    data-channel={channel.index}
                    style={routeStyle}
                    aria-label={`${channel.code} ${channel.label}, ${channel.project.year}. Open case study: ${channel.project.title}`}
                    onPointerEnter={() => activate(channel.project.slug)}
                    onPointerLeave={() => deactivate(channel.project.slug)}
                    onFocus={() => activate(channel.project.slug)}
                    onBlur={() => deactivate(channel.project.slug)}
                  >
                    <path className="signal-route-hit" d={channel.path} />
                    <path className="signal-route-casing" d={channel.path} />
                    <path
                      id={`signal-path-${channel.index}`}
                      className="signal-route-line"
                      d={channel.path}
                      pathLength={1}
                    />
                    <rect
                      className="signal-route-cap"
                      x={channel.lane.endX - 3}
                      y={channel.lane.y - 11}
                      width="4"
                      height="22"
                      rx="2"
                    />

                    {channel.milestones.map((milestone) => (
                      <g key={`${milestone.label}-${milestone.x}`}>
                        <rect
                          className="signal-station-pad"
                          x={milestone.x - 4.5}
                          y={channel.lane.y - 4.5}
                          width="9"
                          height="9"
                          rx="2"
                        />
                        <text
                          x={milestone.x}
                          y={channel.lane.y - 16}
                          textAnchor="middle"
                          className="signal-lbl-name"
                        >
                          {milestone.label}
                        </text>
                        <text
                          x={milestone.x}
                          y={channel.lane.y - 34}
                          textAnchor="middle"
                          className="signal-lbl-date"
                        >
                          {milestone.date}
                        </text>
                      </g>
                    ))}

                    <circle
                      className="signal-route-end"
                      cx={channel.lane.endX}
                      cy={channel.lane.y}
                      r={channel.project.status === "active" ? 5 : 4}
                    />
                    {channel.project.status === "active" ? (
                      <circle
                        className="signal-live-ring"
                        cx={channel.lane.endX}
                        cy={channel.lane.y}
                        r="7"
                      />
                    ) : null}

                    <g
                      className="signal-badge"
                      transform={`translate(${channel.lane.endX + 34} ${channel.lane.y})`}
                    >
                      <rect x="-18" y="-13" width="36" height="26" rx="7" />
                      <text textAnchor="middle" y="1">
                        {channel.code}
                      </text>
                    </g>

                    {running ? (
                      <circle className="signal-pulse" r="3.4">
                        <animateMotion
                          dur={`${6 + channel.index * 0.8}s`}
                          begin={`${-channel.index * 1.7}s`}
                          repeatCount="indefinite"
                          rotate="0"
                        >
                          <mpath href={`#signal-path-${channel.index}`} />
                        </animateMotion>
                      </circle>
                    ) : null}
                  </a>
                );
              })}
            </svg>
          </div>

          <div
            className="signal-readout"
            data-channel={activeChannel?.index}
          >
            {activeChannel ? (
              <>
                <div className="signal-readout-copy">
                  <span className="meta signal-readout-meta">
                    CH {activeChannel.code} / {activeChannel.label} ·{" "}
                    {activeChannel.project.year}
                  </span>
                  <p className="signal-readout-title">
                    {activeChannel.project.title}
                  </p>
                  <p className="signal-readout-note">
                    {activeChannel.project.outcome ??
                      activeChannel.project.summary}
                  </p>
                </div>
                <span className="signal-readout-status">
                  {statusLabel(activeChannel.project.status)}
                </span>
              </>
            ) : (
              <>
                <div className="signal-readout-copy">
                  <span className="meta signal-readout-meta">
                    SIGNAL MAP · {String(channels.length).padStart(2, "0")}{" "}
                    CHANNELS
                  </span>
                  <p className="signal-readout-title">
                    Hover or focus a channel to isolate its line.
                  </p>
                  <p className="signal-readout-note">
                    Click any line, port, or guide row to open its case study.
                  </p>
                </div>
                <span className="signal-readout-status">2013 → NOW</span>
              </>
            )}
          </div>
        </figure>
      </div>

      <div className="hero-guide">
        <div className="signal-guide-head">
          <span className="meta">LINES OF WORK</span>
          <span className="meta">2013 — NOW</span>
        </div>
        <ul className="signal-guide-list">
          {channels.map((channel) => {
            const isActive = activeSlug === channel.project.slug;
            const endPct = trackPct(channel.lane.endX);

            return (
              <li key={channel.project.slug}>
                <a
                  href={buildHash(`/work/${channel.project.slug}`)}
                  className="channel-row"
                  data-channel={channel.index}
                  data-active={isActive ? "true" : undefined}
                  aria-label={`${channel.code} ${channel.label}, ${channel.project.year}. Open case study: ${channel.project.title}`}
                  onPointerEnter={() => activate(channel.project.slug)}
                  onPointerLeave={() => deactivate(channel.project.slug)}
                  onFocus={() => activate(channel.project.slug)}
                  onBlur={() => deactivate(channel.project.slug)}
                >
                  <span className="channel-row-head">
                    <span className="channel-port" aria-hidden="true">
                      {channel.code}
                    </span>
                    <span className="channel-period">
                      {channel.project.year}
                    </span>
                    <ArrowUpRight
                      className="channel-arrow"
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="channel-name">{channel.label}</span>
                  <span className="channel-track" aria-hidden="true">
                    <i
                      className="channel-run"
                      style={{ width: `${endPct}%` }}
                    />
                    {channel.milestones.map((milestone) => (
                      <i
                        key={`${milestone.label}-${milestone.x}`}
                        className="channel-stop"
                        style={{ left: `${trackPct(milestone.x)}%` }}
                      />
                    ))}
                    {channel.project.status === "active" ? (
                      <i
                        className="channel-live"
                        style={{ left: `${endPct}%` }}
                      />
                    ) : (
                      <i
                        className="channel-stop channel-stop--end"
                        style={{ left: `${endPct}%` }}
                      />
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="signal-guide-hint meta">
          <span className="signal-guide-hint--desktop">
            Hover to isolate · click to open the case study
          </span>
          <span className="signal-guide-hint--mobile">
            Tap a channel to open its case study
          </span>
        </p>
      </div>
    </section>
  );
}
