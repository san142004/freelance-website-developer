# Architecture

## 1. Technology stack

### Core

- Next.js App Router
- React
- TypeScript strict mode
- Tailwind CSS
- CSS custom properties

### Animation

- GSAP
- GSAP ScrollTrigger
- GSAP SplitText
- `@gsap/react`
- Lenis

### 3D

- Three.js
- React Three Fiber
- Drei
- GLSL shaders

### Supporting tools

- Swiper.js, only if a real touch-carousel requirement remains after implementation review
- Lucide React
- Zod
- Resend
- ESLint
- Prettier
- Vitest
- React Testing Library
- Playwright
- Git and GitHub
- Vercel

Package versions must not be invented in this phase. Phase 1 will verify stable, mutually compatible versions and licensing.

## 2. Proposed future structure

```text
royal-portfolio/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── services/
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   ├── pricing/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   ├── api/contact/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── sections/
│   │   ├── animations/
│   │   ├── three/
│   │   ├── projects/
│   │   └── forms/
│   ├── hooks/
│   ├── lib/
│   │   ├── animations/
│   │   ├── validation/
│   │   ├── email/
│   │   ├── seo/
│   │   └── utils/
│   ├── data/
│   ├── config/
│   ├── styles/
│   └── types/
├── public/
│   ├── images/
│   ├── projects/
│   ├── models/
│   └── icons/
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

This structure is proposed only. No application directories or source files are created in Phase 0.

## 3. Rendering strategy

- Use Server Components by default.
- Render static content and metadata on the server.
- Add Client Components only for menus, motion, forms, interactive project previews, and 3D rendering.
- Generate static or statically reusable project case studies where possible.
- Use dynamic rendering only for behavior that genuinely requires it.
- Avoid `useEffect` for data that can be resolved during server rendering.

## 4. Server and Client Component boundaries

| Responsibility               | Preferred boundary                 |
| ---------------------------- | ---------------------------------- |
| Page shell and layout        | Server                             |
| Page metadata                | Server                             |
| Static section copy          | Server                             |
| Project content              | Server                             |
| Navigation state             | Client                             |
| Fullscreen menu              | Client                             |
| GSAP and Lenis orchestration | Client                             |
| Preloader                    | Small client boundary              |
| Three.js scene               | Dynamically loaded client boundary |
| Contact form                 | Client form with server endpoint   |
| Email delivery               | Server                             |
| Validation schema            | Shared type-safe module            |

## 5. Component architecture

Components should have one clear responsibility:

- Layout components control page shell and navigation.
- Section components compose content for homepage routes.
- UI components provide reusable design primitives.
- Animation components own lifecycle and cleanup.
- Three components own scene loading and rendering.
- Project components own project cards and case-study presentation.
- Form components manage user interaction and display server outcomes.

Avoid wrapper components that add no semantic or reusable behavior.

## 6. Content data models

Initial content may be represented as typed TypeScript configuration files. Candidate models include:

- `NavItem`
- `Service`
- `Project`
- `ProjectStatus`
- `SkillGroup`
- `ProcessStep`
- `Package`
- `FaqItem`
- `SocialLink`
- `ContactPolicy`

Models must require explicit status and verification fields. Missing assets must be null or placeholder values, not fabricated content.

## 7. Project case study structure

A project record should include:

- Slug
- Name
- Category
- Status
- Summary
- Role
- Challenge
- Approach
- Outcome
- Technologies
- Screenshots
- Live URL, only if verified
- Repository URL, only if public and appropriate
- Verification date

## 8. Contact API architecture

The contact route will accept JSON or form data and return JSON outcomes. Flow:

1. Size-limit the request.
2. Parse and validate input.
3. Apply honeypot and spam checks.
4. Apply rate limiting appropriate to serverless constraints.
5. Construct a safe email template.
6. Send through Resend.
7. Return a generic success or actionable validation response.

The form must not expose API keys or sensitive provider details.

## 9. Email delivery flow

Browser -> Next.js server endpoint -> Zod validation -> spam/rate-limit checks -> Resend API -> developer recipient

Environment variables are placeholders only:

- `RESEND_API_KEY`
- `CONTACT_RECIPIENT_EMAIL`
- `CONTACT_FROM_EMAIL`

Real credentials must be stored only in deployment or local secret configuration, never in source control.

## 10. Security strategy

- Strict server-side validation
- Request size limits
- Rate limiting
- Spam honeypot
- Header-injection-safe email construction
- Secure environment variables
- Security headers
- Minimal personal data collection
- No sensitive form payload logging
- No secrets in Git
- Privacy policy and consent notice

The serverless rate limiter may require an external provider for durable enforcement. This remains a deployment decision, not a hardcoded implementation assumption.

## 11. Performance strategy

- Next.js image optimization
- Responsive image sources
- `next/font`
- Dynamic imports for 3D and heavy visual modules
- One coordinated scroll system
- Capped device pixel ratio
- WebGL capability detection
- Static fallback
- Quality tiers
- Pause offscreen or hidden-tab rendering
- Lifecycle cleanup
- No layout shifts for media or fonts

## 12. Testing architecture

- Unit: pure functions, validation, formatters
- Component: React Testing Library
- Integration: contact flow and route behavior
- End-to-end: navigation, forms, 404, responsive states
- Accessibility: automated axe-style checks and keyboard testing
- Performance: repeatable Lighthouse and Web Vitals checks
- Visual: responsive screenshots as approved tooling becomes available

Tests must not claim real user or production performance verification.

## 13. Deployment strategy

Recommended platform: Vercel. Requirements include environment variables, redirect and canonical configuration, sitemap and robots generation, contact provider setup, domain verification, HTTPS, preview deployments, and production error monitoring.

No deployment is performed during Phase 0.

## 14. Architectural decisions and trade-offs

| Decision              | Rationale                                   | Trade-off                                       |
| --------------------- | ------------------------------------------- | ----------------------------------------------- |
| App Router            | Modern Next.js routing and server rendering | Requires clear Server/Client boundaries         |
| Static-first content  | Speed and SEO                               | Content requires source updates                 |
| GSAP primary animator | Mature timelines and ScrollTrigger          | Requires disciplined lifecycle cleanup          |
| Lenis                 | Refined smooth scrolling                    | Must integrate once with ScrollTrigger          |
| Three.js              | Signature 3D visual                         | Cost, fallback, and bundle concerns             |
| Resend                | Simple server-side email delivery           | Third-party account and domain setup required   |
| Zod                   | Shared typed validation                     | Server and browser validation must stay aligned |

## 15. Phase 2 implementation boundary

The root layout remains a Server Component. `AppProviders` is the small client boundary for Lenis and animation infrastructure. The preloader, header, menu, cursor, magnetic primitive, text reveal, and scroll progress are isolated client components. GSAP plugins are registered only inside the client module graph.

## 16. Phase 3 implementation boundary

The homepage hero copy remains server-rendered in the page and section composition. The interactive 3D canvas is dynamically loaded through an isolated client component. Quality detection, WebGL support detection, the scene, shader, particles, and context-loss fallback remain inside dedicated Three.js modules. The development hero route uses a server-side production guard with a client-only controls component.

## 17. Phase 4 profile and skill boundaries

Profile and skill content are typed in `src/data/profile.ts` and `src/data/skills.ts`. Presentation components remain separate from content data. About, DeveloperIntro, DeveloperValues, and SkillGrid are primarily server-safe composition; image reveal, card tilt, marquee, orbital, and other pointer or motion behavior use small client boundaries.

## 18. Phase 5 service boundaries

Service records are defined in `src/data/services.ts` and checked against `FreelanceService` in `src/types/service.ts`. The homepage and `/services` use the same published records. Service pages and cards render on the server; the accordion, optimized image fallback, and pointer preview are isolated client components. Local concept SVGs are configured by each record's `previewImage` and `imageAlt` fields. Service actions currently link to `/services#SERVICE_SLUG`; Phase 8 may change these to `/contact?service=SERVICE_SLUG` only after that route exists. No email, WhatsApp, form submission, or inquiry success is simulated.

