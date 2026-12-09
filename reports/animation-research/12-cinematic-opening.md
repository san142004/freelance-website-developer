# Phase A2 — Cinematic Opening, SP Monogram & Hero Coordination Report

**Date:** 2026-12-09  
**Status:** Complete and verified locally (no deployment performed).  
**Scope:** Full-screen Royal Black opening sequence, original vector SP monogram, metallic champagne-gold sweep, decorative orbital geometry, Sanchit Pawar + role reveal, golden decorative line, upward curtain transition, coordinated hero and navbar entrances, intro lifecycle controller, reduced-motion & failure recovery, and Motion Lab Phase A2 previews.

---

## 1. Existing Preloader Audit & Creative References

- **Baseline findings:** The prior `Preloader` rendered plain text (`SP` / `Sanchit Pawar` / `Creative Web Developer`) in a single file with no vector monogram, no metallic gold sweep, no orbital geometry, no explicit lifecycle state machine, no `Escape` bypass, and overloaded `onComplete` for session skip logic.
- **References applied (from Phase A0 `docs/animation-research/`):**
  - Awwwards editorial pacing & studio opening principles (`https://www.awwwards.com/`, `https://www.awwwards.com/websites/animation/`, `docs/animation-research/01-awwwards-reference-study.md`)
  - GSAP v3 Timeline, `SplitText` (`tag: "span"` + `revert()`), and `@gsap/react` `useGSAP` (`https://gsap.com/docs/v3/`, `docs/animation-research/02-gsap-lenis-reference-study.md`)
  - Creative layout inspiration: `https://wpriverthemes.com/HTML/davies/index.html` (editorial pacing adapted strictly to Royal Black `#080808` + Champagne Gold `#C9A96E` / `#E8D5AE` / `#806638` + Ivory `#F5F1E8`).

---

## 2. Opening Architecture & Visual Design

- **SP Monogram (`src/components/branding/sp-monogram.tsx`, `public/branding/sp-monogram.svg`):**
  - Original paired `S` and `P` serif-inspired vector stroke geometry inside a pill capsule (`viewBox="0 0 180 120"`), `whitespace-nowrap`, `pathLength={1}`, and multi-stop metallic gold gradient (`#806638 -> #C9A96E -> #F5E6C8 -> #C9A96E -> #806638`).
- **Modular Opening System (`src/components/animations/intro/`):**
  - `cinematic-intro.tsx`: Lifecycle orchestrator, scroll-lock ownership (`acquireScrollLock()`), `Escape` key bypass, `pageshow` bfcache handling, `3200ms` fail-safe timer, and simulation hooks for Motion Lab (`simulateFailure`, `simulateInterruption`).
  - `intro-monogram.tsx`: Houses `<SpMonogram />`, `<MetallicSweep />`, and desktop concentric orbital ring + arc (`hidden sm:block` on narrow viewports for reduced mobile geometry).
  - `metallic-sweep.tsx`: Single pass transform-only (`xPercent: -120 -> 145`) champagne-gold light reflection masked strictly inside the monogram container (`overflow-hidden rounded-full`).
  - `intro-name.tsx`: Displays `SANCHIT PAWAR`, `INDEPENDENT WEB DEVELOPER`, and subtle editorial line (`hidden` on short `<540px` heights or `<640px` widths).
  - `intro-gold-line.tsx`: Thin `1px` decorative horizontal champagne-gold rule (`scaleX: 0 -> 1`, no fabricated percentages).
  - `intro-curtain.tsx`: Full-viewport (`fixed inset-0 z-[100] min-h-dvh`) Royal Black curtain with `2px` champagne-gold leading bottom edge. Custom cursor (`[data-motion-cursor]`) is hidden while the curtain is active.
  - `preloader.tsx`: Re-exports `CinematicIntro as Preloader` so no duplicate opening system exists.

---

## 3. GSAP Timeline Storyboard & Measured Durations

`src/components/animations/intro/intro-timeline.ts` coordinates a single timeline with labels (`scale = 1` desktop, `scale = 0.65` compact mobile):

| Label               | Desktop Offset  | Mobile Offset   | Sequence Action                                                                                   |
| ------------------- | --------------- | --------------- | ------------------------------------------------------------------------------------------------- |
| `intro-start`       | `0.00s`         | `0.00s`         | Royal Black intro curtain mounted with scroll lock owned                                          |
| `logo-reveal`       | `0.00s`         | `0.00s`         | SP monogram scale/opacity entrance + SVG stroke draw (`S`, `P`, frame) + desktop orbital arc draw |
| `metallic-sweep`    | `0.25s`         | `0.16s`         | Single-pass champagne-gold metallic sweep across SP monogram                                      |
| `name-reveal`       | `0.38s`         | `0.25s`         | `Sanchit Pawar` reveal (`SplitText` `tag: "span"` on desktop; fade/slide fallback on compact)     |
| —                   | `0.48s`–`0.56s` | `0.31s`–`0.36s` | Decorative gold line (`scaleX: 0 -> 1`) + `Independent Web Developer` role reveal                 |
| `curtain-exit`      | `1.18s`         | `0.77s`         | Intro content exits upward (`y: -12`, `opacity: 0`), curtain sweeps upward (`yPercent: -100`)     |
| `hero-enter`        | `1.44s`         | `0.94s`         | Dispatches `portfolio-intro-ready`; `HeroAnimation` coordinates navbar + hero entrance            |
| `interactive-ready` | `1.90s`         | `1.24s`         | Curtain exits viewport                                                                            |
| `intro-complete`    | `2.00s`         | `1.30s`         | Releases intro scroll lock, unmounts overlay, marks state `completed`                             |

