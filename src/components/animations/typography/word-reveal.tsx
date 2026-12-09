"use client";

import type { ComponentProps } from "react";
import { TextMaskReveal } from "@/components/animations/typography/text-mask-reveal";

export function WordReveal({
  as = "p",
  masked = false,
  reveal = "scroll",
  ...props
}: Omit<ComponentProps<typeof TextMaskReveal>, "type">) {
  return (
    <TextMaskReveal
      as={as}
      type="words"
      masked={masked}
      reveal={reveal}
      {...props}
    />
  );
}
