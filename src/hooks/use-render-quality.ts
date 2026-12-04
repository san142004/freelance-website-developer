"use client";

import { useState } from "react";

export type RenderQuality = "high" | "medium" | "low" | "static";

export function useRenderQuality(forcedQuality?: RenderQuality): RenderQuality {
  const [quality] = useState<RenderQuality>(() => {
    if (typeof window === "undefined") return "medium";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const smallScreen = window.matchMedia("(max-width: 768px)").matches;
    const memory = (navigator as Navigator & { deviceMemory?: number })
      .deviceMemory;

    if (reduceMotion) return "static";
    if (smallScreen || (memory && memory <= 4)) return "low";
    return "high";
  });

  return forcedQuality ?? quality;
}
