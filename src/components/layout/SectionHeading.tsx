"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/animations/text-reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  level?: 1 | 2 | 3;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  level = 2,
  className,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : level === 3 ? "h3" : "h2";
  const headingClass = level === 1 ? "h1" : level === 3 ? "h3" : "h2";

  return (
    <header
      className={cn(
        "min-w-0 max-w-4xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <TextReveal
        as={Heading}
        type="lines"
        reveal="scroll"
        once
        duration={0.8}
        stagger={0.055}
        className={cn("mt-4", headingClass)}
      >
        {title}
      </TextReveal>
      {description ? (
        <p className="mt-5 max-w-2xl text-body text-secondary">{description}</p>
      ) : null}
    </header>
  );
}
