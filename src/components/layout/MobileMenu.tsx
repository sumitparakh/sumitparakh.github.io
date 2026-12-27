"use client";

import { Monitor, Moon, Search, Sun, TerminalSquare, X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { WordmarkMark } from "@/components/ui/LogoMark";
import { useThemePreference } from "@/hooks/useTheme";
import type { Route } from "@/lib/hash-router";
import { getNavRouteName, NAV_ITEMS } from "@/lib/routes";
import { siteProfile } from "@/lib/content";
import { cycleTheme } from "@/lib/theme";
import { openPalette, openTerminal, showToast } from "@/lib/ui-events";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  route: Route;
}

export function MobileMenu({ open, onClose, route }: MobileMenuProps) {
  const { preference, resolved } = useThemePreference();
  const activeRoute = getNavRouteName(route.name);

  function handlePalette() {
    onClose();
    openPalette();
  }

  function handleTerminal() {
    onClose();
    openTerminal();
  }

  function handleTheme() {
    const next = cycleTheme();
    showToast(`Theme: ${next}`);
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy="mobile-menu-title"
      className="mobile-menu-dialog"
    >
      <div className="mobile-menu-body">
        <div className="mobile-menu-head">
          <h2 id="mobile-menu-title" className="wordmark">
            <WordmarkMark className="wordmark-mark" />
            <span>
              sumit parakh<span className="wordmark-dot">.</span>
            </span>
          </h2>
          <button
            type="button"
            className="terminal-overlay-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-nav" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.route}
              className="mobile-nav-link"
              href={item.href}
              aria-current={activeRoute === item.route ? "page" : undefined}
              onClick={onClose}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mobile-menu-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handlePalette}
          >
            <Search size={16} strokeWidth={1.8} aria-hidden="true" />
            Search
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleTerminal}
          >
            <TerminalSquare size={16} strokeWidth={1.8} aria-hidden="true" />
            Terminal
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleTheme}
            aria-label={`Theme: ${preference} (${resolved}). Switch theme`}
          >
            {preference === "system" ? (
              <Monitor size={16} strokeWidth={1.8} aria-hidden="true" />
            ) : resolved === "dark" ? (
              <Moon size={16} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Sun size={16} strokeWidth={1.8} aria-hidden="true" />
            )}
            Theme: {preference}
          </button>
        </div>

        <div className="contact-links">
          {siteProfile.socials.map((social) => (
            <a
              key={social.label}
              className="contact-link"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </Dialog>
  );
}
