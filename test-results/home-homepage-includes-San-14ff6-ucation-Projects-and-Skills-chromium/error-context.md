# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> homepage includes Sanchit Pawar Experience, Education, Projects, and Skills
- Location: tests\e2e\home.spec.ts:135:1

# Error details

```
Error: expect(locator).toBeAttached() failed

Locator: getByText('Frontend Developer Intern — BrightWave Software')
Expected: attached
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeAttached" getByText('Frontend Developer Intern — BrightWave Software') with timeout 5000ms
  - waiting for getByText('Frontend Developer Intern — BrightWave Software')

```

```yaml
- link "Skip to main content":
  - /url: "#main-content"
- banner:
  - link "Sanchit Pawar home":
    - /url: /
  - navigation "Primary section navigation":
    - link "About":
      - /url: /#about
    - link "Experience":
      - /url: /#experience
    - link "Projects":
      - /url: /#projects
    - link "Skills":
      - /url: /#skills
    - link "Services":
      - /url: /#services
    - link "Education":
      - /url: /#education
  - link "Start a Project":
    - /url: /contact
  - button "Open menu"
- main:
  - region "Crafting Digital Experiences That Make an Impact.":
    - paragraph: Sanchit Pawar — Frontend Developer | React.js Developer
    - heading "Crafting Digital Experiences That Make an Impact." [level=1]:
      - text: Crafting Digital Experiences
      - emphasis: That Make an Impact.
    - paragraph: I build responsive, user-focused web experiences with React.js, Next.js, and modern frontend technologies. I enjoy turning complex ideas into clean, interactive, and intuitive interfaces.
    - link "Start a Project":
      - /url: /contact
    - link "Explore My Work":
      - /url: /#projects
    - button "Scroll to introduction marquee": Scroll to explore
  - region "Areas of expertise":
    - button "Pause marquee"
  - paragraph: 01 — About me
  - heading "Beyond the Code. Building Digital Experiences." [level=2]
  - img "Initials avatar for Sanchit Pawar": SP
  - paragraph: Sanchit Pawar · Frontend Developer | React.js Developer
  - paragraph: I build responsive, user-focused web experiences with React.js, Next.js, and modern frontend technologies. I enjoy turning complex ideas into clean, interactive, and intuitive interfaces.
  - text: Thane, Maharashtra, India
  - link "GitHub (opens in a new tab)":
    - /url: https://github.com/san142004
  - heading "Background & focus" [level=3]
  - paragraph: I'm a developer focused on building modern, responsive, and user-centric web applications. I have hands-on experience working with React.js, Next.js, TypeScript, and modern CSS frameworks. During my internship at BrightWave Software, I worked on production dashboards, CRM workflows, API-integrated interfaces, and client-facing web experiences. I also enjoy exploring interactive web experiences using Three.js and modern animation techniques.
  - heading "Areas of focus" [level=3]
  - list:
    - listitem: React.js and Next.js applications
    - listitem: Responsive frontend architecture
    - listitem: CRM and dashboard interfaces
    - listitem: REST API integration
    - listitem: Interactive Three.js experiences
    - listitem: Accessible UI engineering
  - link "Learn more":
    - /url: /about
  - list:
    - listitem:
      - text: "01"
      - heading "Clean and Maintainable Code" [level=3]
      - paragraph: Structure components and state for clarity, reuse, and long-term maintenance.
    - listitem:
      - text: "02"
      - heading "Responsive Design" [level=3]
      - paragraph: Build layouts that remain readable and usable across mobile, tablet, and desktop viewports.
    - listitem:
      - text: "03"
      - heading "Interactive User Interfaces" [level=3]
      - paragraph: Combine strong typography, accessible controls, and measured motion with clear intent.
    - listitem:
      - text: "04"
      - heading "API-Integrated Workflows" [level=3]
      - paragraph: Connect frontend screens cleanly to REST APIs, tables, and form validations.
    - listitem:
      - text: "05"
      - heading "Attention to Detail" [level=3]
      - paragraph: Review accessibility, contrast, edge cases, and interactive states carefully.
    - listitem:
      - text: "06"
      - heading "Continuous Learning" [level=3]
      - paragraph: Deepening skills across Three.js, GSAP motion, and core Python backend fundamentals.
  - paragraph: Experience
  - heading "Production Work Experience." [level=2]
  - paragraph: Hands-on frontend engineering across dashboards, CRM workflows, API integrations, and client-facing interfaces.
  - list:
    - listitem:
      - heading "Frontend Developer Intern" [level=3]
      - paragraph: BrightWave Software
      - paragraph: July 2026 – September 2026
      - list:
        - listitem: Developed modular and accessible UI components for dashboards, administrative workflows, and client-facing pages.
        - listitem: Integrated frontend screens with REST APIs, asynchronous state, structured data tables, and interactive form validations.
        - listitem: Worked on Real Estate CRM workflows covering lead tracking, site visit schedules, booking pipelines, KYC verification, agreements, and inventory management.
        - listitem: Built Dcodetech website features including reusable navigation, course filters, FAQ accordions, testimonial sliders, and dynamic course-detail views.
        - listitem: Used Git and GitHub for collaborative development, pull requests, and code reviews.
      - list "BrightWave Software technologies":
        - listitem: React.js
        - listitem: Next.js
        - listitem: TypeScript
        - listitem: Tailwind CSS
        - listitem: REST APIs
        - listitem: Git
  - region "Ideas Into Experiences":
    - paragraph: Selected works
    - heading "Ideas Into Experiences" [level=2]:
      - text: Ideas Into
      - emphasis: Experiences
    - paragraph: A selection of digital experiences built with creativity, precision and purpose.
    - list:
      - listitem:
        - article:
          - link "View case study for Royal Regency Suites — Dubai Marina":
            - /url: /projects/royal-regency-suites
            - text: SP Luxury Hospitality Website
            - paragraph: Royal Regency Suites — Dubai Marina
            - text: Interactive case study & architecture overview
          - paragraph: Luxury Hospitality Website
          - heading "Royal Regency Suites — Dubai Marina" [level=3]
          - paragraph: A luxury hospitality web platform featuring interactive room catalogs, amenities, dining guides, and inquiry flows.
          - paragraph: Personal Project · Complete
          - list:
            - listitem: Three.js
            - listitem: JavaScript
            - listitem: HTML5
            - listitem: CSS3
            - listitem: Bootstrap
          - link "View Case Study":
            - /url: /projects/royal-regency-suites
      - listitem:
        - article:
          - link "View case study for FoodieDelight — Food Ordering Platform":
            - /url: /projects/foodiedelight
            - text: SP E-commerce Web Application
            - paragraph: FoodieDelight — Food Ordering Platform
            - text: Interactive case study & architecture overview
          - paragraph: E-commerce Web Application
          - heading "FoodieDelight — Food Ordering Platform" [level=3]
          - paragraph: A responsive food ordering application with dynamic menus, category filtering, cart management, and checkout functionality.
          - paragraph: Personal Project · Complete
          - list:
            - listitem: JavaScript ES6+
            - listitem: HTML5
            - listitem: CSS3
            - listitem: LocalStorage API
          - link "View Case Study":
            - /url: /projects/foodiedelight
    - link "View All Projects":
      - /url: /projects
  - paragraph: 02 — Technology stack
  - heading "Powered by Technology." [level=2]
  - paragraph: Frontend engineering, responsive styling, API integration, and 3D exploration — with GSAP clearly marked as currently learning.
  - article:
    - text: Frontend 01
    - heading "Frontend" [level=3]
    - paragraph: Modern component-based web interfaces and semantic markup.
    - list:
      - listitem: React.js
      - listitem: Next.js
      - listitem: TypeScript
      - listitem: JavaScript ES6+
      - listitem: HTML5
      - listitem: CSS3
  - article:
    - text: Styling 02
    - heading "Styling" [level=3]
    - paragraph: Responsive layout systems, utility-first CSS, and visual consistency.
    - list:
      - listitem: Tailwind CSS
      - listitem: Bootstrap
      - listitem: CSS Grid
      - listitem: Flexbox
  - article:
    - text: Core 03
    - heading "Core" [level=3]
    - paragraph: Scalable frontend architecture, data integration, and responsive behavior.
    - list:
      - listitem: Component-Based Architecture
      - listitem: REST API Integration
      - listitem: State Management
      - listitem: Responsive Design
  - article:
    - text: 3D and Animation 04
    - heading "3D and Animation" [level=3]
    - paragraph: Interactive WebGL scenes with Three.js and ongoing GSAP motion study.
    - list:
      - listitem: Three.js
      - listitem: GSAP Currently learning
  - article:
    - text: Tools 05
    - heading "Tools" [level=3]
    - paragraph: Version control, API testing, debugging, containers, and package workflows.
    - list:
      - listitem: Git
      - listitem: GitHub
      - listitem: VS Code
      - listitem: Chrome DevTools
      - listitem: Postman
      - listitem: Docker
      - listitem: NPM
      - listitem: Yarn
  - article:
    - text: Backend 06
    - heading "Backend" [level=3]
    - paragraph: Core Python foundations and basic backend development support.
    - list:
      - listitem: Python (Core and Basic Backend Development)
  - button "Pause technology marquee"
  - paragraph: 03 — What I do
  - heading "Digital Solutions. Crafted for You." [level=2]
  - paragraph: Modern, responsive and interactive web experiences, shaped around your business goals.
  - list:
    - listitem:
      - heading "01 Frontend Website Development Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript." [level=3]:
        - button "01 Frontend Website Development Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript." [expanded]
      - region "01 Frontend Website Development Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript.":
        - paragraph: Thoughtfully structured frontend websites focused on readability, responsive layouts, accessible interactions, and maintainable code across devices.
        - heading "Potential deliverables" [level=4]
        - list:
          - listitem: Semantic, responsive HTML5 and CSS3 layouts
          - listitem: Tailwind CSS or Bootstrap component styling
          - listitem: Accessible navigation and interactive UI states
          - listitem: SEO-ready page structure and metadata
        - text: HTML5 CSS3 JavaScript ES6+ Tailwind CSS
        - 'link "Explore this service: Frontend Website Development"':
          - /url: /services#frontend-development
          - text: Explore this service
        - link "Inquire about Frontend websites":
          - /url: /contact?service=frontend-development
    - listitem:
      - heading "02 React.js and Next.js Applications Modular React.js and Next.js web applications with TypeScript, structured state management, and REST API integration." [level=3]:
        - button "02 React.js and Next.js Applications Modular React.js and Next.js web applications with TypeScript, structured state management, and REST API integration."
    - listitem:
      - heading "03 Full-Stack Web Application Development Frontend-led web applications combining React.js and Next.js interfaces with REST APIs and foundational Python backend support." [level=3]:
        - button "03 Full-Stack Web Application Development Frontend-led web applications combining React.js and Next.js interfaces with REST APIs and foundational Python backend support."
    - listitem:
      - heading "04 Business Websites and Landing Pages Clear, conversion-minded business websites and focused landing pages shaped around your services and audience." [level=3]:
        - button "04 Business Websites and Landing Pages Clear, conversion-minded business websites and focused landing pages shaped around your services and audience."
    - listitem:
      - heading "05 Responsive Website Redesign Modernize existing websites with updated UI hierarchy, CSS Grid/Flexbox responsiveness, and cleaner frontend structure." [level=3]:
        - button "05 Responsive Website Redesign Modernize existing websites with updated UI hierarchy, CSS Grid/Flexbox responsiveness, and cleaner frontend structure."
    - listitem:
      - heading "06 Interactive UI and 3D Web Experiences Distinctive interactive interfaces and Three.js WebGL experiences with accessible fallbacks and reduced-motion respect." [level=3]:
        - button "06 Interactive UI and 3D Web Experiences Distinctive interactive interfaces and Three.js WebGL experiences with accessible fallbacks and reduced-motion respect."
  - link "Explore all services":
    - /url: /services
  - paragraph: Academic & Training
  - heading "Education & Certification." [level=2]
  - article:
    - paragraph: Education
    - heading "B.Sc. in Information Technology" [level=3]
    - paragraph: Mumbai University
    - paragraph: Graduated 2025
  - article:
    - paragraph: Certification
    - heading "Full Stack Python" [level=3]
    - paragraph: NetTech India, Kalyan (W)
    - paragraph: November 2025 – May 2026
  - region "Work Process":
    - paragraph: How I Work
    - heading "From Your Vision To Reality" [level=2]:
      - emphasis
    - paragraph: Six steps from the first discussion to an approved launch.
    - list:
      - listitem:
        - heading "Discovery and Requirements" [level=3]
        - paragraph: Understand the business, audience and goals.
        - paragraph: We review your existing digital presence, clarify what visitors need to do, and identify the functional requirements for the website.
        - term: Developer
        - definition: Lead discovery and document the requirements.
        - term: Client
        - definition: Share business goals, audience insights and existing materials.
        - list "Expected deliverables":
          - listitem: Requirements and initial scope
      - listitem:
        - heading "Planning and Proposal" [level=3]
        - paragraph: Agree on the scope before design begins.
        - paragraph: I map the pages and features, propose a technical approach, and outline deliverables, estimated milestones and costs.
        - term: Developer
        - definition: Prepare the sitemap, technical approach and proposal.
        - term: Client
        - definition: Confirm priorities and approve the proposal.
        - list "Expected deliverables":
          - listitem: Sitemap and project proposal
      - listitem:
        - heading "UI/UX Design" [level=3]
        - paragraph: Turn the brief into a responsive visual direction.
        - paragraph: I explore layouts, typography and color around your brand, then refine the direction with your feedback.
        - term: Developer
        - definition: Design the interfaces and prepare a prototype where scoped.
        - term: Client
        - definition: Review the direction and share consolidated feedback.
        - list "Expected deliverables":
          - listitem: Approved visual direction
      - listitem:
        - heading "Development" [level=3]
        - paragraph: Build the approved design and functionality.
        - paragraph: I implement responsive pages and integrate content, motion and any backend or API work included in the proposal.
        - term: Developer
        - definition: Build the agreed features and prepare a development version.
        - term: Client
        - definition: Supply approved content and integration access where needed.
        - list "Expected deliverables":
          - listitem: Functional development version
      - listitem:
        - heading "Testing and Client Review" [level=3]
        - paragraph: Check the site across screens and browsers.
        - paragraph: I review functionality, accessibility and performance, then incorporate client feedback within the agreed revision scope.
        - term: Developer
        - definition: Test key flows and address agreed issues.
        - term: Client
        - definition: Review the site and confirm launch readiness.
        - list "Expected deliverables":
          - listitem: Reviewed website and launch approval
      - listitem:
        - heading "Launch and Support" [level=3]
        - paragraph: Deploy the approved site and hand it over.
        - paragraph: I verify the live site and provide the handover and post-launch support specified in the proposal.
        - term: Developer
        - definition: Deploy, verify and provide the agreed handover.
        - term: Client
        - definition: Confirm launch access and sign off against the proposal.
        - list "Expected deliverables":
          - listitem: Verified deployment and agreed handover
        - paragraph: Domain setup, documentation and ongoing support depend on the proposal.
  - region "Pricing":
    - paragraph: Investment
    - heading "Exceptional Quality Thoughtful Pricing" [level=2]:
      - emphasis
    - paragraph: Flexible website scopes, with costs agreed in the proposal.
    - article:
      - heading "Starter Website" [level=3]
      - paragraph: A focused web presence for individuals and local service businesses.
      - paragraph: Custom Pricing
      - paragraph: Typically 1–3 pages
      - paragraph: Included
      - list:
        - listitem: Responsive layouts
        - listitem: Basic SEO metadata
        - listitem: Contact integration
        - listitem: Deployment assistance
      - link "Review package scope":
        - /url: /pricing#starter
      - link "Inquire about Starter Website":
        - /url: /contact?package=starter
    - article:
      - paragraph: Featured Package
      - heading "Business Website" [level=3]
      - paragraph: A broader site with a custom visual direction and room for service content.
      - paragraph: Custom Pricing
      - paragraph: Typically 5–7 pages
      - paragraph: Included
      - list:
        - listitem: Responsive layouts
        - listitem: Custom UI/UX
        - listitem: Basic SEO metadata
        - listitem: Contact integration
        - listitem: Deployment assistance
      - link "Review package scope":
        - /url: /pricing#business
      - link "Inquire about Business Website":
        - /url: /contact?package=business
    - article:
      - heading "Custom Premium Website" [level=3]
      - paragraph: A bespoke website or application shaped around an agreed technical brief.
      - paragraph: Custom Pricing
      - paragraph: Defined in the proposal
      - paragraph: Included
      - list:
        - listitem: Responsive layouts
        - listitem: Custom UI/UX
        - listitem: Basic SEO metadata
        - listitem: Deployment assistance
      - link "Review package scope":
        - /url: /pricing#premium
      - link "Inquire about Custom Premium Website":
        - /url: /contact?package=premium
    - complementary:
      - heading "Every Great Project Starts With a Conversation" [level=2]
      - paragraph: Custom functionality and add-ons are scoped in a written quotation.
      - link "Discuss a Custom Quote":
        - /url: /contact?type=custom
      - link "View Pricing Details":
        - /url: /pricing
  - region "Frequently asked questions":
    - paragraph: Frequently Asked Questions
    - heading "Your Questions Answered" [level=2]:
      - emphasis
    - paragraph: What to expect before, during and after a website project.
    - link "Ask about your project":
      - /url: /contact
    - group "Filter questions":
      - button "All Questions" [pressed]
      - button "Pricing"
      - button "General"
      - button "Development"
      - button "Creative Animations"
      - button "Hosting and Deployment"
      - button "Support"
    - paragraph: 8 questions
    - list:
      - listitem:
        - heading "How much does a website cost?" [level=3]:
          - button "How much does a website cost?" [expanded]
        - region "How much does a website cost?":
          - paragraph: The quote depends on the pages, design, integrations and content required. The proposal identifies costs and any separately billed items.
      - listitem:
        - heading "How long does website development take?" [level=3]:
          - button "How long does website development take?"
      - listitem:
        - heading "What information is required to start a project?" [level=3]:
          - button "What information is required to start a project?"
      - listitem:
        - heading "Will my website be mobile-friendly?" [level=3]:
          - button "Will my website be mobile-friendly?"
      - listitem:
        - heading "Do you create animated and interactive 3D websites?" [level=3]:
          - button "Do you create animated and interactive 3D websites?"
      - listitem:
        - heading "Do you provide domain and hosting?" [level=3]:
          - button "Do you provide domain and hosting?"
      - listitem:
        - heading "How many revisions are included?" [level=3]:
          - button "How many revisions are included?"
      - listitem:
        - heading "Do you provide post-launch support?" [level=3]:
          - button "Do you provide post-launch support?"
  - region "Create Something Exceptional":
    - paragraph: Get in Touch
    - heading "Create Something Exceptional" [level=2]
    - paragraph: Share your goals, scope, and budget to start a conversation about your website.
    - link "sanchitpawar53@gmail.com":
      - /url: mailto:sanchitpawar53@gmail.com
    - link "+91 9923960081":
      - /url: tel:+919923960081
    - paragraph: Thane, Maharashtra, India
    - paragraph: Available for new projects
    - status: Online inquiries are currently unavailable.
    - form "Project inquiry":
      - group "Project inquiry details":
        - text: Project inquiry details
        - paragraph: Fields marked * are required.
        - text: Full name
        - textbox "Full name" [disabled]
        - text: Email address
        - textbox "Email address" [disabled]
        - text: Project type
        - combobox "Project type" [disabled]:
          - option "Choose a service" [disabled] [selected]
          - option "Frontend Website Development" [disabled]
          - option "React.js and Next.js Applications" [disabled]
          - option "Full-Stack Web Application Development" [disabled]
          - option "Business Websites and Landing Pages" [disabled]
          - option "Responsive Website Redesign" [disabled]
          - option "Interactive UI and 3D Web Experiences" [disabled]
          - option "Other" [disabled]
        - text: Estimated budget
        - combobox "Estimated budget" [disabled]:
          - option "Choose a range" [disabled] [selected]
          - option "Below INR 5,000" [disabled]
          - option "INR 5,000–10,000" [disabled]
          - option "INR 10,000–25,000" [disabled]
          - option "INR 25,000–50,000" [disabled]
          - option "INR 50,000 and above" [disabled]
          - option "Need a custom quotation" [disabled]
        - text: Phone or WhatsApp (optional)
        - textbox "Phone or WhatsApp (optional)" [disabled]
        - text: Business or brand (optional)
        - textbox "Business or brand (optional)" [disabled]
        - text: Existing website (optional)
        - textbox "Existing website (optional)" [disabled]:
          - /placeholder: https://
        - text: Preferred timeline (optional)
        - combobox "Preferred timeline (optional)" [disabled]:
          - option "Choose a preference" [disabled] [selected]
          - option "Within one week" [disabled]
          - option "Two to four weeks" [disabled]
          - option "One to two months" [disabled]
          - option "Flexible" [disabled]
          - option "Need to discuss" [disabled]
        - text: Pricing package (optional)
        - combobox "Pricing package (optional)" [disabled]:
          - option "No package selected" [disabled] [selected]
          - option "Starter Website" [disabled]
          - option "Business Website" [disabled]
          - option "Custom Premium Website" [disabled]
        - text: Project description
        - textbox "Project description" [disabled]
        - paragraph: Share the goals, key features and any constraints.
        - paragraph:
          - text: Your information is used to review and respond to your inquiry. See the
          - link "Privacy Policy":
            - /url: /privacy-policy
          - text: .
        - checkbox "I acknowledge the privacy notice." [disabled]
        - text: I acknowledge the privacy notice.
        - button "Send Project Inquiry" [disabled]
- contentinfo:
  - paragraph: Sanchit Pawar
  - heading "Let’s Work Together" [level=2]:
    - emphasis
  - link "Start a Project":
    - /url: /contact
  - navigation "Footer navigation":
    - heading "Explore" [level=2]
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem:
        - link "About":
          - /url: /about
      - listitem:
        - link "Services":
          - /url: /services
      - listitem:
        - link "Projects":
          - /url: /projects
      - listitem:
        - link "Pricing":
          - /url: /pricing
      - listitem:
        - link "Contact":
          - /url: /contact
      - listitem:
        - link "Experience":
          - /url: /#experience
      - listitem:
        - link "Skills":
          - /url: /#skills
      - listitem:
        - link "Education":
          - /url: /#education
  - navigation "Footer services":
    - heading "Services" [level=2]
    - list:
      - listitem:
        - link "Frontend websites":
          - /url: /services#frontend-development
      - listitem:
        - link "React & Next.js apps":
          - /url: /services#react-nextjs-applications
      - listitem:
        - link "Full-stack web apps":
          - /url: /services#fullstack-web-applications
      - listitem:
        - link "Business websites":
          - /url: /services#business-websites
      - listitem:
        - link "Responsive redesign":
          - /url: /services#responsive-redesign
      - listitem:
        - link "Interactive 3D & UI":
          - /url: /services#interactive-3d-experiences
  - navigation "Contact and social links":
    - heading "Connect" [level=2]
    - list:
      - listitem:
        - link "GitHub (opens in a new tab)":
          - /url: https://github.com/san142004
      - listitem:
        - link "+91 9923960081":
          - /url: tel:+919923960081
      - listitem:
        - link "sanchitpawar53@gmail.com":
          - /url: mailto:sanchitpawar53@gmail.com
  - paragraph: © 2026 Sanchit Pawar
  - link "Privacy Policy":
    - /url: /privacy-policy
  - link "Back to top":
    - /url: "#site-top"
- alert
```

