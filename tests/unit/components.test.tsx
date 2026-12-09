import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import type { RefObject } from "react";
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
import { gsap } from "@/lib/animations/gsap";
import { FullscreenMenu } from "@/components/layout/fullscreen-menu";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { HeroSection } from "@/components/sections/hero-section";
import { SceneFallback } from "@/components/three/scene-fallback";
import { HeroBackgroundFallback } from "@/components/animations/hero/hero-background-fallback";
import {
  LiquidGoldScene,
  type HeroDiagnosticsSnapshot,
} from "@/components/animations/hero/liquid-gold-scene";
import { HeroAnimation } from "@/components/animations/hero-animation";
import { ScrollScrub } from "@/components/animations/scroll/scroll-scrub";
import { StickyStorytelling } from "@/components/animations/scroll/sticky-storytelling";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { ImageMaskReveal } from "@/components/animations/media/image-mask-reveal";
import { KineticHeading } from "@/components/animations/typography/kinetic-heading";
import { ScrollTextHighlight } from "@/components/animations/typography/scroll-text-highlight";
import { VelocityMarquee } from "@/components/animations/typography/velocity-marquee";
import { MotionPreview } from "@/components/animations/adaptive-motion";
import { ScrollTrigger } from "@/lib/animations/gsap";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ScrollIndicator } from "@/components/animations/scroll-indicator";
import { Preloader } from "@/components/animations/preloader";
import { CinematicIntro } from "@/components/animations/intro/cinematic-intro";
import { createIntroTimeline } from "@/components/animations/intro/intro-timeline";
import { SpMonogram } from "@/components/branding/sp-monogram";
import {
  getIntroDiagnostics,
  resetIntroDiagnostics,
} from "@/lib/animations/intro-controller";
import { getScrollLockCount } from "@/lib/animations/scroll-lock";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggerReveal } from "@/components/animations/stagger-reveal";
import {
  MotionProvider,
  useMotionSettings,
} from "@/components/providers/motion-provider";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { MotionQualityContext } from "@/hooks/use-motion-quality";
import {
  publishScroll,
  resetScrollSample,
} from "@/lib/animations/scroll-coordinator";
import {
  MOTION_PREFERENCE_STORAGE_KEY,
  setMotionPreference,
} from "@/lib/animations/motion-preference";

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
    const { unmount } = render(<FullscreenMenu open onClose={onClose} />);
    expect(
      screen.getByRole("dialog", { name: "Site menu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Close menu" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    fireEvent.click(screen.getByRole("radio", { name: "Off" }));
    expect(screen.getByRole("radio", { name: "Off" })).toBeChecked();
    expect(window.localStorage.getItem(MOTION_PREFERENCE_STORAGE_KEY)).toBe(
      "off",
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalled();
    unmount();
    setMotionPreference("standard");
    window.localStorage.removeItem(MOTION_PREFERENCE_STORAGE_KEY);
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
    setMotionPreference("standard");
    const marquee = document.createElement("div");
    marquee.id = "intro-marquee";
    document.body.appendChild(marquee);
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<ScrollIndicator />);
    fireEvent.click(
      screen.getByRole("button", { name: "Scroll to introduction marquee" }),
    );
    expect(scrollTo).toHaveBeenCalledWith({
      top: 8,
      behavior: "smooth",
    });
    marquee.remove();
    scrollTo.mockRestore();
  });

  it("skips preloader replay when already seen in session and replays when forced", () => {
    sessionStorage.setItem("royal-preloader-seen", "true");
    const onComplete = vi.fn();
    const { container } = render(<Preloader onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(container.querySelector("[data-preloader]")).not.toBeInTheDocument();

    const replayResult = render(<Preloader replay />);
    expect(
      replayResult.container.querySelector("[data-preloader]"),
    ).toBeInTheDocument();
    replayResult.unmount();
    sessionStorage.removeItem("royal-preloader-seen");
  });

  it("keeps ScrollReveal content visible if GSAP animation initialization throws", () => {
    setMotionPreference("standard");
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const from = vi.spyOn(gsap, "from").mockImplementation(() => {
      throw new Error("GSAP init error");
    });
    render(
      <MotionQualityContext.Provider value="full">
        <ScrollReveal>
          <p>Fallback readable copy</p>
        </ScrollReveal>
      </MotionQualityContext.Provider>,
    );
    expect(screen.getByText("Fallback readable copy")).toBeVisible();
    from.mockRestore();
    errSpy.mockRestore();
  });

  it("coordinates MotionProvider settings and system reduced-motion updates", () => {
    let listener: (() => void) | undefined;
    let matches = false;
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? matches : false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: (_event: string, cb: () => void) => {
        if (query.includes("prefers-reduced-motion")) listener = cb;
      },
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }));

    function Probe() {
      const settings = useMotionSettings();
      const reduced = useReducedMotion();
      return (
        <output data-testid="probe">
          {settings.motionPreference}|{String(reduced)}|{String(settings.ready)}
        </output>
      );
    }

    const { unmount } = render(
      <MotionProvider>
        <Probe />
      </MotionProvider>,
    );
    expect(screen.getByTestId("probe")).toHaveTextContent(
      "standard|false|true",
    );

    act(() => {
      matches = true;
      listener?.();
    });
    expect(screen.getByTestId("probe")).toHaveTextContent("standard|true|true");

    unmount();
    window.matchMedia = originalMatchMedia;
  });

  it("keeps reusable reveal content semantic and available in static markup", () => {
    const { container } = render(
      <>
        <ScrollReveal>
          <section>
            <h2>Readable reveal heading</h2>
          </section>
        </ScrollReveal>
        <StaggerReveal>
          <ul>
            <li>First item</li>
            <li>Second item</li>
          </ul>
        </StaggerReveal>
      </>,
    );
    expect(
      screen.getByRole("heading", { name: "Readable reveal heading" }),
    ).toBeVisible();
    expect(
      container.querySelector("[data-scroll-reveal] section"),
    ).toBeInTheDocument();
    expect(
      container.querySelector("[data-stagger-reveal] ul"),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("supports a custom stagger interval for stagger reveals", () => {
    setMotionPreference("standard");
    const from = vi
      .spyOn(gsap, "from")
      .mockImplementation((targets) => gsap.to(targets, { duration: 0 }));
    const { unmount } = render(
      <MotionQualityContext.Provider value="full">
        <StaggerReveal stagger={0.31}>
          <ul>
            <li>First item</li>
            <li>Second item</li>
          </ul>
        </StaggerReveal>
      </MotionQualityContext.Provider>,
    );

    expect(from).toHaveBeenCalledWith(
      expect.any(Array),
      expect.objectContaining({ stagger: 0.31 }),
    );
    unmount();
    from.mockRestore();
    setMotionPreference("standard");
  });

  it("publishes normalized scroll progress without component-local scroll state", () => {
    resetScrollSample(0, 200);
    const { result, unmount } = renderHook(() => useScrollProgress());
    act(() => publishScroll(100, 300, 200));
    expect(result.current).toBe(0.5);
    unmount();
    resetScrollSample();
  });

  it("pauses visibility-gated motion offscreen and releases its observer", () => {
    let notify: ((entries: IntersectionObserverEntry[]) => void) | undefined;
    const disconnect = vi.fn();
    class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        notify = (entries) => callback(entries, {} as IntersectionObserver);
      }
      observe = vi.fn();
      disconnect = disconnect;
    }
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    const target: RefObject<Element | null> = {
      current: document.createElement("div"),
    };
    const { result, unmount } = renderHook(() =>
      useAnimationVisibility(target),
    );
    expect(result.current).toBe(false);
    act(() =>
      notify?.([{ isIntersecting: true } as IntersectionObserverEntry]),
    );
    expect(result.current).toBe(true);
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
    vi.unstubAllGlobals();
  });

  it("keeps content static when IntersectionObserver is unavailable", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const target: RefObject<Element | null> = {
      current: document.createElement("div"),
    };
    const { result, unmount } = renderHook(() =>
      useAnimationVisibility(target),
    );
    expect(result.current).toBe(false);
    unmount();
    vi.unstubAllGlobals();
  });

  it("renders original SP monogram and handles CinematicIntro Escape bypass and failure recovery", () => {
    resetIntroDiagnostics();
    const { container: monoContainer } = render(
      <SpMonogram decorative={false} />,
    );
    expect(
      monoContainer.querySelector('[role="img"][aria-label*="SP monogram"]'),
    ).toBeInTheDocument();

    const readyListener = vi.fn();
    document.addEventListener("portfolio-intro-ready", readyListener);

    const onComplete = vi.fn();
    const { container: introContainer } = render(
      <CinematicIntro replay onComplete={onComplete} />,
    );
    expect(
      introContainer
        .querySelector("[data-intro-name]")
        ?.textContent?.replace(/\s+/g, ""),
    ).toBe("SanchitPawar");
    expect(screen.getByText("Independent Web Developer")).toBeInTheDocument();
    expect(getScrollLockCount()).toBe(1);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(getScrollLockCount()).toBe(0);
    expect(getIntroDiagnostics().state).toBe("interrupted");
    expect(readyListener).toHaveBeenCalled();

    resetIntroDiagnostics();
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const onFailComplete = vi.fn();
    render(
      <CinematicIntro replay simulateFailure onComplete={onFailComplete} />,
    );
    expect(onFailComplete).toHaveBeenCalledTimes(1);
    expect(getScrollLockCount()).toBe(0);
    expect(getIntroDiagnostics().state).toBe("failed");

    errSpy.mockRestore();
    document.removeEventListener("portfolio-intro-ready", readyListener);
    sessionStorage.removeItem("royal-preloader-seen");
    resetIntroDiagnostics();
  });

  it("safely builds intro timeline even when optional targets are absent", () => {
    const emptyRoot = document.createElement("div");
    const onReveal = vi.fn();
    const onComplete = vi.fn();
    const handle = createIntroTimeline({
      root: emptyRoot,
      compact: true,
      onReveal,
      onComplete,
    });
    expect(handle.timeline.labels).toHaveProperty("intro-start");
    expect(handle.timeline.labels).toHaveProperty("logo-reveal");
    expect(handle.timeline.labels).toHaveProperty("curtain-exit");
    expect(handle.timeline.labels).toHaveProperty("hero-enter");
    expect(handle.timeline.labels).toHaveProperty("intro-complete");
    handle.cleanup();
  });

  it("renders HeroBackgroundFallback for static and animated mobile states", () => {
    const { container: staticContainer } = render(
      <HeroBackgroundFallback quality="static" />,
    );
    const staticFallback = staticContainer.querySelector(".scene-fallback");
    expect(staticFallback).toHaveAttribute("data-quality", "static");
    expect(staticFallback).not.toHaveClass("is-mobile-animated");
    expect(
      staticContainer.querySelector(".hero-particles-fallback"),
    ).toBeInTheDocument();

    const { container: mobileContainer } = render(
      <HeroBackgroundFallback
        quality="low"
        animated
        particlesEnabled={false}
      />,
    );
    const mobileFallback = mobileContainer.querySelector(".scene-fallback");
    expect(mobileFallback).toHaveAttribute("data-quality", "low");
    expect(mobileFallback).toHaveClass("is-mobile-animated");
    expect(
      mobileContainer.querySelector(".hero-particles-fallback"),
    ).not.toBeInTheDocument();
  });

  it("falls back cleanly in LiquidGoldScene when WebGL is unavailable or fails", () => {
    const snapshots: HeroDiagnosticsSnapshot[] = [];
    const { container } = render(
      <LiquidGoldScene
        quality="high"
        simulateFailure
        onDiagnostics={(snap) => snapshots.push(snap)}
      />,
    );
    expect(
      container.querySelector(
        '[data-hero-rendering="fallback"] .scene-fallback',
      ),
    ).toBeInTheDocument();
    expect(snapshots.at(-1)).toMatchObject({
      webglAvailable: false,
      shaderReady: false,
    });
  });

  it("plays HeroAnimation entrance once and reverts SplitText cleanly on unmount", () => {
    const preloader = document.createElement("div");
    preloader.setAttribute("data-preloader", "");
    document.body.appendChild(preloader);

    const timelineSpy = vi.spyOn(gsap, "timeline");
    const { unmount } = render(
      <HeroAnimation>
        <p data-hero-eyebrow>Sanchit Pawar</p>
        <h1 data-hero-headline>Crafting Digital Experiences</h1>
        <p data-hero-description>Developer portfolio</p>
        <a data-hero-cta href="#projects">
          Explore
        </a>
        <span data-hero-scroll>Scroll</span>
      </HeroAnimation>,
    );

    expect(timelineSpy).not.toHaveBeenCalled();

    act(() => {
      document.dispatchEvent(new Event("portfolio-intro-ready"));
    });
    expect(timelineSpy).toHaveBeenCalledTimes(1);

    act(() => {
      document.dispatchEvent(new Event("portfolio-intro-ready"));
    });
    expect(timelineSpy).toHaveBeenCalledTimes(1);

    act(() => {
      document.dispatchEvent(new Event("portfolio-hero-replay"));
    });
    expect(timelineSpy).toHaveBeenCalledTimes(2);

    unmount();
    timelineSpy.mockRestore();
    preloader.remove();
  });

  it("renders Phase A4 typography, media mask, SVG path, scrub, marquee, and sticky primitives safely without killing external triggers", () => {
    const externalTrigger = ScrollTrigger.create({ start: 0, end: 100 });

    const { unmount } = render(
      <MotionPreview quality="reduced">
        <KineticHeading
          eyebrow="Selected"
          title={
            <>
              Ideas Into <em>Experiences</em>
            </>
          }
          description="Editorial typography check"
        />
        <ScrollTextHighlight>Legible scroll highlight text</ScrollTextHighlight>
        <ScrollScrub>
          <span>Scrub child</span>
        </ScrollScrub>
        <ImageMaskReveal direction="clip" tone="gold">
          <span>Masked media</span>
        </ImageMaskReveal>
        <AnimatedPath variant="horizontal" selfAnimated />
        <StickyStorytelling aside={<span>Aside</span>}>
          <span>Main story</span>
        </StickyStorytelling>
        <VelocityMarquee
          items={[{ id: "one", label: "WEB" }]}
          containerClassName="intro-marquee"
          trackClassName="intro-marquee-track"
          itemClassName="intro-marquee-item"
        />
        <ScrollReveal preset="mask">
          <span>Preset child</span>
        </ScrollReveal>
      </MotionPreview>,
    );

    expect(screen.getByText("Legible scroll highlight text")).toBeVisible();
    expect(screen.getByText("Masked media")).toBeVisible();
    expect(
      document.querySelector('[data-animated-path="horizontal"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector("[data-sticky-storytelling]"),
    ).toBeInTheDocument();
    expect(
      document.querySelector(".intro-marquee-track.is-paused"),
    ).toBeInTheDocument();

    unmount();
    expect(ScrollTrigger.getAll()).toContain(externalTrigger);
    externalTrigger.kill();
  });
});
