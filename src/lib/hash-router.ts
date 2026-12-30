export type RouteName =
  | "home"
  | "work"
  | "caseStudy"
  | "openSource"
  | "talks"
  | "about"
  | "notFound";

export interface Route {
  name: RouteName;
  path: string;
  slug?: string;
  query: Record<string, string>;
}

type QueryInput = Record<string, string | undefined | null>;

type Listener = () => void;

const listeners = new Set<Listener>();
let initialized = false;

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function parseQuery(queryString: string): Record<string, string> {
  const query: Record<string, string> = {};
  if (!queryString) return query;

  const normalized = queryString.startsWith("?")
    ? queryString.slice(1)
    : queryString;
  const params = new URLSearchParams(normalized);

  for (const [key, value] of params.entries()) {
    if (value !== "") query[key] = value;
  }

  return query;
}

export function parseHash(hash: string): Route {
  let raw = hash || "";
  if (raw.startsWith("#")) raw = raw.slice(1);

  const queryIndex = raw.indexOf("?");
  const pathPart = queryIndex >= 0 ? raw.slice(0, queryIndex) : raw;
  const query = parseQuery(
    queryIndex >= 0 ? raw.slice(queryIndex + 1) : "",
  );

  const segments = pathPart
    .split("/")
    .filter(Boolean)
    .map(safeDecode);

  if (segments.length === 0) {
    return { name: "home", path: "/", query };
  }

  if (segments[0] === "work") {
    if (segments.length === 1) {
      return { name: "work", path: "/work", query };
    }
    if (segments.length === 2) {
      return {
        name: "caseStudy",
        path: `/work/${segments[1]}`,
        slug: segments[1],
        query,
      };
    }
  }

  if (segments[0] === "open-source" && segments.length === 1) {
    return { name: "openSource", path: "/open-source", query };
  }

  if (segments[0] === "talks" && segments.length === 1) {
    return { name: "talks", path: "/talks", query };
  }

  if (segments[0] === "about" && segments.length === 1) {
    return { name: "about", path: "/about", query };
  }

  return {
    name: "notFound",
    path: `/${segments.join("/")}`,
    query,
  };
}

function normalizePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return "/";

  const segments = trimmed
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(safeDecode(segment)));

  return `/${segments.join("/")}`;
}

export function buildHash(path: string, query?: QueryInput): string {
  const normalizedPath = normalizePath(path);
  const params = new URLSearchParams();

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;
      if (value.trim() === "") continue;
      params.set(key, value);
    }
  }

  const queryString = params.toString();
  return `#${normalizedPath}${queryString ? `?${queryString}` : ""}`;
}

function emit(): void {
  for (const listener of listeners) listener();
}

function ensureHashListener(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  window.addEventListener("hashchange", emit);
}

export function subscribeHash(listener: Listener): () => void {
  ensureHashListener();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getHashSnapshot(): string {
  if (typeof window === "undefined") return "";
  return window.location.hash;
}

export function getServerHashSnapshot(): string {
  return "";
}

export function navigate(
  path: string,
  query?: QueryInput,
  options: { replace?: boolean } = {},
): void {
  if (typeof window === "undefined") return;

  const hash = buildHash(path, query);

  if (options.replace) {
    const nextUrl = `${window.location.pathname}${window.location.search}${hash}`;
    window.history.replaceState(null, "", nextUrl);
    emit();
    return;
  }

  if (window.location.hash === hash) {
    emit();
    return;
  }

  window.location.hash = hash;
}

export function navigateHome(): void {
  navigate("/");
}

export function isHomeHash(hash: string): boolean {
  return parseHash(hash).name === "home";
}