# Test source

```ts
  48  | 
  49  | test("skip link is keyboard reachable", async ({ page }) => {
  50  |   await page.goto("/");
  51  |   await page.keyboard.press("Tab");
  52  |   await expect(
  53  |     page.getByRole("link", { name: "Skip to main content" }),
  54  |   ).toBeFocused();
  55  | });
  56  | 
  57  | test("fullscreen menu opens, closes, and restores focus", async ({ page }) => {
  58  |   await page.goto("/");
  59  |   await page.waitForTimeout(1500);
  60  |   const trigger = page.getByRole("button", { name: "Open menu" });
  61  |   await trigger.click();
  62  |   await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
  63  |   await expect(
  64  |     page
  65  |       .getByRole("dialog", { name: "Site menu" })
  66  |       .getByRole("button", { name: "Close menu" }),
  67  |   ).toBeVisible();
  68  |   await page.keyboard.press("Escape");
  69  |   await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  70  |   await expect(
  71  |     page.getByRole("banner").getByRole("button", { name: "Open menu" }),
  72  |   ).toBeFocused();
  73  | });
  74  | 
  75  | test("animation preview is available in development", async ({ page }) => {
  76  |   await page.goto("/dev/animations");
  77  |   await expect(
  78  |     page.getByRole("heading", { name: "Royal Motion Foundation" }),
  79  |   ).toBeVisible();
  80  |   await expect(
  81  |     page.getByRole("button", { name: "Replay preloader" }),
  82  |   ).toBeVisible();
  83  | });
  84  | 
  85  | test("mobile navigation remains within the viewport", async ({ page }) => {
  86  |   await page.setViewportSize({ width: 320, height: 700 });
  87  |   await page.goto("/");
  88  |   await page.waitForTimeout(1500);
  89  |   await page.getByRole("button", { name: "Open menu" }).click();
  90  |   await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
  91  |   const overflow = await page.evaluate(
  92  |     () =>
  93  |       document.documentElement.scrollWidth >
  94  |       document.documentElement.clientWidth,
  95  |   );
  96  |   expect(overflow).toBe(false);
  97  | });
  98  | 
  99  | test("reduced motion removes smooth scrolling effects", async ({ page }) => {
  100 |   await page.emulateMedia({ reducedMotion: "reduce" });
  101 |   await page.goto("/");
  102 |   await expect(
  103 |     page.getByRole("heading", {
  104 |       name: "Crafting Digital Experiences That Make an Impact.",
  105 |     }),
  106 |   ).toBeVisible();
  107 |   await expect(page.locator("[data-preloader]")).toHaveCount(0);
  108 | });
  109 | 
  110 | test("Phase 3 homepage hero and marquee are visible", async ({ page }) => {
  111 |   await page.goto("/");
  112 |   await expect(
  113 |     page.getByRole("heading", {
  114 |       name: "Crafting Digital Experiences That Make an Impact.",
  115 |     }),
  116 |   ).toBeVisible();
  117 |   await expect(
  118 |     page.getByRole("main").getByRole("link", { name: "Start a Project" }),
  119 |   ).toBeVisible();
  120 |   await expect(
  121 |     page.getByRole("region", { name: "Areas of expertise" }),
  122 |   ).toBeAttached();
  123 | });
  124 | 
  125 | test("hero preview is available in development", async ({ page }) => {
  126 |   await page.goto("/dev/hero");
  127 |   await expect(page.getByText("Hero diagnostics")).toBeVisible();
  128 |   await expect(
  129 |     page.getByRole("heading", {
  130 |       name: "Crafting Digital Experiences That Make an Impact.",
  131 |     }),
  132 |   ).toBeVisible();
  133 | });
  134 | 
  135 | test("homepage includes Sanchit Pawar Experience, Education, Projects, and Skills", async ({
  136 |   page,
  137 | }) => {
  138 |   await page.goto("/");
  139 |   await expect(
  140 |     page.getByRole("heading", { name: /Beyond the Code/i }),
  141 |   ).toBeAttached();
  142 |   await expect(
  143 |     page.getByRole("heading", { name: "Powered by Technology." }),
  144 |   ).toBeAttached();
  145 |   await expect(page.locator("#experience")).toBeAttached();
  146 |   await expect(
  147 |     page.getByText("Frontend Developer Intern — BrightWave Software"),
> 148 |   ).toBeAttached();
      |     ^ Error: expect(locator).toBeAttached() failed
  149 |   await expect(page.locator("#education")).toBeAttached();
  150 |   await expect(
  151 |     page.getByText("B.Sc. in Information Technology"),
  152 |   ).toBeAttached();
  153 |   await expect(page.getByText("Currently learning").first()).toBeAttached();
  154 |   await expect(
  155 |     page.getByRole("heading", {
  156 |       name: "Royal Regency Suites — Dubai Marina",
  157 |     }),
  158 |   ).toBeAttached();
  159 |   await expect(
  160 |     page.getByRole("heading", {
  161 |       name: "FoodieDelight — Food Ordering Platform",
  162 |     }),
  163 |   ).toBeAttached();
  164 |   await expect(page.getByRole("link", { name: /LinkedIn/i })).toHaveCount(0);
  165 | });
  166 | 
  167 | test("dedicated About page and navigation work", async ({ page }) => {
  168 |   await page.goto("/about");
  169 |   await expect(
  170 |     page.getByRole("heading", { name: /Creative development/i }),
  171 |   ).toBeVisible();
  172 |   await expect(
  173 |     page.getByRole("heading", { name: "Developer values." }),
  174 |   ).toBeAttached();
  175 | });
  176 | 
  177 | test("About Skills preview is available in development", async ({ page }) => {
  178 |   await page.goto("/dev/about-skills");
  179 |   await expect(
  180 |     page.getByRole("button", { name: "Replay image reveal" }),
  181 |   ).toBeVisible();
  182 |   await expect(
  183 |     page.getByRole("heading", { name: /Beyond the Code/i }),
  184 |   ).toBeAttached();
  185 | });
  186 | 
```