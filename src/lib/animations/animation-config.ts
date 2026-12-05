export type MotionQuality = "full" | "balanced" | "minimal" | "reduced";

export const motionQueries = {
  reduced: "(prefers-reduced-motion: reduce)",
  balanced: "(min-width: 768px)",
  full: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
} as const;

export function selectMotionQuality(
  reduced: boolean,
  desktop: boolean,
  tablet: boolean,
): MotionQuality {
  if (reduced) return "reduced";
  if (desktop) return "full";
  return tablet ? "balanced" : "minimal";
}

export const routeMotion = {
  full: { exit: 0.26, enter: 0.43 },
  balanced: { exit: 0.18, enter: 0.32 },
  timeoutMs: 3000,
} as const;
