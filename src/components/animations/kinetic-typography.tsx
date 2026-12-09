import { RollingText } from "./rolling-text";

export function KineticTypography({ text }: { text: string }) {
  return (
    <span className="kinetic-typography">
      <RollingText text={text} />
    </span>
  );
}

export { CharacterReveal } from "@/components/animations/typography/character-reveal";
export { KineticHeading } from "@/components/animations/typography/kinetic-heading";
export { LineReveal } from "@/components/animations/typography/line-reveal";
export { ScrollTextHighlight } from "@/components/animations/typography/scroll-text-highlight";
export { TextMaskReveal } from "@/components/animations/typography/text-mask-reveal";
export { VelocityMarquee } from "@/components/animations/typography/velocity-marquee";
export { WordReveal } from "@/components/animations/typography/word-reveal";
