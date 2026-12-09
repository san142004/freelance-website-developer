import type { RenderQuality } from "@/hooks/use-render-quality";
import { GoldenParticles } from "@/components/animations/hero/golden-particles";

type HeroBackgroundFallbackProps = {
  quality: RenderQuality;
  animated?: boolean;
  particlesEnabled?: boolean;
};

export function HeroBackgroundFallback({
  quality,
  animated = false,
  particlesEnabled = true,
}: HeroBackgroundFallbackProps) {
  return (
    <div
      className={`scene-fallback${animated ? " is-mobile-animated" : ""}`}
      data-quality={quality}
      role="presentation"
      aria-hidden="true"
    >
      <svg
        className="hero-fallback-waves"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M180 540 C 420 560, 480 280, 740 310 S 1020 120, 1240 165" />
        <path d="M210 565 C 460 580, 510 315, 770 345 S 1050 155, 1240 200" />
        <path d="M240 590 C 500 600, 540 350, 800 380 S 1080 190, 1240 235" />
      </svg>
      <GoldenParticles enabled={particlesEnabled} />
    </div>
  );
}
