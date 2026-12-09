"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";

export function HeroSpotlight({ enabled = true }: { enabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const canUsePointer = usePointerCapability();

  useEffect(() => {
    const node = ref.current;
    const section = node?.closest("section");
    if (!node || !section || !enabled || !canUsePointer) return;

    let cachedBounds: DOMRect | null = null;
    const xTo = gsap.quickTo(node, "--hero-spot-x", {
      duration: 0.55,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(node, "--hero-spot-y", {
      duration: 0.55,
      ease: "power2.out",
    });

    const enter = () => {
      cachedBounds = section.getBoundingClientRect();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = (cachedBounds ??= section.getBoundingClientRect());
      const x = Math.max(
        18,
        Math.min(
          94,
          ((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 100,
        ),
      );
      const y = Math.max(
        14,
        Math.min(
          86,
          ((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 100,
        ),
      );
      xTo(x);
      yTo(y);
    };
    const reset = () => {
      cachedBounds = null;
      xTo(76);
      yTo(62);
    };

    section.addEventListener("pointerenter", enter);
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", reset);

    return () => {
      section.removeEventListener("pointerenter", enter);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      xTo.tween.kill();
      yTo.tween.kill();
      node.style.removeProperty("--hero-spot-x");
      node.style.removeProperty("--hero-spot-y");
    };
  }, [enabled, canUsePointer]);

  if (!enabled) return null;

  return <div ref={ref} className="hero-spotlight" aria-hidden="true" />;
}
