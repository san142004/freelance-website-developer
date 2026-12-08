"use client";

import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useSystemReducedMotion } from "@/hooks/use-system-reduced-motion";

export function useReducedMotion() {
  const preference = useMotionPreference();
  const systemReducedMotion = useSystemReducedMotion();
  return systemReducedMotion || preference !== "standard";
}
