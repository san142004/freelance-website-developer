# Animation System

## 1. Motion philosophy

Motion should feel cinematic, expensive, and controlled. It communicates hierarchy and atmosphere while preserving readability and usability. Animation is enhancement, not information delivery.

## 2. Technology responsibilities

| Technology               | Responsibility                                     |
| ------------------------ | -------------------------------------------------- |
| GSAP                     | Timelines, selectors, text and image reveals       |
| ScrollTrigger            | Scroll-started timelines and progress              |
| `@gsap/react`            | Lifecycle-safe GSAP React integration              |
| Lenis                    | Smooth scroll interpolation                        |
| React Three Fiber / Drei | Declarative WebGL scene                            |
| Three.js                 | Renderer, materials, lighting, and scene resources |
| Swiper.js                | Optional real touch-carousel use only              |

One animation library owns each responsibility. GSAP and Lenis must be coordinated without duplicate scroll loops.

## 3. Motion tokens

- Fast micro-interactions: 150–250ms
- Standard transitions: 300–500ms
- Content reveals: 600–1000ms
- Cinematic entrance: 1000–1500ms
- Stagger: 40–100ms
- Metallic reflection: slow 8–16 second loop
- Particle drift: low-speed, low-density loops

Initial easing:

- `entrance`: `power3.out`
- `exit`: `power2.in`
- `content reveal`: `expo.out`
- `interface`: `power2.out`
- `magnetic`: `sine.out`

## 4. Global animations

- Cinematic preloader
- Smooth scrolling
- Scroll progress indicator
- Page transitions
- Custom cursor
- Magnetic buttons
- Text masking and stagger reveals
- Image masking
- Parallax
- Hover micro-interactions
- Continuous typography marquee

The custom cursor is desktop-only and decorative. It must never replace visible native or keyboard focus.

## 5. Preloader

- Show an original monogram or personal brand mark when available.
- Reveal the mark through a restrained gold mask or line treatment.
- Measure real loading only; do not create artificial delay.
- Allow immediate access if animation initialization fails.
- Respect reduced motion.
- Do not replay on internal navigation.
- Clean up all timelines and listeners after completion.

## 6. Navigation and header

- Transition overlay with staggered link entrances.
- Trap and restore focus.
- Close on Escape.
- Use scroll-aware background and border styling.
- Mobile menu uses the current viewport height and no interaction trap after close.

## 7. Section-specific specifications

### Hero

- Staggered text reveal
- Masked CTAs
- Slow sculpture entrance
- Mouse-reactive lighting
- Particle and spotlight effects remain low density

### Marquee

- Continuous horizontal movement
- Automatic movement while visible, paused when offscreen or the tab is hidden
- Static alternative when `prefers-reduced-motion` is enabled

### About

- Image mask reveal
- Text stagger
- Subtle parallax

### Services

- Card entrance stagger
- Gold border highlights
- Small icon transitions
- Optional card tilt only on fine-pointer devices

### Projects

- Large image mask reveals
- Desktop horizontal scrolling only where the viewport and interaction support it
- Natural vertical layout on touch and narrow screens
- Clear title transitions and preview states

### Skills

- Technology marquee or restrained grid
- Staggered icon or label reveals
- No percentage visualization

### Process

- Six sequential reveals
- Animated gold line
- Scroll-triggered timeline

### Pricing

- Staggered card entrance
- Controlled border and lift interaction

### FAQ

- Height and opacity transition
- Visible open and closed icon state
- Keyboard operability

### Contact

- Heading reveal
- Subtle spotlight
- Progressive magnetic CTA only on fine pointers

## 8. GSAP lifecycle

Use `@gsap/react` or `useGSAP` for component-scoped cleanup. Every timeline must be scoped and killed or reverted when unmounted.

Rules:

- No selectors targeting nodes outside the component scope.
- Recreate timelines after route changes only when required.
- Kill ScrollTrigger instances with their timeline.
- Remove event listeners.
- Cancel requestAnimationFrame loops.
- Avoid duplicate scroll listeners.
- Do not hide essential content behind an animated state.

## 9. Lenis integration

Initialize Lenis once at the application animation boundary. Integrate it with GSAP ScrollTrigger using a single update path.

- Keep native scrolling fallback when unsupported.
- Avoid nested smooth-scroll containers.
- Pause or reduce smooth scroll for reduced motion.
- Restore normal behavior after navigation.
- Prevent Lenis lockout during open dialogs or menus.

