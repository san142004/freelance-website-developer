import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SectionProps = HTMLAttributes<HTMLElement> & {
  compact?: boolean;
  surface?: "page" | "secondary" | "raised";
};

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { compact = false, surface = "page", className, ...props },
  ref,
) {
  return (
    <section
      ref={ref}
      className={cn(
        compact ? "section-spacing-compact" : "section-spacing",
        surface === "secondary" && "bg-secondary",
        surface === "raised" && "bg-surface",
        className,
      )}
      {...props}
    />
  );
});
