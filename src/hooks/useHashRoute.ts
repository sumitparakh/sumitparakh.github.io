"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  getHashSnapshot,
  getServerHashSnapshot,
  parseHash,
  subscribeHash,
  type Route,
} from "@/lib/hash-router";

export function useHashRoute(): Route {
  const hash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerHashSnapshot,
  );

  return useMemo(() => parseHash(hash), [hash]);
}