The application owns one Lenis instance and one GSAP ticker callback. Lenis scroll events update ScrollTrigger and the shared scroll coordinator; native tiers publish the same normalized sample from a passive scroll listener. Layout refreshes are coalesced after route changes, viewport resizes, image loads, font loads, and observed content-size changes. Anchor and back-to-top actions use the active scroll engine and respect the fixed header.

## 10. Three.js scene architecture

- Lazy-load the hero scene.
- Place a static poster or CSS fallback behind the WebGL canvas.
- Detect WebGL support.
- Detect low memory, low CPU, and mobile conditions.
- Cap pixel ratio at 1.5 on normal devices and lower if necessary.
- Use sparse geometry and efficient materials.
- Limit post-processing.
- Add no more than one signature 3D scene in the MVP.

The decorative scene is excluded from the accessibility tree. It must never cover text or CTA hit areas.

## 11. Shader strategy

Only a verified implementation need should justify custom shaders. Candidate effects include a restrained metallic surface, subtle gold reflection, and low-cost noise.

Shaders must include fallbacks and avoid expensive per-pixel operations on mobile.

## 12. Mobile fallback

- Replace parallax with a static or transform-only layer.
- Use natural vertical project layouts.
- Reduce particle count to zero or a minimal set.
- Remove card tilt.
- Disable custom cursor.
- Use lightweight 2D gold visuals instead of real-time 3D where needed.
- Preserve essential content and navigation.

## 13. Reduced motion

Detect `prefers-reduced-motion`. Under reduced motion:

- Disable smooth scrolling interpolation.
- Disable continuous marquee movement.
- Replace entrance sequences with immediate or short opacity changes.
- Disable cursor, magnetic effects, tilt, and scene pointer response.
- Keep only essential state changes.
- Never use motion as the only communication signal.

## 14. Performance budgets

Targets, not verified results:

- No continuous RAF loop when the scene is offscreen.
- Pause renderer and animation updates in hidden tabs.
- Disconnect observers and triggers when components leave the page.
- 3D bundle and scene must be dynamically loaded.
- Particle count remains bounded.
- No layout-shifting reveal placeholders.
- Cap animations to one coordinated primary scroll timeline per page region.

## 15. Testing requirements

- Reduced-motion behavior
- Keyboard navigation and menu focus
- Mobile and desktop smooth-scroll behavior
- WebGL supported and unsupported cases
- Hidden-tab lifecycle

## 16. Final cinematic opening implementation

- The root layout renders one coordinated preloader overlay per document.
- The overlay reveals the SP monogram, name, role, and metallic progress line in one GSAP timeline.
- The curtain lifts after content exits, then the hero entrance starts from `portfolio-intro-ready`.
- The normal layout replay remains document-based; preview mounts use session state only to skip a replay.
- The 3-second fail-safe and reduced-motion CSS prevent permanent overlays.
- Component-scoped `useCardReveal` adds once-only card reveals without mutating unrelated or hydrating route DOM.
- `SectionHeading` uses a scroll-triggered line-mask reveal while preserving semantic h1/h2/h3 elements.
- Lenis remains the single smooth-wheel instance and is coordinated through the GSAP ticker.
- Route transition cleanup
- No persistent invisible essential content
- No console or WebGL resource leak
- Visual verification at 320, 375, 768, 1024, 1440, and 1920px

## 16. Phase 2 implementation

- GSAP and `@gsap/react` are registered client-side with ScrollTrigger and SplitText.
- Lenis is initialized once in `AppProviders`, and GSAP ticker updates Lenis on the same frame.
- Reduced-motion users receive native scrolling and immediate preloader content.
- The preloader locks body scrolling only while visible and restores it on completion or failure.
- The header and fullscreen menu use semantic header, navigation, and dialog elements.
- Escape closes the menu, focus is trapped and restored, and body overflow is restored after unmount.
- The custom cursor is limited to fine pointers and disabled for reduced-motion users.
- Magnetic movement is limited to 8–12px and is disabled for touch or coarse pointers.
- TextReveal uses SplitText with entrance or ScrollTrigger behavior and reverts split DOM state on cleanup.
- ScrollProgress uses a transform-scaled fixed line and ScrollTrigger progress.

## 17. Phase 3 hero implementation

- The hero entrance is coordinated by `HeroAnimation` and waits for neither WebGL nor external assets.
- Essential copy remains server-rendered and visible if GSAP or the 3D scene fails.
- The sculpture uses procedural twisted ribbon geometry with physically based champagne-gold material.
- Studio lighting combines ambient, key, fill, and rim-style point lighting.
- Liquid gold uses low-cost vertex and fragment shaders with bounded uniforms.
- Particles use a deterministic bounded BufferGeometry and no per-particle React nodes.
- Quality tiers select high, medium, low, or static rendering.
- WebGL context loss and scene errors replace the canvas with the static CSS sculpture fallback.

