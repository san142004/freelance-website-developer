# Phase Roadmap and Task Checklist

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

**Status: Not started**

**Objective:** Present verified work and detailed project stories.

**Scope:** Project index, cards, mockups, dynamic routes, related links.

**Implementation tasks:**

- [ ] Build typed project data model
- [ ] Add verified project records only
- [ ] Build project index
- [ ] Build case study route
- [ ] Add correct status labels
- [ ] Implement desktop and mobile project layouts

**Dependencies:** Phase 1 complete; personal project data

**Expected deliverables:** Projects page and available case studies

**Acceptance criteria:**

- No invented metrics or screenshots
- Slugs are descriptive
- Public links are verified
- Unfinished work is labeled

**Verification steps:** Route tests, content audit, responsive testing

## Phase 7 — Work Process, Pricing and FAQ

**Status: Not started**

**Objective:** Explain delivery, pricing, and common questions.

**Scope:** Six-step process, configurable packages, FAQ accordion.

**Implementation tasks:**

- [ ] Build process timeline
- [ ] Add three package components
- [ ] Keep final pricing hidden or unapproved
- [ ] Define scope, revisions, exclusions, and charges
- [ ] Build accessible FAQ

**Dependencies:** Phases 1–5 complete

**Expected deliverables:** Process, pricing, and FAQ sections

**Acceptance criteria:**

- Package terms are explicit
- FAQ answers reflect actual policies
- No unapproved pricing is published
- Accordion is keyboard accessible

**Verification steps:** Content approval review, E2E interaction tests

## Phase 8 — Contact Form, Email Integration and Footer

**Status: Not started**

**Objective:** Enable secure qualified project inquiries.

**Scope:** Contact route, form, API endpoint, Resend, footer.

**Implementation tasks:**

- [ ] Build contact form
- [ ] Implement shared Zod schema
- [ ] Implement server validation
- [ ] Add honeypot and rate limiting
- [ ] Configure Resend placeholders
- [ ] Build privacy notice and success/error states
- [ ] Add verified direct contact links
- [ ] Build footer

**Dependencies:** Phase 1 and verified contact details

**Expected deliverables:** Working inquiry flow and footer

**Acceptance criteria:**

- No secrets in browser code
- Server rejects invalid input
- Error responses do not expose sensitive detail
- Direct contact links are verified
- Form is keyboard and screen-reader accessible

**Verification steps:** Unit/integration tests, failed and successful submission checks

## Phase 9 — Advanced Animations and Page Transitions

**Status: Not started**

**Objective:** Complete advanced cinematic motion consistently.

**Scope:** Marquee, page transitions, reveals, parallax, micro-interactions.

**Implementation tasks:**

- [ ] Audit each section against animations.md
- [ ] Add scoped transitions
- [ ] Remove duplicate scroll systems
- [ ] Verify cleanup on route changes
- [ ] Add pause controls and reduced-motion behavior

**Dependencies:** Phases 1–8 complete

**Expected deliverables:** Consistent animation system

**Acceptance criteria:**

- Content remains accessible
- Motion does not impede control use
- No resource or listener leaks
- Lower-performance devices receive fallbacks

**Verification steps:** Lifecycle testing, mobile testing, reduced-motion testing

## Phase 10 — Responsive Optimization, Accessibility, SEO and Testing

**Status: Not started**

**Objective:** Validate the full experience against quality requirements.

**Scope:** Responsive, accessibility, metadata, sitemap, robots, schema, testing.

**Implementation tasks:**

- [ ] Test 320–1920px layouts
- [ ] Run automated accessibility checks
- [ ] Complete keyboard and screen-reader review
- [ ] Add canonical and Open Graph metadata
- [ ] Generate sitemap and robots configuration
- [ ] Add appropriate structured data
- [ ] Run Lighthouse and Web Vitals checks
- [ ] Run unit, integration, and E2E suites

**Dependencies:** Phases 1–9 complete

**Expected deliverables:** Production-quality verification report

**Acceptance criteria:**

- No unintended overflow
- Automated accessibility target is approached and blocked issues are resolved
- SEO routes are unique and canonical
- Core Web Vitals remain within target in repeatable test conditions
- Tests and limitations are truthfully reported

**Verification steps:** Automated and manual test matrix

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
