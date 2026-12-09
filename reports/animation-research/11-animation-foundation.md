# Phase A1 — Animation Foundation Report

**Date:** 2026-12-09  
**Status:** Complete and verified locally (no deployment performed).  
**Scope:** Centralized GSAP configuration, single Lenis + ScrollTrigger sync, `MotionProvider`, `ScrollCoordinator`, motion tokens & tier config, reduced-motion & global preference, scroll-lock ownership, `ScrollReveal` / `StaggerReveal` primitives, Motion Lab diagnostics, and foundation-level bug/overflow fixes.

---

## 1. Existing Architecture & Baseline Findings

- **Package manager & runtime:** `npm` (`package-lock.json` preserved). Next.js `16.5.0` (App Router, Turbopack, `cacheComponents: true`), React `19.3.1`, TypeScript `^5` (`strict: true`), Tailwind CSS `4.3.3`.
- **Installed animation & 3D versions (verified in `package.json`):**
  - `gsap`: `^3.15.1`
  - `@gsap/react`: `^2.1.2`
  - `lenis`: `^1.3.30`
  - `three`: `^0.187.0`
  - `@react-three/fiber`: `^9.8.2`
  - `lucide-react`: `^1.87.0`
- **A0 documentation audit:** Phase A0 documents exist under `docs/animation-research/` (`01` through `10`). `reports/animation-research/` did not yet exist prior to A1; this report initializes `reports/animation-research/`.
- **Baseline check results (before A1 edits):** `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run test` (7 files, 68 tests), and `npm run build` (32/32 routes) passed. Live baseline inspection revealed:
  1. `Preloader` gated `royal-preloader-seen` behind `!!onComplete`, causing Motion Lab's "Replay intro" to skip while root reloads did not track session state consistently (`1 scroll locks` observed at 1.2s on `/dev/motion-lab`).
  2. `MotionLab` `Diagnostics` subscribed directly to `useScrollProgress()`, triggering per-frame React re-renders during scroll.
  3. Redundant `scroll-margin-top` rules across section/card CSS (`contact.css`, `engagement.css`, `projects.css`, `globals.css`) stacked on top of `html { scroll-padding-top: calc(var(--header-height) + 1rem); }` causing double header offsets.
  4. `StaggerReveal` resided inside `scroll-reveal.tsx` rather than its own `src/components/animations/stagger-reveal.tsx` module.
  5. `useRenderQuality` initialized state from `window` in `useState` instead of `useSyncExternalStore` + reactive `useReducedMotion()`.
  6. `HeroCanvas` and `SectionBackground` read `getBoundingClientRect()` on every `pointermove`, and `HeroCanvas` read `element.clientHeight` inside `requestAnimationFrame`.
  7. `SplitText` used default `<div>` wrappers inside `<p>` / heading elements (fixed to `tag: "span"`).

---

## 2. GSAP Configuration & Plugin Registration

- **Module:** `src/lib/animations/gsap.ts` (`"use client"`).
- **Registered plugins:** `ScrollTrigger`, `SplitText`, `useGSAP` (no duplicate registration modules).
- **SSR safety & mobile resize stability:** Wrapped registration in `ensureGsapRegistered()` guarded by `typeof window !== "undefined"`; configured `ScrollTrigger.config({ ignoreMobileResize: true })`; exported `isGsapRegistered()`, `getRegisteredGsapPlugins()`, and `scrollTriggerConventions` (`revealStart: "top 85%"`, `once: true`).

---

## 3. Global Motion Provider & Preferences

- **Module:** `src/components/providers/motion-provider.tsx` (mounted once inside `AppProviders`).
- **Exposes:** `motionPreference` (`"standard" | "reduced" | "off"`), `systemReducedMotion`, `reducedMotion` (effective), `motionQuality`, `documentVisible`, `scrollLockCount`, `scrollLocked`, `ready`, and `setMotionPreference`.
- **No per-frame scroll state:** High-frequency scroll samples live in `scroll-coordinator.ts`, keeping `MotionProvider` free of scroll-frame re-renders.
- **Global preference UI:** Persisted in `localStorage` (`royal-portfolio-motion-preference`) with safe fallback when storage is unavailable, cross-tab `storage` listener, and accessible radio controls inside `FullscreenMenu` (no standalone section Pause/Play buttons). OS `prefers-reduced-motion: reduce` always takes highest priority.

---

## 4. Lenis Smooth Scrolling & ScrollTrigger Synchronization

- **Module:** `src/components/animations/smooth-scroll.tsx`.
- **Single instance & clock:** Creates at most one `Lenis` instance (`smoothWheel: true`, `syncTouch: false`, `lerp: 0.075`, `stopInertiaOnNavigate: true`) when `motionConfig[quality].smoothScroll` is `true` (`full` / `balanced` tiers).
- **GSAP ticker sync:** Drives `lenis.raf(time * 1000)` from `gsap.ticker`, sets `gsap.ticker.lagSmoothing(0)` while Lenis is active (restoring `gsap.ticker.lagSmoothing(500, 33)` on cleanup), and notifies `ScrollTrigger.update()` on Lenis `scroll` events.
- **Native fallback:** `minimal`, `reduced`, and Lenis initialization failures fall back automatically to native scrolling with a passive `scroll` listener publishing normalized scroll samples.
- **Layout refresh:** Coalesces `ScrollTrigger.refresh()` via `requestAnimationFrame` on viewport resize, `document.fonts.loadingdone` + `document.fonts.ready`, image `load`, route changes, and body `ResizeObserver` dimension changes.
- **Anchor navigation & double-offset fix:** Removed redundant `scroll-margin-top` rules so `html { scroll-padding-top: calc(var(--header-height) + 1rem); }` serves as the single fixed-header offset. `SmoothScroll` intercepts `[data-scroll-top]` and same-page `#hash` anchor clicks cleanly, updates `window.location.hash`, focuses targets with `preventScroll: true`, and delegates to `lenis.scrollTo(...)`. `FullscreenMenu` carries `data-lenis-prevent`.

