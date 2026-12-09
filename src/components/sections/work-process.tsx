import { SectionBackground } from "@/components/animations/section-background";
import { StickyStorytelling } from "@/components/animations/scroll/sticky-storytelling";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ProcessStep } from "@/components/process/process-step";
import { ProcessTimeline } from "@/components/process/process-timeline";
import { processSteps } from "@/data/process";

export function WorkProcess({
  staticMotion = false,
}: {
  staticMotion?: boolean;
}) {
  const steps = [...processSteps].sort((a, b) => a.order - b.order);
  const intro = (
    <header className="engagement-intro">
      <CharacterReveal as="p" className="eyebrow" once>
        {staticMotion ? "Static timeline preview" : "How I Work"}
      </CharacterReveal>
      <LineReveal
        as="h2"
        className="project-display"
        masked={!staticMotion}
        once
      >
        From Your Vision <em>To Reality</em>
      </LineReveal>
      <WordReveal as="p" className="project-lede" once>
        Six steps from the first discussion to an approved launch.
      </WordReveal>
    </header>
  );

  return (
    <Section
      id={staticMotion ? "static-process" : "process"}
      className="engagement-section"
      aria-label={staticMotion ? "Static process preview" : "Work Process"}
    >
      <SectionBackground variant="process" staticMotion={staticMotion} />
      <Container>
        <StickyStorytelling aside={intro} disabled={staticMotion}>
          <ProcessTimeline count={steps.length} staticMotion={staticMotion}>
            {steps.map((step) => (
              <ProcessStep key={step.id} step={step} />
            ))}
          </ProcessTimeline>
        </StickyStorytelling>
      </Container>
    </Section>
  );
}
