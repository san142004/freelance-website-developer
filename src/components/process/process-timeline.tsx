"use client";
import { useRef, type ReactNode } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { AnimatedPath } from "@/components/animations/animated-path";
import { ProcessProgress } from "./process-progress";
import { useCardReveal } from "@/hooks/use-card-reveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function ProcessTimeline({
  children,
  count,
  staticMotion = false,
}: {
  children: ReactNode;
  count: number;
  staticMotion?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useCardReveal(root);
  useGSAP(
    () => {
      const timeline = root.current;
      const list = timeline?.querySelector("ol");
      if (!timeline || !list || staticMotion || reducedMotion) return;
      const steps = Array.from(
        timeline.querySelectorAll<HTMLElement>("[data-process-step]"),
      );
      const current = timeline.querySelector("[data-process-current]");
      let positions: number[] = [];
      let active = -1;
      let frame = 0;
      timeline.dataset.processAnimated = "true";
      const update = (progress: number) => {
        timeline.style.setProperty("--process-dash", String(1 - progress));
        const index = Math.max(
          0,
          positions.findLastIndex((position) => position <= progress),
        );
        if (index === active) return;
        active = index;
        if (current) current.textContent = String(index + 1).padStart(2, "0");
        steps.forEach((step, i) =>
          step.toggleAttribute("data-process-reached", i <= index),
        );
      };
      const trigger = ScrollTrigger.create({
        trigger: list,
        start: "top 60%",
        end: "bottom 60%",
        onUpdate: (self) => update(self.progress),
        onRefresh: (self) => {
          const bounds = list.getBoundingClientRect();
          positions = steps.map(
            (step) =>
              (step.getBoundingClientRect().top - bounds.top) /
              Math.max(bounds.height, 1),
          );
          update(self.progress);
        },
      });
      const observer =
        typeof ResizeObserver === "undefined"
          ? null
          : new ResizeObserver(() => {
              cancelAnimationFrame(frame);
              frame = requestAnimationFrame(() => trigger.refresh());
            });
      observer?.observe(list);
      return () => {
        trigger.kill();
        observer?.disconnect();
        cancelAnimationFrame(frame);
        delete timeline.dataset.processAnimated;
        timeline.style.removeProperty("--process-dash");
        steps.forEach((step) => delete step.dataset.processReached);
        if (current) current.textContent = "01";
      };
    },
    {
      scope: root,
      dependencies: [count, staticMotion, reducedMotion],
      revertOnUpdate: true,
    },
  );
  return (
    <div className="process-timeline" ref={root}>
      <ProcessProgress count={count} />
      <div className="process-track">
        <AnimatedPath />
        <ol role="list">{children}</ol>
      </div>
    </div>
  );
}
