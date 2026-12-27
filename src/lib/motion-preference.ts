export type MotionPreference = "standard" | "reduced" | "off";
export type EffectiveMotion = "standard" | "reduced" | "off";

export const MOTION_STORAGE_KEY = "sp-motion";

type Listener = () => void;

const listeners = new Set<Listener>();
let mediaBound = false;

function isMotionPreference(value: string | null): value is MotionPreference {
  return value === "standard" || value === "reduced" || value === "off";
}

export function getStoredMotion(): MotionPreference {
  if (typeof window === "undefined") return "standard";
  try {
    const stored = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return isMotionPreference(stored) ? stored : "standard";
  } catch {
    return "standard";
  }
}

function systemPrefersReduced(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function resolveMotion(
  preference: MotionPreference,
): EffectiveMotion {
  if (preference === "standard" && systemPrefersReduced()) return "reduced";
  return preference;
}

export function getMotionSnapshot(): string {
  const preference = getStoredMotion();
  return `${preference}|${resolveMotion(preference)}`;
}

export function getMotionServerSnapshot(): string {
  return "standard|standard";
}

export function parseMotionSnapshot(snapshot: string): {
  preference: MotionPreference;
  effective: EffectiveMotion;
} {
  const [preference, effective] = snapshot.split("|");
  return {
    preference: isMotionPreference(preference) ? preference : "standard",
    effective: isMotionPreference(effective) ? effective : "standard",
  };
}

export function applyMotion(): void {
  if (typeof document === "undefined") return;

  const preference = getStoredMotion();
  const effective = resolveMotion(preference);
  const root = document.documentElement;

  root.dataset.motion = effective;
  root.dataset.motionPreference = preference;
}

function emit(): void {
  for (const listener of listeners) listener();
}

function handleSystemChange(): void {
  applyMotion();
  emit();
}

export function subscribeMotion(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined" && !mediaBound) {
    mediaBound = true;
    window
      .matchMedia("(prefers-reduced-motion: reduce)")
      .addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleSystemChange);
  }

  return () => {
    listeners.delete(listener);
  };
}

export function setMotionPreference(next: MotionPreference): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the motion preference still applies.
    }
  }
  applyMotion();
  emit();
}

export function cycleMotion(): MotionPreference {
  const current = getStoredMotion();
  const next: MotionPreference =
    current === "standard" ? "reduced" : current === "reduced" ? "off" : "standard";
  setMotionPreference(next);
  return next;
}

export function motionLabel(preference: MotionPreference): string {
  if (preference === "off") return "Off";
  if (preference === "reduced") return "Reduced";
  return "Standard";
}
