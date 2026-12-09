# Phase Roadmap and Task Checklist

## Advanced Animation Research Program — Phase A0–A11

**Current status: Phase A1 and Phase A2 complete and verified locally.** Phase A0 remains partial because direct browser review of most Awwwards-linked live sites was blocked; the limitation and evidence are recorded in `docs/animation-research/`.

### Phase A0 — Awwwards and GSAP Advanced Animation Research

- [x] Review the existing animation architecture, components, hooks, routes, motion styles, and current reports.
- [x] Research Awwwards directory entries and official GSAP, Lenis, reduced-motion, and WCAG guidance.
- [x] Create the ten A0 research/planning documents in `docs/animation-research/`.
- [x] Update this roadmap, `memory.md`, and `animations.md`.
- [ ] Complete direct live-site behavior review for the selected Awwwards examples; browser access failed for most links.
- [x] Keep production code, CSS, dependencies, architecture, and deployment unchanged.

**A0 handoff:** See `docs/animation-research/10-phase-a0-research-summary.md`. A1 was explicitly authorized after A0; later phases remain unstarted.

## Phase A1 — Motion Foundation

**Status: Complete and verified locally**

- [x] Add one application-level motion provider with persisted Standard, Reduced, and Off preferences; system reduced motion remains authoritative.
- [x] Coordinate one Lenis instance with one GSAP ticker, ScrollTrigger updates, native-scroll fallback, layout refresh, and fixed-header-aware scrolling.
- [x] Publish normalized scroll progress, distance, smoothed/clamped velocity, direction, and scroll-engine status without app-wide per-frame React state.
- [x] Coordinate menu and preloader scroll locks with ownership tokens.
- [x] Pause visibility-gated and CSS motion when sections are offscreen or the document is hidden; keep unsupported observer environments static.
- [x] Add scoped `ScrollReveal` and `StaggerReveal` primitives and extend the development-only Motion Lab diagnostics/examples.
- [x] Fix the verified Next.js metadata warning by explicitly setting the metadata base for local builds.
- [x] Add focused unit and browser coverage for preferences, system precedence, scroll samples, locks, visibility cleanup, and mobile menu focus.
- [x] Complete the full Chrome E2E run and final production build, then record results in `reports/animation-research/11-animation-foundation.md`.
- [x] Update the A1 handoff with final checks and stop before A2; do not deploy.

## Phase A2 — Cinematic Website Opening, SP Monogram & Hero Coordination

**Status: Complete and verified locally**

- [x] Create original vector `SP` monogram (`src/components/branding/sp-monogram.tsx` and `public/branding/sp-monogram.svg`).
- [x] Implement modular cinematic intro components (`src/components/animations/intro/`) with Royal Black curtain, metallic gold sweep, desktop orbital geometry, `Sanchit Pawar` (`SplitText` `tag: "span"`), `Independent Web Developer` label, and decorative champagne-gold rule.
- [x] Implement `src/lib/animations/intro-controller.ts` lifecycle states, fresh-load/reload eligibility, bfcache/internal-navigation exclusion, `Escape` bypass, scroll-lock ownership, and `3200ms` fail-safe recovery.
- [x] Coordinate `.site-header` navbar and `HeroAnimation` entrances on `portfolio-intro-ready`.
- [x] Extend `/dev/motion-lab` with Phase A2 stage previews, desktop/mobile timing mode, interruption/failure simulations, and intro diagnostics.
- [x] Pass lint, strict TypeScript, Prettier, 77 unit tests, 56 Chrome E2E tests, production build (32/32), production route smoke check, and visual inspection (`artifacts/phase-a1-a2/`).
- [x] Record evidence in `reports/animation-research/12-cinematic-opening.md` and stop before Phase A3; do not deploy.

## Phase 11 — Cinematic Opening and Scroll Storytelling

**Status: Implemented with verification pending**

