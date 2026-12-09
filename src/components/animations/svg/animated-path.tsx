"use client";

import { useRef } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import {
  getScrubSmoothing,
  scrollConfig,
} from "@/lib/animations/scroll-config";
import { motionTokens } from "@/lib/animations/motion-tokens";

export type AnimatedPathProps = {
  direction?: "down" | "up";
  variant?: "vertical" | "horizontal" | "connector";
  selfAnimated?: boolean;
  scrub?: boolean;
  once?: boolean;
  className?: string;
};

export function AnimatedPath({
  direction = "down",
  variant = "vertical",
  selfAnimated = false,
  scrub = true,
  once = false,
  className,
}: AnimatedPathProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const svg = svgRef.current;
      const rect = rectRef.current;
      if (!selfAnimated || !svg || !rect) return;

      const isVertical = variant === "connector" || variant === "vertical";
      const prop = isVertical ? "scaleY" : "scaleX";
      const origin = isVertical ? "top center" : "left center";

      if (quality === "minimal" || quality === "reduced") {
        gsap.set(rect, { [prop]: 1, transformOrigin: origin });
        return;
      }

      const smooth = scrub ? getScrubSmoothing(quality) : false;

      try {
        gsap.fromTo(
          rect,
          { [prop]: 0, transformOrigin: origin },
          {
            [prop]: 1,
            transformOrigin: origin,
            duration: smooth ? 1 : motionTokens.duration.imageReveal,
            ease: smooth ? "none" : motionTokens.ease.cinematic,
            scrollTrigger: {
              trigger: svg,
              start: smooth
                ? scrollConfig.svgDraw.start
                : scrollConfig.svgDraw.onceStart,
              end: smooth ? scrollConfig.svgDraw.end : undefined,
              scrub: smooth,
              once: smooth ? false : once,
              toggleActions:
                !smooth && !once ? "play none none reverse" : undefined,
              invalidateOnRefresh: true,
            },
          },
        );
      } catch {
        gsap.set(rect, { [prop]: 1 });
      }
    },
    {
      scope: svgRef,
      dependencies: [selfAnimated, scrub, once, quality, variant],
      revertOnUpdate: true,
    },
  );

  if (variant === "horizontal") {
    return (
      <svg
        ref={svgRef}
        className={className ?? "block h-[2px] w-full"}
        viewBox="0 0 400 2"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        data-animated-path="horizontal"
      >
        <rect
          x={0}
          y={0.5}
          width={400}
          height={1}
          fill="rgba(201, 169, 110, 0.22)"
        />
        <rect
          ref={rectRef}
          x={0}
          y={0.25}
          width={400}
          height={1.5}
          fill="#C9A96E"
        />
      </svg>
    );
  }

  if (variant === "connector") {
    return (
      <svg
        ref={svgRef}
        className={className ?? "block h-full w-6"}
        viewBox="0 0 24 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        data-animated-path="connector"
      >
        <rect
          x={11.5}
          y={0}
          width={1}
          height={200}
          fill="rgba(201, 169, 110, 0.24)"
        />
        <rect
          ref={rectRef}
          x={11}
          y={0}
          width={2}
          height={200}
          fill="#E8D5AE"
        />
      </svg>
    );
  }

  const pathD = direction === "down" ? "M 1 0 V 100" : "M 1 100 V 0";
  return (
    <svg
      ref={svgRef}
      className={className ?? "process-path"}
      viewBox="0 0 2 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-animated-path="vertical"
    >
      <path
        d={pathD}
        className="process-path-base"
        vectorEffect="non-scaling-stroke"
      />
      <path
        ref={activePathRef}
        d={pathD}
        pathLength={1}
        className="process-path-active"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
