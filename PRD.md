# Product Requirements Document

## 1. Product overview

Royal Portfolio is a premium creative freelance web developer portfolio for a single independent developer. It will combine a cinematic editorial presentation with clear freelance services, verified project case studies, pricing guidance, and a secure project inquiry experience.

The visual identity is Royal Black and Champagne Gold: restrained luxury, strong typography, cinematic motion, and a single memorable interactive visual signature.

## 2. Business objectives

- Present the developer as a credible, professional independent creative.
- Demonstrate frontend and full-stack development capability through real projects.
- Explain freelance services and suitable client types clearly.
- Convert visitors into qualified inquiries.
- Make contact and project qualification straightforward.
- Establish a maintainable, accessible, and high-performance foundation.

## 3. Target audience

- Small and medium businesses
- Startups
- Entrepreneurs
- E-commerce businesses
- Agencies
- Independent professionals
- Potential freelance clients

## 4. User journeys

### 4.1 Potential client

1. Enter through the homepage or a project/service page.
2. Understand the developer's offering and availability.
3. Review relevant projects and case studies.
4. Compare service scope or pricing information.
5. Submit a project inquiry or contact the developer directly.

### 4.2 Returning visitor

1. Return to a known project or service section.
2. Review updated work or case-study detail.
3. Resume an inquiry or open direct contact channels.

### 4.3 Recruiter or collaborator

1. Review technical skills and process.
2. Inspect verified projects and source links.
3. Download a resume if verified and provided.
4. Initiate direct contact.

## 5. Functional requirements

- Implement the planned routes and global navigation.
- Present a complete homepage portfolio experience.
- Support case study routes using descriptive slugs.
- Provide an accessible contact form with client and server validation.
- Deliver inquiries through a server-side email integration.
- Expose custom 404, loading, and error states.
- Support social sharing metadata and technical SEO.
- Respect reduced-motion preferences.
- Hide unverified or unavailable content rather than fabricate it.

## 6. Non-functional requirements

- WCAG 2.2 AA target.
- Lighthouse Performance 90+, Accessibility 95+, Best Practices 95+, and SEO 95+ as targets.
- LCP 2.5 seconds or less, INP 200ms or less, and CLS 0.1 or less as optimization targets.
- Server Components by default and targeted client hydration.
- No unintended horizontal overflow at 320px through 1920px.
- WebGL progressive enhancement and static fallback.
- Secure server-side contact handling.
- No secrets or personal credentials in source control.

## 7. Website routes

| Route              | Purpose                                        |
| ------------------ | ---------------------------------------------- |
| `/`                | Complete homepage portfolio experience         |
| `/about`           | Developer introduction and verified background |
| `/services`        | Freelance services and inquiry paths           |
| `/projects`        | Filterable or selectable project index         |
| `/projects/[slug]` | Individual verified case study                 |
| `/pricing`         | Configurable service packages                  |
| `/contact`         | Detailed project inquiry                       |
| `/privacy-policy`  | Inquiry data and privacy information           |
| `/api/contact`     | Server-side contact submission endpoint        |
| Not found          | Custom 404 state                               |

## 8. Homepage sections

1. Cinematic preloader
2. Header and animated navigation
3. Hero
4. Introduction marquee
5. About
6. Services
7. Selected projects
8. Technical skills
9. Work process
10. Why choose me
11. Pricing
12. Testimonials, optional and hidden until genuine
13. FAQ
14. Contact
15. Footer

## 9. Content requirements

Every project must include a verified title, category, summary, status, role, technologies, and supported links. The UI must use labels such as **Personal Project**, **Demo**, or **In Development** where applicable.

Skill percentages must not be displayed. Skills are candidates until explicitly confirmed by the developer.

Provisional package prices must not be published until approved:

- Starter Website: starting INR 4,999
- Business Website: starting INR 9,999
- Custom Premium Website: starting INR 19,999+

Scope, revisions, exclusions, hosting, domains, third-party charges, timelines, and support terms must be explicit.

## 10. Freelance inquiry flow

The inquiry form requires full name, email, project type, estimated budget, and project description. Phone or WhatsApp, business name, and timeline are optional.

The submission flow must include:

- Accessible labels and inline validation
- Server-side Zod validation
- Honeypot spam protection
- Rate limiting
- Loading, success, and recoverable error states
- Privacy notice
- Safe, non-sensitive error responses
- Resend email delivery
- Direct email and WhatsApp options where real verified details exist

## 11. MVP scope

The MVP includes the homepage, supporting routes, project case studies, reusable sections, responsive navigation, contact delivery, SEO metadata, privacy policy, motion, progressive 3D enhancement, testing, and deployment readiness.

Database-backed content and a content management system are excluded unless introduced in a later approved phase.

## 12. Future scope

Possible future additions include CMS-backed content, analytics dashboards, blog publishing, localized content, internationalization, advanced project filtering, and a client portal. None is authorized for implementation in the current phase or without an explicit scope change.

## 13. Acceptance criteria

- The eight Phase 0 documents exist in the project root.
- Routes, sections, content constraints, accessibility, security, and performance targets are documented.
- No application implementation or dependencies are introduced in this phase.
- Personal data is represented by clear placeholders.
- The roadmap has independently verifiable acceptance criteria.
- The documentation is internally consistent.

## 14. Assumptions

- Phase 0 is documentation-only.
- Vercel is the likely deployment platform.
- Placeholder content will remain until verified by the developer.
- Static configuration is sufficient for initial content.
- The project is initially a single-region English portfolio.

## 15. Risks

- Unverified personal information could delay publication.
- Excessive animation could harm performance or accessibility.
- 3D rendering could dominate runtime and memory budgets.
- Generic copy could weaken the premium positioning.
- Missing real projects or testimonials may reduce conversion evidence.
- Incomplete package terms may create commercial ambiguity.

## 16. Open decisions

- `[PLACEHOLDER: Developer name]`
- `[PLACEHOLDER: Personal brand name]`
- `[PLACEHOLDER: Logo or monogram]`
- `[PLACEHOLDER: Profile photo]`
- `[PLACEHOLDER: Contact email]`
- `[PLACEHOLDER: WhatsApp number]`
- `[PLACEHOLDER: GitHub URL]`
- `[PLACEHOLDER: LinkedIn URL]`
- `[PLACEHOLDER: Resume URL]`
- `[PLACEHOLDER: Verified project data and screenshots]`
- `[PLACEHOLDER: Production domain]`
- `[PLACEHOLDER: Final approved pricing]`
- `[PLACEHOLDER: Availability status]`
- `[PLACEHOLDER: Genuine testimonials]`
