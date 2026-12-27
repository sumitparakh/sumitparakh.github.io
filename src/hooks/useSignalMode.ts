"use client";

import { useSyncExternalStore } from "react";
import {
  getSignalServerSnapshot,
  getSignalSnapshot,
  subscribeSignal,
} from "@/lib/ui-events";

export function useSignalMode(): boolean {
  return useSyncExternalStore(
    subscribeSignal,
    getSignalSnapshot,
    getSignalServerSnapshot,
  );
}