## Phase 6 project routes

The typed project catalog is shared by the homepage, index and case studies. Publication-aware queries provide ordered records, populated categories, and adjacent entries. The route uses asynchronous Next.js params and enumerates approved records for static generation. With an empty collection, Cache Components requires a reserved build probe that returns 404. The scoped project Proxy routes unknown and draft slugs to the 404 page before streaming. The case study retains its `notFound()` guard. Development fixtures are imported by development preview routes after their environment guard.

The listing and case studies provide Open Graph metadata. Case studies use the approved cover or sharing image. Phase 10 can enumerate the sitemap from `getPublishedProjects()` once the production origin is approved.

## Phase 7 engagement content

Typed process, pricing and FAQ modules centralize content. Package cards and comparison rows read the same feature status data. FAQ clients receive published entries selected by their server parent. The Pricing page supplies its own metadata. Add the public Pricing route when Phase 10 introduces a sitemap.

The development preview dynamically loads provisional price fixtures after a production guard. The Phase 8 contract is `/contact?package=starter|business|premium` or `/contact?type=custom`. The pricing utility validates those destinations. Current package links lead to public pricing details and package sections.

## Phase 8 inquiry pipeline

Contact search parameters are read inside a Suspense boundary. Published service and package lists govern both preselection and the shared Zod input schema. Client components receive public options and a readiness flag. Server-only modules retain sender, recipient, provider credentials and rate-store credentials.

The route checks JSON content type and browser origin, caps the streaming UTF-8 body at 24 KiB, validates field bounds and identifiers, rejects the honeypot and stale attempts, and applies short-lived counters before calling Resend. The Upstash REST counter uses one atomic Redis script per bucket. On Vercel, the platform-overwritten client IP header is used only when the runtime identifies itself as Vercel and the header contains a valid IP; other deployments use the shared fallback bucket. The default per-identity cap is five accepted-for-processing attempts per fifteen minutes with a global cap. The fallback bucket caps the whole site at five per fifteen minutes. The data store receives only keyed hashes or global counter names.

