"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface CopyState {
  copied: boolean;
  error: boolean;
  copy: (value: string) => Promise<boolean>;
}

export function useCopy(resetMs = 2000): CopyState {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = useCallback(
    async (value: string): Promise<boolean> => {
      try {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setError(false);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), resetMs);
        return true;
      } catch {
        setCopied(false);
        setError(true);
        return false;
      }
    },
    [resetMs],
  );

  return { copied, error, copy };
}
