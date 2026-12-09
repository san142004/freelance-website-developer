import type { MotionQuality } from "@/lib/animations/animation-config";
import { motionConfig } from "@/lib/animations/motion-config";
import { motionTokens } from "@/lib/animations/motion-tokens";

export type ScrollRevealPreset =
  | "fade"
  | "editorial-up"
  | "horizontal-left"
  | "horizontal-right"
  | "mask"
  | "scale"
  | "depth";

export type CardEntrancePreset = "editorial" | "tech" | "project" | "service";

export function getRevealPresetVars(
  preset: ScrollRevealPreset,
  quality: MotionQuality,
  distanceOverride?: number,
) {
  const tier = motionConfig[quality].reveal;
  const dist = distanceOverride ?? tier.distance;
  const scaleFactor =
    quality === "full" ? 1 : quality === "balanced" ? 0.72 : 0.4;

  switch (preset) {
    case "fade":
      return {
        opacity: 0,
        duration: Math.max(0.35, tier.duration * 0.78),
        ease: motionTokens.ease.hover,
      };
    case "horizontal-left":
      return {
        x: Math.round(dist * 1.1),
        opacity: 0,
        duration: tier.duration,
        ease: motionTokens.ease.entrance,
      };
    case "horizontal-right":
      return {
        x: -Math.round(dist * 1.1),
        opacity: 0,
        duration: tier.duration,
        ease: motionTokens.ease.entrance,
      };
    case "scale":
      return {
        y: Math.round(dist * 0.65),
        scale: 1 - 0.03 * scaleFactor,
        opacity: 0,
        duration: tier.duration,
        ease: motionTokens.ease.entrance,
      };
    case "depth":
      return {
        y: Math.round(dist * 1.25),
        scale: 1 - 0.04 * scaleFactor,
        opacity: 0,
        duration: Math.max(tier.duration, motionTokens.duration.headingReveal),
        ease: motionTokens.ease.cinematic,
      };
    case "mask":
      return {
        clipPath: "inset(0 0 100% 0)",
        y: Math.round(dist * 0.5),
        opacity: 0.4,
        duration: Math.max(tier.duration, motionTokens.duration.headingReveal),
        ease: motionTokens.ease.cinematic,
      };
    case "editorial-up":
    default:
      return {
        y: dist,
        opacity: 0,
        duration: tier.duration,
        ease: motionTokens.ease.reveal,
      };
  }
}

export function getCardPresetConfig(
  preset: CardEntrancePreset,
  quality: MotionQuality,
) {
  const tier = motionConfig[quality].reveal;
  switch (preset) {
    case "tech":
      return {
        y: Math.round(tier.distance * 0.6),
        scale: quality === "full" ? 0.96 : 0.98,
        opacity: 0,
        duration: motionTokens.duration.cardReveal,
        stagger: motionTokens.stagger.small,
        ease: motionTokens.ease.entrance,
      };
    case "project":
      return {
        y: Math.round(tier.distance * 1.15),
        scale: 0.985,
        opacity: 0,
        duration: Math.max(tier.duration, 0.78),
        stagger: motionTokens.stagger.editorial,
        ease: motionTokens.ease.cinematic,
      };
    case "service":
      return {
        x: quality === "minimal" ? 8 : -16,
        y: Math.round(tier.distance * 0.35),
        opacity: 0,
        duration: motionTokens.duration.cardReveal,
        stagger: motionTokens.stagger.standard,
        ease: motionTokens.ease.entrance,
      };
    case "editorial":
    default:
      return {
        y: tier.distance,
        scale: 0.985,
        opacity: 0,
        duration: motionTokens.duration.cardReveal,
        stagger: tier.stagger,
        ease: motionTokens.ease.entrance,
      };
  }
}
