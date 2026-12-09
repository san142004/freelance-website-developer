"use client";

import { useRef } from "react";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";

const dust = Array.from({ length: 36 }, (_, index) => ({
  x: 395 + ((index * 89) % 760),
  y: 30 + ((index * 137) % 520),
  r: index % 5 === 0 ? 1.6 : 0.8,
}));

const network = [
  [490, 320],
  [560, 430],
  [650, 190],
  [740, 370],
  [805, 255],
  [890, 155],
  [960, 360],
  [1020, 235],
  [1120, 145],
  [1170, 312],
];

type Variant =
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "process"
  | "pricing"
  | "faq"
  | "contact"
  | "footer";

export function SectionBackground({
  variant,
  staticMotion = false,
}: {
  variant: Variant;
  staticMotion?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useAnimationVisibility(ref);
  const quality = useMotionQuality();
  const rich = !staticMotion && quality === "full";

  useGSAP(
    () => {
      const layer = ref.current;
      const section = layer?.parentElement;
      if (!layer || !section || !rich || !visible) return;

      if (variant === "experience" || variant === "projects") {
        gsap.fromTo(
          layer.querySelector("g"),
          variant === "experience" ? { strokeDashoffset: 100 } : { y: 18 },
          {
            ...(variant === "experience"
              ? { strokeDashoffset: 0 }
              : { y: -42 }),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      if (variant !== "contact" && variant !== "skills") return;
      const x = gsap.quickTo(layer, "--pattern-x", {
        duration: 0.6,
        ease: "power2.out",
      });
      const y = gsap.quickTo(layer, "--pattern-y", {
        duration: 0.6,
        ease: "power2.out",
      });
      let cachedBounds: DOMRect | null = null;
      const enter = () => {
        cachedBounds = section.getBoundingClientRect();
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const bounds = (cachedBounds ??= section.getBoundingClientRect());
        x(
          ((event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5) *
            48,
        );
        y(
          ((event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5) *
            40,
        );
      };
      const reset = () => {
        cachedBounds = null;
        x(0);
        y(0);
      };
      section.addEventListener("pointerenter", enter);
      section.addEventListener("pointermove", move);
      section.addEventListener("pointerleave", reset);
      return () => {
        section.removeEventListener("pointerenter", enter);
        section.removeEventListener("pointermove", move);
        section.removeEventListener("pointerleave", reset);
      };
    },
    {
      scope: ref,
      dependencies: [variant, rich, visible],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="section-background"
      data-background={variant}
      data-background-playing={visible && rich}
    >
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMaxYMid slice"
        focusable="false"
      >
        <g>
          {variant === "experience" && (
            <>
              <path
                className="timeline-trace"
                pathLength="100"
                d="M1200 75H1000L840 190H750L620 310H510L390 425H235L80 580"
              />
              <circle cx="1000" cy="75" r="5" />
              <circle cx="750" cy="190" r="5" />
              <circle cx="510" cy="310" r="5" />
            </>
          )}
          {variant === "projects" &&
            Array.from({ length: 14 }, (_, index) => (
              <path
                key={index}
                transform={"translate(0 " + index * 19 + ")"}
                d="M275 540C490 565 382 320 620 350S806 210 958 154S1096 26 1230 64"
              />
            ))}
          {variant === "skills" && (
            <>
              <path d="M490 320L560 430L740 370L650 190L490 320M650 190L805 255L890 155L1020 235L960 360L740 370L805 255L960 360L1170 312L1120 145L1020 235" />
              {network.map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="3" />
              ))}
            </>
          )}
          {variant === "education" &&
            Array.from({ length: 7 }, (_, index) => (
              <path
                key={index}
                transform={"translate(" + index * 36 + " " + index * 13 + ")"}
                d="M510 540V190L802 55V408L510 540M510 190L810 338L1100 200V550"
              />
            ))}
          {variant === "process" && (
            <>
              <path d="M405 505Q655 505 655 325T905 145H1200M405 528Q680 528 680 345T930 166H1200" />
              <path
                className="process-trace"
                d="M405 505Q655 505 655 325T905 145H1200"
              />
            </>
          )}
          {variant === "faq" && (
            <>
              <path d="M730 495Q914 484 939 300T1200 70M754 520Q940 506 967 315T1200 104M778 545Q966 528 995 330T1200 138" />
            </>
          )}
          {variant === "contact" && (
            <>
              <path d="M315 480C625 478 645 357 859 409S1088 403 1220 310" />
              {dust.map(({ x, y, r }) => (
                <circle key={x} cx={x} cy={y} r={r} />
              ))}
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
