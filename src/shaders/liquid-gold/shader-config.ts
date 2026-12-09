import type { RenderQuality } from "@/hooks/use-render-quality";

export type LiquidGoldShaderConfig = {
  waveLayers: number;
  waveAmplitude: number;
  frequency: number;
  intensity: number;
  speed: number;
  particleDensity: number;
  spotlightStrength: number;
  dprCap: number;
};

export const liquidGoldDefaults = {
  waveAmplitude: 1,
  frequency: 1,
  intensity: 1,
  speed: 1,
  restingPointer: [0.76, 0.36] as readonly [number, number],
  colors: {
    dark: [0.031, 0.031, 0.031] as const, // #080808
    gold: [0.788, 0.663, 0.431] as const, // #C9A96E
    highlight: [0.91, 0.835, 0.682] as const, // #E8D5AE
  },
} as const;

const qualityConfigs: Record<RenderQuality, LiquidGoldShaderConfig> = {
  high: {
    waveLayers: 3,
    waveAmplitude: 1,
    frequency: 1,
    intensity: 1,
    speed: 1,
    particleDensity: 1,
    spotlightStrength: 1,
    dprCap: 1.5,
  },
  medium: {
    waveLayers: 2,
    waveAmplitude: 0.85,
    frequency: 0.95,
    intensity: 0.9,
    speed: 0.85,
    particleDensity: 0.55,
    spotlightStrength: 0.7,
    dprCap: 1.15,
  },
  low: {
    waveLayers: 1,
    waveAmplitude: 0.68,
    frequency: 0.9,
    intensity: 0.78,
    speed: 0.7,
    particleDensity: 0.3,
    spotlightStrength: 0.35,
    dprCap: 1,
  },
  static: {
    waveLayers: 1,
    waveAmplitude: 0,
    frequency: 0.9,
    intensity: 0.7,
    speed: 0,
    particleDensity: 0,
    spotlightStrength: 0,
    dprCap: 1,
  },
};

export function getLiquidGoldConfig(
  quality: RenderQuality,
): LiquidGoldShaderConfig {
  return qualityConfigs[quality];
}

export function normalizeVelocityForShader(velocityPxPerSec: number): number {
  if (!Number.isFinite(velocityPxPerSec)) return 0;
  return Math.max(-1, Math.min(1, velocityPxPerSec / 1800));
}
