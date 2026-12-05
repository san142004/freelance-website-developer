import type { ReactNode } from "react";

export function MetallicBorder({
  children,
  featured = false,
}: {
  children: ReactNode;
  featured?: boolean;
}) {
  return (
    <div className="metallic-border" data-featured={featured || undefined}>
      {children}
    </div>
  );
}