- [x] Inspect existing preloader, GSAP, Lenis, SplitText, hero, and section components
- [x] Fix preloader preview/session lifecycle and 3-second fail-safe
- [x] Coordinate hero entrance with preloader completion
- [x] Add global once-only card reveal for unmanaged premium cards
- [x] Apply line-mask reveals to reusable semantic section headings
- [x] Preserve reduced-motion and native scrolling fallbacks
- [ ] Complete final browser screenshot and recording review

## Phase 0 — Planning and Documentation

**Status: Complete**

**Objective:** Establish complete planning and implementation guidance without changing application code.

**Scope:**

- Inspect workspace
- Define product requirements
- Define design and architecture
- Define animation strategy
- Define engineering rules
- Create future implementation roadmap

**Implementation tasks:**

- [x] Inspect the workspace
- [x] Create PRD.md
- [x] Create design.md
- [x] Create architecture.md
- [x] Create animations.md
- [x] Create rules.md
- [x] Create memory.md
- [x] Create AGENTS.md
- [x] Review documentation consistency
- [x] Confirm no application source or dependencies were created

**Dependencies:** None

**Expected deliverables:** Eight root Markdown files

**Acceptance criteria:**

- All eight documents exist
- All routes and homepage sections are documented
- Personal placeholders are clear
- Approved palette and architecture are consistent
- No application source or dependencies are created

**Verification steps:**

- Confirm file existence
- Search for unresolved fake personal claims
- Review route and section coverage
- Check Git or workspace status
- Update memory.md with outcome

## Phase 1 — Next.js Setup and Royal Design System

**Status: Complete**

**Objective:** Initialize the approved Next.js application and design foundation.

**Scope:** Framework setup, strict TypeScript, Tailwind, root layout, global tokens, typography, and base components.

**Implementation tasks:**

- [x] Inspect workspace and existing changes
- [x] Verify stable compatible package versions
- [x] Initialize Next.js App Router in the existing workspace
- [x] Configure TypeScript strict mode
- [x] Configure Tailwind and CSS custom properties
- [x] Configure ESLint and formatting
- [x] Add two primary fonts through `next/font`
- [x] Establish layout and base UI primitives
- [x] Document confirmed setup decisions

**Dependencies:** Phase 0 complete

**Expected deliverables:** Running typed Next.js application and documented design system

**Acceptance criteria:**

- Build succeeds
- Strict type checking passes
- Existing source changes remain intact
- Royal palette is centralized
- Responsive baseline has no overflow

**Verification steps:** Build, lint, focused viewport smoke checks

**Actual verification:**

- `npm run lint`: passed
- `npm run typecheck`: passed
- `npm run test`: 8 tests passed
- `npm run format:check`: passed
- `npm run build`: passed
- `npm run test:e2e`: 5 tests passed
- Production routes: `/` 200, `/dev/design-system` 404, unknown route 404
- Production dependencies: 0 audit vulnerabilities

## Phase 2 — Animation Foundation, Preloader, Navbar and Custom Cursor

**Status: Complete**

**Objective:** Establish lifecycle-safe global motion and navigation.

**Scope:** GSAP, Lenis, preloader, header, mobile menu, progress indicator, custom cursor.

**Implementation tasks:**

- [x] Install approved animation dependencies
- [x] Configure one Lenis instance
- [x] Configure GSAP lifecycle helpers
- [x] Implement accessible preloader
- [x] Implement desktop and mobile navigation
- [x] Implement reduced-motion fallbacks
- [x] Implement custom cursor as desktop-only enhancement

**Dependencies:** Phase 1 complete

**Expected deliverables:** Working navigation and animation foundation

**Acceptance criteria:**

- Escape closes menus and restores focus
- No scroll lockouts
- Timelines clean up on unmount
- Reduced motion works
- Custom cursor does not affect touch

**Verification steps:** Keyboard navigation, viewport testing, lifecycle checks

**Actual verification:**

