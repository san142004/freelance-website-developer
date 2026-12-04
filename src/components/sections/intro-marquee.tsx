"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const phrases = [
  "WEB DEVELOPMENT",
  "CREATIVE DESIGN",
  "DIGITAL EXPERIENCES",
  "RESPONSIVE WEBSITES",
  "FULL-STACK SOLUTIONS",
];

export function IntroMarquee() {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const motionPaused = paused || reducedMotion;
  const repeatedPhrases = [...phrases, ...phrases];

  return (
    <section
      id="intro-marquee"
      className="intro-marquee relative overflow-hidden border-y border-border-accent bg-background"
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
      <button
        type="button"
        className="absolute right-4 bottom-3 z-10 grid size-10 place-items-center rounded-full border border-border-subtle bg-background text-primary"
        onClick={() => setPaused((current) => !current)}
        aria-label={paused ? "Play marquee" : "Pause marquee"}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </section>
  );
}
