# Project Memory

## 1. Project summary

Royal Portfolio is a production-quality creative freelance web developer portfolio using Next.js, a Royal Black and Champagne Gold visual system, GSAP-led motion, optional Three.js enhancement, and a secure server-side inquiry flow.

## 2. Confirmed decisions

- Project name: Royal Portfolio
- Visual identity: Royal Black + Champagne Gold
- Primary background: `#080808`
- Secondary background: `#191919`
- Primary accent: `#C9A96E`
- Light gold: `#E8D5AE`
- Primary text: `#F5F1E8`
- Secondary text: `#A3A3A3`
- Decorative dark gold: `#806638`
- Core framework: Next.js App Router, React, and TypeScript strict mode
- Animation system: GSAP, ScrollTrigger, `@gsap/react`, and Lenis
- 3D system: Three.js, React Three Fiber, and Drei
- Email provider: Resend
- Accessibility target: WCAG 2.2 AA
- Phase 0 is documentation-only

## 3. Proposed technical decisions

- Tailwind CSS and semantic CSS custom properties
- Zod for runtime validation
- Vercel deployment
- Lucide React icons
- Vitest and React Testing Library
- Playwright
- Static-first content until a CMS is approved
- A server-side Next.js contact endpoint

These proposals require implementation-phase validation and are not deployment commitments.

## 4. Current phase

**Phase A1 & Phase A2 — Motion Foundation and Cinematic Opening (Complete and verified locally; stop before Phase A3)**

## 5. Completed work

- Workspace inspected
- Reference website was accessible for high-level inspiration
- Eight required planning documents created
- Roadmap from Phase 0 through Phase 11 recorded
- Personal and commercial placeholders identified
- Phase 0 documentation and consistency verification completed
- No application source or dependency manifests were found or created
- Phase 1 application foundation initialized
- Royal design tokens and reusable UI primitives implemented
- Development design-system route implemented
- Unit and browser test infrastructure implemented
- Production build and route verification completed
- Installed: Next.js 16.5.0, React 19.3.1, Tailwind CSS 4.3.3, TypeScript 5, Vitest 3.2.7, Playwright 1.65.2, Lucide React 1.87.0
- Installed: GSAP 3.15.1, `@gsap/react` 2.1.2, and Lenis 1.3.30
- Added one coordinated Lenis/GSAP ticker scroll system
- Added lifecycle-safe preloader, header, fullscreen menu, custom cursor, magnetic primitive, text reveal, and scroll progress
- Added development-only `/dev/animations` preview route
- Installed: Three.js 0.187.0, React Three Fiber 9.8.2, Drei 10.7.9
- Implemented the cinematic homepage hero and introduction marquee
- Implemented procedural gold ribbon geometry, studio lighting, liquid shader, particles, spotlight, quality tiers, and static fallback
- Added development-only `/dev/hero` controls
- Phase 3 visual screenshots captured and reviewed at 1440px and 375px
- Added typed profile and skills data configurations
- Added About homepage section and `/about` route
- Added profile placeholder, image reveal, developer values, and conditional resume action
- Added responsive skill bento grid, candidate labels, verified technology marquee, tilt, and orbital background
- Added development-only `/dev/about-skills` preview
- Added six typed freelance service records and shared homepage / Services route data
- Added homepage Services accordion, dedicated `/services` page, and development-only `/dev/services` preview
- Added six original local abstract SVG concept previews, responsive cards, scope notes, deliverables, technology tags, and service anchors
- Added single-open accessible accordion, fine-pointer GSAP image preview, inline mobile alternative, reduced-motion CSS, animated border, and viewport-paused SVG lines
- Fixed the existing hero hydration mismatch by keeping the initial scene fallback consistent through hydration; guarded the preloader completion callback against repeat cleanup
- Contact inquiry action remains intentionally unavailable until Phase 8; current actions route to `/services#SERVICE_SLUG`
- Verified 320, 375, 768, 1024, 1440, and 1920px layouts with no horizontal overflow
- Unit suite: 21 passed. Browser suite: 21 passed, including direct route, menu destination, keyboard accordion, reduced motion, fallback preview, and console error checks
- Captured and reviewed `artifacts/phase5/home-services-desktop.png`, `home-services-hover-preview.png`, `services-accordion-expanded.png`, `services-page-desktop.png`, `services-tablet.png`, `services-mobile.png`, `services-reduced-motion.png`, and `services-development-preview.png`
- Lint, strict TypeScript, formatting, production build, and production route smoke checks passed

