export const UI_EVENTS = {
  openPalette: "sp:open-palette",
  openTerminal: "sp:open-terminal",
  closeOverlays: "sp:close-overlays",
  toast: "sp:toast",
  signal: "sp:signal",
} as const;

export function emitUiEvent(name: string, detail?: unknown): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function openPalette(): void {
  emitUiEvent(UI_EVENTS.openPalette);
}

export function openTerminal(): void {
  emitUiEvent(UI_EVENTS.openTerminal);
}

export function closeOverlays(): void {
  emitUiEvent(UI_EVENTS.closeOverlays);
}

export function showToast(message: string): void {
  emitUiEvent(UI_EVENTS.toast, message);
}

type SignalListener = () => void;

const signalListeners = new Set<SignalListener>();

export function subscribeSignal(listener: SignalListener): () => void {
  signalListeners.add(listener);
  return () => {
    signalListeners.delete(listener);
  };
}

export function getSignalSnapshot(): boolean {
  return isSignalMusic();
}

export function getSignalServerSnapshot(): boolean {
  return false;
}

export function isSignalMusic(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.signal === "music";
}

export function toggleSignalMode(): boolean {
  const next = !isSignalMusic();

  if (typeof document !== "undefined") {
    document.documentElement.dataset.signal = next ? "music" : "default";
  }

  for (const listener of signalListeners) listener();
  emitUiEvent(UI_EVENTS.signal, next);
  return next;
}
