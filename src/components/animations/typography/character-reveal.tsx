"use client";

import type { ComponentProps } from "react";
import { TextMaskReveal } from "@/components/animations/typography/text-mask-reveal";

export function CharacterReveal({
  as = "p",
  masked = false,
  reveal = "scroll",
  stagger = 0.03,
  ...props
}: Omit<ComponentProps<typeof TextMaskReveal>, "type">) {
  return (
    <TextMaskReveal
      as={as}
      type="chars"
      masked={masked}
      reveal={reveal}
      stagger={stagger}
      {...props}
    />
  );
}