- `npm run lint`: passed
- `npm run typecheck`: passed
- `npm run test`: 11 unit tests passed
- `npm run format:check`: passed
- `npm run build`: passed
- `npm run test:e2e`: 9 browser tests passed
- Development routes: `/` 200, `/dev/design-system` 200, `/dev/animations` 200
- Production routes: `/` 200, `/dev/design-system` 404, `/dev/animations` 404
- Production dependency audit: 0 vulnerabilities

## Phase 3 — Cinematic Hero and Interactive 3D Background

**Status: Complete**

**Objective:** Build the visual hero and signature 3D experience.

**Scope:** Hero copy, CTAs, 3D scene, lighting, particles, static fallback.

**Implementation tasks:**

- [x] Build semantic hero section
- [x] Add verified availability copy only if confirmed (placeholder omitted)
- [x] Implement lazy-loaded sculpture
- [x] Add device quality tiers
- [x] Implement static fallback
- [x] Add entrance and micro-interactions
- [x] Implement liquid shader and particles
- [x] Implement mouse spotlight and scroll indicator
- [x] Implement introduction marquee
- [x] Add development hero preview

**Dependencies:** Phases 1–2 complete

**Expected deliverables:** Responsive cinematic hero

**Acceptance criteria:**

- Text and CTAs remain unobstructed
- 3D is decorative and lazy-loaded
- Unsupported WebGL falls back safely
- Offscreen and hidden-tab rendering pauses
- Reduced motion is respected

**Verification steps:** Desktop/mobile visual review, WebGL on/off tests

**Actual verification:**

- `npm run lint`: passed
- `npm run typecheck`: passed
- `npm run test`: 13 unit tests passed
- `npm run format:check`: passed
- `npm run build`: passed
- `npm run test:e2e`: 11 browser tests passed
- Development routes: `/dev/hero` accessible
- Production preview routes: `/dev/design-system`, `/dev/animations`, and `/dev/hero` return 404
- Screenshots reviewed at 1440px and 375px

## Phase 4 — About Me and Technical Skills

**Status: Complete**

**Objective:** Present a credible developer profile and verified technical skills.

**Scope:** About, profile placeholder, skills grid or marquee.

**Implementation tasks:**

- [x] Build About section and dedicated route
- [x] Add profile placeholder
- [x] Add resume action only when supplied
- [x] Group candidate skills
- [x] Clearly label candidate skills and verified implemented technologies

**Dependencies:** Phases 1–3 complete

**Expected deliverables:** About page and skills section

**Acceptance criteria:**

- No invented experience or achievements
- Skill data is confirmed or visibly candidate
- Resume link is absent until real

**Verification steps:** Content review and responsive component tests

**Actual verification:**

- `npm run lint`: passed
- `npm run typecheck`: passed
- `npm run test`: 16 unit tests passed
- `npm run format:check`: passed
- `npm run build`: passed
- `npm run test:e2e`: 14 browser tests passed
- Development routes: `/about`, `/dev/about-skills`, and existing previews accessible
- Production routes: `/` and `/about` 200; all development previews 404
- Screenshots reviewed at 1440px and 375px

## Phase 5 — Premium Services Section

**Status: Partially complete; service work is verified, development dependency findings remain**

**Objective:** Communicate six freelance service offerings.

**Scope:** Homepage services and dedicated services route.

**Implementation tasks:**

- [x] Build six typed service records and central configuration
- [x] Build responsive service cards, previews, and service-anchor CTAs
- [x] Add accessible accordion, pointer preview, gold border and flowing-line motion
- [x] Build dedicated Services route and development preview
- [x] Add mobile inline previews and reduced-motion presentation
- [x] Update project documentation and Phase 8 inquiry integration contract

**Dependencies:** Phase 1 complete

**Expected deliverables:** Services section and page

**Acceptance criteria:**

- Every service has scope and inquiry CTA
- No unsupported outcome claims
- Cards and links are accessible

**Verification steps:** Content review, keyboard and viewport tests

**Verification in this implementation:**

