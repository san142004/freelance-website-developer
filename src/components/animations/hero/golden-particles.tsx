const staticDust = [
  { x: 760, y: 150, r: 1.4, opacity: 0.48 },
  { x: 890, y: 210, r: 1.1, opacity: 0.36 },
  { x: 1020, y: 120, r: 1.6, opacity: 0.55 },
  { x: 1120, y: 280, r: 1.2, opacity: 0.4 },
  { x: 940, y: 360, r: 1.5, opacity: 0.52 },
  { x: 820, y: 420, r: 1.0, opacity: 0.34 },
  { x: 1070, y: 460, r: 1.4, opacity: 0.45 },
  { x: 690, y: 310, r: 1.1, opacity: 0.35 },
  { x: 1160, y: 390, r: 1.3, opacity: 0.42 },
] as const;

export function GoldenParticles({ enabled = true }: { enabled?: boolean }) {
  if (!enabled) return null;
  return (
    <svg
      className="hero-particles-fallback"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {staticDust.map((dot) => (
        <circle
          key={`${dot.x}-${dot.y}`}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill="#E8D5AE"
          opacity={dot.opacity}
        />
      ))}
    </svg>
  );
}
