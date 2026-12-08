"use client";

import { useRef, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrollToPosition } from "@/lib/animations/scroll-coordinator";

export function HorizontalScroll({
  children,
  count,
  disabled = false,
}: {
  children: ReactNode;
  count: number;
  disabled?: boolean;
}) {
  const quality = useMotionQuality();
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!stage || !track || disabled || count < 2 || quality !== "full")
        return;

      const media = gsap.matchMedia();
      media.add(
        "(min-width: 1024px) and (min-height: 700px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          stage.dataset.pinned = "true";
          const distance = () =>
            Math.max(0, track.scrollWidth - stage.clientWidth);
          const panels = Array.from(track.children);
          const active = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top 96px",
              end: () =>
                `+=${Math.min(distance(), window.innerHeight * 0.85 * (count - 1))}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (trigger) =>
                progressRef.current?.style.setProperty(
                  "--project-progress",
                  String(trigger.progress),
                ),
            },
          });
          active.to(
            track,
            { x: () => -distance(), duration: 1, ease: "none" },
            0,
          );
          panels.slice(1).forEach((panel, index) => {
            const start = (index + 0.45) / (count - 1);
            const mask = panel.querySelector("[data-project-mask]");
            if (mask)
              active.fromTo(
                mask,
                { scaleX: 1 },
                { scaleX: 0, duration: 0.38 / (count - 1) },
                start,
              );
            const title = panel.querySelector("[data-project-title]");
            if (title)
              active.from(
                title,
                { y: 16, opacity: 0.5, duration: 0.3 / (count - 1) },
                start,
              );
          });
          const trigger = active.scrollTrigger;
          let refreshFrame = 0;
          const scheduleRefresh = () => {
            cancelAnimationFrame(refreshFrame);
            refreshFrame = requestAnimationFrame(() => trigger?.refresh());
          };
          const observer = new ResizeObserver(scheduleRefresh);
          observer.observe(stage);
          observer.observe(track);
          track.addEventListener("load", scheduleRefresh, true);
          document.fonts.addEventListener("loadingdone", scheduleRefresh);
          const focusPanel = (event: FocusEvent) => {
            if (!(event.target instanceof Element) || !trigger) return;
            const panel = event.target.closest("li");
            if (panel?.parentElement !== track) return;
            const target = event.target.getBoundingClientRect();
            const viewport = stage.getBoundingClientRect();
            if (
              target.left >= viewport.left &&
              target.right <= viewport.right &&
              trigger.isActive
            )
              return;
            const fraction = distance()
              ? Math.min(1, panel.offsetLeft / distance())
              : 0;
            scrollToPosition(
              trigger.start + (trigger.end - trigger.start) * fraction,
              true,
            );
            trigger.update();
          };
          track.addEventListener("focusin", focusPanel);
          return () => {
            delete stage.dataset.pinned;
            observer.disconnect();
            cancelAnimationFrame(refreshFrame);
            track.removeEventListener("load", scheduleRefresh, true);
            track.removeEventListener("focusin", focusPanel);
            document.fonts.removeEventListener("loadingdone", scheduleRefresh);
          };
        },
      );
      return () => media.revert();
    },
    {
      scope: stageRef,
      dependencies: [count, disabled, quality],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={stageRef} className="project-stage">
      <div className="project-track-window">
        <ol ref={trackRef} className="project-track">
          {children}
        </ol>
      </div>
      <div className="project-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>
    </div>
  );
}
