"use client";

import { useState } from "react";
import { Menu, Monitor, Moon, Search, Sun, TerminalSquare } from "lucide-react";
import { WordmarkMark } from "@/components/ui/LogoMark";
import { useThemePreference } from "@/hooks/useTheme";
import type { Route } from "@/lib/hash-router";
import { getNavRouteName, NAV_ITEMS } from "@/lib/routes";
import { cycleTheme } from "@/lib/theme";
import { openPalette, openTerminal, showToast } from "@/lib/ui-events";
import { MobileMenu } from "./MobileMenu";

export function Header({ route }: { route: Route }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { preference, resolved } = useThemePreference();
  const activeRoute = getNavRouteName(route.name);

  function handleThemeCycle() {
    const next = cycleTheme();
    showToast(`Theme: ${next}`);
  }

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <div className="header-brand-group">
          <a className="wordmark" href="#/">
            <WordmarkMark className="wordmark-mark" />
            <span>
              sumit parakh<span className="wordmark-dot">.</span>
            </span>
          </a>
          <nav className="primary-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                className="nav-link"
                href={item.href}
                aria-current={activeRoute === item.route ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="header-shortcut"
            onClick={openPalette}
            aria-label="Open command palette with Command or Control plus K"
          >
            <Search size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Search</span>
            <span className="kbd" aria-hidden="true">
              ⌘K
            </span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={handleThemeCycle}
            aria-label={`Theme: ${preference} (${resolved}). Switch theme`}
            title={`Theme: ${preference}`}
          >
            {preference === "system" ? (
              <Monitor size={16} strokeWidth={1.8} aria-hidden="true" />
            ) : resolved === "dark" ? (
              <Moon size={16} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Sun size={16} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="icon-btn header-terminal-btn"
            onClick={openTerminal}
            title="Open terminal (Ctrl+`)"
            aria-label="Open terminal overlay"
          >
            <TerminalSquare size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>Terminal</span>
          </button>

          <a
            className="icon-btn"
            href="https://github.com/sumitparakh"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sumit Parakh on GitHub"
            title="GitHub"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 13L13 3M13 3H5.5M13 3V10.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <Menu size={17} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        route={route}
      />
    </header>
  );
}
