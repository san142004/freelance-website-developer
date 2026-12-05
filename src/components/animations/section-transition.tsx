export function SectionTransition({
  variant = "rule",
}: {
  variant?: "rule" | "sheen";
}) {
  return (
    <div
      aria-hidden="true"
      className={`section-transition section-transition--${variant}`}
    >
      <span />
    </div>
  );
}
