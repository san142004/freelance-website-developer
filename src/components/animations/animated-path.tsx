export function AnimatedPath({
  direction = "down",
}: {
  direction?: "down" | "up";
}) {
  const path = direction === "down" ? "M 1 0 V 100" : "M 1 100 V 0";
  return (
    <svg
      className="process-path"
      viewBox="0 0 2 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={path}
        className="process-path-base"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={path}
        pathLength={1}
        className="process-path-active"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
