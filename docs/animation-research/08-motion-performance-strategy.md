# Motion Performance Strategy

**Status:** Proposal only. No new performance claims or budget measurements were produced in A0.

## Current baseline evidence

- `reports/performance.md` documents local production timing samples and notes that the hero/WebGL path is more expensive on desktop than static pages; Lighthouse was not measured.
- `reports/testing.md` records 58 unit/integration tests and 42 Chrome E2E tests passing on the documented run, plus a responsive sweep and reduced-motion/WebGL fallback coverage.
- `HeroCanvas` is dynamically imported, owns a single WebGL render RAF, caps pixel ratio, handles context loss, disposes resources, and uses `useAnimationVisibility`.
- Lenis is the single scroll-smoothing instance and is driven by the GSAP ticker; ScrollTrigger receives Lenis updates.
- Pointer effects generally use GSAP quick methods and cached bounds rather than React state updates or repeated layout reads.

These are source/report observations. They are not a fresh full performance benchmark of this research turn.

## A1–A11 performance rules

1. **One scroll scheduler:** keep Lenis/GSAP ticker coordination singular. Do not add ScrollSmoother or a second scroll RAF.
2. **Visible-only rendering:** pause WebGL and continuous section motion outside the viewport and while `document.hidden`; test the `IntersectionObserver` fallback explicitly.
3. **Bounded hero:** retain dynamic import, static fallback, quality tiers, bounded shader inputs, and capped DPR. Avoid adding another canvas or particle system without measurement.
4. **Scoped triggers:** create only the ScrollTriggers needed for visible page content; refresh on meaningful geometry changes (fonts, image loads, resize), and clean on unmount/reversion.
5. **No frame-level React state:** update high-frequency pointer/scroll/render values through refs, GSAP setters, shader uniforms, or the coordinator.
6. **Keep animation compositing deliberate:** prefer transform/opacity for frequent UI motion. Profile clip-path, filters, large shadows, and fixed full-screen layers rather than assuming they are free.
7. **Do not overuse `will-change`:** apply it only around a measured transition and remove it afterward.
8. **Respect user controls:** the future global Off setting must stop decorative RAF/CSS/GSAP loops; reduced motion should use static output rather than merely slowing a persistent loop.
9. **Measure real hardware classes:** sample desktop and mobile, WebGL available/unavailable, active/inactive tab, long scrolling, route changes, and reduced motion. Record browser/device/viewport and avoid converting a single local sample into a guarantee.
10. **Protect content-first startup:** the preloader must not wait on WebGL, fonts, or external media; essential page content and navigation must remain available if animation fails.

## Proposed verification signals

- No React hydration warnings or uncaught page errors.
- Hero canvas count stays at one on the homepage; render loop reports active only while visible and allowed.
- No accumulating ScrollTriggers/ticker callbacks across route changes, Strict Mode replays, or viewport breakpoint changes.
- No horizontal overflow or persistent pin spacing after responsive changes.
- Record resource transfer and interaction responsiveness separately from animation smoothness.
- Use Lighthouse/Web Vitals only when the tool/browser and a repeatable production build are available; report limitations honestly.