## 6. Pending work

- Verify unconfirmed personal information before publication
- Review and schedule a compatible Vitest 5 upgrade to resolve the development-only audit findings
- Replace abstract service concepts with approved images when supplied

## 7. Known limitations

- Developer identity and contact details are unavailable.
- Real project assets and URLs are unavailable.
- Final pricing is not approved.
- Genuine testimonials are unavailable.
- Full npm audit reports three development-only findings: one moderate and two critical across `@vitest/mocker` and `tinypool`; automated remediation requires breaking Vitest 5.1.2.
- Production dependency audit reports zero vulnerabilities.
- Manual screen-reader and full WCAG 2.2 AA verification are not claimed; keyboard, accordion attributes, responsive widths, reduced motion, and visual states were checked.
- Lighthouse and Web Vitals are targets, not measured results. Next.js development output showed an LCP image hint for the first service concept in full-page screenshot capture; no performance score was measured.
- The existing Three.js dependency emits a `THREE.Clock` deprecation warning in development; browser console error checks passed.
- Service illustrations are original abstract concepts, not real service or client screenshots; approved imagery remains a publication enhancement.

## 8. Open questions

- What is the developer name and personal brand?
- Which logo or monogram should be used?
- Which profile photo is approved?
- What are the real email and WhatsApp details?
- What are the GitHub and LinkedIn URLs?
- Which resume may be published?
- Which projects are verified and should be shown?
- What is the approved production domain?
- What are the final package prices and terms?
- Is freelance availability currently active?
- Are genuine testimonials available with permission?

## 9. Important constraints

- Preserve all existing source code and user changes.
- Do not initialize Next.js in Phase 0.
- Do not install dependencies in Phase 0.
- Do not implement UI or animation.
- Do not create a database or backend.
- Do not deploy.
- Do not fabricate portfolio facts.
- Do not expose credentials.
- Stop after Phase 0 unless explicitly asked to continue.

## 10. Decision log

| Date       | Decision                                 | Status    | Notes                                                                                  |
| ---------- | ---------------------------------------- | --------- | -------------------------------------------------------------------------------------- |
| 2026-12-04 | Royal Black and Champagne Gold identity  | Confirmed | `#080808`, `#191919`, `#C9A96E`, `#E8D5AE`, `#F5F1E8`, `#A3A3A3`, `#806638`            |
| 2026-12-04 | Documentation-only Phase 0               | Confirmed | No source or dependencies                                                              |
| 2026-12-04 | GSAP with Lenis                          | Proposed  | Implementation requires package compatibility check                                    |
| 2026-12-04 | Resend contact email                     | Proposed  | Credentials and provider setup remain future work                                      |
| 2026-12-04 | Vercel deployment                        | Proposed  | No deployment in Phase 0                                                               |
| 2026-12-05 | Next.js 16.5.0 foundation                | Confirmed | Installed with React 19.3.1 and Tailwind CSS 4.3.3                                     |
| 2026-12-05 | Cormorant Garamond and Manrope           | Confirmed | Loaded through `next/font`                                                             |
| 2026-12-05 | Development design-system route          | Confirmed | Returns 404 in production                                                              |
| 2026-12-05 | GSAP 3.15.1 and Lenis 1.3.30             | Confirmed | One GSAP ticker coordinates Lenis updates                                              |
| 2026-12-05 | Phase 2 navigation and motion foundation | Confirmed | Preloader, menu, cursor, magnetic, reveal, and progress primitives included            |
| 2026-12-05 | Three.js 0.187.0 hero scene              | Confirmed | Procedural ribbon, metallic material, lighting, shader, particles, and static fallback |
| 2026-12-05 | Phase 4 profile placeholders             | Confirmed | Developer identity, portrait, availability, and resume remain intentionally absent     |
| 2026-12-05 | Phase 4 skill status labels              | Confirmed | Implemented technologies may be verified; unconfirmed technologies remain candidates   |

## 11. Next recommended action

Complete Phase A2 verification was completed locally (77 unit tests, 56 Chrome E2E tests, lint, typecheck, format:check, production build). Next authorized step: Phase A3 (Editorial Typography & Hero Copy Upgrade). Do not deploy without explicit authorization.

