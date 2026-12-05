# Phase 10 SEO Report

## 1. Centralized SEO Configuration (`src/config/seo.ts`)

- Implemented `getSeoConfig()` and `createPageMetadata()` reading only verified values from `src/data/profile.ts`, `src/config/contact.ts`, and `siteOrigin()` (`NEXT_PUBLIC_SITE_URL`).
- Development placeholders and unapproved origins cannot leak into canonical URLs: when `NEXT_PUBLIC_SITE_URL` is unset, `alternates.canonical` and `openGraph.url` are omitted (`undefined`).
- **Phase 11 blocker:** `NEXT_PUBLIC_SITE_URL` is not yet configured. During `next build` without `NEXT_PUBLIC_SITE_URL`, Next.js logs a `metadataBase` fallback notice (`http://localhost:3000`) when resolving file-based Open Graph/Twitter images; setting `NEXT_PUBLIC_SITE_URL` to the approved HTTPS production origin resolves this cleanly.

## 2. Page Metadata Verification

Verified across all public routes in `tests/e2e/phase10.spec.ts` and production `next start`:

| Route              | Title                                                   | Robots            | JSON-LD                                  | Open Graph & Twitter                           |
| ------------------ | ------------------------------------------------------- | ----------------- | ---------------------------------------- | ---------------------------------------------- |
| `/`                | `Royal Portfolio \| Independent Creative Web Developer` | `index, follow`   | `WebSite`, `Person`, `ItemList(Service)` | `og:image`, `twitter:card=summary_large_image` |
| `/about`           | `About \| Royal Portfolio`                              | `index, follow`   | `ProfilePage`, `BreadcrumbList`          | `og:image`, `twitter:card=summary_large_image` |
| `/services`        | `Services \| Royal Portfolio`                           | `index, follow`   | `ItemList(Service)`, `BreadcrumbList`    | `og:image`, `twitter:card=summary_large_image` |
| `/projects`        | `Selected Work \| Royal Portfolio`                      | `index, follow`   | `BreadcrumbList`                         | `og:image`, `twitter:card=summary_large_image` |
| `/projects/[slug]` | Dynamic from verified project                           | `index, follow`   | `CreativeWork`, `BreadcrumbList`         | Project cover or default OG                    |
| `/pricing`         | `Website Pricing \| Royal Portfolio`                    | `index, follow`   | `BreadcrumbList`                         | `og:image`, `twitter:card=summary_large_image` |
| `/contact`         | `Contact \| Royal Portfolio`                            | `index, follow`   | `BreadcrumbList`                         | `og:image`, `twitter:card=summary_large_image` |
| `/privacy-policy`  | `Privacy Policy \| Royal Portfolio`                     | `noindex, follow` | None                                     | `og:image`, `twitter:card=summary_large_image` |

## 3. Sitemap, Robots, Open Graph Assets, and Icons

- **`src/app/sitemap.ts`:** Excludes `/dev/*`, `/api/*`, `/privacy-policy` (`noindex`), and draft projects. Emits verified project URLs with `lastModified` only when a real `project.date` exists. Returns an empty `<urlset>` safely when `NEXT_PUBLIC_SITE_URL` is unset so no development domain is published. Verified HTTP `200` (`application/xml`).
- **`src/app/robots.ts`:** Allows `/` and disallows `["/api/", "/dev/"]` in production, appends `Sitemap:` only when `NEXT_PUBLIC_SITE_URL` is valid HTTPS, and disallows `/` on preview deployments (`VERCEL_ENV === "preview"` or `ALLOW_INDEXING === "false"`). Verified HTTP `200` (`text/plain`).
- **Open Graph & Icons:** Added `src/app/opengraph-image.tsx` (`1200x630` PNG), `src/app/twitter-image.tsx`, `src/app/icon.tsx` (`32x32` PNG `RP` monogram), `src/app/apple-icon.tsx` (`180x180` PNG `RP` monogram), and `src/app/manifest.ts` (`/manifest.webmanifest`). All verified HTTP `200`.

## 4. Structured Data (`src/lib/seo/structured-data.ts`, `src/components/seo/structured-data.tsx`)

- Safe serializer `serializeJsonLd()` escapes `<`, `>`, and `&` to `\u003c`, `\u003e`, and `\u0026`.
- Emits only verified properties (`Person`, `WebSite`, `ProfilePage`, `ItemList`/`Service`, `CreativeWork`, `BreadcrumbList`). Zero fabricated ratings, testimonials, addresses, awards, or provisional prices are emitted.

## 5. Internal Link Audit & Publication Limitations

- **Internal links:** `tests/e2e/phase10.spec.ts` crawled every `<a href>` across all 7 public routes; all internal routes returned HTTP `200`, all `#anchor` targets existed, and `0` `javascript:` or broken placeholder links were found.
- **Publication limitations:**
  - `src/data/projects.ts` has `0` published projects pending content verification (`project-content-verification.md`).
  - Developer name, verified email, social URLs, location, portrait, and approved production domain remain pending Phase 11 approval.
  - Search engine indexing in Google Search Console is unverified (not deployed).
