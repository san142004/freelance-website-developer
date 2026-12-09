import type { MotionQuality } from "@/lib/animations/animation-config";
import { motionTokens } from "@/lib/animations/motion-tokens";

export type TypographyUnit = "lines" | "words" | "chars";

export const typographyMotion = {
  durations: {
    lines: 0.82,
    words: 0.64,
    chars: 0.48,
  },
  staggers: {
    lines: 0.09,
    words: 0.055,
    chars: 0.03,
  },
  offsets: {
    linesYPercent: 105,
    wordsY: 18,
    charsY: 14,
  },
  highlightColors: {
    rest: "#A3A3A3",
    active: "#F5F1E8",
    accentRest: "#C9A96E",
    accentActive: "#E8D5AE",
  },
} as const;

export function getTypographyTiming(
  unit: TypographyUnit,
  quality: MotionQuality,
) {
  const factor = quality === "full" ? 1 : quality === "balanced" ? 0.78 : 0.55;
  return {
    duration: Number((typographyMotion.durations[unit] * factor).toFixed(2)),
    stagger: Number((typographyMotion.staggers[unit] * factor).toFixed(3)),
    ease:
      unit === "lines"
        ? motionTokens.ease.cinematic
        : motionTokens.ease.entrance,
  };
}

export function watchFontReady(onReady: () => void): () => void {
  if (typeof document === "undefined" || !document.fonts?.ready) {
    return () => {};
  }
  let cancelled = false;
  document.fonts.ready
    .then(() => {
      if (!cancelled) onReady();
    })
    .catch(() => {});
  return () => {
    cancelled = true;
  };
}