Resend receives an escaped HTML and plain-text notification. Configured inbox and sender are fixed, and the validated visitor address is Reply-To. Identical retry payloads from the same open form reuse an SDK idempotency key. The submission timestamp is the validated browser attempt time. A provider timeout can leave acceptance uncertain, so the form preserves the payload and offers a deliberate retry. No automatic browser retry runs. Optional confirmation uses a separate idempotency key and per-recipient and global rate limits. A failed confirmation does not change inquiry acceptance. No database stores full inquiries.

## Phase 9 route motion

The persistent server root renders a client TransitionProvider around navigation and route content. Opted-in Next links retain prefetch and use the documented onNavigate event. The provider covers the current page, calls the App Router, and observes pathname commit. The curtain releases on commit or after a bounded timeout. It does not own a body lock. History events cancel the curtain, and focus moves to visible destination content with preventScroll. Native modifier actions, same-path query and hash changes, forms, downloads and external links keep their existing navigation.

Motion tiers derive from media queries. One Lenis instance publishes a bounded scroll sample into the existing GSAP ticker flow for eligible devices. The Three.js scene reads that sample from its own existing frame callback and pauses frames offscreen and when the document is hidden.

## Phase 10 SEO, error boundaries, and security boundaries

- **SEO & metadata:** `src/config/seo.ts` centralizes `getSeoConfig()` and `createPageMetadata()`, building unique route metadata and conditional canonicals only when `NEXT_PUBLIC_SITE_URL` is a valid HTTPS origin. `src/lib/seo/structured-data.ts` and `src/components/seo/structured-data.tsx` serialize escaped JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ItemList`/`Service`, `CreativeWork`, `BreadcrumbList`). `src/app/sitemap.ts` enumerates public routes and `getPublishedProjects()` only when a production origin is set; `src/app/robots.ts` protects `/api/` and `/dev/` and disallows preview indexing. `opengraph-image.tsx`, `twitter-image.tsx`, `icon.tsx`, `apple-icon.tsx`, and `manifest.ts` generate social and app assets via `next/og`.
- **Error & loading states:** `src/app/error.tsx` and `src/app/global-error.tsx` handle unexpected client/segment failures without exposing stack traces; `src/app/projects/[slug]/loading.tsx` and `src/app/contact/loading.tsx` provide segment loading shells compatible with `cacheComponents: true`.
- **Security headers:** `next.config.ts` applies `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and conditional HTTPS `Strict-Transport-Security` across all routes. Unused `@react-three/drei` and starter SVGs were removed.

## Full-width motion refinement

The hero dynamically loads a small Three.js renderer with one material, one mesh and one frame loop. Geometry, material, renderer, observers and input handlers are disposed on unmount. A CSS field covers loading, reduced motion, pause and WebGL failure. The shared SectionBackground component draws below-the-fold decoration with CSS and SVG and scopes its GSAP work to the owning section.

## Phase A1 motion foundation

- `AppProviders` owns a single `MotionProvider`; it supplies the effective global preference, page visibility, and shared scroll-lock state.
- Motion preferences are `standard`, `reduced`, and `off`. The operating-system `prefers-reduced-motion` setting always overrides the saved preference. The existing fullscreen menu is the only public control surface.
- `SmoothScroll` creates at most one Lenis instance for supported motion tiers and drives it from one GSAP ticker. Minimal/reduced tiers and Lenis initialization failures use native scrolling.
- `scroll-coordinator.ts` is the shared source for normalized scroll position, total distance, progress, smoothed/clamped velocity, direction, and the active scrolling engine. Consumers can subscribe without putting app-wide React state on every scroll frame.
- `scroll-lock.ts` keeps body scrolling disabled until every active owner (including the preloader and menu) releases its lock.
- `ScrollReveal` and `StaggerReveal` use component-scoped `useGSAP` contexts. Their content remains present and readable when motion is disabled or the device uses the minimal tier.
- The Motion Lab remains development-only and reports the active preference, scroll engine, lock count, scroll sample, GSAP version, and active trigger count.
- When `NEXT_PUBLIC_SITE_URL` is unset, root metadata uses an explicit localhost base to avoid Next.js metadata warnings. Production still requires the approved HTTPS origin.

## Phase A2 opening architecture

- `src/components/branding/sp-monogram.tsx` and `public/branding/sp-monogram.svg` provide the vector SP monogram asset.
- `src/lib/animations/intro-controller.ts` owns intro eligibility (`navigate`, `reload`, `back_forward`, reduced motion, session state), lifecycle states (`idle` through `completed`/`skipped`/`interrupted`/`failed`), and subscriber diagnostics.
- `src/components/animations/intro/` (`cinematic-intro.tsx`, `intro-curtain.tsx`, `intro-monogram.tsx`, `metallic-sweep.tsx`, `intro-name.tsx`, `intro-gold-line.tsx`, `intro-timeline.ts`) implements the modular opening sequence, re-exported via `src/components/animations/preloader.tsx` so `RootLayout` remains a Server Component.
- `HeroAnimation` (`src/components/animations/hero-animation.tsx`) coordinates `.site-header` logo/nav/action entrances with the homepage hero sequence upon `portfolio-intro-ready`.
