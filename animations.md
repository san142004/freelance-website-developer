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
- Pause on hover/focus where suitable
- Reduced-motion static alternative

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
- Disable continuous marquee movement or provide pause control.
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
- Technology marquee includes a pause control and static reduced-motion fallback.
- Orbital background uses lightweight CSS/SVG-style rings and no additional WebGL canvas.

## 19. Phase 5 Services implementation

- Service accordion state is controlled in one small client component; only one row is expanded at a time and the current row can be closed.
- Expansion uses a CSS grid-row/opacity transition with an immediate reduced-motion alternative; content remains in the document and collapsed panels are `inert` and hidden from assistive technology.
- Fine-pointer previews use GSAP `quickTo` transforms, pointer events, and viewport-bounded coordinates. Touch, coarse pointers, and reduced motion use the inline service preview instead.
- Preview transitions use GSAP tween cleanup on change and unmount. Image assets are local optimized SVGs with a branded error fallback.
- Gold card borders animate a one-shot highlight on hover or keyboard focus. Flowing SVG background lines animate only while their region is near the viewport and stop when it leaves.
- Motion is decorative; service descriptions, deliverables, technologies, scope notes, and actions remain available without hover.
