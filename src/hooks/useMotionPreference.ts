"use client";

import { useSyncExternalStore } from "react";
import {
  getMotionServerSnapshot,
  getMotionSnapshot,
  parseMotionSnapshot,
  subscribeMotion,
  type EffectiveMotion,
  type MotionPreference,
} from "@/lib/motion-preference";

export function useMotionPreference(): {
  preference: MotionPreference;
  effective: EffectiveMotion;
} {
  const snapshot = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot,
  );

  return parseMotionSnapshot(snapshot);
}
