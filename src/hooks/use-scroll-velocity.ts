"use client";

import { useCallback } from "react";
import { getScrollSample } from "@/lib/animations/scroll-coordinator";

export function useScrollVelocity() {
  return useCallback(() => getScrollSample().velocity, []);
}
