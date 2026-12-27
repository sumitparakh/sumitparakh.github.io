"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchGitHubStats,
  GITHUB_FALLBACK,
  type GitHubStats,
} from "@/lib/github";

export type GitHubStatsStatus = "loading" | "ready" | "error";

export interface GitHubStatsState {
  status: GitHubStatsStatus;
  stats: GitHubStats;
  live: boolean;
  retry: () => void;
}

export function useGitHubStats(): GitHubStatsState {
  const [status, setStatus] = useState<GitHubStatsStatus>("loading");
  const [stats, setStats] = useState<GitHubStats>({
    publicRepos: GITHUB_FALLBACK.publicRepos,
    followers: GITHUB_FALLBACK.followers,
    joinedYear: GITHUB_FALLBACK.joinedYear,
    fetchedAt: GITHUB_FALLBACK.updatedAt,
  });
  const [live, setLive] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    let active = true;

    fetchGitHubStats(controller.signal)
      .then((next) => {
        if (!active) return;
        setStats(next);
        setLive(true);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setStats({
          publicRepos: GITHUB_FALLBACK.publicRepos,
          followers: GITHUB_FALLBACK.followers,
          joinedYear: GITHUB_FALLBACK.joinedYear,
          fetchedAt: GITHUB_FALLBACK.updatedAt,
        });
        setLive(false);
        setStatus("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((value) => value + 1);
  }, []);

  return { status, stats, live, retry };
}
