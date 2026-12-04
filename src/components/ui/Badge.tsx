import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "gold" | "outline" | "success" | "warning" | "error";
};

export function Badge({
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full border px-3 py-1 text-xs font-semibold",
        variant === "default" && "border-border-subtle bg-surface text-primary",
        variant === "gold" && "border-accent bg-accent text-background",
        variant === "outline" &&
          "border-border-interactive bg-transparent text-accent-light",
        variant === "success" && "border-success/50 bg-success/10 text-success",
        variant === "warning" && "border-warning/50 bg-warning/10 text-warning",
        variant === "error" && "border-error/50 bg-error/10 text-error",
        className,
      )}
      {...props}
    />
  );
}
