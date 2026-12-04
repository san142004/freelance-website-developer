"use client";

import { useState } from "react";
import { HeroSection } from "@/components/sections/hero-section";
import type { RenderQuality } from "@/hooks/use-render-quality";

export function HeroPreviewClient() {
  const [quality, setQuality] = useState<RenderQuality>("high");
  const [sculpture, setSculpture] = useState(true);
  const [liquid, setLiquid] = useState(true);
  const [particles, setParticles] = useState(true);
  const [spotlight, setSpotlight] = useState(true);

  return (
    <main id="main-content" className="pt-20">
      <div className="fixed left-4 top-24 z-50 max-w-[calc(100%-32px)] rounded-sm border border-border-subtle bg-background p-4">
        <p className="eyebrow">Hero diagnostics</p>
        <div className="mt-3 grid gap-2 text-caption">
          <label className="flex items-center justify-between gap-4">
            Quality
            <select
              value={quality}
              onChange={(event) =>
                setQuality(event.target.value as RenderQuality)
              }
              className="rounded-sm border border-border-subtle bg-surface px-2 py-1"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
              <option value="static">Static</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-4">
            Sculpture
            <input
              type="checkbox"
              checked={sculpture}
              onChange={(event) => setSculpture(event.target.checked)}
            />
          </label>
          <label className="flex items-center justify-between gap-4">
            Liquid gold
            <input
              type="checkbox"
              checked={liquid}
              onChange={(event) => setLiquid(event.target.checked)}
            />
          </label>
          <label className="flex items-center justify-between gap-4">
            Particles
            <input
              type="checkbox"
              checked={particles}
              onChange={(event) => setParticles(event.target.checked)}
            />
          </label>
          <label className="flex items-center justify-between gap-4">
            Spotlight
            <input
              type="checkbox"
              checked={spotlight}
              onChange={(event) => setSpotlight(event.target.checked)}
            />
          </label>
        </div>
      </div>
      <HeroSection
        forcedQuality={quality}
        sculptureEnabled={sculpture}
        liquidEnabled={liquid}
        particlesEnabled={particles}
        spotlightEnabled={spotlight}
      />
    </main>
  );
}
