export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export const THEME_STORAGE_KEY = "sp-theme";

type Listener = () => void;

const listeners = new Set<Listener>();
let mediaBound = false;

function isThemePreference(value: string | null): value is ThemePreference {
  return value === "dark" || value === "light" || value === "system";
}

export function getStoredTheme(): ThemePreference {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(stored) ? stored : "dark";
  } catch {
    return "dark";
  }
}

function systemPrefersDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return true;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === "system") {
    return systemPrefersDark() ? "dark" : "light";
  }
  return preference;
}

export function getThemeSnapshot(): string {
  const preference = getStoredTheme();
  return `${preference}|${resolveTheme(preference)}`;
}

export function getThemeServerSnapshot(): string {
  return "dark|dark";
}

export function parseThemeSnapshot(snapshot: string): {
  preference: ThemePreference;
  resolved: ResolvedTheme;
} {
  const [preference, resolved] = snapshot.split("|");
  return {
    preference: isThemePreference(preference) ? preference : "dark",
    resolved: resolved === "light" ? "light" : "dark",
  };
}

export function applyTheme(): void {
  if (typeof document === "undefined") return;

  const preference = getStoredTheme();
  const resolved = resolveTheme(preference);
  const root = document.documentElement;

  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
  root.style.colorScheme = resolved;

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) {
    meta.content = resolved === "dark" ? "#070a08" : "#f4f1e7";
  }
}

function emit(): void {
  for (const listener of listeners) listener();
}

function handleSystemChange(): void {
  applyTheme();
  emit();
}

export function subscribeTheme(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined" && !mediaBound) {
    mediaBound = true;
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleSystemChange);
  }

  return () => {
    listeners.delete(listener);
  };
}

export function setThemePreference(next: ThemePreference): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the theme still applies for this session.
    }
  }
  applyTheme();
  emit();
}

export function cycleTheme(): ThemePreference {
  const current = getStoredTheme();
  const next: ThemePreference =
    current === "dark" ? "light" : current === "light" ? "system" : "dark";
  setThemePreference(next);
  return next;
}
