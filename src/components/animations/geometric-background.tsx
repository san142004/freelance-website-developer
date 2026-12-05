export function GeometricBackground({
  variant,
}: {
  variant: "process" | "pricing";
}) {
  return (
    <div
      className={`engagement-background engagement-background--${variant}`}
      aria-hidden="true"
    />
  );
}
