# Design System

## 1. Design philosophy

Royal Portfolio should feel like a premium independent creative developer studio. The direction combines:

- Royal Luxury
- Premium Minimalism
- Cinematic pacing
- Modern editorial composition
- Strong typographic contrast
- Restrained champagne-gold details

The design should remain original. The reference [Davies portfolio](https://wpriverthemes.com/HTML/davies/index.html) may inform overall editorial rhythm, oversized typography, selected-work presentation, and process storytelling. It must not determine the brand identity or provide copied source code, assets, or exact composition.

## 2. Approved color palette

| Role                 | Token                          | Hex       |
| -------------------- | ------------------------------ | --------- |
| Dominant background  | `--color-background`           | `#080808` |
| Secondary background | `--color-background-secondary` | `#191919` |
| Primary accent       | `--color-accent`               | `#C9A96E` |
| Light gold           | `--color-accent-light`         | `#E8D5AE` |
| Primary text         | `--color-text-primary`         | `#F5F1E8` |
| Secondary text       | `--color-text-secondary`       | `#A3A3A3` |
| Decorative dark gold | `--color-accent-dark`          | `#806638` |

Metallic gradient:
`#806638 -> #C9A96E -> #F5E6C8 -> #C9A96E -> #806638`

Gold is for accents, borders, highlights, and controlled motion. It must not reduce text contrast or become a dominant surface color.

## 3. Semantic design tokens

- `--surface-page`
- `--surface-raised`
- `--surface-subtle`
- `--text-primary`
- `--text-secondary`
- `--text-accent`
- `--border-subtle`
- `--border-accent`
- `--focus-ring`
- `--motion-fast`
- `--motion-standard`
- `--motion-reveal`
- `--motion-cinematic`

CSS custom properties will own semantic values. Components must not repeat raw hex values.

## 4. Typography

The preferred display direction is Cormorant Garamond, with Space Grotesk or Manrope as a modern interface companion. The implementation should prefer a maximum of two primary font families:

- **Cormorant Garamond** for expressive editorial display headlines
- **Manrope** for body copy, navigation, labels, and UI

Space Grotesk may replace Manrope if a more geometric corporate tone is desired, but the pair is not to be changed casually. Playfair Display is optional and should not be loaded as a fourth regular dependency.

Planned hierarchy:

- Display: fluid `clamp(4rem, 9vw, 9rem)`
- H1: fluid `clamp(3.25rem, 7vw, 7rem)`
- H2: fluid `clamp(2.5rem, 5vw, 5rem)`
- H3: `clamp(1.5rem, 2.5vw, 2.25rem)`
- H4: 1.25–1.5rem
- Body: 1rem–1.125rem
- Small: 0.875rem
- Micro label: 0.75rem

Use balanced line lengths, approximately 1.05 for display and 1.6–1.75 for body copy. Reserve letter spacing for labels and uppercase navigation rather than applying it globally.

Fonts must use `next/font` during implementation, with local fallback stacks and `font-display: swap` behavior.

## 5. Spacing system

Use a 4px base and 8px progression:

- 4, 8, 12, 16, 24, 32, 48, 64, 96, 128

Sections use 96–128px spacing on desktop and 64–80px on mobile. Avoid every section receiving the same height or rhythm; editorial pacing should vary intentionally.

## 6. Grid and container

- Outer container: `min(100% - 32px, 1440px)` on mobile
- Desktop: `min(100% - 96px, 1440px)`
- Optional full-bleed project media
- 12-column desktop grid
- 6-column tablet grid
- 4-column mobile grid
- 24px desktop gutter and 16px mobile gutter

## 7. Responsive breakpoints

- 320px minimum mobile
- 375px mobile
- 768px tablet
- 1024px laptop
- 1440px desktop
- 1920px large desktop

Navigation, media, cards, and inquiry forms must reflow without horizontal overflow.

## 8. Buttons

### Primary

- Champagne-gold fill or metallic border treatment
- Dark text for contrast
- Minimum 44px touch target
- Clear hover, focus, active, and loading states

### Secondary

- Transparent with ivory text and subtle border
- Gold underline or border shift on hover

### Text

- Inline CTA with arrow or external-link affordance
- Visible focus ring and accessible label

Magnetic behavior is progressive enhancement only and must not displace text or reduce hit areas.

## 9. Navigation

- Minimal monogram or personal brand mark
- Home, About, Services, Projects, Pricing, Contact
- Availability indicator
- Start a Project CTA
- Fullscreen animated overlay on mobile and when intentionally activated
- Escape-to-close, focus trapping, focus restoration, and scroll locking
- Scroll-aware surface styling

Desktop navigation remains compact and calm. The mobile menu should not obscure essential state or trap keyboard users.

## 10. Card design

Cards use subtle borders, black or nearly-black surfaces, generous padding, and sparse gold accents. They must not imitate dashboards or uncontrolled glassmorphism.

Hover effects are limited to image or border reveal, controlled depth, and light icon transitions. Touch devices receive simplified interactions.

## 11. Form design

- One logical label per field
- Persistent labels rather than placeholders-only
- 16px minimum input font size on mobile
- Clear required/optional labels
- Inline errors associated by `aria-describedby`
- Visible error summaries where useful
- Privacy notice adjacent to submit
- Loading, success, and error states

## 12. Iconography

Use Lucide React for interface icons. Decorative icons should be hidden from assistive technology. Icons must have consistent stroke weight and use gold only when it does not reduce recognizability.

## 13. Image direction

- Original, high-quality project screenshots
- Desktop and mobile mockups
- Dark, refined crops
- Meaningful alternative text
- Lazy loading for below-the-fold media
- Reserved dimensions or intrinsic aspect ratios
- No invented products, brands, metrics, or client scenes

Profile images and project assets remain placeholders until supplied and approved.

## 14. 3D visual direction

Create one signature abstract gold sculpture for the hero. It should communicate depth and craftsmanship rather than serve as a literal metal object or heavy particle system.

Additional effects must be subtle:

- Slow metallic reflection
- Mouse-reactive lighting
- Sparse gold particles
- A reduced mobile treatment
- Static fallback for unsupported WebGL

The 3D scene is decorative and must not obstruct text or controls.

## 15. Section-wise layout specifications

- **Preloader:** centered monogram, restrained gold reveal, no artificial delay.
- **Hero:** two-column desktop composition, copy-first hierarchy, decorative scene on a separate visual plane.
- **Marquee:** automatic continuous text strip; pauses offscreen and becomes static for reduced motion.
- **About:** portrait, concise introduction, background, philosophy, availability, and real resume action.
- **Services:** premium six-card grid or controlled editorial list.
- **Projects:** large cinematic cards, horizontal desktop treatment where suitable, natural vertical mobile layout.
- **Skills:** grouped technology grid or restrained marquee.
- **Process:** six-step gold timeline.
- **Pricing:** three configurable cards with no visual unsupported endorsement.
- **FAQ:** accessible single or multi-open accordion.
- **Contact:** large heading, concise form, direct contact actions.
- **Footer:** brand, navigation, services, verified social links, privacy, copyright, and back-to-top.

## 16. Accessibility

- Logical heading hierarchy
- Skip navigation link
- Visible focus ring
- 44px minimum control targets
- Sufficient text contrast
- Meaningful alternative text
- Screen-reader-safe 3D and decorative media
- Keyboard-operable navigation and dialogs
- Reduced-motion alternatives
- System reduced-motion support for continuous motion

## 17. Phase 3 hero composition

- The homepage hero uses left-aligned editorial copy and a right-side visual plane.
- The primary headline combines ivory text with a champagne-gold italic accent.
- The visual canvas remains decorative and cannot cover text or CTA hit areas.
- The introduction marquee provides a thin gold-bordered editorial transition beneath the hero.
- Mobile layouts stack the copy above a lightweight visual and preserve touch-friendly CTAs.

## 18. Phase 4 About and Skills composition

- About uses an asymmetric two-column desktop layout with the portrait on the left and introduction on the right.
- The profile fallback is an original monogram and framed neutral placeholder, not a fabricated person.
- Developer values use a restrained editorial grid and no invented metrics.
- Skills use asymmetric responsive bento cards with thin gold borders and clearly labeled candidate technologies.
- Mobile layouts stack the portrait, introduction, values and technology cards naturally.

## 20. Phase 5 Services composition

- The homepage Services section sits between About and Skills and uses an editorial split introduction with a numbered expandable service list.
- Service rows use an accessible single-open accordion, charcoal surfaces, thin gold separators, service-specific icons, and a pointer-following concept preview on fine-pointer devices.
- Expanded details include a clear description, selected potential deliverables, technologies, scope notes, and a route to the matching service anchor.
- The dedicated Services page presents a compact overview and six detailed editorial cards with original abstract SVG concept illustrations.
- Mobile layouts stack all content, keep descriptions and deliverables available through touch controls, and show the image inline.
- Contact actions remain visibly unavailable until the Contact phase; the current links navigate to service details.

## 19. Visual do's and don'ts

**Do**

- Use generous whitespace
- Use black as the dominant surface
- Use gold as a disciplined accent
- Prefer editorial asymmetry
- Provide strong text hierarchy
- Preserve content without JavaScript

**Do not**

- Use excessive glow or neon
- Use large gold text surfaces
- Use generic dashboard styling
- Depend on glassmorphism
- Overuse parallax or 3D
- Copy the reference website
- Invent reviews or project data

## Phase 6 selected work

Selected Projects follows the introductory marquee. The remaining homepage sections preserve their existing order. The showcase pairs an editorial serif title with a wide project frame, an oversized index and a restrained gold progress rule. The listing uses an asymmetric two-column layout at tablet widths and a single column on small screens. Case studies use a full-width opening visual, split editorial chapters and a stacked or two-column gallery. Dark contour lines use the existing gold palette. Development screenshot slots identify missing visual evidence.

## Phase 7 engagement sections

The homepage appends Process, Pricing and FAQ after its existing sections. The process uses a vertical gold rail with numbered editorial steps. Pricing uses charcoal packages with a single emphasized business scope and a separate, labeled comparison table. The FAQ sits beside an editorial introduction at desktop widths and below it on smaller screens. Each section uses a distinct low-intensity decorative treatment.

## Phase 8 contact and footer

The contact layout places the editorial headline and approved contact methods beside a charcoal form at desktop widths. Fields stack at small widths and use the existing label, error and focus treatments. The footer uses an oversized serif invitation, a gold separator, grouped navigation, verified contact links when supplied and a back-to-top action. Royal Portfolio is provisional branding.

## Phase 9 visual continuity

The route curtain uses Royal Black, a thin metallic leading edge, and the provisional RP monogram. Restrained gold dividers connect the Work Process and Contact sections. A gold mask introduces case study media. The hero keeps its original ribbon geometry, with a softer highlight and calmer shader movement. The supplied reference was available through the web text view; a browser challenge prevented reliable inspection of its interactive behavior in Chrome.

## Phase 10 accessibility and contrast refinements

Global base resets (`a { color: inherit; }`, etc.) are scoped inside `@layer base` in `src/app/globals.css` so Tailwind v4 utility classes (`text-background`, `text-accent-light`) retain expected specificity on `<Link>` CTAs, preserving `8.95:1` contrast (`#080808` on `#C9A96E`) on primary gold actions. Form inputs (`Input`, `Select`, `Textarea`) use `border-border-accent` (`#806638`, `3.49:1` on `#111111`) for WCAG 2.2 non-text boundary contrast, and `html` defines `scroll-padding-top: 96px` so anchor links clear the fixed header. Service accordion triggers and cards preserve logical `h2` -> `h3` -> `h4` heading nesting.

## Full-width motion refinement

The homepage hero is a continuous Royal Black canvas with a Champagne Gold wave field concentrated at the right and lower edge. The approved headline uses three editorial lines on larger screens and wraps naturally on narrow screens. A height-aware font scale keeps calls to action in reach on compact laptops. The fixed header and hero share a responsive height token that includes the safe-area inset.

## Editorial cards and technology bento

Selected work uses a fluid two-line heading, content-sized project media, and a compact monogram for missing screenshots. On wide screens, fallback media and project details sit side by side. The skills grid uses three asymmetric pairs on desktop, two columns on tablet, and a single column on small screens. Each category has one heading and a distinct pattern. Technology badges use semantic Lucide symbols and a text fallback.

The Selected Projects anchor keeps both lines below the header at 1366 by 480 and 1366 by 596. The published case studies currently render labeled placeholders where screenshot assets are absent. Chromium review captures are in the local temporary directory under portfolio-v2.

## Phase A1 & A2 branding and anchor spacing

- Anchor navigation uses a single `html { scroll-padding-top: calc(var(--header-height) + 1rem); }` offset without double `scroll-margin-top` stacking across sections or cards.
- The Phase A2 opening features an original vector `SP` monogram (`src/components/branding/sp-monogram.tsx` and `public/branding/sp-monogram.svg`) with Royal Black (`#080808`) surfaces, Champagne Gold (`#806638 -> #C9A96E -> #F5E6C8 -> #C9A96E -> #806638`) gradient strokes, a soft metallic light sweep, `SANCHIT PAWAR` / `INDEPENDENT WEB DEVELOPER` editorial typography, decorative orbital rings on tablet/desktop (`hidden sm:block` on narrow screens), and a `1px` champagne-gold decorative rule.