- `npm run lint`: passed
- `npm run typecheck`: passed
- `npm run format:check`: passed
- `npm run build`: passed; `/`, `/about`, `/services` prerendered and dev routes guarded
- `npm run test`: 21 tests passed
- `npm run test:e2e`: 21 tests passed serially, including Phase 5 interactions and screenshots
- Production route smoke test: `/`, `/about`, `/services` returned 200; all five development previews returned 404
- `npm audit --omit=dev`: 0 vulnerabilities
- `npm audit`: 3 development-only findings (1 moderate, 2 critical) in Vitest / `@vitest/mocker` / `tinypool`; remediation requires a breaking Vitest 5 upgrade via `--force`, deferred from this phase
- Screenshots captured and inspected under `artifacts/phase5/`
- Git status: unavailable because this workspace has no `.git` directory

## Phase 6 — Selected Projects and Case Study Pages

**Status: Implemented for development. Publication is blocked pending verified project content.**

- [x] Add the typed catalog, validation and publication-aware queries.
- [x] Add Selected Projects after the introduction marquee and enable the homepage and menu links.
- [x] Add the project index, populated category filters, dynamic case study layout, media, and adjacent navigation.
- [x] Add pinned fine-pointer desktop scrolling and stacked small-screen, reduced-motion, and no-script alternatives.
- [x] Add development previews for the showcase, filters, draft, empty collection and missing media.
- [ ] Verify and publish approved project records, screenshots, case study details, and external URLs.
- [ ] Review real screenshot cropping, media transfer and case study SEO after approval.

**Verification:** 29 unit tests and 26 Chrome browser tests passed. Lint, TypeScript, and the production build passed. Production smoke checks returned HTTP 200 for the four public pages and HTTP 404 for unknown project slugs, unpublished slugs, and all development routes. The project preview had no horizontal overflow at 320, 375, 768, 1024, 1440, and 1920 pixels. Keyboard focus, reduced motion, the no-script stack, filters and cursor reset were exercised. This does not establish full WCAG compliance.

Preview captures are in `artifacts/phase6/`. They cover the public empty states and development sample layouts. The [project content verification register](project-content-verification.md) records evidence and approval gaps. Published project media currently adds zero image bytes. The production dependency audit returned zero vulnerabilities. The full audit flagged existing Vitest development dependencies, with one moderate and two critical findings. The default format command flags Windows checkout line endings. The format check with `--end-of-line auto` passes.

## Phase 7 — Work Process, Pricing and FAQ

**Status: Implementation verified. Full signoff remains partial due to the default format check and existing development audit findings. Public commercial terms await approval.**

- [x] Add a configurable, six-step process and a scroll-driven SVG rail with a static fallback.
- [x] Add homepage pricing and the dedicated Pricing page, including comparison, optional add-ons, and proposal terms.
- [x] Keep provisional numeric pricing in a development-only preview. Public packages use Custom Pricing.
- [x] Add published FAQ categories and a keyboard-accessible, single-open accordion with reduced-motion support.
- [x] Prepare validated Phase 8 inquiry parameters. Current CTAs link to pricing scope.
- [x] Capture and inspect the 11 browser screenshots in `artifacts/phase7/`.
- [ ] Approve prices, payment and refund policies, revision and support commitments, handover and licensing terms.

**Verification:** 34 unit tests and 29 Chrome browser tests passed. Lint, TypeScript, and the production build passed. Public routes returned HTTP 200, and unknown project slugs and development routes returned HTTP 404 in production. A clean-browser check covered 18 public document, JavaScript and client-navigation responses and found no provisional amounts. Responsive checks covered 320, 375, 768, 1024, 1440 and 1920 pixels. Keyboard, reduced-motion and no-script alternatives were exercised. Full WCAG conformance and Lighthouse scores were outside this verification.

Production dependency audit found zero vulnerabilities. The full audit reports existing Vitest development findings (two critical and one moderate). Default Prettier checks flag Windows checkout line endings. Automatic line-ending detection is used for formatting verification.

