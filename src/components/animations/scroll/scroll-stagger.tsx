"use client";

import { useRef } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, scrollTriggerConventions, useGSAP } from "@/lib/animations/gsap";
import { motionConfig } from "@/lib/animations/motion-config";
import {
  getCardPresetConfig,
  type CardEntrancePreset,
} from "@/lib/animations/reveal-presets";
import {
  getRevealOffset,
  type RevealProps,
} from "@/components/animations/scroll/scroll-reveal";

export type StaggerRevealProps = RevealProps & {
  stagger?: number;
  cardPreset?: CardEntrancePreset;
};

export function StaggerReveal({
  children,
  className,
  cardPreset,
  direction = "up",
  distance,
  duration,
  stagger,
  delay = 0,
  start = scrollTriggerConventions.revealStart,
  once = scrollTriggerConventions.once,
  disabled = false,
  marker = true,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  const config = motionConfig[quality].reveal;

  useGSAP(
    () => {
      const root = ref.current;
      const childList =
        root?.children.length === 1 && root.firstElementChild?.matches("ul, ol")
          ? root.firstElementChild
          : root;
      const items = childList ? Array.from(childList.children) : [];
      if (
        !root ||
        !items.length ||
        disabled ||
        quality === "minimal" ||
        quality === "reduced"
      )
        return;

      try {
        const presetVars = cardPreset
          ? getCardPresetConfig(cardPreset, quality)
          : {
              ...getRevealOffset(direction, distance ?? config.distance),
              opacity: 0,
              duration: duration ?? config.duration,
              stagger: stagger ?? config.stagger,
              ease: "expo.out",
            };

        gsap.from(items, {
          ...presetVars,
          ...(distance !== undefined
            ? getRevealOffset(direction, distance)
            : {}),
          duration: duration ?? presetVars.duration,
          delay,
          stagger: stagger ?? presetVars.stagger,
          immediateRender: false,
          clearProps: once ? "transform,opacity" : undefined,
          scrollTrigger: {
            trigger: root,
            start,
            once,
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        });
      } catch (error) {
        gsap.set(items, { clearProps: "transform,opacity" });
        if (process.env.NODE_ENV !== "production")
          console.error(
            "StaggerReveal animation failed; keeping static.",
            error,
          );
      }
    },
    {
      scope: ref,
      dependencies: [
        quality,
        disabled,
        cardPreset,
        direction,
        distance,
        duration,
        stagger,
        delay,
        start,
        once,
        children,
      ],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={ref}
      className={className}
      data-stagger-reveal={marker ? "" : undefined}
      data-stagger-preset={cardPreset ?? "default"}
    >
      {children}
    </div>
  );
}
