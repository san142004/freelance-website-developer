import { SectionBackground } from "@/components/animations/section-background";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { TextReveal } from "@/components/animations/text-reveal";
import { ProcessStep } from "@/components/process/process-step";
import { ProcessTimeline } from "@/components/process/process-timeline";
import { processSteps } from "@/data/process";

export function WorkProcess({
  staticMotion = false,
}: {
  staticMotion?: boolean;
}) {
  const steps = [...processSteps].sort((a, b) => a.order - b.order);
  return (
    <Section
      id={staticMotion ? "static-process" : "process"}
      className="engagement-section"
      aria-label={staticMotion ? "Static process preview" : "Work Process"}
    >
      <SectionBackground variant="process" staticMotion={staticMotion} />
      <Container>
        <header className="engagement-intro">
          <p className="eyebrow">
            {staticMotion ? "Static timeline preview" : "How I Work"}
          </p>
          <TextReveal as="h2" className="project-display">
            From Your Vision <em>To Reality</em>
          </TextReveal>
          <p className="project-lede">
            Six steps from the first discussion to an approved launch.
          </p>
        </header>
        <ProcessTimeline count={steps.length} staticMotion={staticMotion}>
          {steps.map((step) => (
            <ProcessStep key={step.id} step={step} />
          ))}
        </ProcessTimeline>
      </Container>
    </Section>
  );
}