## Phase 8 — Contact, Email, Privacy and Footer

**Status: Implementation verified locally. Live delivery, release approval, and baseline format and development-audit signoff remain pending.**

- [x] Add a shared inquiry form to the homepage and Contact page.
- [x] Activate inquiry links, validated service and package preselection, and the footer.
- [x] Add shared Zod validation, bounded JSON parsing, origin checks, honeypot handling, and distributed rate limits.
- [x] Integrate Resend behind server-only configuration with safe HTML and text templates, retry idempotency, and optional constrained confirmations.
- [x] Add optional verified contact links, WhatsApp, accessible navigation, back-to-top, and reduced-motion states.
- [x] Add a noindex privacy draft and a development-only simulated preview.
- [x] Capture browser screenshots under `artifacts/phase8/`.
- [ ] Supply production delivery credentials, a verified sender, a private inbox, an approved site origin, and a distributed rate store.
- [ ] Confirm legal identity, privacy contact, retention practices, and approved public contact methods. Approve the privacy draft.
- [ ] Authorize a controlled live email test and verify acceptance and inbox receipt separately.

**Verification:** 46 unit tests and 33 Chrome browser tests passed. The unit suite included 12 contact tests with mocked Resend and Redis. Lint, TypeScript, production build, and the line-ending-tolerant format check passed. The built server returned HTTP 200 for all seven public pages and HTTP 404 for unknown projects and development previews. API smoke checks returned 503 for missing configuration, 400 for invalid and cross-origin requests, 413 for oversized requests, and 415 for unsupported content. The mocked rate-limit test returned 429 with Retry-After.

The production Contact check inspected 19 document and client-resource responses and found no private configuration or preview markers. The browser recorded 365,496 resource bytes transferred for that run. The contact preview fit all six target widths. The screenshots were captured and visually inspected. Keyboard focus and status announcements were exercised. Full WCAG conformance and live provider delivery were outside this verification.

The production dependency audit found zero vulnerabilities. The full audit still reports two critical and one moderate finding in the existing Vitest development dependency tree. This phase adds Zod, Resend, and the server-only module boundary. Default formatting checks flag existing Windows checkout line endings; automatic line-ending detection is used for formatting verification.

## Phase 9 — Advanced Animation and Route Transitions

**Status: Implementation verified locally. Default formatting and the existing development audit findings remain open.**

- [x] Audit animation ownership, cleanup, responsiveness, and accessibility behavior.
- [x] Integrate the bounded curtain into navigation, primary CTAs, and project flows.
- [x] Coordinate page commit, initial preloader, focus, and native history behavior.
- [x] Refine editorial typography, image masks, background motion, cursor, magnetic controls, and the existing hero.
- [x] Pause offscreen continuous effects and retain reduced-motion and mobile alternatives.
- [x] Add the development-only Motion Lab with controls and diagnostics.
- [ ] Review actual published project imagery and complete site-wide accessibility, SEO, and performance work in Phase 10.

**Verification:** 50 unit tests and 37 Chrome tests passed. Lint, TypeScript, the production build and line-ending-tolerant formatting passed. Public pages returned HTTP 200, and unknown and development routes returned HTTP 404 in production. The unconfigured Contact API retained HTTP 503. Production navigation restored focus and produced no browser errors in the smoke run. Responsive checks included 320, 375, 768, 1024, 1440, and 1920 pixels.

The instrumented Chrome run linked the liquid shader successfully, showed one canvas, and confirmed the render loop paused offscreen. A production desktop navigation run recorded 616,160 bytes transferred across its resource entries. The screenshots and curtain trace are in `artifacts/phase9/`. Project visuals in the verification are development samples. No public project screenshots or performance guarantees were added.

The reference was readable through the web text view. Chrome was blocked by a browser challenge. No dependencies were installed. The production audit found zero vulnerabilities. The full audit still reports three pre-existing Vitest development findings. Default Prettier checks flag Windows checkout line endings; verification uses automatic line-ending detection.

