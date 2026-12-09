# Royal Portfolio

Royal Portfolio is a premium creative freelance web developer portfolio using the
approved Royal Black and Champagne Gold visual identity. This repository is
under active development.

## Current phase

Phase A2 — Cinematic Opening, SP Monogram, and Coordinated Hero Entrance (Verified Locally; A1 & A2 Reports Published).

## Technology

- Next.js App Router
- React
- TypeScript strict mode
- Tailwind CSS 4
- Cormorant Garamond and Manrope with `next/font`
- Lucide React
- clsx and tailwind-merge
- Vitest and React Testing Library
- Playwright
- ESLint and Prettier

GSAP, `@gsap/react`, Lenis, and Three.js support the existing motion and hero
experience. Contact delivery and a project inquiry form remain future work.

## Requirements

- Node.js compatible with the selected Next.js version
- npm

Node.js `v24.18.0` and npm `12.2.0` were used for the Phase 1 verification
environment.

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000`.

Development-only design system preview:

```text
http://localhost:3000/dev/design-system
```

The preview route must return 404 in a production build.

Development-only animation preview:

```text
http://localhost:3000/dev/animations
```

Development-only hero preview:

```text
http://localhost:3000/dev/hero
```

Development-only About and Skills preview:

```text
http://localhost:3000/dev/about-skills
```

Development-only Services preview:

```text
http://localhost:3000/dev/services
```

The dedicated public About page is available at `http://localhost:3000/about`.

The dedicated Services page is available at `http://localhost:3000/services`.
Service content is configured in `src/data/services.ts`, with typed fields in
`src/types/service.ts`. Original abstract concept previews live in
`public/services/`; replace them with approved service imagery by updating each
service's `previewImage` and `imageAlt`. These illustrations are concept art,
not client work.

The Services development preview is available at
`http://localhost:3000/dev/services` and returns 404 in production. Service
actions currently navigate to service details. Contact form integration is
reserved for Phase 8; no inquiry is submitted during this phase.

## Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run format
npm run format:check
```

## Project structure

```text
src/
  app/                 App Router pages and layouts
  components/layout/   Container, Section, and SectionHeading
  components/ui/       Reusable interface primitives
  lib/                 Shared utilities
tests/
  unit/                Vitest and Testing Library tests
  e2e/                 Playwright browser tests
```

## Verification

Run the unit, lint, formatting, type, build, and browser checks before considering
the phase complete:

```bash
npm run lint
npm run typecheck
npm run test
npm run format:check
npm run build
npm run test:e2e
```

Phase 1 does not include production deployment or performance-budget verification.

## Phase 6 projects

- `/projects` lists approved work and generates filters from populated categories.
- `/projects/[slug]` renders approved case studies.
- `/dev/projects` and `/dev/projects/[slug]` show development samples.

After approval, add a typed record to `src/data/projects.ts`. Add approved screenshots under `public/projects/<slug>/`, supply their dimensions and alternative text, and document approval in the [verification register](project-content-verification.md). Mark each verified external link explicitly. Run `npm run test` and `npm run build` after changing the catalog.

## Phase 7 process, pricing and FAQ

- `/#process`, `/#pricing` and `/#faq` introduce the engagement process and package scopes.
- `/pricing` provides package details, a scrollable comparison and pricing questions.
- `/dev/process-pricing-faq` provides motion, pricing-state and FAQ previews during development.

Edit `src/data/process.ts`, `src/data/pricing.ts` and `src/data/faq.ts` to update content. Public packages display Custom Pricing until an approved amount is supplied. Provisional fixtures belong in the development preview module. Review business terms before switching a package to approved.

## Phase 8 inquiries

Public pages are available at `/contact` and `/privacy-policy`. The homepage inquiry form is at `/#contact`. The local route `/dev/contact-footer` simulates submission responses without contacting delivery services.

Copy `.env.example` to the ignored `.env.local` for local configuration. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` with an account authorized to send from the verified sender domain and with the intended private recipient. Use separate test credentials and infrastructure when testing a configured integration. Leave `CONTACT_CONFIRMATION_ENABLED=false` until transactional confirmations have been reviewed.

Production requires `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, an independent random `CONTACT_RATE_SECRET` of at least 32 characters, and an approved HTTPS `NEXT_PUBLIC_SITE_URL`. Use a writable Redis REST token. Keep production and other deployments on separate rate stores. The public settings are optional and should only contain approved details. Server recipient and provider credentials stay private.

The form shows unavailable when configuration is missing. A limiting service error returns 503. Run `npm run test` for mocked email and Redis tests. With a local Chrome installation, PowerShell can run browser tests using `$env:PLAYWRIGHT_BROWSER_CHANNEL='chrome'; npm.cmd run test:e2e -- --workers=1`. Fixtures never send mail. A controlled live test requires a verified sender and an explicitly authorized test recipient.

## Phase 9 Motion Lab

Open `/dev/motion-lab` in development to preview the Phase A2 cinematic opening (`Replay intro`, stage previews, desktop/mobile timing, interruption and failure simulations), route curtain, simulated delay and cancellation, typography masks, static scene fallback, reusable scroll reveals, staggered reveals, and a scrub sample. Its diagnostics show the active motion preference, GSAP readiness/version and trigger count, approximate ticker rate, scroll progress/velocity/direction, Lenis/native engine, lock count, intro lifecycle state/duration, and page visibility; FPS is not GPU instrumentation. The preview returns 404 in production. Use **Motion preference** in the fullscreen navigation menu to choose Standard, Reduced, or Off. The operating-system reduced-motion preference always takes priority.

## Phase 10 SEO, security, and verification reports

- Centralized SEO configuration lives in `src/config/seo.ts`, with dynamic `sitemap.xml`, `robots.txt`, JSON-LD (`src/lib/seo/structured-data.ts`), Open Graph/Twitter images, app icons, and `manifest.webmanifest`.
- Security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and conditional HTTPS `Strict-Transport-Security`) are configured in `next.config.ts`.
- Error boundaries (`src/app/error.tsx`, `src/app/global-error.tsx`) and segment loading states (`src/app/projects/[slug]/loading.tsx`, `src/app/contact/loading.tsx`) provide accessible recovery and streaming fallbacks.
- Verification reports live in `reports/` (`performance.md`, `accessibility.md`, `security.md`, `seo.md`, `testing.md`), and deployment/content prerequisites are tracked in `RELEASE_CHECKLIST.md`.

## Full-width motion refinement

Run `npm run dev` and open http://localhost:3000 to view the full-width liquid gold hero. The coverage in `tests/e2e/refinement.spec.ts` checks hero geometry, the mobile menu, reduced motion and canvas lifecycle. Existing contact tests use development preview and mocked requests.

The local production build generated 32 pages, and all nine published page routes returned HTTP 200. The production smoke test opened Contact from the hero and recorded no browser console errors. Lint, type checking, formatting, and all 58 unit tests passed. All 47 Playwright tests passed on the serial run. The viewport sweep covered all nine public pages at 11 widths from 320px to 1920px. Visual review screenshots are in the local temporary directory under `portfolio-refinement`.

The previous React Three Fiber scene emitted a deprecated `THREE.Clock` warning. The current hero renderer advances shader time directly from animation frame timestamps. When `NEXT_PUBLIC_SITE_URL` is unset, metadata uses an explicit localhost base to avoid a Next.js fallback warning; production still requires the approved HTTPS origin. Email delivery depends on local configuration. Browser verification used Chromium and exercised contact preview and mocked responses without sending email.
