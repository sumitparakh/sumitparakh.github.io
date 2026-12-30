"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import clsx from "clsx";
import {
  runTerminalCommand,
  TERMINAL_COMMAND_NAMES,
} from "./commands";

interface TerminalProps {
  variant?: "inline" | "overlay";
  autoFocus?: boolean;
  className?: string;
}

interface Entry {
  id: number;
  prompt?: string;
  output?: ReactNode;
}

const HISTORY_KEY = "sp-terminal-history";
const PROMPT = "sumit@portfolio:~$";

function InitialBanner() {
  return (
    <>
      <p className="terminal-prompt-line">
        <span className="terminal-prompt-user">{PROMPT}</span>
        <span className="terminal-cursor" aria-hidden="true" />
      </p>
      <p className="terminal-line terminal-line--accent">
        Welcome to the Sumit Parakh portfolio terminal.
      </p>
      <p className="terminal-line">
        Type <span className="terminal-line--amber">help</span> to list
        commands. Try{" "}
        <span className="terminal-line--amber">projects</span>,{" "}
        <span className="terminal-line--amber">open gliffy-forge-native</span>, or{" "}
        <span className="terminal-line--amber">theme light</span>.
      </p>
    </>
  );
}

function loadHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    return [];
  }
  return [];
}

function saveHistory(history: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(history.slice(-50)),
    );
  } catch {
    // Ignore storage failures; history still works for this session.
  }
}

function commonPrefix(values: string[]): string {
  if (values.length === 0) return "";
  let prefix = values[0];
  for (const value of values.slice(1)) {
    while (!value.startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }
  return prefix;
}

export function Terminal({
  variant = "inline",
  autoFocus = false,
  className,
}: TerminalProps) {
  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: 0, output: <InitialBanner /> },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(() => loadHistory());
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTop = log.scrollHeight;
  }, [entries]);

  function appendHistory(value: string) {
    setHistory((previous) => {
      const next = [...previous, value].slice(-50);
      saveHistory(next);
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    const result = runTerminalCommand(raw);

    if (result.clear) {
      setEntries([]);
    } else {
      const id = nextIdRef.current;
      nextIdRef.current += 1;
      setEntries((previous) => [
        ...previous,
        { id, prompt: raw, output: result.output },
      ]);
    }

    appendHistory(raw);
    setInput("");
    setHistoryIndex(-1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      if (history.length === 0) return;
      event.preventDefault();
      const nextIndex =
        historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] ?? "");
      return;
    }

    if (event.key === "ArrowDown") {
      if (historyIndex < 0) return;
      event.preventDefault();
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex] ?? "");
      }
      return;
    }

    if (event.key === "Tab") {
      if (input.includes(" ")) return;
      const prefix = input.trim().toLowerCase();
      if (!prefix) return;
      const matches = TERMINAL_COMMAND_NAMES.filter((name) =>
        name.startsWith(prefix),
      );
      if (matches.length === 0) return;
      event.preventDefault();
      if (matches.length === 1) {
        setInput(`${matches[0]} `);
        return;
      }
      const prefixMatch = commonPrefix(matches);
      if (prefixMatch.length > prefix.length) {
        setInput(prefixMatch);
      }
    }
  }

  function handleRootClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("a, button, input")) return;
    inputRef.current?.focus();
  }

  return (
    <div
      className={clsx("terminal", `terminal--${variant}`, className)}
      onClick={handleRootClick}
    >
      <div
        ref={logRef}
        className="terminal-log"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="terminal-entry">
            {entry.prompt ? (
              <p className="terminal-prompt-line">
                <span className="terminal-prompt-user">{PROMPT}</span>{" "}
                <span>{entry.prompt}</span>
              </p>
            ) : null}
            {entry.output ? (
              <div className="terminal-output">{entry.output}</div>
            ) : null}
          </div>
        ))}
      </div>
      <form className="terminal-input-row" onSubmit={handleSubmit}>
        <label htmlFor={`terminal-input-${variant}`} className="sr-only">
          Terminal command
        </label>
        <span className="terminal-input-prompt" aria-hidden="true">
          {PROMPT}
        </span>
        <input
          ref={inputRef}
          id={`terminal-input-${variant}`}
          data-dialog-autofocus={autoFocus ? "" : undefined}
          className="terminal-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type help"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="send"
        />
      </form>
    </div>
  );
}
