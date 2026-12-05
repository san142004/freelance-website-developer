# Phase 10 Accessibility Report

**Target:** WCAG 2.2 AA  
**Tested Environment:** Production build (`next start`) in headless Google Chrome (`1440x900` desktop and `375x812` mobile), Vitest + Testing Library unit tests, and Playwright E2E keyboard/ARIA tests.

## 1. Routes Audited

- `/` (Homepage)
- `/about`
- `/services`
- `/projects`
- `/pricing`
- `/contact`
- `/privacy-policy`
- `/unknown-page-404` (Custom 404 state)

## 2. Issues Identified and Resolved in Phase 10

1. **Primary CTA Color Contrast Failure (High — Fixed):**
   - **Finding:** Unlayered `a { color: inherit; }` in `src/app/globals.css` overrode Tailwind v4 `@layer utilities` (`text-background`, `text-accent-light`) on `<Link>` elements, causing the hero primary CTA (`Start a Project`) to render Ivory White (`#F5F1E8`) on Champagne Gold (`#C9A96E`) (`1.98:1` contrast).
   - **Fix:** Moved base element reset rules into `@layer base` in `src/app/globals.css`. Verified in rendered screenshots and automated computed-style check that the hero primary CTA now renders Royal Black (`rgb(8, 8, 8)`) on Champagne Gold (`rgb(201, 169, 110)`), achieving `8.95:1` contrast.
2. **Form Input Boundary Contrast (Medium — Fixed):**
   - **Finding:** `Input`, `Select`, and `Textarea` used `border-border-subtle` (`#303030`), yielding `~1.4–1.52:1` contrast against `#111111`/`#080808` (below WCAG 2.2 SC 1.4.11 3:1 non-text contrast).
   - **Fix:** Updated `Input`, `Select`, and `Textarea` to use `border-border-accent` (`#806638`, `3.49:1` on `#111111` and `3.70:1` on `#080808`) with `hover:border-border-interactive`.
3. **Accordion Heading Hierarchy (Medium — Fixed):**
   - **Finding:** `ServiceAccordion` placed `<h3>Potential deliverables</h3>` inside panels without a heading on the accordion triggers, while `ServiceCard` used `<h2>` under a section `<h2>`.
   - **Fix:** Wrapped `ServiceAccordion` triggers in `<h3>` and changed panel subheadings to `<h4>`. Changed `ServiceCard` titles to `<h3>` and subheadings to `<h4>`.
4. **ScrollIndicator Target Mismatch (Medium — Fixed):**
   - **Finding:** `ScrollIndicator` had `aria-label="Scroll to introduction marquee"` but scrolled to `#about`.
   - **Fix:** Updated `ScrollIndicator` to scroll to `#intro-marquee` (with `#about` fallback).
5. **Anchor Scroll Clearance & Focus Outline on Body (Low — Fixed):**
   - Added `scroll-padding-top: 96px` on `html` to clear the fixed `80px` header on anchor navigation, and `body#site-top:focus { outline: none; }` for back-to-top programmatic focus.

## 3. Verified Color Contrast Ratios

| Pair                              | Hex Values             | Measured Ratio | WCAG Target       |
| --------------------------------- | ---------------------- | -------------- | ----------------- |
| Ivory White on Royal Black        | `#F5F1E8` on `#080808` | `17.77:1`      | >= 4.5:1          |
| Ivory White on Charcoal Black     | `#F5F1E8` on `#191919` | `15.60:1`      | >= 4.5:1          |
| Muted Silver on Royal Black       | `#A3A3A3` on `#080808` | `7.94:1`       | >= 4.5:1          |
| Muted Silver on Surface           | `#A3A3A3` on `#111111` | `7.49:1`       | >= 4.5:1          |
| Muted Silver on Charcoal Black    | `#A3A3A3` on `#191919` | `6.97:1`       | >= 4.5:1          |
| Light Gold on Royal Black         | `#E8D5AE` on `#080808` | `13.89:1`      | >= 4.5:1          |
| Royal Black on Champagne Gold     | `#080808` on `#C9A96E` | `8.95:1`       | >= 4.5:1          |
| Error Text on Surface             | `#D98B84` on `#111111` | `7.17:1`       | >= 4.5:1          |
| Dark Gold Input Border on Surface | `#806638` on `#111111` | `3.49:1`       | >= 3:1 (non-text) |

## 4. Interactive, Keyboard, and Reduced-Motion Checks

- **Semantic landmarks & headings:** Verified `1` `<h1>`, `<main id="main-content">`, `<header>`, `<footer>`, and labeled `<nav>` landmarks across all 7 public routes.
- **Skip navigation:** Verified `Skip to main content` link is first keyboard `Tab` stop (`tests/e2e/home.spec.ts`).
- **Fullscreen menu dialog:** Verified `role="dialog"`, `aria-modal="true"`, focus trap (`Tab` / `Shift+Tab`), `Escape` to close, and focus restoration to the `Open menu` button.
- **Accordions (`ServiceAccordion` & `FaqAccordion`):** Verified `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`, `inert` on collapsed panels, and keyboard `Enter` / `Space` operation.
- **Forms & error states:** Verified persistent `<label htmlFor>`, `aria-invalid`, `aria-describedby`, `role="alert"` inline errors, `role="status"` / `role="alert"` submission summaries, and honeypot marked `aria-hidden="true" inert`.
- **Reduced motion (`prefers-reduced-motion: reduce`):** Verified preloader skipped, route transition curtain disabled, marquees paused (`is-paused` + dedicated Play/Pause buttons), WebGL replaced with static fallback (`aria-hidden="true"`), and project horizontal pinning disabled.
- **Images & buttons:** `0` images missing `alt` and `0` unnamed buttons across all 14 audited desktop/mobile page views.

## 5. Limitations & Remaining Manual Verification

- Automated `@axe-core/playwright` was not installed in this phase; checks were performed via DOM/ARIA/contrast/keyboard assertions and Playwright E2E scripts.
- Manual screen-reader testing (NVDA, JAWS, VoiceOver) and real touch-device testing (iOS Safari, Android TalkBack) were not executed in this environment and remain recommended before or during final acceptance. Full WCAG 2.2 AA conformance is not claimed from automated checks alone.
