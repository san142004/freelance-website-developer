"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap } from "@/lib/animations/gsap";
import { clampVelocityOffset } from "@/lib/animations/scroll-config";
import {
  getScrollSample,
  subscribeToScroll,
} from "@/lib/animations/scroll-coordinator";

export type MarqueeEntry = {
  id: string;
  label: string;
};

export function VelocityMarquee({
  as: Tag = "div",
  id,
  items,
  ariaLabel,
  containerClassName,
  trackClassName,
  itemClassName,
  starClassName = "text-accent",
  separator = "✦",
}: {
  as?: "div" | "section";
  id?: string;
  items: readonly MarqueeEntry[];
  ariaLabel?: string;
  containerClassName: string;
  trackClassName: string;
  itemClassName: string;
  starClassName?: string;
  separator?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shiftRef = useRef<HTMLDivElement>(null);
  const visible = useAnimationVisibility(rootRef);
  const reducedMotion = useReducedMotion();
  const quality = useMotionQuality();
  const motionPaused = reducedMotion || !visible;

  useEffect(() => {
    const track = trackRef.current;
    const shift = shiftRef.current;
    if (!track || !shift) return;

    if (motionPaused || quality === "minimal" || quality === "reduced") {
      gsap.set(shift, { x: 0, skewX: 0 });
      track.getAnimations?.().forEach((anim) => {
        try {
          anim.updatePlaybackRate(1);
        } catch {
          // ignore
        }
      });
      return;
    }

    const xTo = gsap.quickTo(shift, "x", {
      duration: 0.45,
      ease: "power2.out",
    });
    let settleTimer = 0;

    const applyVelocity = () => {
      const sample = getScrollSample();
      const speedFactor = Math.min(1.65, Math.abs(sample.velocity) / 950);
      const directionFactor = sample.direction === "up" ? -1 : 1;
      const targetRate =
        1 + speedFactor * (quality === "full" ? 1.35 : 0.75) * directionFactor;
      const clampedRate = Math.max(-2.2, Math.min(2.6, targetRate));

      track.getAnimations?.().forEach((anim) => {
        try {
          anim.updatePlaybackRate(clampedRate);
        } catch {
          // ignore
        }
      });

      xTo(clampVelocityOffset(sample.velocity) * 0.65);

      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        xTo(0);
        track.getAnimations?.().forEach((anim) => {
          try {
            anim.updatePlaybackRate(1);
          } catch {
            // ignore
          }
        });
      }, 180);
    };

    const unsubscribe = subscribeToScroll(applyVelocity);
    return () => {
      window.clearTimeout(settleTimer);
      unsubscribe();
      gsap.killTweensOf(shift);
      gsap.set(shift, { clearProps: "transform" });
    };
  }, [motionPaused, quality]);

  if (!items.length) return null;
  const repeated = [...items, ...items];
  const ContainerTag = Tag as ElementType;

  return (
    <ContainerTag
      id={id}
      ref={rootRef}
      data-velocity-marquee
      className={containerClassName}
      aria-label={ariaLabel}
    >
      <div ref={shiftRef} className="h-full will-change-transform">
        <div
          ref={trackRef}
          className={`${trackClassName}${motionPaused ? " is-paused" : ""}`}
          aria-hidden="true"
        >
          {repeated.map((entry, index) => (
            <span className={itemClassName} key={`${entry.id}-${index}`}>
              {entry.label}
              <span className={starClassName} aria-hidden="true">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>
    </ContainerTag>
  );
}