## Phase 10 — Responsive Optimization, Accessibility, SEO and Testing

**Status: Technically complete locally. Publication and deployment blockers remain pending owner content approval and production environment configuration.**

**Objective:** Validate the full experience against quality requirements, optimize performance, finalize SEO architecture, harden security headers, and verify accessibility and testing.

**Implementation tasks:**

- [x] Inspect complete workspace, dependencies, routes, assets, and baseline metrics
- [x] Remove unused `@react-three/drei` dependency and unused starter SVG assets
- [x] Add `.prettierrc` (`endOfLine: "auto"`) so `npm run format:check` passes cleanly
- [x] Optimize Three.js imports/allocations/disposal, GSAP `quickTo`/cached bounds, and Preloader session replay skip
- [x] Fix Tailwind `@layer base` cascade override restoring 8.95:1 CTA contrast (`#080808` on `#C9A96E`)
- [x] Improve form boundary contrast (`border-border-accent`), `ServiceAccordion`/`ServiceCard` heading hierarchy, and `ScrollIndicator` target
- [x] Implement `src/config/seo.ts`, unique page metadata, `sitemap.ts`, `robots.ts`, JSON-LD structured data, Open Graph/Twitter images, `icon.tsx`, `apple-icon.tsx`, and `manifest.ts`
- [x] Add `error.tsx`, `global-error.tsx`, dynamic route `loading.tsx`, and HTTP security headers (`next.config.ts`)
- [x] Test `320`–`1920px` layouts in Chrome with zero horizontal overflow
- [x] Run unit/integration suite (`58` passed) and Chrome E2E suite (`42` passed)
- [x] Inspect `13` rendered Phase 10 screenshots under `artifacts/phase10/`
- [x] Publish `reports/performance.md`, `reports/accessibility.md`, `reports/security.md`, `reports/seo.md`, `reports/testing.md`, and `RELEASE_CHECKLIST.md`
- [ ] Upgrade `vitest` to v5 in a dedicated maintenance PR to clear 3 pre-existing dev-only findings
- [ ] Run Lighthouse CLI / cross-engine Firefox & WebKit / manual screen-reader checks (tools unavailable in current environment)
- [ ] Resolve content/legal/deployment release blockers (verified identity, project case studies, pricing/terms approval, `NEXT_PUBLIC_SITE_URL`, Resend & Upstash production credentials)

**Verification:** `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run test` (7 files, 58 tests), `npm run build` (31/31 routes), `npm audit --omit=dev` (0 prod vulnerabilities), and `npm run test:e2e -- --workers=1` (Chrome, 42 tests) passed. Production `next start` checks confirmed HTTP 200 and security headers on all 7 public routes + SEO/icon endpoints, HTTP 404 on `/projects/unknown-slug` and all 10 `/dev/*` routes, and 0 console/page errors. See `reports/` and `RELEASE_CHECKLIST.md`.

## Phase 11 — Production Deployment

**Status: Not started**

**Objective:** Deploy only after full approval and verification.

**Scope:** Environment configuration, domain, contact provider, security headers, deployment.

**Implementation tasks:**

- [ ] Confirm production domain
- [ ] Configure verified environment variables
- [ ] Configure Resend and recipient
- [ ] Deploy preview
- [ ] Run production smoke checks
- [ ] Deploy production
- [ ] Verify contact delivery
- [ ] Monitor initial errors

**Dependencies:** Phase 10 complete and developer approval

**Expected deliverables:** Live approved portfolio

**Acceptance criteria:**

- No secrets are exposed
- Contact flow works
- Canonical domain and metadata are correct
- Security headers are active
- 404, loading, and error states work

**Verification steps:** Production smoke tests and email delivery test

## Full-width motion refinement

The full-section hero, section backgrounds, responsive layout and focused Playwright coverage are implemented. Verification and any open items are recorded in the refinement notes in README.md.
