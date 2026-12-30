"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  Code,
  Copy,
  ExternalLink,
  FileText,
  FolderKanban,
  Gauge,
  House,
  Layers,
  Mic,
  Search,
  SunMoon,
  TerminalSquare,
  UserRound,
  X,
} from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { useThemePreference } from "@/hooks/useTheme";
import { siteProfile, visibleProjects } from "@/lib/content";
import { navigate } from "@/lib/hash-router";
import { cycleMotion, motionLabel } from "@/lib/motion-preference";
import { normalizeSearch } from "@/lib/project-filter";
import { cycleTheme } from "@/lib/theme";
import { openTerminal, showToast } from "@/lib/ui-events";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  description?: string;
  keywords?: string;
  icon: ReactNode;
  shortcut?: string;
  run: () => void | Promise<void>;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

function isSubsequence(needle: string, haystack: string): boolean {
  let index = 0;
  for (const character of haystack) {
    if (character === needle[index]) index += 1;
    if (index === needle.length) return true;
  }
  return index === needle.length;
}

function matchScore(query: string, label: string, text: string): number {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) return 1;

  const terms = normalizedQuery.split(" ").filter(Boolean);
  const haystack = normalizeSearch(text);
  const labelText = normalizeSearch(label);
  const allTermsMatch = terms.every((term) => haystack.includes(term));

  if (!allTermsMatch) {
    return terms.length === 1 && isSubsequence(terms[0], labelText) ? 5 : 0;
  }

  let score = 10;
  if (labelText === normalizedQuery) score += 100;
  else if (labelText.startsWith(normalizedQuery)) score += 60;
  else if (labelText.includes(normalizedQuery)) score += 40;
  else if (terms.every((term) => labelText.includes(term))) score += 20;

  return score;
}

function Highlight({ text, query }: { text: string; query: string }) {
  const needle = query.trim();
  if (!needle) return <>{text}</>;

  const index = text.toLowerCase().indexOf(needle.toLowerCase());
  if (index === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + needle.length)}</mark>
      {text.slice(index + needle.length)}
    </>
  );
}

interface PalettePanelProps {
  onClose: () => void;
}