## 18. Phase 4 About and Skills implementation

- Profile image reveal uses a scoped GSAP mask, image scale, and frame timeline with ScrollTrigger cleanup.
- Reduced-motion users receive the final About image and content without entrance animation.
- Developer values and skill cards use ScrollTrigger reveal timelines with scoped cleanup.
- Card tilt uses pointer positions and GSAP transforms, with no state updates per pointer event.
- Both marquees run automatically while visible and pause offscreen or for reduced motion.
- Orbital background uses lightweight CSS/SVG-style rings and no additional WebGL canvas.

## 19. Phase 5 Services implementation

- Service accordion state is controlled in one small client component; only one row is expanded at a time and the current row can be closed.
- Expansion uses a CSS grid-row/opacity transition with an immediate reduced-motion alternative; content remains in the document and collapsed panels are `inert` and hidden from assistive technology.
- Fine-pointer previews use GSAP `quickTo` transforms, pointer events, and viewport-bounded coordinates. Touch, coarse pointers, and reduced motion use the inline service preview instead.
- Preview transitions use GSAP tween cleanup on change and unmount. Image assets are local optimized SVGs with a branded error fallback.
- Gold card borders animate a one-shot highlight on hover or keyboard focus. Flowing SVG background lines animate only while their region is near the viewport and stop when it leaves.
- Motion is decorative; service descriptions, deliverables, technologies, scope notes, and actions remain available without hover.

## Phase 6 project motion

The desktop project track uses a single scrubbed, pinned ScrollTrigger coordinated with the existing Lenis ticker. Distance comes from track overflow. A scoped resize observer, image load events and font completion refresh the trigger. Keyboard focus scrolls to the relevant panel. Desktop requires a fine hover pointer and sufficient viewport height. A natural stack is rendered by default and remains active on smaller displays and with reduced motion.

The scrub timeline owns masks and heading movements within the pinned track. Gallery and adjacent-project media reuse ImageReveal. CSS handles restrained card hover and filter entrance effects. The global cursor detects project links and resets on document exit, blur or route change. Hero WebGL frame rendering pauses outside the viewport.

## Phase 7 engagement motion

One scoped ScrollTrigger measures the ordered process timeline. It controls an SVG path with a normalized dash length and updates the decorative active step only when a threshold changes. A scoped size observer refreshes that trigger as the content changes. Cleanup restores the full path and clears active markers. Reduced motion and the static development sample use the full path with no scroll trigger.

Media-scoped CSS animates geometric decoration and card entry where scroll-driven animation is supported. The metallic highlight responds to hover and keyboard focus. FAQ panels reuse the service accordion grid transition and remove collapsed panels from interaction with inert.

## Phase 8 contact and footer motion

The homepage uses the existing text reveal and contour background. Form and footer entry use scoped CSS view timelines when supported. Submission status is announced independently of animation. The successful state draws a small SVG check. The footer masks its rolling decorative duplicate from assistive technology and handles both hover and focus. The back-to-top anchor delegates to the existing Lenis instance when it is active and otherwise uses native anchor navigation. Reduced motion removes the check animation, text roll, and contact entry motion.

## Phase 9 animation inventory

