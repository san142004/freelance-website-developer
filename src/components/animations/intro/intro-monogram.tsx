import { SpMonogram } from "@/components/branding/sp-monogram";
import { MetallicSweep } from "@/components/animations/intro/metallic-sweep";

export function IntroMonogram({
  showSweep = true,
  showOrbital = true,
}: {
  showSweep?: boolean;
  showOrbital?: boolean;
}) {
  return (
    <div
      data-intro-monogram-wrap
      className="relative grid place-items-center py-2"
    >
      {showOrbital ? (
        <svg
          data-intro-orbital
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none hidden size-44 sm:absolute sm:block sm:size-56"
        >
          <circle
            cx="120"
            cy="120"
            r="112"
            stroke="var(--color-border-accent)"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <path
            d="M 28 120 A 92 92 0 0 1 212 120"
            stroke="var(--color-accent)"
            strokeOpacity="0.52"
            strokeWidth="1"
            strokeLinecap="round"
            pathLength={1}
            data-intro-orbital-arc
          />
        </svg>
      ) : null}
      <div
        data-intro-monogram
        className="relative flex h-20 w-32 items-center justify-center overflow-hidden rounded-full sm:h-28 sm:w-44"
      >
        <SpMonogram className="h-full w-full" decorative />
        <MetallicSweep active={showSweep} />
      </div>
    </div>
  );
}
