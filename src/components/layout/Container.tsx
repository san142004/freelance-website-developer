import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "standard" | "wide" | "narrow";
};

export function Container({
  size = "standard",
  className,
  ...props
}: ContainerProps) {
  return <div className={cn(`container-${size}`, className)} {...props} />;
}