- **Observed wall-clock timings (`next start` production server on port 3099, from `goto("domcontentloaded")` to curtain detached):**
  - Desktop (`1440×900`): `2832ms` (includes SSR HTML + hydration + 2.00s timeline).
  - Mobile (`375×812`): `1954ms` (includes SSR HTML + hydration + 1.30s timeline).

---

## 4. Lifecycle State, Replay Policy & Hero/Navbar Coordination

- **Controller (`src/lib/animations/intro-controller.ts`):**
  - States: `"idle" | "preparing" | "playing" | "revealing" | "completed" | "skipped" | "interrupted" | "failed"`.
  - Terminal states are idempotent within a run and reset cleanly via `"preparing"` on deliberate replay.
- **Replay policy (`isIntroEligible`):**
  - Plays automatically on fresh document loads (`navigate` unseen) and browser reloads (`reload`).
  - Skips on internal Next.js client route navigation, same-page hash navigation, scrolling, resizing, accordion/filter interactions, bfcache `pageshow`, `back_forward` navigation when seen, `prefers-reduced-motion: reduce`, and global `Reduced`/`Off` preference.
- **Hero & Navbar Coordination (`src/components/animations/hero-animation.tsx`, `src/components/layout/header.tsx`):**
  - `HeroAnimation` listens for `portfolio-intro-ready` (and `portfolio-hero-replay` in Motion Lab) to coordinate `.site-header` (`[data-header-logo]`, `[data-header-nav-item]` stagger, `[data-header-action]`) with hero eyebrow, `h1` lines (`Crafting Digital Experiences That Make an Impact.`), description, CTAs, and `ScrollIndicator`, clearing inline `transform,opacity` on completion.

---

## 5. Accessibility, Reduced Motion & Failure Recovery

- **Accessibility:** Decorative intro overlay uses `aria-hidden="true"` to prevent duplicate screen-reader copy and excludes SVG graphics from the accessibility tree. Pressing `Escape` immediately interrupts the intro, releases its scroll lock, and reveals underlying content.
- **Reduced motion:** OS `prefers-reduced-motion: reduce` and global `Reduced`/`Off` settings skip the opening curtain immediately (`state: "skipped"`), show the page and hero fallback immediately, and disable cursor/metallic sweeps. Live preference switches while playing clean up and exit cleanly.
- **Failure recovery:** `try/catch` around timeline creation + `SplitText`, `3200ms` bounded fail-safe timer, `pagehide` handler, and unmount cleanup guarantee the overlay is removed, scroll lock is released, and content stays visible even if GSAP fails.

---

## 6. Motion Lab, Verification & Visual Evidence

- **Motion Lab (`/dev/motion-lab`, 404 in production):** Added Phase A2 **SP Monogram & Opening Controls** (replay opening, stage previews for monogram/metallic/name/gold line/curtain/hero entrance, Auto/Desktop/Mobile timing selector, interruption & failure simulations, static monogram preview, and live `[data-intro-diagnostics]`).
- **Verification commands (after final edit):**
  - `npm run lint`: **Passed** (0 errors, 0 warnings).
  - `npm run typecheck`: **Passed**.
  - `npm run format:check`: **Passed**.
  - `npm run test`: **Passed** (7 files, 77 unit tests).
  - `npm run build`: **Passed** (32/32 routes).
  - `PLAYWRIGHT_BROWSER_CHANNEL='chrome' npm.cmd run test:e2e -- --workers=1`: **Passed** (56/56 Chrome E2E tests).
  - Production `next start`: All 7 public routes HTTP `200`; `/dev/*` and `/projects/unknown-slug` HTTP `404`; `0` console/page errors.
- **Visual screenshots & recordings (`artifacts/phase-a1-a2/`):**
  - Screenshots: `a2-01-intro-initial.png`, `a2-02-intro-monogram-sweep.png`, `a2-03-intro-name-line.png`, `a2-04-intro-curtain-exit.png`, `a2-05-hero-desktop-revealed.png`, `a2-06-intro-mobile.png`, `a2-07-hero-mobile-revealed.png`, `a2-08-reduced-motion-home.png`, `a2-09-motion-lab.png`, `a1-01-desktop-scrolled-about.png`, `a1-02-selected-projects.png`, `a1-03-technical-skills.png`, `a1-04-fullscreen-menu.png`, `a1-05-hero-1366x605.png`, `a1-06-motion-lab-reduced-native.png`.
  - Video recordings: `artifacts/phase-a1-a2/desktop-opening-and-reload.webm`, `artifacts/phase-a1-a2/mobile-opening.webm`.

### Remaining Limitations

- Verification ran on headless Google Chrome (desktop & mobile emulation) on Windows; real iOS/Android Safari and Firefox/WebKit engines were not tested in this environment.
