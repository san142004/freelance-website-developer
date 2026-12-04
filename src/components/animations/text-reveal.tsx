"use client";

import type { ElementType, ReactNode } from "react";
import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type TextRevealProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  type?: "lines" | "words" | "chars";
  reveal?: "entrance" | "scroll";
  once?: boolean;
  duration?: number;
  stagger?: number;
  delay?: number;
  className?: string;
};

export function TextReveal({
  children,
  as: Tag = "p",
  type = "words",
  reveal = "entrance",
  once = true,
  duration = motionTokens.duration.reveal,
  stagger = motionTokens.stagger.text,
  delay = 0,
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      let split: InstanceType<typeof SplitText> | null = null;
      try {
        split = SplitText.create(ref.current, {
          type,
          mask: type === "lines" ? "lines" : undefined,
          linesClass: "text-reveal-line",
          wordsClass: "text-reveal-word",
          charsClass: "text-reveal-char",
        });
        const targets =
          type === "lines"
            ? split.lines
            : type === "chars"
              ? split.chars
              : split.words;

        gsap.set(targets, {
          yPercent: type === "lines" ? 115 : 30,
          opacity: 0,
        });
        gsap.to(targets, {
          yPercent: 0,
          opacity: 1,
          duration,
          stagger,
          delay,
          ease: motionTokens.ease.reveal,
          scrollTrigger:
            reveal === "scroll"
              ? {
                  trigger: ref.current,
                  start: "top 82%",
                  once,
                  toggleActions: once
                    ? "play none none none"
                    : "play none none reverse",
                }
              : undefined,
        });
      } catch {
        gsap.set(ref.current, { opacity: 1 });
      }

      return () => {
        split?.revert();
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === ref.current) trigger.kill();
        });
      };
    },
    {
      dependencies: [
        reducedMotion,
        type,
        reveal,
        once,
        duration,
        stagger,
        delay,
      ],
    },
  );

  const Component = Tag as ElementType;

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
