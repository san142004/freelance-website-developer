"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canUse = usePointerCapability();

  useEffect(() => {
    if (!canUse || !dotRef.current || !ringRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const dotX = gsap.quickSetter(dot, "x", "px");
    const dotY = gsap.quickSetter(dot, "y", "px");
    const ringX = gsap.quickTo(ring, "x", { duration: 0.25 });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.25 });

    const move = (event: PointerEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const enterInteractive = () =>
      gsap.to(ring, {
        scale: 1.8,
        borderColor: "var(--color-accent-light)",
        duration: 0.18,
      });
    const leaveInteractive = () =>
      gsap.to(ring, {
        scale: 1,
        borderColor: "var(--color-accent)",
        duration: 0.18,
      });
    const press = () => gsap.to([dot, ring], { scale: 0.75, duration: 0.1 });
    const release = () => gsap.to([dot, ring], { scale: 1, duration: 0.15 });
    const show = () => gsap.to([dot, ring], { opacity: 1, duration: 0.12 });
    const hide = () => gsap.to([dot, ring], { opacity: 0, duration: 0.12 });

    const interactive = (event: Event) => {
      const target = event.target as Element;
      if (
        target.closest("a, button, input, textarea, select, [role='button']")
      ) {
        enterInteractive();
      } else {
        leaveInteractive();
      }
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", interactive);
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerenter", show);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", interactive);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerenter", show);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      gsap.killTweensOf([dot, ring]);
    };
  }, [canUse]);

  if (!canUse) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120]"
    >
      <div
        ref={dotRef}
        className="absolute left-0 top-0 size-1.5 rounded-full bg-accent-light"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 size-8 rounded-full border border-accent"
      />
    </div>
  );
}
