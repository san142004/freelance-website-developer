# Phase 10 Security Report

## 1. Dependency Audit Summary

- **Production dependencies (`npm audit --omit=dev`):** **0 vulnerabilities** (`found 0 vulnerabilities`, exit code 0).
- **Development dependencies (`npm audit`):** **3 pre-existing vulnerabilities** (1 moderate in `@vitest/mocker <=4.1.11`, 2 critical in `tinypool <=2.1.1` via `vitest@3.2.7`).
  - **Applicability:** `vitest`, `@vitest/mocker`, and `tinypool` are `devDependencies` used only for local/CI unit testing and are never bundled into the Next.js production server or browser runtime.
  - **Mitigation:** Remediation requires a breaking upgrade to `vitest@5.1.2` (`npm audit fix --force`, avoided per Phase 10 rules). Scheduled as an explicit maintenance task.
- **Unused dependency cleanup:** Uninstalled unused `@react-three/drei` (removed 36 packages).

## 2. Contact API (`src/app/api/contact/route.ts`) & Validation

Verified in `src/app/api/contact/route.ts`, `src/lib/validation/contact.ts`, `src/lib/security/spam-protection.ts`, and tested via Vitest (`tests/unit/contact.test.ts`) and Playwright (`tests/e2e/phase10.spec.ts`):

- **Content-Type check:** Rejects non-`application/json` payloads with HTTP `415`.
- **Same-origin check:** Validates `Origin` against approved `siteOrigin()` (`NEXT_PUBLIC_SITE_URL`) or host fallback and rejects `sec-fetch-site: cross-site` / `same-site` with HTTP `400`.
- **Streaming body cap:** `readContactJson` enforces a `24 KiB` (`24 * 1024` bytes) streaming UTF-8 limit regardless of `Content-Length` and returns HTTP `413`.
- **Strict Zod schema (`z.strictObject`):** Validates field lengths, single-line CRLF/NUL injection prevention (`oneLine`), enum-validated `service`, `package`, `budget`, and `timeline`, HTTP/HTTPS URLs without credentials, `submissionId` UUID, and `submittedAt` ISO timestamp.
- **Honeypot & replay window:** Rejects populated `companyUrl` or expired/future `submittedAt` timestamps with HTTP `400`.

## 3. Rate Limiting (`src/lib/security/rate-limit.ts`)

- **Production separation:** `rateConfiguration` returns `undefined` (causing HTTP `503`) in production if `UPSTASH_REDIS_REST_URL` (strict HTTPS origin), `UPSTASH_REDIS_REST_TOKEN`, or a `>=32`-character `CONTACT_RATE_SECRET` is missing. In-memory fallback is restricted strictly to `NODE_ENV !== "production"`.
- **Trusted identity & privacy:** Reads `x-vercel-forwarded-for` only when `VERCEL === "1"` and `net.isIP()` succeeds; falls back to global bucket otherwise. Keys are pseudonymized with HMAC-SHA256 (`CONTACT_RATE_SECRET`) before transmission to Upstash REST so raw IPs, emails, and inquiry bodies are never stored in Redis.
- **Atomic counters & 429 handling:** Uses a single atomic Lua `INCR` + `EXPIRE` script with a `4000 ms` timeout, returning HTTP `429` with `Retry-After`.

## 4. Email Integration (`src/lib/email/resend.ts`, `src/lib/email/send-inquiry.ts`)

- **Server-only boundary:** Protected by `import "server-only"`. `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` are never exposed to client bundles.
- **Safe templates & headers:** `projectInquiryEmail` escapes HTML via `escapeHtml` (`&`, `<`, `>`, `"`, `'`), supplies a plain-text alternative, uses fixed configured `from` and `to`, sets validated `replyTo`, and passes an `idempotencyKey` derived from the inquiry SHA-256 digest.
- **Testing scope:** Verified using mocked Resend and Upstash fetch calls in `tests/unit/contact.test.ts`. Live production email delivery is **not tested** in Phase 10 and remains a Phase 11 verification task.

## 5. Security Headers (`next.config.ts`)

Configured on `/(.*)` via `next.config.ts` `headers()` and verified over HTTP on `next start`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' (plus 'unsafe-eval' in dev only); style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` (plus `upgrade-insecure-requests` when HTTPS production is configured).
- `Strict-Transport-Security: max-age=31536000; includeSubDomains` (applied when `VERCEL === "1"` or HTTPS `NEXT_PUBLIC_SITE_URL` is configured).

**CSP Trade-off:** Because `cacheComponents: true` statically prerenders pages at build time, per-request dynamic nonces are incompatible with static generation; therefore `'unsafe-inline'` is retained for Next.js hydration scripts and GSAP inline styles. Evaluating Next.js experimental SRI script hashing remains an optional future hardening improvement.

## 6. Secrets, Development Routes, and Privacy

- **Secrets scan:** `.env.example` contains empty placeholders only; `.gitignore` ignores `.env*` (except `.env.example`). No live credentials exist in `src/`, `tests/`, reports, or screenshots.
- **Development route restriction:** All 10 tested `/dev/*` routes returned HTTP `404` on the production `next start` server.
- **Privacy Policy (`src/app/privacy-policy/page.tsx`):** Accurately describes collected fields, Resend, Upstash Redis HMAC counters, lack of inquiry database, lack of tracking cookies, and `sessionStorage` preloader flag; carries `robots: { index: false, follow: true }` pending owner legal identity, privacy email, and retention confirmation.
