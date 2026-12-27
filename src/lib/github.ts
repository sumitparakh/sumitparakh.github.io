export interface GitHubStats {
  publicRepos: number;
  followers: number;
  joinedYear: number;
  fetchedAt: string;
}

export interface GitHubStatsSnapshot {
  publicRepos: number;
  followers: number;
  joinedYear: number;
  updatedAt: string;
}

export const GITHUB_USERNAME = "sumitparakh";

export const GITHUB_FALLBACK: GitHubStatsSnapshot = {
  publicRepos: 44,
  followers: 35,
  joinedYear: 2013,
  updatedAt: "2026-12-27",
};

const CACHE_KEY = "sp-github-stats";
const CACHE_TTL_MS = 60 * 60 * 1000;

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  created_at?: string;
}

function readCache(): GitHubStats | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as {
      data?: GitHubStats;
      cachedAt?: number;
    };

    if (
      parsed.data &&
      typeof parsed.cachedAt === "number" &&
      Date.now() - parsed.cachedAt < CACHE_TTL_MS
    ) {
      return parsed.data;
    }
  } catch {
    return null;
  }

  return null;
}

function writeCache(stats: GitHubStats): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data: stats, cachedAt: Date.now() }),
    );
  } catch {
    // Session storage can be unavailable; fetch still succeeds.
  }
}

export async function fetchGitHubStats(
  signal?: AbortSignal,
): Promise<GitHubStats> {
  const cached = readCache();
  if (cached) return cached;

  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const data = (await response.json()) as GitHubUserResponse;
  const joinedYear = data.created_at
    ? new Date(data.created_at).getUTCFullYear()
    : GITHUB_FALLBACK.joinedYear;

  const stats: GitHubStats = {
    publicRepos: data.public_repos ?? GITHUB_FALLBACK.publicRepos,
    followers: data.followers ?? GITHUB_FALLBACK.followers,
    joinedYear,
    fetchedAt: new Date().toISOString(),
  };

  writeCache(stats);
  return stats;
}