---

## 5. Scroll Coordinator, Tokens, Config & Primitives

- **Scroll Coordinator (`src/lib/animations/scroll-coordinator.ts`) & Hooks:**
  - `normalizeScrollProgress`, `clampScrollVelocity` (bounded to `±2400 px/s`), smoothed velocity, dead-zone-stabilized direction (`up | down | idle`), `isScrolling`, and `getSectionScrollProgress(element, viewportHeight)`.
  - Hooks: `src/hooks/use-scroll-progress.ts`, `src/hooks/use-scroll-velocity.ts`, `src/hooks/use-scroll-direction.ts`.
- **Motion Tokens (`src/lib/animations/motion-tokens.ts`):** Centralizes durations (`instant` `0s` to `cinematic` `1.2s`), staggers (`0.04s`–`0.1s`), distance bounds (`12px` / `24px` / `40px`), tilt cap (`4deg`), image scale (`1.045`), and GSAP eases.
- **Responsive Config (`src/lib/animations/motion-config.ts`):** Configures `smoothScroll`, `parallax`, `pointerEffects`, `customCursor`, `magnetic`, `webglQuality`, `continuousEffects`, `scrubIntensity`, and `reveal` across `full`, `balanced`, `minimal`, and `reduced` tiers, plus `getMotionConfig(quality)`.
- **Visibility & Render Quality:** `useAnimationVisibility` coordinates `IntersectionObserver` and `document.visibilityState` (staying static when `IntersectionObserver` is unavailable). `useRenderQuality` uses `useSyncExternalStore` + `useReducedMotion()` without hydration drift.
- **Primitives:** `src/components/animations/scroll-reveal.tsx` and `src/components/animations/stagger-reveal.tsx` provide scoped `useGSAP` reveals with `opacity: 0`, `clearProps` cleanup on `once: true`, `try/catch` fail-open recovery, and static reduced/minimal fallbacks.
- **Scroll Lock Ownership (`src/lib/animations/scroll-lock.ts`):** Reference-counted symbol tokens ensure `FullscreenMenu` and `CinematicIntro` never prematurely unlock `document.body.style.overflow` while another owner holds a lock.

---

## 6. Next.js Development Issue & Bugs Fixed

- **Next.js dev badge:** Verified `nextjs-portal` reports zero issues across `/`, `/about`, `/services`, `/projects`, `/pricing`, `/contact`, and `/dev/motion-lab` (`{"collapsed":null,"issues":null}` and `consoleErrors: []`). Note: Playwright's `page.screenshot()` default `caret: "hide"` injects inline `caret-color: transparent` on inputs if invoked mid-hydration; using `caret: "initial"` or waiting for hydration avoids test-harness artifacting.
- **Bugs fixed:**
  - `Preloader` session check & Motion Lab `replay` separation.
  - `MotionLab` `Diagnostics` per-frame `useScrollProgress()` re-render eliminated via periodic sampling (`500ms`).
  - Double header anchor offsets removed across `globals.css`, `projects.css`, `contact.css`, `engagement.css`, and `motion-lab.tsx`.
  - `HeroCanvas` and `SectionBackground` pointer bounds cached; `HeroCanvas` `heroHeight` cached in `ResizeObserver`.
  - `SplitText` updated to `tag: "span"` to preserve valid HTML phrasing nesting inside `<p>` and heading tags.

---

## 7. Verification Summary

- `npm run lint`: **Passed** (0 errors, 0 warnings).
- `npm run typecheck`: **Passed** (`tsc --noEmit`).
- `npm run format:check`: **Passed**.
- `npm run test`: **Passed** (7 files, 77 unit tests).
- `npm run build`: **Passed** (Next.js 16.5.0 Turbopack, 32/32 routes).
- `PLAYWRIGHT_BROWSER_CHANNEL='chrome' npm.cmd run test:e2e -- --workers=1`: **Passed** (56/56 Chrome E2E tests including `11` responsive widths `320px–1920px`, `1366x605`, lifecycle route-navigation trigger/lock bounds, anchor clearance, keyboard scrolling, and reduced motion).
- Production `next start` check: HTTP `200` on all 7 public routes; HTTP `404` on `/dev/motion-lab`, `/dev/animations`, `/dev/hero`, and `/projects/unknown-slug`.
- Visual artifacts inspected under `artifacts/phase-a1-a2/`.

### Remaining Limitations

- Cross-engine Firefox/WebKit browsers, real iOS/Android hardware touch devices, and Lighthouse CLI audits were not run in this environment.
- Live email/Redis integration remains unverified until production credentials are configured.
