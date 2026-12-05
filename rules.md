# Engineering Rules

## 1. Agent operating requirements

All future agents must:

- Read PRD.md, design.md, architecture.md, animations.md, tasks.md, memory.md, and AGENTS.md before implementation.
- Inspect the workspace before changing files.
- Preserve existing source and user changes.
- Implement only the active requested phase.
- Avoid unauthorized scope expansion.
- Stop after completing that phase.

## 2. TypeScript

- Enable TypeScript strict mode.
- Avoid `any`; use unknown, unions, or narrow types where appropriate.
- Use explicit interfaces or type aliases for domain content.
- Use Zod at runtime boundaries.
- Keep browser, server, and shared types aligned.
- Do not use untyped object maps for route or project configuration.

## 3. Naming conventions

- React components: PascalCase
- Component files: PascalCase or the existing framework convention
- Hooks: `useCamelCase`
- Utilities: camelCase
- Types: PascalCase
- Route directories: Next.js lowercase conventions
- Environment variables: uppercase snake case
- CSS custom properties: kebab case

## 4. Component standards

- Server Components by default.
- Use a Client Component only for interaction or browser APIs.
- Keep components small and responsible for one behavior.
- Reuse layout and UI primitives.
- Preserve semantic HTML and heading hierarchy.
- Add meaningful labels and alternative text.
- Do not add `useEffect` for server-resolvable content.

## 5. Styling

- Use Tailwind for utilities and CSS custom properties for semantic design tokens.
- No repeated hardcoded hex colors in components.
- Use the approved black, ivory, and champagne gold palette.
- Keep mobile and desktop styles within responsive breakpoints.
- Avoid excessive glassmorphism and unbounded decoration.
- Use intrinsic dimensions to prevent layout shifts.

## 6. Design tokens

The implementation must use semantic tokens instead of raw values:

- Surface colors
- Text colors
- Border colors
- Focus rings
- Spacing scales
- Motion durations
- Container widths

Raw palette values may exist only in the central design-token definition.

## 7. Animation rules

- GSAP is the primary timeline engine.
- Lenis is initialized once and coordinated with ScrollTrigger.
- Use `@gsap/react` lifecycle-safe patterns.
- Clean up timelines, triggers, listeners, observers, and WebGL resources.
- Do not permanently hide essential content.
- Respect reduced-motion preferences.
- Disable custom cursor and tilt on touch devices.
- Lazy-load 3D scenes.
- No fake loading delay.

## 8. Accessibility

- Target WCAG 2.2 AA.
- Add skip navigation.
- Maintain logical heading hierarchy.
- Provide visible focus styles.
- Use semantic buttons and links.
- Associate form labels and errors.
- Trap and restore focus in dialogs.
- Exclude decorative WebGL scenes from the accessibility tree.
- Provide accessible names for icons.
- Never communicate state with motion alone.

## 9. Security

- Validate every contact payload on the server.
- Use placeholders only for environment variables.
- Never place secrets in browser code or Git.
- Limit request size.
- Rate limit contact submissions.
- Protect against spam and email header injection.
- Return safe, non-sensitive errors.
- Do not log contact form secrets or sensitive personal data.
- Add appropriate security headers in the implementation phase.

## 10. Content and copy rules

- Do not invent experience, clients, qualifications, reviews, metrics, screenshots, live URLs, or availability.
- Use clear placeholders for unverified data.
- Use Personal Project, Demo, or In Development labels where truthful.
- Do not publish unapproved pricing.
- Hide testimonials until genuine permission-backed testimonials exist.

## 11. Dependency management

- Do not invent or pin package versions in Phase 0.
- Prefer stable mutually compatible versions.
- Verify licenses and maintenance status during setup.
- Remove unused dependencies.
- Avoid duplicate libraries serving the same responsibility.
- Do not install dependencies during Phase 0.
- Swiper.js is optional and may be omitted without requirement evidence.

## 12. Testing rules

- Add the smallest tests that prove the requested behavior.
- Run relevant unit, integration, and E2E checks after implementation.
- Never claim tests passed unless executed and reported.
- Automated checks do not replace keyboard and responsive manual review.
- Performance targets are targets until measured.

## 13. Git workflow

- Preserve unrelated worktree changes.
- Use focused, reviewable commits if commits are requested.
- Do not overwrite existing documentation before merging.
- Do not commit environment secrets or credentials.
- Update tasks.md and memory.md after implementation work.

## 14. Documentation update rules

- Update tasks.md for task status and deliverables.
- Update memory.md with decisions, limitations, and next work.
- Keep PRD and design documentation aligned with approved implementation decisions.
- Document open questions separately from confirmed decisions.

## 15. Definition of done

A phase is complete only when:

- Its scoped implementation tasks are complete.
- Existing behavior is preserved.
- Relevant verification checks pass or blockers are reported.
- Accessibility, security, responsive behavior, and performance are considered.
- Documentation and task status are updated.
- Changed files and remaining work are reported.
- The agent stops without starting an unrequested phase.

## 16. Phase 10 production baselines

- Keep global element resets (`a { color: inherit; }`, etc.) inside `@layer base` in `src/app/globals.css` so Tailwind v4 utility classes are never overridden on `<Link>` buttons.
- Keep `src/config/seo.ts` and `src/app/sitemap.ts` free of fallback development domains; require an approved HTTPS `NEXT_PUBLIC_SITE_URL` before publishing canonical URLs or sitemap entries.
- Maintain HTTP security headers in `next.config.ts` (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and HTTPS `HSTS`).
- Maintain dynamic route `loading.tsx` scoping rather than adding a root `loading.tsx` that conflicts with synchronous `notFound()` under `cacheComponents: true`.
