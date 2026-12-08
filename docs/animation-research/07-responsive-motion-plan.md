# Responsive Motion Plan

**Status:** Proposal for A1–A11; the existing responsive implementation remains unchanged.

## Existing motion gates

- Full GSAP motion quality: at least 1024px, hover support, fine pointer, and no system reduced-motion request.
- Balanced quality: at least 768px; lower-intensity effects.
- Minimal quality: smaller/coarse surfaces; static or short essential transitions.
- Reduced quality: system `prefers-reduced-motion: reduce`.
- The horizontal project track additionally requires a viewport at least 700px high, fine hover pointer, and reduced motion disabled.
- Hero render quality separately selects high/medium/low/static; do not conflate this with motion quality.

## Proposed behavior by capability

| Context                                    | Motion policy                                                                                                                                                   |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wide desktop + fine pointer + no reduction | Full approved hero, section reveals, card hover, and the existing pinned project sequence; keep ambient background loops visibility-gated.                      |
| Tablet / hybrid pointer                    | Reduce pointer-following and depth; do not assume hover from width alone. Use the existing balanced tier and natural project flow if track geometry is cramped. |
| Narrow/coarse pointer                      | Natural vertical layout, no cursor/magnetic/tilt, minimal background detail, no pinning, no clipped text, and touch-friendly targets.                           |
| System reduced motion                      | Static hero fallback, paused marquee/orbital loops, no route curtain or large movement, and immediate functional state changes.                                 |
| Future global Reduced/Off setting          | Apply consistently to every public route and loop owner without introducing per-section controls.                                                               |

## Reflow and verification

Preserve the existing viewport sweep in `reports/testing.md` (320px through 1920px) and specific 375px mobile/1440px desktop review. In A1–A11, verify at minimum 320, 375, 768, 1024, 1440, and 1920px plus a short desktop height and coarse-pointer emulation.

At each size, verify:

- Headline, CTA, menu, card, and section text do not overflow or overlap.
- Horizontal projects return to natural document flow when desktop conditions do not match.
- ScrollTrigger refreshes after fonts/media/layout changes and does not leave pin spacing on resize.
- Focused links in a horizontal track remain visible and keyboard-usable.
- Reduced motion does not leave partially clipped content or transparent text.
- Backgrounds and content retain contrast against moving gold fields.
- Touch interactions do not require pointer hover or cursor effects.
