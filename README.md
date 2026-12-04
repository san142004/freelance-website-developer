# Royal Portfolio

Royal Portfolio is a premium creative freelance web developer portfolio using the
approved Royal Black and Champagne Gold visual identity. This repository is
under active development.

## Current phase

Phase 5 — Premium Freelance Services and Interactive Service Showcase.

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
