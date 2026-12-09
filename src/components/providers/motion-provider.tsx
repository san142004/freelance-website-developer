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
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { useSystemReducedMotion } from "@/hooks/use-system-reduced-motion";
import type { MotionQuality } from "@/lib/animations/animation-config";
import { isGsapRegistered } from "@/lib/animations/gsap";
import {
  setMotionPreference,
  type MotionPreference,
} from "@/lib/animations/motion-preference";
import {
  acquireScrollLock,
  getScrollLockCount,
  subscribeToScrollLocks,
} from "@/lib/animations/scroll-lock";

type MotionSettings = {
  motionPreference: MotionPreference;
  systemReducedMotion: boolean;
  reducedMotion: boolean;
  motionQuality: MotionQuality;
  documentVisible: boolean;
  scrollLockCount: number;
  scrollLocked: boolean;
  ready: boolean;
  setMotionPreference: (next: MotionPreference) => void;
};

const MotionSettingsContext = createContext<MotionSettings>({
  motionPreference: "standard",
  systemReducedMotion: false,
  reducedMotion: false,
  motionQuality: "minimal",
  documentVisible: true,
  scrollLockCount: 0,
  scrollLocked: false,
  ready: false,
  setMotionPreference,
});

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getDocumentVisibility() {
  return document.visibilityState === "visible";
}

function subscribeHydrated() {
  return () => undefined;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const motionPreference = useMotionPreference();
  const systemReducedMotion = useSystemReducedMotion();
  const motionQuality = useMotionQuality();
  const ready = useSyncExternalStore(
    subscribeHydrated,
    () => isGsapRegistered(),
    () => false,
  );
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
    return () => {
      delete document.documentElement.dataset.motionPreference;
    };
  }, [motionPreference]);

  useEffect(() => {
    document.documentElement.dataset.pageVisibility = documentVisible
      ? "visible"
      : "hidden";
    return () => {
      delete document.documentElement.dataset.pageVisibility;
    };
  }, [documentVisible]);

  const reducedMotion = systemReducedMotion || motionPreference !== "standard";

  const settings = useMemo<MotionSettings>(
    () => ({
      motionPreference,
      systemReducedMotion,
      reducedMotion,
      motionQuality,
      documentVisible,
      scrollLockCount,
      scrollLocked: scrollLockCount > 0,
      ready,
      setMotionPreference,
    }),
    [
      motionPreference,
      systemReducedMotion,
      reducedMotion,
      motionQuality,
      documentVisible,
      scrollLockCount,
      ready,
    ],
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