| Owner                                        | Trigger and timing                                                                                                                 | Technology and lifecycle                                                                                           | Mobile and reduced motion                                                                                                 |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Preloader and hero                           | Initial intro, then overlapping 0.4–0.8s heading and visual entrances                                                              | Scoped GSAP timeline, intro-ready signal, bounded intro fallback                                                   | Static hero and immediate preloader completion on small screens and in reduced motion                                     |
| Route provider and curtain                   | Opted-in internal navigation. Full 260ms cover and 430ms reveal. Balanced 180ms cover and 320ms reveal. Maximum cover lifetime 3s. | One owned GSAP tween per phase. Pathname marks commit. History or timer cancels the active cover.                  | Native links on minimal and reduced tiers                                                                                 |
| Editorial text, About, Skills                | Entrance or viewport entry. Main text timings 0.4–0.8s with 60ms default stagger.                                                  | GSAP context owns local triggers and SplitText reverts wrapping. Line splits refresh after fonts or width changes. | Static editorial splits in minimal and reduced tiers. A small number of existing scoped section reveals remain on mobile. |
| Project media and gallery                    | Viewport entry. 0.8s masks with a subtle scale settle.                                                                             | Horizontal and vertical transform masks using owned GSAP timelines.                                                | Visible media without mask initialization                                                                                 |
| Selected Projects track                      | Desktop viewport entry. Travel equals measured track overflow.                                                                     | One pinned scrub timeline with resize, font and media refresh and keyboard focus handling.                         | Normal stacked flow outside full tier or short desktop viewports                                                          |
| Hero canvas                                  | Visible frame loop with adaptive device pixel ratio                                                                                | Existing React Three Fiber renderer, bounded shader scroll influence and existing material disposal                | Small screens use the static scene and hidden tabs stop rendering without rebuilding the scene                            |
| Marquees and orbital rings                   | Visible CSS loops, 16–34s depending on owner                                                                                       | IntersectionObserver and page visibility pause loops offscreen or in hidden tabs. No standalone section controls.  | Marquees use a static reduced-motion alternative. Orbital rings are static outside full tier.                             |
| Services, timeline, pricing, FAQ and contact | Existing viewport curves, scrubbed timeline, hover accents and functional state changes                                            | Existing CSS and scoped GSAP owners. Services replay cancels its pending animation frame.                          | Reduced-motion overrides remain in place                                                                                  |
| Pointer and navigation                       | Desktop pointer movement, focus, menu toggle and hover                                                                             | Reused quick tweens, scoped handlers and explicit teardown                                                         | No custom cursor or magnetic movement on touch, coarse pointer or reduced motion                                          |

The audit found one GSAP registration and one Lenis ticker. Phase 9 removes global trigger scans in reveal and section cleanup, delays hero entrances until the intro finishes, and prevents repeated magnetic layout reads by caching the stationary hit area for each hover.

## Phase 10 motion and WebGL refinements

- `Preloader` checks `sessionStorage.getItem("royal-preloader-seen")` before initializing timelines so repeat route reloads within the same session do not replay the preloader overlay.
- `ScrollIndicator` scrolls to `#intro-marquee` (with `#about` fallback), aligning behavior with its accessible label.
- `CardTilt` and `ServiceAccordion.movePreview` cache `getBoundingClientRect()` on `pointerenter` and use `gsap.quickTo` (with explicit tween cleanup) to prevent repeated layout measurements on pointer move.
- `MouseSpotlight` uses `gsap.quickTo` instead of allocating a new tween per pointer move.
- Three.js hero modules (`hero-scene.tsx`, `gold-sculpture.tsx`, `gold-particles.tsx`, `liquid-gold.tsx`) use named `three` imports, reuse `Vector3` scratch vectors in geometry construction, memoize shader uniforms, and explicitly dispose `GoldParticles` and `GoldSculpture` `BufferGeometry` instances. `@react-three/drei` was removed as unused.

## Full-width motion refinement

The liquid field uses a single Three.js orthographic quad. The shader combines distorted sinusoidal folds, metallic highlights, sparse dust, pointer response and scroll attenuation. About uses orbital rings, Experience a gold trace, Projects contour parallax, Skills a reactive network, Services silk paths, Education architectural linework, Process flowing paths, Pricing a metallic sweep, FAQ restrained contours, Contact dust and responsive lighting, and the footer a horizontal gold reflection. Visibility and page-state checks pause the shader and gate section effects. Reduced motion uses a static gold field.

## Editorial card interactions

Cards share a CSS metallic edge that sweeps on hover or keyboard focus. On fine pointers, GSAP interpolates the skills spotlight with custom properties and tilts the Frontend Engineering and 3D and Motion cards. Pointer effects clear when reduced motion is enabled. Projects reuse ScrollTrigger for a short entrance. SplitText line reveals leave glyph overhang visible and retain responsive resplitting.

The hero defers WebGL initialization until the preloader releases the page. Its static field covers that interval so the shader and intro animation avoid competing for startup time.

## Advanced animation research — Phase A0 (proposed, not implemented)

The A0 research and architecture audit are documented in `docs/animation-research/`. The roadmap proposes refinements to the existing system; it does not authorize or describe implemented changes.

