"use client";

import type { ReactNode } from "react";
import { TextMaskReveal } from "@/components/animations/typography/text-mask-reveal";
import { motionTokens } from "@/lib/animations/motion-tokens";

type TextRevealProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  type?: "lines" | "words" | "chars";
  reveal?: "entrance" | "scroll";
  masked?: boolean;
  once?: boolean;
  duration?: number;
  stagger?: number;
  delay?: number;
  className?: string;
};

export function TextReveal({
  children,
  as = "p",
  id,
  type = "words",
  reveal = "entrance",
  masked,
  once = true,
  duration = motionTokens.duration.reveal,
  stagger = motionTokens.stagger.text,
  delay = 0,
  className,
}: TextRevealProps) {
  return (
    <TextMaskReveal
      as={as}
      id={id}
      type={type}
      reveal={reveal}
      masked={masked}
      once={once}
      duration={duration}
      stagger={stagger}
      delay={delay}
      className={className}
    >
      {children}
    </TextMaskReveal>
  );
}
