# Existing Animation Architecture Audit

**Audit date:** 2026-12-08  
**Scope:** Read-only review of the current application, motion components/hooks, styles, tests, and existing reports. Findings are observations or proposals; no production code was changed.

## Runtime ownership

| Boundary                      | Current owner                                               | Audit notes                                                                                                                                                                                                                                       |
| ----------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Root providers                | `src/components/providers/app-providers.tsx`                | Mounts `AdaptiveMotion`, `SmoothScroll`, and `TransitionProvider`.                                                                                                                                                                                |
| GSAP registration             | `src/lib/animations/gsap.ts`                                | Registers ScrollTrigger, SplitText, and `useGSAP` once in a client module.                                                                                                                                                                        |
| Motion quality                | `useMotionQuality`, `animation-config.ts`, `AdaptiveMotion` | Distinguishes `full`, `balanced`, `minimal`, and `reduced`; publishes the selected tier on `<html>`. This is separate from the hero renderer's `high`/`medium`/`low`/`static` quality.                                                            |
| Lenis and scroll coordination | `SmoothScroll` and `scroll-coordinator.ts`                  | One Lenis instance is driven from the GSAP ticker, scroll values are published, and ScrollTrigger is updated. Native scrolling remains for reduced/minimal tiers.                                                                                 |
| Opening sequence              | `Preloader` and `HeroAnimation`                             | One scoped preloader timeline signals `portfolio-intro-ready`; the hero entrance waits for that event. A bounded fail-open and reduced-motion path exist.                                                                                         |
| Hero rendering                | `HeroSection` and dynamically imported `HeroCanvas`         | Essential copy is server-rendered. WebGL is deferred until the intro is ready, has a static fallback, caps pixel ratio, disposes renderer resources, and uses `useAnimationVisibility` to stop its RAF offscreen or while the document is hidden. |
| Scroll and section effects    | Owning section/animation components                         | ScrollTrigger, SplitText, and pointer listeners are generally component-owned. Section backgrounds are quality-gated and visibility-gated.                                                                                                        |
| Route curtain                 | `TransitionProvider`, `PageTransition`, `TransitionCurtain` | Navigation transition is opt-in through `TransitionLink`, has phase/timeout/history handling, avoids scroll locking, and falls back to native navigation for minimal/reduced tiers.                                                               |
| Marquees and CSS loops        | Section components and `globals.css`                        | Marquees animate automatically; current marquee visibility/reduced-motion state uses the visibility hook and CSS pause class. There are no visible standalone Pause/Play controls in the public homepage snapshot.                                |
| Global menu                   | `Header` and `FullscreenMenu`                               | Existing semantic dialog includes a focus trap, Escape handling, focus restoration, and reduced-motion-aware entrance. It is the proposed host for one discreet global motion preference; no such setting exists yet.                             |

## Verified current mechanisms

- The homepage composition in `src/app/page.tsx` is Hero, Intro Marquee, About, Experience, Selected Projects, Skills, Services, Education, Process, Pricing, FAQ, Contact, and decorative transitions.
- `HorizontalScroll` uses one pinned scrubbed timeline only at desktop/fine-pointer/reduced-motion-safe media conditions; the fallback remains a natural vertical flow.
- `TextReveal` and `ImageReveal` create scoped GSAP/ScrollTrigger work and revert split DOM/timeline state on teardown.
- Pointer effects use `quickTo`/`quickSetter` and cached bounds in components such as `CardTilt`, `MagneticButton`, and `MouseSpotlight`; these effects are capability/quality gated.
- `SectionBackground`, `OrbitalBackground`, `FlowingLines`, and `HeroCanvas` use viewport visibility signals. Page visibility is included in `useAnimationVisibility`.
- CSS defines automatic marquee loops, reduced-motion overrides, section transitions, and interactive border/background details. Existing reports describe desktop/mobile, reduced-motion, WebGL fallback, and viewport coverage.

## Findings to carry into A1

1. **Keep the local ownership model.** The previous global card reveal mutated server-rendered DOM before hydration and caused a hydration mismatch. It was replaced by component-scoped `useCardReveal`; prior route checks passed after the change. Do not reintroduce a global selector sweep.
2. **Review selector scope in `HeroAnimation`.** The hero component scopes its headline/body selections but also finds `.site-header` with `document.querySelector`. If the animation is reused in previews or parallel surfaces, pass an explicit header target or keep that global target intentional and tested.
3. **Audit the visibility fallback.** `useAnimationVisibility` initially assumes visible and, when `IntersectionObserver` is unavailable, remains visible. This is safe for content, but can leave continuous work active in older/unsupported environments. Define and test an explicit fallback tier before broadening loops.
4. **Preserve error fallback while improving diagnostics.** A few animation boundaries use catch-and-fail-open handling (for example SplitText/intro/route transitions); this protects navigation, but swallowed initialization details make development diagnosis harder. Any later diagnostics must not block content or leak errors to users.
5. **Verify Lenis ticker policy empirically.** Current source follows the official GSAP-ticker clock conversion and ScrollTrigger update path. Official Lenis docs also show disabling GSAP lag smoothing; measure actual behavior before changing global ticker configuration.
6. **Single global motion setting remains a proposal.** Public sections should not regain standalone controls. The FullscreenMenu is an existing accessible surface where a persistent standard/reduced/off preference could be introduced in a later authorized phase.
7. **Do not conflate site performance signals.** The hero has its own visibility-gated WebGL RAF; Lenis has a single GSAP ticker integration; section animations are mostly event/scroll-triggered. A future optimization should measure each owner, not claim one total loop.

## Existing “1 Issue” indicator

The prior investigation traced the Next.js development “1 Issue” indicator to a hydration mismatch caused by global GSAP card-reveal DOM mutation before hydration. The implementation was changed to component-scoped reveals, and the previous public-route/hydration checks reported no page or console errors. During this A0 browser check, the production page at `127.0.0.1:3035` had no `nextjs-portal` (expected for production), no page/console errors after reload, and the hero rendered at 1441 × 900. A production run cannot itself prove the current development overlay is clear; this distinction is retained in the final report.
