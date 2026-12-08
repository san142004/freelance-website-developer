"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
import {
  motionQueries,
  selectMotionQuality,
  type MotionQuality,
} from "@/lib/animations/animation-config";
import { useMotionPreference } from "@/hooks/use-motion-preference";

export const MotionQualityContext = createContext<MotionQuality | undefined>(
  undefined,
);
function subscribe(callback: () => void) {
  const queries = Object.values(motionQueries).map((query) =>
    window.matchMedia(query),
  );
  queries.forEach((query) => query.addEventListener("change", callback));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", callback));
}
function snapshot() {
  return selectMotionQuality(
    window.matchMedia(motionQueries.reduced).matches,
    window.matchMedia(motionQueries.full).matches,
    window.matchMedia(motionQueries.balanced).matches,
  );
}
const serverSnapshot = () => "minimal" as const;

export function useMotionQuality() {
  const detected = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const preview = useContext(MotionQualityContext);
  const preference = useMotionPreference();
  if (detected === "reduced" || preference !== "standard") return "reduced";
  return preview ?? detected;
}
