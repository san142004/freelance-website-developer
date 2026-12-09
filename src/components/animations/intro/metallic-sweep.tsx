export function MetallicSweep({ active = true }: { active?: boolean }) {
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
    >
      <span
        data-intro-sweep
        className="intro-metallic-sweep block h-full w-3/4 -translate-x-full"
      />
    </span>
  );
}