## Phase 6 project catalog

The project catalog is empty pending the evidence and approvals recorded in the [verification register](project-content-verification.md). Public pages render empty states. The development showcase, filters, draft example and case study routes use isolated sample entries. The implementation reuses GSAP, Lenis, Next Image, existing typography tokens and the existing global cursor. No packages or project screenshot assets were added. SEO includes listing and case study metadata. Sitemap integration and production origin are deferred to Phase 10. Prioritize project evidence and publication approvals before launching the public showcase.

## Phase 7 engagement and commercial policy

The homepage and Pricing page use Custom Pricing for all public packages. Starting values appear as labeled fixtures in the development preview only. The proposal determines scope, timeline, payment terms, revision rounds, support, handover, licensing and any separate hosting, domain or third-party fees. The FAQ qualifies its answers accordingly. Final prices, fees, ownership terms, payment and refund policies, and support commitments await approval.

The process uses a single timeline trigger, existing Lenis integration and a static fallback. FAQ filtering and expansion are local. The comparison reads shared package feature status. No additional runtime packages or WebGL scenes were added. Phase 8 can connect validated package and custom inquiry parameters after authorization.

## Phase 8 inquiry release conditions

The form and email integration are implemented. Production credentials, verified sender/domain, private inbox, legal owner identity, privacy contact, retention practices, approved public contact methods and a production origin still need confirmation. Live delivery and inbox receipt remain unverified. The privacy notice is a draft and has noindex metadata. Confirmations default off. Review the production setup and authorize a controlled end-to-end delivery test before launch. Phase 9 route transitions remain separate.

## Phase 9 motion and rollout

The transition provider uses pathname commits and a three-second recovery bound. It owns no scroll lock and restores focus to the visible destination. Motion quality follows responsive capability and system reduced motion. Existing marquee, orbital and hero effects pause when not visible. The Motion Lab contains development-only controls and project fixtures. No verified project records or contact credentials were added.

Phase 10 can cover comprehensive accessibility, SEO and performance optimization after motion review. Existing project publication and live inquiry verification conditions still apply.

## Phase 10 optimization, SEO, security, and verification

- **Architecture & cleanup:** Removed unused `@react-three/drei` (36 packages) and unused starter SVGs (`public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`). Added `.prettierrc` (`endOfLine: "auto"`) so `npm run format:check` passes cleanly on Windows. Scoped `loading.tsx` to `src/app/projects/[slug]/loading.tsx` and `src/app/contact/loading.tsx` (root `loading.tsx` conflicted with synchronous `notFound()` in `/dev/projects/[slug]` under `cacheComponents: true`), and added `src/app/error.tsx` and `src/app/global-error.tsx`.
- **Performance & WebGL/GSAP:** Switched Three.js components to named imports, reused `Vector3` scratch objects in `GoldSculpture`, added `BufferGeometry` disposal in `GoldParticles`, memoized `LiquidGold` uniforms, updated `CardTilt` and `ServiceAccordion` to cache `getBoundingClientRect()` on pointer enter, converted `MouseSpotlight` to `gsap.quickTo`, fixed `Preloader` to read `sessionStorage.getItem("royal-preloader-seen")`, and fixed `ScrollIndicator` to scroll to `#intro-marquee`.
- **Accessibility & contrast:** Moved base reset rules (`a { color: inherit; }`, etc.) inside `@layer base` in `src/app/globals.css` so Tailwind v4 utility colors (`text-background`, `text-accent-light`) apply on `<Link>` CTAs, raising hero primary CTA contrast from `1.98:1` to `8.95:1` (`rgb(8, 8, 8)` on `rgb(201, 169, 110)`). Updated `Input`, `Select`, and `Textarea` borders to `border-border-accent` (`3.49:1` on `#111111`), and fixed `ServiceAccordion`/`ServiceCard` heading levels.
- **SEO & icons:** Added `src/config/seo.ts`, `src/lib/seo/structured-data.ts`, `src/components/seo/structured-data.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/twitter-image.tsx`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`, and `src/app/manifest.ts`. Canonical URLs and sitemap entries are omitted safely while `NEXT_PUBLIC_SITE_URL` is unconfigured.
- **Security:** Added `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and conditional HTTPS `Strict-Transport-Security` in `next.config.ts`. Production dependency audit has 0 vulnerabilities; 3 pre-existing dev-only Vitest 3 findings remain.
- **Measured results & limitations:** On local `next start` (`1440x900` / `375x812` Chrome), FCP/LCP measured `160–640 ms` (desktop) and `124–276 ms` (mobile), CLS `0`, TBT `0–59 ms` on subpages (`93 ms` mobile `/`, `512 ms` desktop `/` with WebGL init), and `0` console/page errors. Unit suite: 58 passed; Chrome E2E: 42 passed; `lint`, `typecheck`, `format:check`, and `build` passed. Lighthouse CLI, Firefox/WebKit engines, manual screen-reader checks, and live email/Redis delivery were unavailable/untested in this environment.
- **Next recommended phase:** Obtain owner approvals for personal identity, verified project case studies, pricing/terms, privacy policy, production domain (`NEXT_PUBLIC_SITE_URL`), and Resend/Upstash credentials, then proceed to authorized **Phase 11 — Production Deployment**.

