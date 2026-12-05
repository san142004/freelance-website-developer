export function RollingText({ text }: { text: string }) {
  return (
    <span className="rolling-text">
      <span>{text}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
