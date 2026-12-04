"use client";

import { notFound } from "next/navigation";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export default function AnimationPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="main-content" className="pt-20">
      <Section>
        <Container>
          <p className="eyebrow">Development preview</p>
          <TextReveal
            as="h1"
            type="lines"
            reveal="entrance"
            className="h1 mt-5 max-w-4xl"
          >
            Royal Motion Foundation
          </TextReveal>
          <TextReveal
            as="p"
            type="words"
            reveal="entrance"
            delay={0.2}
            className="mt-6 max-w-2xl text-body-large text-secondary"
          >
            This route demonstrates the Phase 2 animation primitives without
            representing finished portfolio content.
          </TextReveal>
          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton strength={10}>
              <button
                type="button"
                className="min-h-12 rounded-sm border border-border-interactive bg-accent px-6 text-sm font-semibold text-background"
                onClick={() => {
                  document.documentElement.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  });
                }}
              >
                Magnetic button
              </button>
            </MagneticButton>
            <button
              type="button"
              className="min-h-12 rounded-sm border border-border-subtle px-6 text-sm font-semibold text-primary"
              onClick={() => {
                sessionStorage.removeItem("royal-preloader-seen");
                window.location.reload();
              }}
            >
              Replay preloader
            </button>
          </div>
        </Container>
      </Section>

      <Section surface="secondary">
        <Container>
          <TextReveal as="h2" type="words" reveal="scroll" className="h2">
            Scroll-triggered word reveal
          </TextReveal>
          <p className="mt-6 max-w-3xl text-body text-secondary">
            This region provides enough content to verify Lenis scrolling,
            ScrollTrigger updates, progress, and viewport behavior.
          </p>
        </Container>
      </Section>

      {Array.from({ length: 8 }, (_, index) => (
        <Section
          key={index}
          compact
          surface={index % 2 === 0 ? "raised" : "page"}
        >
          <Container>
            <TextReveal as="h3" type="lines" reveal="scroll" className="h3">
              {`Scroll reveal panel ${index + 1}`}
            </TextReveal>
          </Container>
        </Section>
      ))}
    </main>
  );
}