- Keep the single GSAP registration point, component-owned GSAP/ScrollTrigger lifecycles, the Lenis/GSAP ticker integration, and the dynamic, visibility-gated hero renderer.
- Preserve the current Royal Black + Champagne Gold palette, card designs/hover behavior, automatic marquees, cinematic intro, ScrollTrigger, Lenis, and background effects.
- Any required continuous-motion control should be one discreet global motion preference in the existing fullscreen navigation menu. Do not add standalone Pause/Play controls to public sections.
- Treat system `prefers-reduced-motion` as the highest-priority constraint; global Reduced/Off modes are proposals only.
- The A0 reference study records Awwwards directory facts separately from live-site observations. Most linked live sites could not be opened in the browser; no behavior claims are inferred from their metadata.
- The current registered plugins remain ScrollTrigger and SplitText (plus `useGSAP`). Other files present in `gsap/dist` are not currently registered or adopted by this application.
- **Architecture correction:** the current hero renderer is a raw Three.js `WebGLRenderer` in `src/components/three/hero-canvas.tsx`, not a React Three Fiber scene. Earlier historical inventory text describing the current hero as a React Three Fiber renderer is superseded by the implementation.

See `docs/animation-research/10-phase-a0-research-summary.md` for evidence limits and the A1–A11 handoff. A0 made no production code, CSS, dependency, or deployment changes.

## Phase A1 motion preference and primitives

- The fullscreen navigation menu contains a compact `Standard`, `Reduced`, and `Off` preference group. `Standard` follows responsive quality tiers; `Reduced` limits movement; `Off` disables decorative CSS and GSAP motion. The operating-system reduced-motion setting always remains authoritative.
- The selection is persisted under `royal-portfolio-motion-preference`. If storage is unavailable, the in-memory selection applies for the current page and a development warning is emitted.
- CSS loops pause when the document is hidden. Visibility-gated renderers and marquees start only after intersection; unsupported IntersectionObserver environments keep decorative loops static.
- Preloader and menu scroll locks use ownership tokens, so closing either owner cannot unlock the page while another owner remains active.
- `ScrollReveal` and `StaggerReveal` are opt-in, scoped ScrollTrigger primitives with configurable direction, distance, duration, trigger position, delay, once/reverse behavior, and explicit disabled support. Reduced and minimal tiers leave their content static.
- The development-only Motion Lab demonstrates single, staggered, and scrubbed effects and exposes the scroll sample, quality, preference, visibility, trigger count, engine fallback, and lock count.
- Phase A1 does not redesign the cinematic opening or add Phase A2 scroll storytelling.

## Phase A1 foundation & Phase A2 cinematic opening

- **Phase A1 verified:** `src/lib/animations/gsap.ts` guards SSR plugin registration (`ScrollTrigger`, `SplitText`, `useGSAP`) and sets `ScrollTrigger.config({ ignoreMobileResize: true })`. `SmoothScroll` disables GSAP lag smoothing while Lenis runs (`lagSmoothing(0)`), restores it on cleanup, enables `stopInertiaOnNavigate`, handles same-page `#hash` anchors + `[data-scroll-top]` with accessible target focus, and relies on a single `html { scroll-padding-top }` offset without duplicate `scroll-margin-top` offsets. `StaggerReveal` lives in `src/components/animations/stagger-reveal.tsx` (re-exported by `scroll-reveal.tsx`), and `SplitText` uses `tag: "span"` for valid phrasing HTML nesting.
- **Phase A2 cinematic opening:** `CinematicIntro` (`src/components/animations/intro/cinematic-intro.tsx`, re-exported as `Preloader`) orchestrates the Royal Black opening curtain (`intro-curtain.tsx`), original vector `SpMonogram` (`src/components/branding/sp-monogram.tsx` + `public/branding/sp-monogram.svg`), single-pass `MetallicSweep`, `IntroName` (`Sanchit Pawar` + `Independent Web Developer`), decorative `IntroGoldLine`, and `intro-timeline.ts` (`2.00s` desktop / `1.30s` compact mobile) managed by `intro-controller.ts` (`idle` -> `preparing` -> `playing` -> `revealing` -> `completed` | `skipped` | `interrupted` | `failed`).
- **Hero & navbar coordination:** At `hero-enter` (`portfolio-intro-ready`), `HeroAnimation` staggers `.site-header` (`[data-header-logo]`, `[data-header-nav-item]`, `[data-header-action]`) alongside the hero eyebrow, `h1` lines, description, CTAs, and `ScrollIndicator`.
- **Replay & fallbacks:** Plays automatically on fresh document loads and browser reloads; skips on client route navigation, hash navigation, bfcache `pageshow`, `prefers-reduced-motion: reduce`, and global `Reduced`/`Off` preferences; supports `Escape` bypass and a `3200ms` fail-safe timer. Motion Lab (`/dev/motion-lab`) adds Phase A2 stage previews, timing selector, interruption/failure simulations, and live intro diagnostics.
