# Phase A0 Research Summary

**Research date:** 2026-12-08  
**Status:** **PARTIAL — documentation and architecture audit complete; direct visual/interaction review of most Awwwards-linked sites was blocked.**  
**Scope:** Research and planning only. No production code, CSS, dependencies, app architecture, or deployment changes were made.

## Executive summary

The portfolio already has a substantial GSAP/Lenis motion system: 37 animation component files, centralized plugin registration and motion tiers, a Lenis-to-GSAP ticker path, component-owned reveals, a desktop-only project track, visibility-gated ambient motion, and a dynamic WebGL hero with static fallback. Preserve this architecture and refine it incrementally; do not replace it with a new animation stack.

Official GSAP documentation supports the current use of timelines, ScrollTrigger, SplitText, `useGSAP`, and `gsap.matchMedia()`. Official Lenis documentation confirms the current time-unit conversion and single ticker pattern. No dependency changes are indicated. The only proposed new public UI is one global motion preference inside the existing fullscreen menu; it has not been implemented.

## A0 deliverables

1. [Awwwards reference study](01-awwwards-reference-study.md)
2. [GSAP and Lenis reference study](02-gsap-lenis-reference-study.md)
3. [Existing animation architecture audit](03-existing-animation-architecture-audit.md)
4. [Animation component inventory](04-animation-inventory.md)
5. [Section-by-section motion proposal](05-section-motion-proposal.md)
6. [Motion design system proposal](06-motion-design-system.md)
7. [Responsive motion plan](07-responsive-motion-plan.md)
8. [Motion performance strategy](08-motion-performance-strategy.md)
9. [A1–A11 roadmap](09-a1-a11-implementation-roadmap.md)
10. This research summary and handoff.

## Browser and reference evidence

- Awwwards Animation and Scrolling directory text and ten selected individual entry records were readable. Award dates, tags, and site descriptions are quoted as published metadata only.
- Direct browser requests for Continuance, DADA Montreal, A Goose Tale, and Switched On returned `ERR_FAILED`. Other Awwwards-linked live sites were not directly inspected in this phase.
- The user-supplied Davies template loaded. A first-screen capture showed the large wordmark/hero hierarchy, role/availability line, brief intro, CTA, and a strong green palette; the menu opened with Works/About/Services/Contact. A video resource request was aborted. This is not a full responsive, accessibility, or animation audit.
- The local production build served `http://127.0.0.1:3035/` with HTTP 200. At 1441 × 900 after the opening sequence, the hero renderer was active and the marquee was running. No visible Pause/Play labels, Next.js portal, page errors, or console errors were observed in the sampled run.
- Under emulated `prefers-reduced-motion: reduce` at the same viewport, the document reported `data-motion-quality="reduced"`, the marquee was paused, the hero canvas was absent, and no public Pause/Play labels were present.
- The production browser check does not verify the development overlay. The prior investigation attributed the “1 Issue” indicator to global GSAP mutation before hydration; component-scoped reveals replaced it, and prior public-route hydration checks passed. The existing production metadata-origin warning is separate and not a reproduction of that issue.

## Baseline and limits

- The existing Phase 10 report records 58 unit/integration tests and 42 Chrome E2E tests passing, along with lint, typecheck, format check, build, reduced-motion, WebGL fallback, and responsive coverage. Those are existing report results, not a fresh A0 suite run.
- The production timing report is a local sample, not a Lighthouse result or performance guarantee.
- Live external site inspection, Firefox/WebKit, manual screen-reader testing, and Lighthouse were not completed in A0. Direct-site browser failures are recorded rather than replaced with guesses.
- The worktree already contains modified Phase 5 screenshots plus untracked `debug.log` and `test-results/`; they were left untouched.

## Decision and handoff

Preserve the installed stack and current visual design. Continue with A1 only after the user authorizes the next phase and the remaining reference/browser limitations are accepted. Do not begin A1 automatically, do not add packages, and do not deploy.
