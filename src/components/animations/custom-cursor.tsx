"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/animations/gsap";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { motionConfig } from "@/lib/animations/motion-config";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const quality = useMotionQuality();
  const enabled = motionConfig[quality].customCursor;
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!enabled || reduced || !dotRef.current || !ringRef.current) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dotX = gsap.quickSetter(dot, "x", "px");
    const dotY = gsap.quickSetter(dot, "y", "px");
    const ringX = gsap.quickTo(ring, "x", { duration: 0.25 });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.25 });
    const label = ring.querySelector(".project-cursor-label");
    let active:
      "default" | "link" | "button" | "project" | "next" | "previous" | null =
      null;

    const hide = () => {
      active = null;
      delete ring.dataset.projectActive;
      delete ring.dataset.cursorMode;
      gsap.to([dot, ring], { opacity: 0, duration: 0.12, overwrite: "auto" });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        hide();
        return;
      }
      dotX(event.clientX);
      dotY(event.clientY);
      if (!active) gsap.set(ring, { x: event.clientX, y: event.clientY });
      ringX(event.clientX);
      ringY(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      if (
        target?.closest(
          "input, textarea, select, [contenteditable], [data-cursor-hidden]",
        ) ||
        document.querySelector("[data-route-transition]")
      ) {
        if (active) hide();
        return;
      }
      const project = target?.closest("[data-project-cursor]");
      const intent = project?.getAttribute("data-project-cursor");
      const next = project
        ? intent === "next" || intent === "previous"
          ? intent
          : "project"
        : target?.closest("button, [role='button']")
          ? "button"
          : target?.closest("a")
            ? "link"
            : "default";
      if (next === active) return;
      active = next;
      ring.dataset.cursorMode = next;
      ring.toggleAttribute("data-project-active", Boolean(project));
      if (label)
        label.textContent =
          next === "next" ? "NEXT" : next === "previous" ? "PREV" : "VIEW";
      gsap.to(dot, {
        opacity: project ? 0 : 1,
        duration: 0.18,
        overwrite: "auto",
      });
      gsap.to(ring, {
        opacity: 1,
        scale: project
          ? 2.25
          : next === "button"
            ? 1.65
            : next === "link"
              ? 1.5
              : 1,
        backgroundColor: project ? "var(--color-accent)" : "transparent",
        duration: 0.18,
        overwrite: "auto",
      });
    };
    const listeners = new AbortController();
    document.addEventListener("visibilitychange", hide, {
      signal: listeners.signal,
    });
    const { signal } = listeners;
    window.addEventListener("pointermove", move, { signal, passive: true });
    document.documentElement.addEventListener("pointerleave", hide, { signal });
    window.addEventListener("blur", hide, { signal });
    return () => {
      listeners.abort();
      delete ring.dataset.projectActive;
      delete ring.dataset.cursorMode;
      gsap.killTweensOf([dot, ring]);
    };
  }, [enabled, reduced, pathname]);

  if (!enabled || reduced) return null;
  return (
    <div
      data-motion-cursor
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120]"
    >
      <div
        ref={dotRef}
        className="absolute left-0 top-0 size-1.5 rounded-full bg-accent-light opacity-0"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 size-8 rounded-full border border-accent opacity-0"
      >
        <span className="project-cursor-label">VIEW</span>
      </div>
    </div>
  );
}
