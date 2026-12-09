"use client";

import type { ReactNode } from "react";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { cn } from "@/lib/utils";

export function KineticHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  headingId,
  className,
  headingClassName,
  eyebrowChars = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  headingId?: string;
  className?: string;
  headingClassName?: string;
  eyebrowChars?: boolean;
}) {
  return (
    <div className={cn("min-w-0", className)} data-kinetic-heading>
      {eyebrow ? (
        eyebrowChars ? (
          <CharacterReveal as="p" className="eyebrow" once>
            {eyebrow}
          </CharacterReveal>
        ) : (
          <p className="eyebrow">{eyebrow}</p>
        )
      ) : null}
      <LineReveal
        as={as}
        id={headingId}
        className={cn(
          as === "h1" ? "h1" : as === "h3" ? "h3" : "h2",
          eyebrow ? "mt-4" : undefined,
          headingClassName,
        )}
        once
      >
        {title}
      </LineReveal>
      {description ? (
        <WordReveal as="p" className="mt-5 max-w-2xl text-body text-secondary">
          {description}
        </WordReveal>
      ) : null}
    </div>
  );
}
