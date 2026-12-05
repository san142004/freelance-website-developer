import { RollingText } from "./rolling-text";

export function KineticTypography({ text }: { text: string }) {
  return (
    <span className="kinetic-typography">
      <RollingText text={text} />
    </span>
  );
}
