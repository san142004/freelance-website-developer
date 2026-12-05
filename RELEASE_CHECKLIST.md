# Production Release Checklist

## 1. Technical Readiness (Phase 10)

- [x] Production build passes (`npm run build` — 31/31 static/partial routes built)
- [x] Strict TypeScript passes (`npm run typecheck`)
- [x] ESLint passes with 0 errors and 0 warnings (`npm run lint`)
- [x] Prettier formatting check passes (`npm run format:check`)
- [x] Unit & integration suite passes (`npm run test` — 58/58 tests)
- [x] Chrome E2E suite passes (`npm run test:e2e -- --workers=1` — 42/42 tests)
- [x] Production dependency audit has 0 vulnerabilities (`npm audit --omit=dev`)
- [x] Security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) verified in production responses
- [x] Development routes (`/dev/*`) return HTTP 404 in production
- [x] Responsive overflow verified 0px across `320px`–`1920px` on Chrome
- [x] Reduced-motion and WebGL static fallbacks verified
- [x] Custom 404, segment `error.tsx`, `global-error.tsx`, and dynamic `loading.tsx` boundaries present
- [x] Centralized SEO config, unique metadata, `sitemap.ts`, `robots.ts`, JSON-LD, OG/Twitter images, icons, and manifest implemented
- [ ] **Optional/Maintenance:** Upgrade `vitest` to v5 in a dedicated maintenance PR to resolve the 3 pre-existing dev-only dependency findings (`@vitest/mocker`, `tinypool`)
- [ ] **Optional/Cross-browser:** Run Playwright in Firefox and WebKit plus manual screen-reader / real mobile device testing
- [ ] **Post-deploy verification:** Run Lighthouse audit against the live HTTPS domain

## 2. Content & Legal Readiness (Release Blockers)

- [ ] Approve and supply developer name and final personal brand name (`src/data/profile.ts`)
- [ ] Approve personal logo/monogram (currently provisional `RP` monogram)
- [ ] Supply real profile photograph (or explicitly approve placeholder)
- [ ] Confirm and approve developer biography, verified skills (`src/data/skills.ts` candidate items), and availability status
- [ ] Verify and publish approved project case studies, screenshots (`public/projects/<slug>/`), and verified URLs (`src/data/projects.ts`, `project-content-verification.md`)
- [ ] Approve package pricing or confirm launching with `Custom Pricing` (`src/data/pricing.ts`), plus payment, revision, support, handover, and licensing terms
- [ ] Confirm approved public contact channels (`CONTACT_PUBLIC_EMAIL`, `CONTACT_WHATSAPP`, `CONTACT_GITHUB_URL`, `CONTACT_LINKEDIN_URL`, `CONTACT_LOCATION`)
- [ ] Confirm legal owner identity, privacy request email, and data retention practices; approve `src/app/privacy-policy/page.tsx` and remove `noindex` when finalized

## 3. Deployment Readiness (Phase 11 — Do Not Execute Until Approved)

- [ ] Provision hosting account (e.g., Vercel) and configure HTTPS custom domain
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS production origin (required for canonical URLs, `sitemap.xml`, `robots.txt` sitemap link, and `metadataBase`)
- [ ] Configure `RESEND_API_KEY`, verified sender `CONTACT_FROM_EMAIL`, and private inbox `CONTACT_TO_EMAIL`
- [ ] Configure `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and independent `CONTACT_RATE_SECRET` (>= 32 chars)
- [ ] Verify `Strict-Transport-Security` and `upgrade-insecure-requests` headers over production HTTPS
- [ ] Perform authorized controlled live contact submission test and verify inbox delivery
- [ ] Submit `sitemap.xml` to Google Search Console after production launch
