import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "text";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "medium",
  loading = false,
  disabled,
  leadingIcon,
  trailingIcon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border font-semibold transition-colors",
        size === "small" && "px-3 py-2 text-sm",
        size === "medium" && "px-5 py-3 text-sm",
        size === "large" && "px-7 py-4 text-base",
        variant === "primary" &&
          "border-accent bg-accent text-background hover:bg-accent-light",
        variant === "secondary" &&
          "border-border-interactive bg-transparent text-primary hover:border-accent-light hover:text-accent-light",
        variant === "ghost" &&
          "border-transparent bg-transparent text-primary hover:bg-surface",
        variant === "text" &&
          "min-h-11 border-transparent bg-transparent px-0 text-accent-light underline-offset-4 hover:underline",
        (disabled || loading) && "cursor-not-allowed opacity-60",
        className,
      )}
      {...props}
    >
      {leadingIcon ? <span aria-hidden="true">{leadingIcon}</span> : null}
      {loading ? <span className="sr-only">Loading</span> : children}
      {trailingIcon ? <span aria-hidden="true">{trailingIcon}</span> : null}
    </button>
  );
}
