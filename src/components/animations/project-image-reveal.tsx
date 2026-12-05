import type { ReactNode } from "react";
import { RevealMask } from "./reveal-mask";

export function ProjectImageReveal({
  children,
  horizontal = false,
}: {
  children: ReactNode;
  horizontal?: boolean;
}) {
  if (horizontal)
    return (
      <div data-project-panel-media>
        {children}
        <div data-project-mask aria-hidden="true" />
      </div>
    );
  return <RevealMask tone="gold">{children}</RevealMask>;
}
