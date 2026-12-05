import type { Ref } from "react";
import { portfolioData } from "@/data/portfolio";
import type { TransitionPhase } from "@/lib/animations/transition-manager";

export function TransitionCurtain({
  element,
  label,
  phase,
}: {
  element: Ref<HTMLDivElement>;
  label: string;
  phase: TransitionPhase;
}) {
  return (
    <div
      ref={element}
      className="route-curtain"
      data-route-transition={phase}
      aria-hidden="true"
    >
      <span className="route-curtain-monogram">
        {portfolioData.profile.initials}
      </span>
      <span className="eyebrow">{label}</span>
    </div>
  );
}
