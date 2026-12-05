"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";

export function MouseSpotlight({ enabled = true }: { enabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const canUse = usePointerCapability();

  useEffect(() => {
    if (!enabled || !canUse || !ref.current) return;

    const spotlight = ref.current;
    gsap.set(spotlight, { opacity: 0 });
    const xTo = gsap.quickTo(spotlight, "x", {
      duration: 0.35,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(spotlight, "y", {
      duration: 0.35,
      ease: "power2.out",
    });
    let visible = false;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!visible) {
        visible = true;
        gsap.to(spotlight, {
          opacity: 0.16,
          duration: 0.25,
          overwrite: "auto",
        });
      }
      xTo(event.clientX);
      yTo(event.clientY);
    };
    const hide = () => {
      visible = false;
      gsap.to(spotlight, { opacity: 0, duration: 0.2, overwrite: "auto" });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      xTo.tween.kill();
      yTo.tween.kill();
      gsap.killTweensOf(spotlight);
    };
  }, [enabled, canUse]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mouse-spotlight pointer-events-none fixed left-0 top-0 z-0 -translate-x-1/2 -translate-y-1/2"
    />
  );
}
