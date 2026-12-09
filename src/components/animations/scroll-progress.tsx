"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  getScrollSample,
  subscribeToScroll,
} from "@/lib/animations/scroll-coordinator";

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const updateScale = (progress: number) => {
      const clamped = Number.isFinite(progress)
        ? Math.max(0, Math.min(1, progress))
        : 0;
      gsap.set(bar, { scaleX: clamped, overwrite: true });
    };

    gsap.set(bar, { scaleX: 0, transformOrigin: "left" });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      invalidateOnRefresh: true,
      onUpdate: (self) => updateScale(self.progress),
    });

    const unsubscribe = subscribeToScroll(() => {
      updateScale(getScrollSample().progress);
    });

    if (reducedMotion) gsap.set(bar, { opacity: 0.75 });
    else gsap.set(bar, { opacity: 1 });

    const raf = requestAnimationFrame(() => trigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      unsubscribe();
      trigger.kill();
    };
  }, [reducedMotion, pathname]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-scroll-progress-bar
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-accent"
    />
  );
}
