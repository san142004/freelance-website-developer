"use client";

import { useRef } from "react";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const phrases = [
  "WEB DEVELOPMENT",
  "CREATIVE DESIGN",
  "DIGITAL EXPERIENCES",
  "RESPONSIVE WEBSITES",
  "FULL-STACK SOLUTIONS",
];

export function IntroMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useAnimationVisibility(ref);
  const reducedMotion = useReducedMotion();
  const motionPaused = reducedMotion || !visible;
  const repeatedPhrases = [...phrases, ...phrases];

  return (
    <section
      id="intro-marquee"
      ref={ref}
      className="intro-marquee overflow-hidden border-y border-border-accent bg-background"
      aria-label="Areas of expertise"
    >
      <div
        className={`intro-marquee-track ${motionPaused ? "is-paused" : ""}`}
        aria-hidden="true"
      >
        {repeatedPhrases.map((phrase, index) => (
          <span className="intro-marquee-item" key={`${phrase}-${index}`}>
            {phrase}
            <span className="intro-marquee-star" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
