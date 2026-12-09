import type { RenderQuality } from "@/hooks/use-render-quality";
import { HeroBackgroundFallback } from "@/components/animations/hero/hero-background-fallback";

type SceneFallbackProps = {
  quality: RenderQuality;
  animated?: boolean;
  particlesEnabled?: boolean;
};

export function SceneFallback({
  quality,
  animated = false,
  particlesEnabled = true,
}: SceneFallbackProps) {
  return (
    <HeroBackgroundFallback
      quality={quality}
      animated={animated}
      particlesEnabled={particlesEnabled}
    />
  );
}
