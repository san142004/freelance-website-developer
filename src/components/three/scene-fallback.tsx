import type { RenderQuality } from "@/hooks/use-render-quality";

type SceneFallbackProps = {
  quality: RenderQuality;
};

export function SceneFallback({ quality }: SceneFallbackProps) {
  return (
    <div
      className="scene-fallback"
      data-quality={quality}
      role="presentation"
      aria-hidden="true"
    >
      <div className="scene-fallback-ribbon" />
      <div className="scene-fallback-orb" />
    </div>
  );
}