function PalettePanel({ onClose }: PalettePanelProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { preference: themePreference } = useThemePreference();
  const motion = useMotionPreference();

  const items = useMemo<PaletteItem[]>(() => {
    const list: PaletteItem[] = [
      {
        id: "nav-home",
        group: "Pages",
        label: "Home",
        description: "Domains, selected work, open source",
        keywords: "home start index domains",
        icon: <House size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => navigate("/"),
      },
      {
        id: "nav-work",
        group: "Pages",
        label: "Work",
        description: "Interactive project explorer",
        keywords: "projects portfolio explorer timeline",
        icon: <Layers size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => navigate("/work"),
      },
      {
        id: "nav-open-source",
        group: "Pages",
        label: "Open source",
        description: "Merged PRs, created tools, and docs",
        keywords: "oss github contributions repositories",
        icon: <Code size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => navigate("/open-source"),
      },
      {
        id: "nav-talks",
        group: "Pages",
        label: "Talks",
        description: "Public talks and internal trainings",
        keywords: "speaking presentations trainings internal public",
        icon: <Mic size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => navigate("/talks"),
      },
      {
        id: "nav-about",
        group: "Pages",
        label: "About",
        description: "Bio, skills, experience, contact",
        keywords: "bio experience contact",
        icon: <UserRound size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => navigate("/about"),
      },
    ];

    for (const project of visibleProjects) {
      list.push({
        id: `project-${project.slug}`,
        group: "Projects",
        label: project.title,
        description: `${project.year} / ${project.role}`,
        keywords: `${project.slug} ${project.tags.join(" ")} ${project.stack.join(" ")}`,
        icon: <FolderKanban size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => navigate(`/work/${project.slug}`),
      });
    }

    list.push(
      {
        id: "action-terminal",
        group: "Actions",
        label: "Open terminal",
        description: "Run commands in the portfolio terminal",
        keywords: "terminal shell console commands",
        icon: <TerminalSquare size={17} strokeWidth={1.8} aria-hidden="true" />,
        shortcut: "Ctrl+`",
        run: () => openTerminal(),
      },
      {
        id: "action-theme",
        group: "Actions",
        label: "Cycle theme",
        description: `Currently ${themePreference}. Switch dark, light, or system.`,
        keywords: "theme dark light mode appearance",
        icon: <SunMoon size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => {
          const next = cycleTheme();
          showToast(`Theme: ${next}`);
        },
      },
      {
        id: "action-motion",
        group: "Actions",
        label: "Cycle motion",
        description: `Currently ${motionLabel(motion.preference)}. Switch standard, reduced, or off.`,
        keywords: "motion animation reduce accessibility",
        icon: <Gauge size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => {
          const next = cycleMotion();
          showToast(`Motion: ${motionLabel(next)}`);
        },
      },
    );

    if (siteProfile.email) {
      const email = siteProfile.email;
      list.push({
        id: "action-copy-email",
        group: "Actions",
        label: "Copy email address",
        description: email,
        keywords: "email contact copy",
        icon: <Copy size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(email);
            showToast("Email copied to clipboard");
          } catch {
            showToast("Could not copy. Select the email manually.");
          }
        },
      });
    }

    for (const social of siteProfile.socials) {
      list.push({
        id: `link-${social.label.toLowerCase()}`,
        group: "Links",
        label: `${social.label}${social.handle ? ` ${social.handle}` : ""}`,
        description: social.href.replace(/^https?:\/\//, ""),
        keywords: `${social.label} social profile`,
        icon: <ExternalLink size={17} strokeWidth={1.8} aria-hidden="true" />,
        run: () => {
          window.open(social.href, "_blank", "noopener,noreferrer");
        },
      });
    }

    list.push({
      id: "link-llms",
      group: "Links",
      label: "llms.txt",
      description: "Machine-readable profile summary",
      keywords: "llm agent ai text",
      icon: <FileText size={17} strokeWidth={1.8} aria-hidden="true" />,
      run: () => {
        window.open("/llms.txt", "_blank", "noopener,noreferrer");
      },
    });

    return list;
  }, [motion.preference, themePreference]);

  const filteredItems = useMemo(() => {
    const normalized = normalizeSearch(query);
    if (!normalized) return items;

    return items
      .map((item, index) => ({
        item,
        index,
        score: matchScore(
          normalized,
          item.label,
          `${item.label} ${item.description ?? ""} ${item.keywords ?? ""} ${item.group}`,
        ),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map((entry) => entry.item);
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<string, PaletteItem[]>();
    for (const item of filteredItems) {
      const existing = map.get(item.group) ?? [];
      existing.push(item);
      map.set(item.group, existing);
    }
    return Array.from(map.entries()).map(([name, groupItems]) => ({
      name,
      items: groupItems,
    }));
  }, [filteredItems]);

  const flatItems = useMemo(
    () => groups.flatMap((group) => group.items),
    [groups],
  );

  const clampedIndex = Math.min(
    activeIndex,
    Math.max(flatItems.length - 1, 0),
  );
  const activeItem = flatItems[clampedIndex];

  useEffect(() => {
    if (!activeItem) return;
    const element = document.getElementById(
      `palette-option-${activeItem.id}`,
    );
    element?.scrollIntoView({ block: "nearest" });
  }, [activeItem]);

  const runItem = useCallback(
    (item: PaletteItem | undefined) => {
      if (!item) return;
      onClose();
      try {
        const result = item.run();
        if (result instanceof Promise) {
          result.catch(() => showToast("Action failed"));
        }
      } catch {
        showToast("Action failed");
      }
    },
    [onClose],
  );

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (flatItems.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % flatItems.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) => (index - 1 + flatItems.length) % flatItems.length,
      );
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(flatItems.length - 1);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      runItem(activeItem);
    }
  }

  let runningIndex = -1;

  return (
    <div className="palette-panel">
      <div className="palette-input-row">
        <Search
          size={17}
          strokeWidth={1.8}
          className="palette-input-icon"
          aria-hidden="true"
        />
        <label htmlFor="palette-input" className="sr-only">
          Search commands and projects
        </label>
        <input
          ref={inputRef}
          id="palette-input"
          data-dialog-autofocus=""
          className="palette-input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-autocomplete="list"
          aria-activedescendant={
            activeItem ? `palette-option-${activeItem.id}` : undefined
          }
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search pages, projects, actions, links"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
        />
        <button
          type="button"
          className="palette-close"
          onClick={onClose}
          aria-label="Close command palette"
        >
          <X size={15} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div
        id="palette-results"
        className="palette-results"
        role="listbox"
        aria-label="Commands, pages, projects, and links"
      >
        {groups.length === 0 ? (
          <p className="palette-empty" role="status">
            No matches for &quot;{query}&quot;. Try &quot;work&quot;,
            &quot;theme&quot;, or &quot;gliffy&quot;.
          </p>
        ) : (
          groups.map((group, groupIndex) => {
            const groupLabelId = `palette-group-${groupIndex}`;
            return (
              <div
                key={group.name}
                className="palette-group"
                role="group"
                aria-labelledby={groupLabelId}
              >
                <p id={groupLabelId} className="palette-group-label">
                  {group.name}
                </p>
                {group.items.map((item) => {
                  runningIndex += 1;
                  const index = runningIndex;
                  const selected = index === clampedIndex;
                  return (
                    <button
                      key={item.id}
                      id={`palette-option-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      tabIndex={-1}
                      className="palette-item"
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => runItem(item)}
                    >
                      <span className="palette-item-icon">{item.icon}</span>
                      <span className="palette-item-text">
                        <span className="palette-item-label">
                          <Highlight text={item.label} query={query} />
                        </span>
                        {item.description ? (
                          <span className="palette-item-desc">
                            {item.description}
                          </span>
                        ) : null}
                      </span>
                      {item.shortcut ? (
                        <span className="kbd palette-item-shortcut">
                          {item.shortcut}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            );
          })
        )}
      </div>

      <div className="palette-footer">
        <span className="palette-hint">
          <span className="kbd">↑</span>
          <span className="kbd">↓</span>
          navigate
        </span>
        <span className="palette-hint">
          <span className="kbd">↵</span>
          select
        </span>
        <span className="palette-hint">
          <span className="kbd">Esc</span>
          close
        </span>
        <span className="palette-hint">
          <span className="kbd">⌘K</span>
          toggle
        </span>
      </div>
    </div>
  );
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy="palette-title"
      className="palette-dialog"
    >
      <h2 id="palette-title" className="sr-only">
        Command palette
      </h2>
      {open ? <PalettePanel onClose={onClose} /> : null}
    </Dialog>
  );
}
