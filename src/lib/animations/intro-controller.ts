import type { MotionPreference } from "@/lib/animations/motion-preference";

export type IntroLifecycleState =
  | "idle"
  | "preparing"
  | "playing"
  | "revealing"
  | "completed"
  | "skipped"
  | "interrupted"
  | "failed";

export type IntroNavigationType =
  "navigate" | "reload" | "back_forward" | "prerender";

export type IntroEligibilityInput = {
  reducedMotion: boolean;
  motionPreference: MotionPreference;
  navigationType: IntroNavigationType;
  seenInSession: boolean;
  replay?: boolean;
  hiddenByStyle?: boolean;
};

export type IntroDiagnostics = Readonly<{
  state: IntroLifecycleState;
  progress: number;
  durationMs: number;
  overlayActive: boolean;
  scrollLockOwned: boolean;
}>;

export const INTRO_SEEN_STORAGE_KEY = "royal-preloader-seen";
export const INTRO_FAILSAFE_MS = 3200;

let diagnostics: IntroDiagnostics = {
  state: "idle",
  progress: 0,
  durationMs: 0,
  overlayActive: false,
  scrollLockOwned: false,
};

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

export function isIntroEligible({
  reducedMotion,
  motionPreference,
  navigationType,
  seenInSession,
  replay = false,
  hiddenByStyle = false,
}: IntroEligibilityInput): boolean {
  if (reducedMotion || motionPreference !== "standard" || hiddenByStyle) {
    return false;
  }
  if (replay) return true;
  if (navigationType === "back_forward") return !seenInSession;
  if (navigationType === "reload") return true;
  return !seenInSession;
}

export function getDocumentNavigationType(): IntroNavigationType {
  if (typeof performance === "undefined") return "navigate";
  const entries = performance.getEntriesByType?.("navigation");
  const entry = entries?.[0] as PerformanceNavigationTiming | undefined;
  const type = entry?.type;
  if (
    type === "reload" ||
    type === "back_forward" ||
    type === "prerender" ||
    type === "navigate"
  ) {
    return type;
  }
  return "navigate";
}

const terminalStates = new Set<IntroLifecycleState>([
  "completed",
  "skipped",
  "interrupted",
  "failed",
]);

export function transitionIntroState(
  current: IntroLifecycleState,
  next: IntroLifecycleState,
): IntroLifecycleState {
  if (current === next) return current;
  if (terminalStates.has(current) && next !== "preparing" && next !== "idle") {
    return current;
  }
  return next;
}

export function updateIntroDiagnostics(
  patch: Partial<IntroDiagnostics>,
): IntroDiagnostics {
  const nextState =
    patch.state !== undefined
      ? transitionIntroState(diagnostics.state, patch.state)
      : diagnostics.state;
  const nextProgress =
    patch.progress !== undefined
      ? Math.max(
          0,
          Math.min(1, Number.isFinite(patch.progress) ? patch.progress : 0),
        )
      : diagnostics.progress;
  const nextDuration =
    patch.durationMs !== undefined
      ? Math.max(0, Math.round(patch.durationMs))
      : diagnostics.durationMs;

  diagnostics = {
    state: nextState,
    progress: nextProgress,
    durationMs: nextDuration,
    overlayActive: patch.overlayActive ?? diagnostics.overlayActive,
    scrollLockOwned: patch.scrollLockOwned ?? diagnostics.scrollLockOwned,
  };
  emitChange();
  return diagnostics;
}

export function resetIntroDiagnostics() {
  diagnostics = {
    state: "idle",
    progress: 0,
    durationMs: 0,
    overlayActive: false,
    scrollLockOwned: false,
  };
  emitChange();
}

export function getIntroDiagnostics(): IntroDiagnostics {
  return diagnostics;
}

export function subscribeToIntroDiagnostics(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function markIntroSessionSeen() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(INTRO_SEEN_STORAGE_KEY, "true");
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Intro session state could not be saved.", error);
    }
  }
}

export function readIntroSessionSeen(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_STORAGE_KEY) === "true";
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Intro session state could not be read.", error);
    }
    return false;
  }
}

export function dispatchIntroReady() {
  if (typeof document === "undefined") return;
  document.dispatchEvent(new Event("portfolio-intro-ready"));
}
