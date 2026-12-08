"use client";

import { useRef, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionConfig } from "@/lib/animations/motion-config";
import { motionTokens } from "@/lib/animations/motion-tokens";

type RevealDirection = "up" | "down" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  start?: string;
  once?: boolean;
  disabled?: boolean;
};

type StaggerRevealProps = RevealProps & {
  stagger?: number;
};

function getOffset(direction: RevealDirection, distance: number) {
  if (direction === "up") return { y: distance };
  if (direction === "down") return { y: -distance };
  if (direction === "left") return { x: distance };
  return { x: -distance };
}

export function ScrollReveal({
  children,
  className,
  direction = "up",
  distance,
  duration,
  delay = 0,
  start = "top 86%",
  once = true,
  disabled = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  const config = motionConfig[quality].reveal;

  useGSAP(
    () => {
      const target = ref.current;
      if (!target || disabled || quality === "minimal" || quality === "reduced")
        return;
      gsap.from(target, {
        ...getOffset(direction, distance ?? config.distance),
        autoAlpha: 0,
        duration: duration ?? config.duration,
        delay,
        ease: motionTokens.ease.reveal,
        immediateRender: false,
        scrollTrigger: {
          trigger: target,
          start,
          once,
          toggleActions: once
            ? "play none none none"
            : "play none none reverse",
        },
      });
    },
    {
      scope: ref,
      dependencies: [
        quality,
        disabled,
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

  return (
    <div ref={ref} className={className} data-scroll-reveal>
      {children}
    </div>
  );
}

export function StaggerReveal({
  children,
  className,
  direction = "up",
  distance,
  duration,
  stagger,
  delay = 0,
  start = "top 86%",
  once = true,
  disabled = false,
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
      gsap.from(items, {
        ...getOffset(direction, distance ?? config.distance),
        autoAlpha: 0,
        duration: duration ?? config.duration,
        delay,
        stagger: stagger ?? config.stagger,
        ease: motionTokens.ease.reveal,
        immediateRender: false,
        scrollTrigger: {
          trigger: root,
          start,
          once,
          toggleActions: once
            ? "play none none none"
            : "play none none reverse",
        },
      });
    },
    {
      scope: ref,
      dependencies: [
        quality,
        disabled,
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
    <div ref={ref} className={className} data-stagger-reveal>
      {children}
    </div>
  );
}
