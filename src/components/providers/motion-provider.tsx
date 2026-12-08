"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useSystemReducedMotion } from "@/hooks/use-system-reduced-motion";
import {
  acquireScrollLock,
  getScrollLockCount,
  subscribeToScrollLocks,
} from "@/lib/animations/scroll-lock";

type MotionSettings = {
  motionPreference: ReturnType<typeof useMotionPreference>;
  systemReducedMotion: boolean;
  documentVisible: boolean;
  scrollLockCount: number;
  scrollLocked: boolean;
};

const MotionSettingsContext = createContext<MotionSettings>({
  motionPreference: "standard",
  systemReducedMotion: false,
  documentVisible: true,
  scrollLockCount: 0,
  scrollLocked: false,
});

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getDocumentVisibility() {
  return document.visibilityState === "visible";
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const motionPreference = useMotionPreference();
  const systemReducedMotion = useSystemReducedMotion();
  const documentVisible = useSyncExternalStore(
    subscribeToVisibility,
    getDocumentVisibility,
    () => true,
  );
  const scrollLockCount = useSyncExternalStore(
    subscribeToScrollLocks,
    getScrollLockCount,
    () => 0,
  );

  useEffect(() => {
    document.documentElement.dataset.motionPreference = motionPreference;
  }, [motionPreference]);

  useEffect(() => {
    document.documentElement.dataset.pageVisibility = documentVisible
      ? "visible"
      : "hidden";
  }, [documentVisible]);

  const settings = useMemo(
    () => ({
      motionPreference,
      systemReducedMotion,
      documentVisible,
      scrollLockCount,
      scrollLocked: scrollLockCount > 0,
    }),
    [motionPreference, systemReducedMotion, documentVisible, scrollLockCount],
  );

  return (
    <MotionSettingsContext.Provider value={settings}>
      {children}
    </MotionSettingsContext.Provider>
  );
}

export function useMotionSettings() {
  return useContext(MotionSettingsContext);
}

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    return acquireScrollLock();
  }, [active]);
}
