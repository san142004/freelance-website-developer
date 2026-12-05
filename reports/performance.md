# Phase 10 Performance Report

## 1. Test Methodology and Environment

- **Build under test:** Production build (`npm run build` + `next start`) running locally over HTTP (`http://127.0.0.1:3055` baseline, `http://127.0.0.1:3056` post-optimization).
- **Framework:** Next.js `16.5.0` (Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`.
- **Browser engine:** Local Google Chrome via Playwright (`headless: true`).
- **Viewports measured:** Desktop `1440x900` (`isMobile: false`) and Mobile `375x812` (`isMobile: true`, `hasTouch: true`).
- **Throttling / cache:** Unthrottled local loopback (`127.0.0.1`) with fresh browser contexts per route/viewport (cold cache).
- **Instrumentation:** Browser `PerformanceObserver` (`first-contentful-paint`, `largest-contentful-paint`, `layout-shift`, `longtask`) and `performance.getEntriesByType('resource')`, plus `.next/static` build output inspection.
- **Tooling limitation:** The `lighthouse` CLI is not installed in this environment (`npx lighthouse --version` failed); therefore Lighthouse category scores (Performance, Accessibility, Best Practices, SEO) and simulated 4x CPU / slow-4G INP traces remain **unverified** by Lighthouse. Real-user field Core Web Vitals (75th percentile CrUX) are unavailable pre-launch.

## 2. Before-and-After Performance Comparison

All values below are single-run cold-cache measurements on `next start` over `127.0.0.1` (unthrottled).

| Route & Viewport                       | Baseline FCP / LCP | Final FCP / LCP | Baseline CLS | Final CLS | Final TBT (longtask >50ms) | Baseline JS / Total | Final JS / Total    |
| -------------------------------------- | ------------------ | --------------- | ------------ | --------- | -------------------------- | ------------------- | ------------------- |
| `/` Desktop (`1440x900`)               | 696 ms / 696 ms    | 640 ms / 640 ms | 0            | 0         | 512 ms                     | 508.0 KB / 590.0 KB | 511.5 KB / 593.0 KB |
| `/about` Desktop (`1440x900`)          | 176 ms / 176 ms    | 164 ms / 164 ms | 0            | 0         | 16 ms                      | 275.8 KB / 368.0 KB | 279.4 KB / 370.0 KB |
| `/services` Desktop (`1440x900`)       | 272 ms / 272 ms    | 264 ms / 264 ms | 0            | 0         | 59 ms                      | 277.3 KB / 370.3 KB | 280.9 KB / 372.2 KB |
| `/projects` Desktop (`1440x900`)       | 220 ms / 220 ms    | 160 ms / 160 ms | 0            | 0         | 9 ms                       | 272.8 KB / 365.0 KB | 276.3 KB / 366.8 KB |
| `/pricing` Desktop (`1440x900`)        | 280 ms / 280 ms    | 272 ms / 272 ms | 0            | 0         | 9 ms                       | 267.3 KB / 359.5 KB | 270.8 KB / 361.4 KB |
| `/contact` Desktop (`1440x900`)        | 264 ms / 264 ms    | 220 ms / 220 ms | 0            | 0         | 33 ms                      | 266.2 KB / 359.0 KB | 269.7 KB / 360.6 KB |
| `/privacy-policy` Desktop (`1440x900`) | 232 ms / 232 ms    | 236 ms / 236 ms | 0            | 0         | 3 ms                       | 266.2 KB / 358.5 KB | 269.7 KB / 360.3 KB |
| `/` Mobile (`375x812`)                 | 252 ms / 252 ms    | 276 ms / 276 ms | 0            | 0         | 93 ms                      | 266.2 KB / 348.3 KB | 269.7 KB / 351.2 KB |
| `/about` Mobile (`375x812`)            | 160 ms / 160 ms    | 152 ms / 152 ms | 0            | 0         | 0 ms                       | 275.2 KB / 363.9 KB | 278.8 KB / 365.2 KB |
| `/services` Mobile (`375x812`)         | 184 ms / 184 ms    | 180 ms / 180 ms | 0            | 0         | 2 ms                       | 276.7 KB / 366.1 KB | 280.3 KB / 367.4 KB |
| `/projects` Mobile (`375x812`)         | 116 ms / 116 ms    | 124 ms / 124 ms | 0            | 0         | 2 ms                       | 293.5 KB / 398.8 KB | 297.1 KB / 402.8 KB |
| `/pricing` Mobile (`375x812`)          | 148 ms / 148 ms    | 160 ms / 160 ms | 0            | 0         | 4 ms                       | 266.7 KB / 355.4 KB | 270.2 KB / 356.6 KB |
| `/contact` Mobile (`375x812`)          | 200 ms / 200 ms    | 168 ms / 168 ms | 0            | 0         | 15 ms                      | 266.2 KB / 354.9 KB | 269.7 KB / 356.1 KB |
| `/privacy-policy` Mobile (`375x812`)   | 132 ms / 132 ms    | 144 ms / 144 ms | 0            | 0         | 20 ms                      | 265.6 KB / 354.3 KB | 269.1 KB / 355.5 KB |

- **Lighthouse Scores:** Unverified (Lighthouse CLI unavailable).
- **INP (Field / Lab):** Real-user INP is unverified pre-launch. Main-thread Total Blocking Time (`TBT`) during initial hydration is `0–59 ms` on all mobile routes and desktop subpages, `93 ms` on mobile `/`, and `512 ms` on desktop `/` during initial Three.js + shader compilation.

## 3. Bundle Optimization Results

- **Total `.next/static` output:** `2338.99 KB` baseline -> `2354.70 KB` final (+15.71 KB net after adding error boundaries, route loading segments, and SEO JSON-LD helper modules).
- **Unused dependency removed:** Uninstalled `@react-three/drei` (`^10.7.9`), removing 36 packages from `node_modules`.
- **Three.js isolation verified:** The largest dynamic client chunk (`901.57 KB` uncompressed, ~`241.8 KB` transferred compressed on desktop `/`) is loaded via `next/dynamic(..., { ssr: false })` only on desktop `/` when WebGL is supported and `reduced-motion` is not active. Mobile `/` (`269.7 KB` JS transferred) and all other routes (`269.1–297.1 KB` JS transferred) never fetch Three.js.
- **Named Three.js imports:** Replaced `import * as THREE from "three"` with named imports in `hero-scene.tsx`, `gold-sculpture.tsx`, `gold-particles.tsx`, and `liquid-gold.tsx`.
- **Server-only isolation:** `resend` and Upstash Redis configuration stay strictly behind `import "server-only"` (`src/config/contact-server.ts`, `src/lib/email/`, `src/lib/security/`).

## 4. Image and Font Optimization

- **Unused starter assets removed:** Deleted unreferenced `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, and `public/window.svg`.
- **Service concept SVGs:** Retained the 6 lightweight local concept SVGs under `public/services/` (`897–1181 bytes` each, `6,285 bytes` total). Updated `ServicePreview` to use Next.js 16 `loading="eager"` when prioritized on `/services` mobile accordion row 1 instead of deprecated `priority`.
- **Published project media:** `0` bytes (project catalog is empty pending Phase 6 content verification).
- **Fonts:** `Cormorant_Garamond` (weights 500, 600, 700) and `Manrope` (weights 400, 500, 600, 700) are self-hosted via `next/font/google`, transferring `2` font files (`62.8 KB` compressed) with zero external runtime font CDN requests.

## 5. GSAP, Lenis, and WebGL Optimization

- **Preloader (`src/components/animations/preloader.tsx`):** Fixed missing `sessionStorage.getItem("royal-preloader-seen")` check so internal page reloads/navigations within a session skip re-playing the preloader curtain.
- **Pointer-move optimizations:** Updated `CardTilt` (`src/components/animations/card-tilt.tsx`) and `ServiceAccordion.movePreview` (`src/components/services/service-accordion.tsx`) to cache `getBoundingClientRect()` on `pointerenter` instead of querying layout on every `pointermove`. Updated `MouseSpotlight` and `CardTilt` to use `gsap.quickTo` with explicit tween cleanup on unmount.
- **Three.js / WebGL (`src/components/three/`):**
  - Eliminated ~1,300 temporary `Vector3` allocations inside `GoldSculpture` `useMemo` by reusing scratch vectors.
  - Added explicit `BufferGeometry.dispose()` cleanup in `GoldParticles` alongside `GoldSculpture`.
  - Memoized `LiquidGold` `uniforms` object (`useMemo`) and reduced plane grid segments from `80x50` to `64x40`.
  - Retained adaptive quality tiers (`high` / `medium` / `low` / `static`), `dpr` cap (`1.5`), and offscreen/hidden-tab `frameloop="never"` pausing via `useAnimationVisibility`.

## 6. Remaining Limitations

- Desktop `/` initial hydration + WebGL shader compilation exhibits `512 ms` TBT on cold load; mobile `/` avoids WebGL (`93 ms` TBT).
- `@react-three/fiber` (`9.8.2`) internally instantiates `THREE.Clock`, causing a `THREE.Clock` deprecation warning in `three@0.187.0` development logs (no errors in production).
- Dynamic case study routes (`/projects/[slug]`) could not be benchmarked with real screenshots because zero projects are published yet.
- Run a formal Lighthouse CLI / PageSpeed Insights audit on the deployed HTTPS domain in Phase 11.
