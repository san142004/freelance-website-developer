# Motion Design System Proposal

**Status:** Research proposal; existing implementation tokens remain authoritative until a later phase changes them.

## Current code tokens

`src/lib/animations/motion-tokens.ts` currently defines:

| Token        | Current value |
| ------------ | ------------: |
| `fast`       |        0.18 s |
| `micro`      |        0.25 s |
| `standard`   |        0.40 s |
| `menu`       |        0.70 s |
| `reveal`     |        0.80 s |
| `cinematic`  |        1.20 s |
| text stagger |        0.06 s |

Easing tokens currently use `power2.out`, `power3.out`, `power4.out`, `power3.inOut`, and `expo.out` by role. Older prose elsewhere describes slightly different ranges; resolve that documentation drift in a later authorized phase rather than silently changing the code values in A0.

## Proposed principles

- **Purpose:** every effect communicates entrance, hierarchy, state, depth, or feedback.
- **Continuity:** use transforms/opacity for short interface motion; reserve layout/clip-path/large movement for deliberate sequences.
- **Consistency:** components consume shared duration/ease/stagger tokens; do not introduce per-section timing scales without a demonstrated need.
- **No hidden essentials:** render complete copy and actions without GSAP, WebGL, or successful animation initialization.
- **Respect preference:** system reduced motion and a future user-selected global setting must disable or replace nonessential motion.
- **Single responsibility:** one lifecycle owner per target and one scroll smoothing authority.
- **Royal visual treatment:** motion should complement black, champagne, and restrained metallic contrast; do not copy reference-site palettes.

## Global user preference proposal

Add a single **Motion** setting inside the existing fullscreen navigation menu, not a Pause/Play control in each section. Candidate options are **Standard**, **Reduced**, and **Off**. Persist the choice only after implementation review; the preference should be available on every public route and should not rely on a hover-only menu.

Precedence:

1. `prefers-reduced-motion: reduce` always prevents the user setting from increasing motion beyond the system request.
2. An explicit user `Reduced` or `Off` choice may reduce motion further than the system default.
3. `Standard` restores eligible motion only when the system has no reduced-motion request.
4. `Off` stops decorative continuous loops and the hero render loop, while keeping functional state changes, scroll behavior, keyboard focus, and content intact.

This setting is a proposed accessibility mechanism for automatic movement. Confirm its behavior against WCAG 2.2 SC 2.2.2 in implementation tests; do not mark conformance based on the design proposal alone.

## State and accessibility contract

- Announce the setting through a labeled native control with a visible current value.
- Do not move focus or close the menu unexpectedly when the value changes.
- Store one shared state, not independent per-component booleans.
- Apply changes to CSS loops, GSAP timelines, and WebGL as appropriate; test each owner.
- The preference must work with keyboard, screen reader, system changes during a session, and storage unavailable.
- Reduced/off modes should avoid large scaling/panning and use static or opacity-only alternatives.
- No section-level Pause/Play buttons, empty control slots, floating icons, or reserved spacing.
