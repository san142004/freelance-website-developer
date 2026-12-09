import { motionTokens } from "@/lib/animations/motion-tokens";
import type { MotionQuality } from "@/lib/animations/animation-config";

export type WebGLQualitySetting = "high" | "medium" | "low" | "static";

export type MotionTierConfig = {
  smoothScroll: boolean;
  parallax: boolean;
  pointerEffects: boolean;
  customCursor: boolean;
  magnetic: boolean;
  webglQuality: WebGLQualitySetting;
  continuousEffects: boolean;
  scrubIntensity: number;
  reveal: {
    duration: number;
    distance: number;
    stagger: number;
  };
};

export const motionConfig = {
  full: {
    smoothScroll: true,
    parallax: true,
    pointerEffects: true,
    customCursor: true,
    magnetic: true,
    webglQuality: "high",
    continuousEffects: true,
    scrubIntensity: 1,
    reveal: {
      duration: motionTokens.duration.reveal,
      distance: motionTokens.distance.standard,
      stagger: motionTokens.stagger.standard,
    },
  },
  balanced: {
    smoothScroll: true,
    parallax: false,
    pointerEffects: false,
    customCursor: false,
    magnetic: false,
    webglQuality: "medium",
    continuousEffects: false,
    scrubIntensity: 0.5,
    reveal: {
      duration: 0.58,
      distance: 16,
      stagger: motionTokens.stagger.small,
    },
  },
  minimal: {
    smoothScroll: false,
    parallax: false,
    pointerEffects: false,
    customCursor: false,
    magnetic: false,
    webglQuality: "static",
    continuousEffects: false,
    scrubIntensity: 0,
    reveal: {
      duration: 0.38,
      distance: 8,
      stagger: motionTokens.stagger.small,
    },
  },
  reduced: {
    smoothScroll: false,
    parallax: false,
    pointerEffects: false,
    customCursor: false,
    magnetic: false,
    webglQuality: "static",
    continuousEffects: false,
    scrubIntensity: 0,
    reveal: {
      duration: 0,
      distance: 0,
      stagger: 0,
    },
  },
} satisfies Record<MotionQuality, MotionTierConfig>;

export function getMotionConfig(quality: MotionQuality): MotionTierConfig {
  return motionConfig[quality];
}
