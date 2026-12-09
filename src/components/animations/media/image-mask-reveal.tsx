"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";

export type ImageMaskRevealProps = {
  children: ReactNode;
  direction?: "vertical" | "horizontal" | "clip";
  tone?: "dark" | "gold";
  once?: boolean;
  scale?: number;
  className?: string;
};

export function ImageMaskReveal({
  children,
  direction = "vertical",
  tone = "dark",
  once = true,
  scale = motionTokens.scale.subtleImage,
  className,
}: ImageMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || quality === "minimal" || quality === "reduced") return;
      const mask = root.querySelector<HTMLElement>("[data-image-mask]");
      const media = root.querySelector<HTMLElement>("[data-image-media]");
      const frame = root.querySelector<HTMLElement>("[data-image-frame]");
      if (!media) return;

      try {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 86%",
            once,
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        });

        if (direction === "clip") {
          timeline.fromTo(
            media,
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: motionTokens.duration.imageReveal,
              ease: motionTokens.ease.cinematic,
              immediateRender: false,
              clearProps: "clipPath",
            },
            0,
          );
        } else if (mask) {
          const axis = direction === "horizontal" ? "scaleX" : "scaleY";
          timeline.fromTo(
            mask,
            {
              [axis]: 1,
              opacity: 0.36,
              transformOrigin: direction === "horizontal" ? "right" : "top",
            },
            {
              [axis]: 0,
              opacity: 0,
              duration: motionTokens.duration.imageReveal,
              ease: motionTokens.ease.reveal,
              immediateRender: false,
            },
            0,
          );
        }

        timeline.from(
          media,
          {
            scale: quality === "balanced" ? 1.02 : scale,
            duration: motionTokens.duration.imageReveal,
            ease: motionTokens.ease.entrance,
            immediateRender: false,
            clearProps: "transform",
          },
          0,
        );

        if (frame) {
          timeline.from(
            frame,
            {
              opacity: 0,
              y: 6,
              duration: motionTokens.duration.standard,
              immediateRender: false,
              clearProps: "transform,opacity",
            },
            0.18,
          );
        }
      } catch (error) {
        gsap.set(media, { clearProps: "transform,clipPath" });
        if (process.env.NODE_ENV !== "production") {
          console.error("ImageMaskReveal failed; keeping visible.", error);
        }
      }
    },
    {
      scope: ref,
      dependencies: [quality, once, direction, scale],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={ref}
      data-image-mask-reveal
      data-mask-direction={direction}
      className={className ?? "relative overflow-hidden"}
    >
      <div data-image-media>{children}</div>
      {direction !== "clip" && (
        <div
          data-image-mask
          className={`project-reveal-mask reveal-mask--${tone} reveal-mask--${direction}`}
          aria-hidden="true"
        />
      )}
      <span
        data-image-frame
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-accent-dark"
        aria-hidden="true"
      />
    </div>
  );
}
