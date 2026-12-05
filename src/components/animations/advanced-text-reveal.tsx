import type { ComponentProps } from "react";
import { TextReveal } from "./text-reveal";

export function AdvancedTextReveal({
  type = "lines",
  ...props
}: ComponentProps<typeof TextReveal>) {
  return <TextReveal type={type} {...props} />;
}
