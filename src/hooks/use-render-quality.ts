"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type RenderQuality = "high" | "medium" | "low" | "static";

const smallScreenQuery = "(max-width: 768px)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(smallScreenQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getDetectedQuality(): Exclude<RenderQuality, "static"> {
  const smallScreen = window.matchMedia(smallScreenQuery).matches;
  const memory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  if (smallScreen || (memory !== undefined && memory <= 4)) return "low";
  return "high";
}

const getServerQuality = () => "medium" as const;

export function useRenderQuality(forcedQuality?: RenderQuality): RenderQuality {
  const detected = useSyncExternalStore(
    subscribe,
    getDetectedQuality,
    getServerQuality,
  );
  const reducedMotion = useReducedMotion();

  if (forcedQuality) return forcedQuality;
  if (reducedMotion) return "static";
  return detected;
}
