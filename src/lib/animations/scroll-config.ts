import type { MotionQuality } from "@/lib/animations/animation-config";
import { ScrollTrigger, scrollTriggerConventions } from "@/lib/animations/gsap";

export const scrollConfig = {
  reveal: {
    start: scrollTriggerConventions.revealStart,
    once: scrollTriggerConventions.once,
  },
  textMask: {
    start: "top 87%",
    once: true,
  },
  scrub: {
    start: "top bottom",
    end: "bottom top",
    smoothDesktop: 0.65,
    smoothBalanced: 0.45,
  },
  svgDraw: {
    start: "top 78%",
    end: "bottom 48%",
    onceStart: "top 84%",
  },
  highlight: {
    start: "top 82%",
    end: "bottom 42%",
  },
  velocity: {
    maxVelocityPxPerSec: 2000,
    maxOffsetPx: 26,
    maxSkewDeg: 1.8,
  },
} as const;

export function getScrubSmoothing(quality: MotionQuality): number | false {
  if (quality === "full") return scrollConfig.scrub.smoothDesktop;
  if (quality === "balanced") return scrollConfig.scrub.smoothBalanced;
  return false;
}

export function normalizeScrollVelocity(velocityPxPerSec: number): number {
  if (!Number.isFinite(velocityPxPerSec)) return 0;
  return Math.max(
    -1,
    Math.min(1, velocityPxPerSec / scrollConfig.velocity.maxVelocityPxPerSec),
  );
}

export function clampVelocitySkew(velocityPxPerSec: number): number {
  return (
    normalizeScrollVelocity(velocityPxPerSec) * scrollConfig.velocity.maxSkewDeg
  );
}

export function clampVelocityOffset(velocityPxPerSec: number): number {
  return (
    normalizeScrollVelocity(velocityPxPerSec) *
    scrollConfig.velocity.maxOffsetPx
  );
}

let refreshRaf = 0;

export function scheduleScrollTriggerRefresh(): void {
  if (typeof window === "undefined") return;
  cancelAnimationFrame(refreshRaf);
  refreshRaf = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}
