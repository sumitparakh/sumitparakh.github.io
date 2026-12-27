"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { WordmarkMark } from "@/components/ui/LogoMark";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { useThemePreference } from "@/hooks/useTheme";
import { siteProfile } from "@/lib/content";
import { cycleMotion, motionLabel } from "@/lib/motion-preference";
import { NAV_ITEMS } from "@/lib/routes";
import { cycleTheme } from "@/lib/theme";
import { showToast } from "@/lib/ui-events";

export function Footer() {
  const { preference, resolved } = useThemePreference();
  const motion = useMotionPreference();

  function handleMotionCycle() {
    const next = cycleMotion();
    showToast(`Motion: ${motionLabel(next)}`);
  }

  function handleThemeCycle() {
    const next = cycleTheme();
    showToast(`Theme: ${next}`);
  }

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-title">
              <WordmarkMark className="wordmark-mark" />{" "}
              sumit parakh<span className="wordmark-dot">.</span>
            </p>
            <p className="footer-note">
              {siteProfile.role} at {siteProfile.company}. Built with Next.js as
              a static export, hash routed for GitHub Pages.
            </p>
          </div>

          <div>
            <p className="footer-col-title">Pages</p>
            <div className="footer-links">
              {NAV_ITEMS.map((item) => (
                <a key={item.route} className="footer-link" href={item.href}>
                  {item.label}
                </a>
              ))}
              <a
                className="footer-link"
                href="https://github.com/sumitparakh/sumitparakh.github.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source on GitHub
              </a>
            </div>
          </div>

          <div>
            <p className="footer-col-title">Elsewhere</p>
            <div className="footer-links">
              {siteProfile.socials.map((social) => (
                <a
                  key={social.label}
                  className="footer-link"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
              <a className="footer-link" href="/llms.txt">
                llms.txt
              </a>
              <a className="footer-link" href="/work.json">
                work.json
              </a>
            </div>
          </div>
        </div>

        <div className="footer-grid footer-controls-row">
          <div className="footer-controls">
            <p className="footer-col-title">Display</p>
            <button
              type="button"
              className="footer-control"
              onClick={handleThemeCycle}
              aria-label={`Theme: ${preference} (${resolved}). Switch theme`}
            >
              {preference === "system" ? (
                <Monitor size={15} strokeWidth={1.8} aria-hidden="true" />
              ) : resolved === "dark" ? (
                <Moon size={15} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Sun size={15} strokeWidth={1.8} aria-hidden="true" />
              )}
              <span>Theme: {preference}</span>
            </button>
            <button
              type="button"
              className="footer-control"
              onClick={handleMotionCycle}
              aria-label={`Motion: ${motionLabel(motion.preference)} (effective: ${motionLabel(motion.effective)}). Switch motion`}
            >
              <span className="kbd">∿</span>
              <span>
                Motion: {motionLabel(motion.preference)}
                {motion.preference !== motion.effective
                  ? ` (${motionLabel(motion.effective)})`
                  : ""}
              </span>
            </button>
          </div>

          <div className="footer-shortcuts">
            <p className="footer-col-title">Shortcuts</p>
            <div className="footer-shortcut-row">
              <span>Command palette</span>
              <span className="kbd">⌘K</span>
            </div>
            <div className="footer-shortcut-row">
              <span>Terminal overlay</span>
              <span className="kbd">Ctrl+`</span>
            </div>
            <div className="footer-shortcut-row">
              <span>Close dialog</span>
              <span className="kbd">Esc</span>
            </div>
          </div>

          <div className="footer-shortcuts">
            <p className="footer-col-title">For agents</p>
            <div className="footer-shortcut-row">
              <a className="footer-link" href="/llms.txt">
                llms.txt
              </a>
              <span className="kbd">profile</span>
            </div>
            <div className="footer-shortcut-row">
              <a className="footer-link" href="/llms-full.txt">
                llms-full.txt
              </a>
              <span className="kbd">archive</span>
            </div>
            <div className="footer-shortcut-row">
              <a className="footer-link" href="/work.json">
                work.json
              </a>
              <span className="kbd">json</span>
            </div>
          </div>
        </div>

        <div className="footer-base">
          <span>© 2026 {siteProfile.name}. All signal, no tracking.</span>
          <span>
            Static export / hash routing /{" "}
            <a
              className="footer-link"
              href="https://github.com/sumitparakh/sumitparakh.github.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              open source
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
