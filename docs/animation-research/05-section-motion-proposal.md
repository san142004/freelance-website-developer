# Section-by-Section Motion Proposal

**Status:** Proposed only; no production changes in A0.  
**Scope:** Enhance the current Royal Black + Champagne Gold portfolio without redesigning unrelated content or replacing existing card designs.

| Surface             | Current foundation                                                                      | A1+ proposal                                                                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening / preloader | Scoped cinematic overlay; bounded fail-open; reduced-motion skip.                       | Refine the timing and staging only after testing the actual first paint. Keep it short, non-blocking, and subordinate to content readiness.                     |
| Hero                | Staggered copy/CTA entrance and visibility-gated shader with static fallback.           | Retain one signature gold-field movement. Coordinate headline and visual as a single intro composition; keep all copy/CTA available with motion disabled.       |
| Intro marquee       | Automatic CSS loop; pauses for visibility/reduced motion.                               | Keep seamless and automatic by default. A future global motion preference must stop it without adding local Play/Pause controls.                                |
| About               | Scoped text/image/card reveals and optional parallax.                                   | Use one image reveal and a concise text hierarchy; keep profile facts readable and avoid scroll-dependent text visibility.                                      |
| Experience          | Timeline trace and content reveal.                                                      | Draw or scrub a restrained trace in sync with section reading; static trace and complete text remain in reduced/mobile modes.                                   |
| Selected Projects   | Premium project cards, image reveals, desktop horizontal track, fallback vertical flow. | Preserve cards and track. Keep one primary scrub timeline on wide fine-pointer screens; ensure project links remain reachable by keyboard and mobile scrolling. |
| Skills              | Bento cards, pointer spotlight/tilt and decorative orbital network.                     | Keep existing premium cards and hover effects. Reduce simultaneous effects; static grid remains complete and readable.                                          |
| Services            | Accordion, desktop preview, inline mobile preview, animated borders/lines.              | Preserve interaction, images, and card structure. Refine stagger timing without delaying accordion operation or hiding service detail.                          |
| Education           | Architectural linework and semantic content.                                            | Allow a single background trace or soft reveal, with a static background and no content movement requirement.                                                   |
| Process             | Scroll-linked path and ordered process steps.                                           | Use the path to reinforce sequence, not to gate step content. Keep keyboard and narrow-screen progression in normal document order.                             |
| Pricing             | Existing cards/comparison and restrained background.                                    | Preserve all card dimensions and custom-pricing content. Limit to subtle entrance/hover accents; avoid repeated looping highlights.                             |
| FAQ                 | Functional accordion with keyboard and ARIA behavior.                                   | Keep state changes immediate and semantically clear. Only animate expansion/collapse when motion is allowed; never animate focus away.                          |
| Contact             | Form, validation, status feedback, and background treatment.                            | Preserve form behavior and announcements. Keep animated success feedback decorative and avoid pointer-only affordances.                                         |
| Footer              | Decorative reflection and rolling text.                                                 | Keep the footer readable and links direct. Stop decorative loops through reduced/off global preference.                                                         |
| Navigation          | Fullscreen dialog with focus management and animated entrance.                          | Use this existing menu for one discreet global motion preference; do not scatter controls among sections.                                                       |

## Motion hierarchy

1. One signature opening/hero effect.
2. Section-level reveals that reinforce reading order.
3. Interaction feedback for cards, menu, and form state.
4. Ambient background detail, constrained by visibility, capability, and the global preference.

Do not run all four layers at full intensity at once. Avoid scroll-jacking, required hover, delayed content availability, and animations that obscure the Royal palette or premium card surfaces.
