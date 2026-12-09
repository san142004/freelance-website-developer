"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, scrollTriggerConventions, useGSAP } from "@/lib/animations/gsap";
import { motionConfig } from "@/lib/animations/motion-config";
import {
  getRevealPresetVars,
  type ScrollRevealPreset,
} from "@/lib/animations/reveal-presets";

export type RevealDirection = "up" | "down" | "left" | "right";

export type RevealProps = {
  children: ReactNode;
  as?: "div" | "section" | "article" | "header" | "li";
  className?: string;
  preset?: ScrollRevealPreset;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  start?: string;
  once?: boolean;
  disabled?: boolean;
  marker?: boolean;
};

export function getRevealOffset(direction: RevealDirection, distance: number) {
  if (direction === "up") return { y: distance };
  if (direction === "down") return { y: -distance };
  if (direction === "left") return { x: distance };
  return { x: -distance };
}

export function ScrollReveal({
  children,
  as: Tag = "div",
  className,
  preset,
  direction = "up",
  distance,
  duration,
  delay = 0,
  start = scrollTriggerConventions.revealStart,
  once = scrollTriggerConventions.once,
  disabled = false,
  marker = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  const config = motionConfig[quality].reveal;

  useGSAP(
    () => {
      const target = ref.current;
      if (!target || disabled || quality === "minimal" || quality === "reduced")
        return;

      const resolvedPreset: ScrollRevealPreset =
        preset ??
        (direction === "left"
          ? "horizontal-left"
          : direction === "right"
            ? "horizontal-right"
            : "editorial-up");

      const presetVars =
        direction === "down" && !preset
          ? {
              ...getRevealPresetVars("editorial-up", quality, distance),
              ...getRevealOffset("down", distance ?? config.distance),
            }
          : getRevealPresetVars(resolvedPreset, quality, distance);

      try {
        gsap.from(target, {
          ...presetVars,
          duration: duration ?? presetVars.duration,
          delay,
          immediateRender: false,
          clearProps: once ? "transform,opacity,clipPath" : undefined,
          scrollTrigger: {
            trigger: target,
            start,
            once,
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        });
      } catch (error) {
        gsap.set(target, { clearProps: "transform,opacity,clipPath" });
        if (process.env.NODE_ENV !== "production")
          console.error(
            "ScrollReveal animation failed; keeping static.",
            error,
          );
      }
    },
    {
      scope: ref,
      dependencies: [
        quality,
        disabled,
        preset,
        direction,
        distance,
        duration,
        delay,
        start,
        once,
      ],
      revertOnUpdate: true,
    },
  );

  const Component = Tag as ElementType;
  return (
    <Component
      ref={ref}
      className={className}
      data-scroll-reveal={marker ? "" : undefined}
      data-reveal-preset={preset ?? direction}
    >
      {children}
    </Component>
  );
}
