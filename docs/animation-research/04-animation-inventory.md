# Animation Component Inventory

**Inventory date:** 2026-12-08  
**Source reviewed:** 37 files under `src/components/animations/`, motion-related hooks, root providers, homepage sections, `globals.css`, `motion.css`, and route/section styles.

This is a source inventory, not a claim that every helper is mounted on every public route. The architecture audit records lifecycle concerns and the research roadmap identifies changes as proposals only.

| Component                  | Current responsibility / mechanism                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `adaptive-motion.tsx`      | Publishes the detected motion tier to the document; supplies a preview-only quality context.                                          |
| `advanced-text-reveal.tsx` | Thin line-default wrapper around `TextReveal`.                                                                                        |
| `animated-border.tsx`      | Reusable class-based decorative border wrapper.                                                                                       |
| `animated-path.tsx`        | Reusable decorative SVG path wrapper.                                                                                                 |
| `card-tilt.tsx`            | Fine-pointer card tilt and spotlight CSS variables using GSAP quick tweens and cached bounds.                                         |
| `contact-background.tsx`   | Contact-section decorative background composition.                                                                                    |
| `contour-background.tsx`   | Decorative contour layer used by section/project backgrounds.                                                                         |
| `custom-cursor.tsx`        | Desktop/fine-pointer decorative cursor with `quickSetter`/`quickTo`, route/visibility cleanup, and no touch/reduced-motion rendering. |
| `flowing-lines.tsx`        | SVG service-line entrance/replay, IntersectionObserver-gated, with listener/frame cleanup.                                            |
| `geometric-background.tsx` | Reusable geometric decorative background.                                                                                             |
| `hero-animation.tsx`       | Intro-signal-coordinated hero text/header GSAP timeline.                                                                              |
| `horizontal-scroll.tsx`    | Desktop-only project track pin/scrub timeline with resize/font/media refresh and keyboard focus handling.                             |
| `hover-image-preview.tsx`  | Service preview visibility tween; fine-pointer/reduced-motion gated and killed on change/unmount.                                     |
| `kinetic-typography.tsx`   | Typography styling wrapper.                                                                                                           |
| `magnetic-button.tsx`      | Fine-pointer magnetic transform using `quickTo`, capped displacement, cached bounds, and teardown.                                    |
| `metallic-border.tsx`      | Reusable gold-edge visual wrapper.                                                                                                    |
| `mouse-spotlight.tsx`      | Optional pointer spotlight using quick tweens and explicit listener/tween cleanup.                                                    |
| `orbital-background.tsx`   | CSS orbital rings; static outside full quality and paused when out of view.                                                           |
| `page-transition.tsx`      | Component-owned GSAP route curtain phase tween with teardown.                                                                         |
| `parallax.tsx`             | Full-quality-only scoped ScrollTrigger transform scrub, distance-clamped.                                                             |
| `preloader.tsx`            | Opening overlay timeline, intro signal, session replay behavior, reduced-motion path, and timeout fail-open.                          |
| `project-hover.tsx`        | Scoped once-only project-card ScrollTrigger reveal.                                                                                   |
| `project-image-reveal.tsx` | Project media reveal wrapper using mask markup.                                                                                       |
| `reveal-mask.tsx`          | Reusable mask markup/tone variant for image or project transitions.                                                                   |
| `rolling-text.tsx`         | CSS rolling-text duplicate; second visual copy is hidden from assistive technology.                                                   |
| `scroll-indicator.tsx`     | Functional scroll-to-introduction control; uses reduced-motion-aware native behavior.                                                 |
| `scroll-progress.tsx`      | Fixed transform-scaled ScrollTrigger progress indicator; trigger is killed on teardown.                                               |
| `scroll-storytelling.tsx`  | Homepage composition wrapper/isolation boundary; no animation loop of its own.                                                        |
| `section-background.tsx`   | SVG section motifs; visibility/quality-gated scroll drawing/parallax and pointer response.                                            |
| `section-transition.tsx`   | Decorative section separator; CSS view-timeline enhancement where supported.                                                          |
| `smooth-scroll.tsx`        | Single Lenis instance, GSAP ticker coordination, ScrollTrigger update and font-triggered refresh, native fallback.                    |
| `success-animation.tsx`    | Form success-state visual wrapper/animation.                                                                                          |
| `text-reveal.tsx`          | Scoped SplitText word/line/character reveal; optional ScrollTrigger and SplitText revert.                                             |
| `transition-curtain.tsx`   | Accessible-hidden route curtain markup.                                                                                               |
| `transition-link.tsx`      | Next Link adapter that requests the route transition when supported.                                                                  |
| `transition-provider.tsx`  | Route transition state machine, commit/popstate handling, timeout, preview simulation, focus handoff.                                 |

## Cross-cutting hooks and engine modules

- `use-animation-visibility.ts`: IntersectionObserver plus `document.visibilityState`; current fallback is initially visible.
- `use-motion-quality.ts` and `animation-config.ts`: system capability tiers and reduced-motion selection.
- `use-reduced-motion.ts`: live `prefers-reduced-motion` media-query subscription.
- `use-pointer-capability.ts`: fine/coarse pointer capability gate.
- `use-render-quality.ts`: static/low/medium/high hero-render quality choice.
- `use-scroll-velocity.ts` and `scroll-coordinator.ts`: scroll value/velocity coordination.
- `use-card-reveal.ts`: component-owned card reveals; retain this local ownership model to avoid hydration mutation.
- `lib/animations/gsap.ts`: single GSAP plugin registration point.
- `lib/three/shaders/liquid-fragment.ts` and `HeroCanvas`: current shader-driven hero field and WebGL loop.

## Inventory follow-up

The next implementation phase should verify each helper’s live public use before removing or consolidating anything. A component name alone does not establish that it is unused, redundant, or safe to delete. Maintain the present visual behavior, card hover effects, marquee auto-scroll, route transitions, and background effects unless a later task explicitly changes them.
