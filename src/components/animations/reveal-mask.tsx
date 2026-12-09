import type { ReactNode } from "react";
import { ImageMaskReveal } from "@/components/animations/media/image-mask-reveal";

export function RevealMask({
  children,
  direction = "vertical",
  tone = "dark",
  once = true,
}: {
  children: ReactNode;
  direction?: "vertical" | "horizontal" | "clip";
  tone?: "dark" | "gold";
  once?: boolean;
}) {
  return (
    <ImageMaskReveal direction={direction} tone={tone} once={once}>
      {children}
    </ImageMaskReveal>
  );
}
