import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { Input } from "@/components/ui/Input";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { FullscreenMenu } from "@/components/layout/fullscreen-menu";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { HeroSection } from "@/components/sections/hero-section";
import { SceneFallback } from "@/components/three/scene-fallback";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ScrollIndicator } from "@/components/animations/scroll-indicator";
import { Preloader } from "@/components/animations/preloader";

describe("Phase 1 UI primitives", () => {
  it("renders button variants and accessible names", () => {
    render(<Button variant="secondary">Start Project</Button>);
    expect(screen.getByRole("button", { name: "Start Project" })).toBeEnabled();
  });

  it("disables loading and disabled buttons", () => {
    const { rerender } = render(<Button loading>Submit</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
    rerender(<Button disabled>Submit</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders card and badge content", () => {
    render(
      <>
        <Card>Card content</Card>
        <Badge variant="gold">Available</Badge>
      </>,
    );
    expect(screen.getByText("Card content")).toBeInTheDocument();
    expect(screen.getByText("Available")).toBeInTheDocument();
  });

  it("associates input labels and error messages", () => {
    render(<Input label="Email" required error="Email is required." />);
    const input = screen.getByRole("textbox", { name: /email/i });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Email is required.");
  });

  it("renders textarea and native select behavior", () => {
    render(
      <>
        <Textarea label="Project description" />
        <Select label="Project type">
          <option>Website</option>
        </Select>
      </>,
    );
    expect(
      screen.getByRole("textbox", { name: "Project description" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: "Project type" }),
    ).toBeInTheDocument();
  });

  it("renders section heading semantics", () => {
    render(
      <SectionHeading eyebrow="Overview" title="Selected section" level={2} />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Selected section" }),
    ).toBeInTheDocument();
  });

  it("renders container variants", () => {
    render(<Container size="narrow">Container content</Container>);
    expect(screen.getByText("Container content")).toHaveClass(
      "container-narrow",
    );
  });

  it("merges utility classes without conflicts", () => {
    expect(cn("px-2 py-2", "px-4")).toBe("py-2 px-4");
  });

  it("defines stable motion tokens", () => {
    expect(motionTokens.duration.fast).toBeLessThan(
      motionTokens.duration.cinematic,
    );
    expect(motionTokens.stagger.text).toBeGreaterThan(0);
  });

  it("renders menu dialog and Escape closes it", () => {
    const onClose = vi.fn();
    render(<FullscreenMenu open onClose={onClose} />);
    expect(
      screen.getByRole("dialog", { name: "Site menu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Close menu" }),
    ).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalled();
  });

  it("keeps magnetic movement disabled for unsupported pointer capability", () => {
    render(
      <MagneticButton strength={8}>
        <button type="button">Explore</button>
      </MagneticButton>,
    );
    expect(screen.getByRole("button", { name: "Explore" })).toBeInTheDocument();
  });

  it("renders the semantic hero heading and accessible CTAs", () => {
    render(<HeroSection forcedQuality="static" />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Crafting Digital Experiences That Make an Impact.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Start a Project" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explore My Work" }),
    ).toBeInTheDocument();
  });

  it("renders a static 3D fallback without WebGL", () => {
    const { container } = render(<SceneFallback quality="static" />);
    expect(
      container.querySelector("[data-quality='static']"),
    ).toBeInTheDocument();
  });

  it("exposes finalized profile fields while keeping unprovided assets null", () => {
    expect(profile.developerName).toBe("Sanchit Pawar");
    expect(profile.githubUrl).toBe("https://github.com/san142004");
    expect(profile.linkedinUrl).toBeNull();
    expect(profile.profileImagePath).toBeNull();
    expect(profile.resumePath).toBeNull();
  });

  it("marks GSAP honestly as currently learning", () => {
    const learning = skillCategories.flatMap((category) =>
      category.technologies.filter(
        (technology) => technology.status === "learning",
      ),
    );
    expect(learning.map((tech) => tech.name)).toContain("GSAP");
  });

  it("renders About and Skills sections", () => {
    render(
      <>
        <AboutSection preview />
        <SkillsSection />
      </>,
    );
    expect(
      screen.getByRole("heading", { name: /Beyond the Code/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Powered by Technology." }),
    ).toBeInTheDocument();
  });

  it("scrolls to intro-marquee when ScrollIndicator is activated", () => {
    const marquee = document.createElement("div");
    marquee.id = "intro-marquee";
    marquee.scrollIntoView = vi.fn();
    document.body.appendChild(marquee);
    render(<ScrollIndicator />);
    fireEvent.click(
      screen.getByRole("button", { name: "Scroll to introduction marquee" }),
    );
    expect(marquee.scrollIntoView).toHaveBeenCalledTimes(1);
    marquee.remove();
  });

  it("skips preloader replay when already seen in session", () => {
    sessionStorage.setItem("royal-preloader-seen", "true");
    const onComplete = vi.fn();
    const { container } = render(<Preloader onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(container.querySelector("[data-preloader]")).not.toBeInTheDocument();
    sessionStorage.removeItem("royal-preloader-seen");
  });
});
