import { TransitionLink as Link } from "@/components/animations/transition-link";
import { portfolioData } from "@/data/portfolio";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-3 text-primary"
      aria-label={`${portfolioData.profile.name} home`}
    >
      <span
        className="grid size-9 place-items-center rounded-full border border-border-accent text-sm font-semibold text-accent-light"
        aria-hidden="true"
      >
        {portfolioData.profile.initials}
      </span>
      {!compact ? (
        <span className="hidden text-sm font-semibold tracking-[0.12em] uppercase sm:inline">
          {portfolioData.profile.brand}
        </span>
      ) : null}
    </Link>
  );
}
