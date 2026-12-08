export type MotionPreference = "standard" | "reduced" | "off";

export const MOTION_PREFERENCE_STORAGE_KEY =
  "royal-portfolio-motion-preference";

let preference: MotionPreference = "standard";
let initialized = false;
let storageWarningShown = false;
const listeners = new Set<() => void>();

function isMotionPreference(value: string | null): value is MotionPreference {
  return value === "standard" || value === "reduced" || value === "off";
}

function warnStorageFailure(error: unknown) {
  if (storageWarningShown || process.env.NODE_ENV === "production") return;
  storageWarningShown = true;
  console.warn(
    "Motion preference could not be persisted; it will apply until this page is reloaded.",
    error,
  );
}

function readStoredPreference(): MotionPreference {
  try {
    const stored = window.localStorage.getItem(MOTION_PREFERENCE_STORAGE_KEY);
    return isMotionPreference(stored) ? stored : "standard";
  } catch (error) {
    warnStorageFailure(error);
    return "standard";
  }
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== MOTION_PREFERENCE_STORAGE_KEY) return;
  const next = isMotionPreference(event.newValue) ? event.newValue : "standard";
  if (next === preference && initialized) return;
  preference = next;
  initialized = true;
  emitChange();
}

export function getMotionPreferenceSnapshot(): MotionPreference {
  if (typeof window === "undefined") return "standard";
  if (!initialized) {
    preference = readStoredPreference();
    initialized = true;
  }
  return preference;
}

export function subscribeToMotionPreference(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1 && typeof window !== "undefined")
    window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined")
      window.removeEventListener("storage", handleStorage);
  };
}

export function setMotionPreference(next: MotionPreference) {
  if (preference === next && initialized) return;
  preference = next;
  initialized = true;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(MOTION_PREFERENCE_STORAGE_KEY, next);
    } catch (error) {
      warnStorageFailure(error);
    }
  }
  emitChange();
}
