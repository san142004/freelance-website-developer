import type { ReactNode } from "react";
import { ImageReveal } from "./image-reveal";

export function RevealMask({
  children,
  direction = "vertical",
  tone = "dark",
}: {
  children: ReactNode;
  direction?: "vertical" | "horizontal";
  tone?: "dark" | "gold";
}) {
  return (
    <ImageReveal direction={direction}>
      <div className="relative overflow-hidden">
        <div data-image-media>{children}</div>
        <div
          data-image-mask
          className={`project-reveal-mask reveal-mask--${tone} reveal-mask--${direction}`}
          aria-hidden="true"
        />
        <span
          data-image-frame
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-accent-dark"
          aria-hidden="true"
        />
      </div>
    </ImageReveal>
  );
}