## Full-width motion refinement

The standalone gold sculpture and its scene resources were removed. Current motion uses a shader-backed hero with a static field fallback and an SVG/CSS section background component. The portfolio content, publication controls and existing contact pipeline remain the source of truth.

## Advanced animation research program — Phase A0

**Status:** Partial; research documents and source audit completed on 2026-12-08. Direct browser review of most Awwwards-linked sites was blocked and is documented in `docs/animation-research/10-phase-a0-research-summary.md`. A1 was subsequently authorized.

- Ten research deliverables are in `docs/animation-research/`.
- Verified installed versions: GSAP 3.15.1, `@gsap/react` 2.1.2, and Lenis 1.3.30. No dependency changes were made.
- The current motion architecture, existing 37 animation component files, responsiveness, visibility gating, and reduced-motion behavior are documented in the A0 audit.
- The proposed discreet global motion preference belongs in the existing fullscreen navigation menu; it is not implemented. Public sections remain free of standalone decorative Pause/Play controls.
- A production browser check at 1441 × 900 showed an active hero renderer and automatically scrolling marquee; emulated reduced motion paused the marquee and removed the hero canvas. No visible Pause/Play labels or production Next.js issue portal were observed.
- Existing modified screenshots, `debug.log`, and `test-results/` were left untouched.
- No application code, CSS, dependencies, architecture, or deployment changes were made during A0.

## Phase A1 & Phase A2 implementation

- **Phase A1 finalized (`reports/animation-research/11-animation-foundation.md`):** SSR-safe `src/lib/animations/gsap.ts` with `ignoreMobileResize: true`; `MotionProvider` unified context; Lenis + `gsap.ticker.lagSmoothing(0)` sync + `stopInertiaOnNavigate` + same-page anchor focus; removed double header offsets (`scroll-margin-top` vs `scroll-padding-top`); separated `src/components/animations/stagger-reveal.tsx`; cached pointer bounds in `HeroCanvas`/`SectionBackground`; eliminated per-frame `MotionLab` diagnostic re-renders; fixed `SplitText` `tag: "span"` HTML nesting; `useRenderQuality` converted to `useSyncExternalStore`.
- **Phase A2 completed (`reports/animation-research/12-cinematic-opening.md`):** Original vector `SP` monogram (`sp-monogram.tsx`, `public/branding/sp-monogram.svg`), modular `intro/` system (`cinematic-intro.tsx`, `intro-curtain.tsx`, `intro-monogram.tsx`, `metallic-sweep.tsx`, `intro-name.tsx`, `intro-gold-line.tsx`, `intro-timeline.ts`), `intro-controller.ts` state machine & reload/bfcache policy, coordinated `.site-header` + `HeroAnimation` entrance, Motion Lab Phase A2 previews & diagnostics, and visual verification (`artifacts/phase-a1-a2/`).
- **Verified checks:** `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run test` (7 files, 77 tests), `npm run build` (32/32 routes), `PLAYWRIGHT_BROWSER_CHANNEL='chrome' npm.cmd run test:e2e -- --workers=1` (56/56 tests), and production `next start` checks (`200` public, `404` `/dev/*` & unknown slugs, `0` console/page errors).
