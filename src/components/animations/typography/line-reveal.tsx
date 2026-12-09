"use client";

import type { ComponentProps } from "react";
import { TextMaskReveal } from "@/components/animations/typography/text-mask-reveal";

export function LineReveal({
  as = "h2",
  masked = true,
  reveal = "scroll",
  ...props
}: Omit<ComponentProps<typeof TextMaskReveal>, "type">) {
  return (
    <TextMaskReveal
      as={as}
      type="lines"
      masked={masked}
      reveal={reveal}
      {...props}
    />
  );
}
