export function ProcessProgress({ count }: { count: number }) {
  return (
    <p className="process-progress eyebrow" aria-hidden="true">
      <span data-process-current>01</span> / {String(count).padStart(2, "0")}
    </p>
  );
}
