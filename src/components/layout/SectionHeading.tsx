"use client";

import type { ReactNode } from "react";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { cn } from "@/lib/utils";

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
      {eyebrow ? (
        <CharacterReveal as="p" className="eyebrow" once>
          {eyebrow}
        </CharacterReveal>
      ) : null}
      <LineReveal
        as={Heading}
        reveal="scroll"
        masked
        once
        className={cn(eyebrow ? "mt-4" : undefined, headingClass)}
      >
        {title}
      </LineReveal>
      {description ? (
        <WordReveal as="p" className="mt-5 max-w-2xl text-body text-secondary">
          {description}
        </WordReveal>
      ) : null}
    </header>
  );
}
