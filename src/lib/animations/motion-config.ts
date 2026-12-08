import { motionTokens } from "@/lib/animations/motion-tokens";
import type { MotionQuality } from "@/lib/animations/animation-config";

export type MotionTierConfig = {
  smoothScroll: boolean;
  pointerEffects: boolean;
  customCursor: boolean;
  reveal: {
    duration: number;
    distance: number;
    stagger: number;
  };
};

export const motionConfig = {
  full: {
    smoothScroll: true,
    pointerEffects: true,
    customCursor: true,
    reveal: {
      duration: motionTokens.duration.reveal,
      distance: 24,
      stagger: motionTokens.stagger.standard,
    },
  },
  balanced: {
    smoothScroll: true,
    pointerEffects: false,
    customCursor: false,
    reveal: {
      duration: 0.58,
      distance: 16,
      stagger: motionTokens.stagger.small,
    },
  },
  minimal: {
    smoothScroll: false,
    pointerEffects: false,
    customCursor: false,
    reveal: {
      duration: 0.38,
      distance: 8,
      stagger: motionTokens.stagger.small,
    },
  },
  reduced: {
    smoothScroll: false,
    pointerEffects: false,
    customCursor: false,
    reveal: {
      duration: 0,
      distance: 0,
      stagger: 0,
    },
  },
} satisfies Record<MotionQuality, MotionTierConfig>;
