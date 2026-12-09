import { useId } from "react";
import { cn } from "@/lib/utils";

type SpMonogramProps = {
  className?: string;
  decorative?: boolean;
  label?: string;
};

export function SpMonogram({
  className,
  decorative = true,
  label = "Sanchit Pawar SP monogram",
}: SpMonogramProps) {
  const gradientId = useId();

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none",
        className,
      )}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    >
      <svg
        viewBox="0 0 180 120"
        fill="none"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#806638" />
            <stop offset="28%" stopColor="#C9A96E" />
            <stop offset="52%" stopColor="#F5E6C8" />
            <stop offset="76%" stopColor="#C9A96E" />
            <stop offset="100%" stopColor="#806638" />
          </linearGradient>
        </defs>
        <rect
          x="6"
          y="6"
          width="168"
          height="108"
          rx="54"
          stroke="var(--color-border-accent)"
          strokeOpacity="0.55"
          strokeWidth="1"
          data-monogram-frame
        />
        <path
          d="M73 33C69 27 61 24 52 24C39 24 30 31.5 30 41.5C30 51.5 38.5 55.5 52.5 58.5C67 61.5 76 66 76 77C76 88.5 65.5 96 50.5 96C39 96 29.5 91.5 25 84.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          pathLength={1}
          data-monogram-letter="s"
        />
        <path
          d="M98 95V25H124C140.5 25 151 33.5 151 46.5C151 59.5 140.5 68 124 68H98"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          data-monogram-letter="p"
        />
        <line
          x1="86"
          y1="22"
          x2="86"
          y2="98"
          stroke="var(--color-border-accent)"
          strokeOpacity="0.5"
          strokeWidth="1"
          data-monogram-divider
        />
      </svg>
    </span>
  );
}
