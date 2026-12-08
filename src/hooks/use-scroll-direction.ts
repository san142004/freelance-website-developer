"use client";

import { useCallback } from "react";
import { getScrollSample } from "@/lib/animations/scroll-coordinator";

export function useScrollDirection() {
  return useCallback(() => getScrollSample().direction, []);
}
