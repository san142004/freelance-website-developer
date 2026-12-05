# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: services.spec.ts >> homepage services section and Services navigation destination work
- Location: tests\e2e\services.spec.ts:3:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('dialog').getByRole('link', { name: /Services/ })
Expected: "/services"
Error: strict mode violation: getByRole('dialog').getByRole('link', { name: /Services/ }) resolved to 2 elements:
    1) <a href="/services" class="group flex min-h-16 items-baseline gap-5 border-b border-border-subtle py-3">…</a> aka getByRole('link', { name: '03 Services' })
    2) <a href="/#services" class="rounded-sm border border-border-subtle px-3.5 py-2 text-xs font-medium tracking-[0.12em] text-secondary uppercase transition-colors hover:border-border-accent hover:text-accent-light">Services</a> aka getByRole('dialog', { name: 'Site menu' }).getByRole('link', { name: 'Services', exact: true })

Call log:
  - Expect "toHaveAttribute" getByRole('dialog').getByRole('link', { name: /Services/ }) with timeout 5000ms
  - waiting for getByRole('dialog').getByRole('link', { name: /Services/ })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Skip to main content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - generic [aria-hidden]:
    - generic: VIEW
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "Sanchit Pawar home" [ref=e5] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=e6]: SP
      - navigation "Primary section navigation" [ref=e7]:
        - link "About" [ref=e8] [cursor=pointer]:
          - /url: /#about
        - link "Experience" [ref=e9] [cursor=pointer]:
          - /url: /#experience
        - link "Projects" [ref=e10] [cursor=pointer]:
          - /url: /#projects
        - link "Skills" [ref=e11] [cursor=pointer]:
          - /url: /#skills
        - link "Services" [ref=e12] [cursor=pointer]:
          - /url: /#services
        - link "Education" [ref=e13] [cursor=pointer]:
          - /url: /#education
      - generic [ref=e14]:
        - link "Start a Project" [ref=e17] [cursor=pointer]:
          - /url: /contact
        - button "Close menu" [expanded] [ref=e18]
  - dialog "Site menu" [ref=e20]:
    - generic [ref=e21]:
      - generic [ref=e22]:
        - link "Sanchit Pawar home" [ref=e23] [cursor=pointer]:
          - /url: /
          - generic [aria-hidden] [ref=e24]: SP
          - generic [ref=e25]: Sanchit Pawar
        - button "Close menu" [active] [ref=e26]
      - navigation "Primary" [ref=e30]:
        - list [ref=e31]:
          - listitem [ref=e32]:
            - link "01 Home" [ref=e33] [cursor=pointer]:
              - /url: /
              - generic [ref=e34]: "01"
              - generic [ref=e35]: Home
          - listitem [ref=e36]:
            - link "02 About" [ref=e37] [cursor=pointer]:
              - /url: /about
              - generic [ref=e38]: "02"
              - generic [ref=e39]: About
          - listitem [ref=e40]:
            - link "03 Services" [ref=e41] [cursor=pointer]:
              - /url: /services
              - generic [ref=e42]: "03"
              - generic [ref=e43]: Services
          - listitem [ref=e44]:
            - link "04 Projects" [ref=e45] [cursor=pointer]:
              - /url: /projects
              - generic [ref=e46]: "04"
              - generic [ref=e47]: Projects
          - listitem [ref=e48]:
            - link "05 Pricing" [ref=e49] [cursor=pointer]:
              - /url: /pricing
              - generic [ref=e50]: "05"
              - generic [ref=e51]: Pricing
          - listitem [ref=e52]:
            - link "06 Contact" [ref=e53] [cursor=pointer]:
              - /url: /contact
              - generic [ref=e54]: "06"
              - generic [ref=e55]: Contact
        - generic [ref=e56]:
          - paragraph [ref=e57]: On This Page
          - generic [ref=e58]:
            - link "About" [ref=e59] [cursor=pointer]:
              - /url: /#about
            - link "Experience" [ref=e60] [cursor=pointer]:
              - /url: /#experience
            - link "Projects" [ref=e61] [cursor=pointer]:
              - /url: /#projects
            - link "Skills" [ref=e62] [cursor=pointer]:
              - /url: /#skills
            - link "Services" [ref=e63] [cursor=pointer]:
              - /url: /#services
            - link "Education" [ref=e64] [cursor=pointer]:
              - /url: /#education
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: /#contact
  - main [ref=e66]:
    - region "Crafting Digital Experiences That Make an Impact." [ref=e68]:
      - generic [ref=e70]:
        - paragraph [ref=e71]: Sanchit Pawar — Frontend Developer | React.js Developer
        - heading [level=1] [ref=e73]:
          - text: Crafting Digital Experiences
          - emphasis [ref=e74]: That Make an Impact.
        - paragraph [ref=e75]: I build responsive, user-focused web experiences with React.js, Next.js, and modern frontend technologies. I enjoy turning complex ideas into clean, interactive, and intuitive interfaces.
        - generic [ref=e76]:
          - link "Start a Project" [ref=e79] [cursor=pointer]:
            - /url: /contact
          - link "Explore My Work" [ref=e84] [cursor=pointer]:
            - /url: /#projects
      - button "Scroll to introduction marquee" [ref=e92]:
        - generic [ref=e94]: Scroll to explore
    - region "Areas of expertise" [ref=e95]:
      - generic [aria-hidden] [ref=e96]:
        - generic [ref=e97]:
          - text: WEB DEVELOPMENT
          - generic [aria-hidden] [ref=e98]: ✦
        - generic [ref=e99]:
          - text: CREATIVE DESIGN
          - generic [aria-hidden] [ref=e100]: ✦
        - generic [ref=e101]:
          - text: DIGITAL EXPERIENCES
          - generic [aria-hidden] [ref=e102]: ✦
        - generic [ref=e103]:
          - text: RESPONSIVE WEBSITES
          - generic [aria-hidden] [ref=e104]: ✦
        - generic [ref=e105]:
          - text: FULL-STACK SOLUTIONS
          - generic [aria-hidden] [ref=e106]: ✦
        - generic [ref=e107]:
          - text: WEB DEVELOPMENT
          - generic [aria-hidden] [ref=e108]: ✦
        - generic [ref=e109]:
          - text: CREATIVE DESIGN
          - generic [aria-hidden] [ref=e110]: ✦
        - generic [ref=e111]:
          - text: DIGITAL EXPERIENCES
          - generic [aria-hidden] [ref=e112]: ✦
        - generic [ref=e113]:
          - text: RESPONSIVE WEBSITES
          - generic [aria-hidden] [ref=e114]: ✦
        - generic [ref=e115]:
          - text: FULL-STACK SOLUTIONS
          - generic [aria-hidden] [ref=e116]: ✦
      - button "Pause marquee" [ref=e117]
    - generic [ref=e121]:
      - generic [ref=e123]:
        - paragraph [ref=e125]: 01 — About me
        - heading "Beyond the Code. Building Digital Experiences." [level=2] [ref=e128]
        - generic [ref=e129]:
          - img "Initials avatar for Sanchit Pawar" [ref=e134]:
            - generic [ref=e135]: SP
          - generic [ref=e137]:
            - generic [ref=e138]:
              - paragraph [ref=e139]: Sanchit Pawar · Frontend Developer | React.js Developer
              - paragraph [ref=e140]: I build responsive, user-focused web experiences with React.js, Next.js, and modern frontend technologies. I enjoy turning complex ideas into clean, interactive, and intuitive interfaces.
              - generic [ref=e141]:
                - generic [ref=e142]: Thane, Maharashtra, India
                - link "GitHub (opens in a new tab)" [ref=e146] [cursor=pointer]:
                  - /url: https://github.com/san142004
                  - text: GitHub
                  - generic [ref=e150]: (opens in a new tab)
              - generic [ref=e151]:
                - heading "Background & focus" [level=3] [ref=e152]
                - paragraph [ref=e153]: I'm a developer focused on building modern, responsive, and user-centric web applications. I have hands-on experience working with React.js, Next.js, TypeScript, and modern CSS frameworks. During my internship at BrightWave Software, I worked on production dashboards, CRM workflows, API-integrated interfaces, and client-facing web experiences. I also enjoy exploring interactive web experiences using Three.js and modern animation techniques.
              - generic [ref=e154]:
                - heading "Areas of focus" [level=3] [ref=e155]
                - list [ref=e156]:
                  - listitem [ref=e157]: React.js and Next.js applications
                  - listitem [ref=e159]: Responsive frontend architecture
                  - listitem [ref=e161]: CRM and dashboard interfaces
                  - listitem [ref=e163]: REST API integration
                  - listitem [ref=e165]: Interactive Three.js experiences
                  - listitem [ref=e167]: Accessible UI engineering
            - link "Learn more" [ref=e170] [cursor=pointer]:
              - /url: /about
        - list [ref=e174]:
          - listitem [ref=e175]:
            - generic [ref=e176]: "01"
            - heading "Clean and Maintainable Code" [level=3] [ref=e181]
            - paragraph [ref=e182]: Structure components and state for clarity, reuse, and long-term maintenance.
          - listitem [ref=e183]:
            - generic [ref=e184]: "02"
            - heading "Responsive Design" [level=3] [ref=e189]
            - paragraph [ref=e190]: Build layouts that remain readable and usable across mobile, tablet, and desktop viewports.
          - listitem [ref=e191]:
            - generic [ref=e192]: "03"
            - heading "Interactive User Interfaces" [level=3] [ref=e197]
            - paragraph [ref=e198]: Combine strong typography, accessible controls, and measured motion with clear intent.
          - listitem [ref=e199]:
            - generic [ref=e200]: "04"
            - heading "API-Integrated Workflows" [level=3] [ref=e205]
            - paragraph [ref=e206]: Connect frontend screens cleanly to REST APIs, tables, and form validations.
          - listitem [ref=e207]:
            - generic [ref=e208]: "05"
            - heading "Attention to Detail" [level=3] [ref=e213]
            - paragraph [ref=e214]: Review accessibility, contrast, edge cases, and interactive states carefully.
          - listitem [ref=e215]:
            - generic [ref=e216]: "06"
            - heading "Continuous Learning" [level=3] [ref=e221]
            - paragraph [ref=e222]: Deepening skills across Three.js, GSAP motion, and core Python backend fundamentals.
      - generic [ref=e224]:
        - generic [ref=e225]:
          - paragraph [ref=e226]: Experience
          - heading "Production Work Experience." [level=2] [ref=e227]
          - paragraph [ref=e228]: Hands-on frontend engineering across dashboards, CRM workflows, API integrations, and client-facing interfaces.
        - list [ref=e229]:
          - listitem [ref=e230]:
            - generic [ref=e231]:
              - generic [ref=e237]:
                - heading "Frontend Developer Intern" [level=3] [ref=e238]
                - paragraph [ref=e239]: BrightWave Software
              - paragraph [ref=e240]: July 2026 – September 2026
            - list [ref=e241]:
              - listitem [ref=e242]:
                - generic [ref=e244]: Developed modular and accessible UI components for dashboards, administrative workflows, and client-facing pages.
              - listitem [ref=e245]:
                - generic [ref=e247]: Integrated frontend screens with REST APIs, asynchronous state, structured data tables, and interactive form validations.
              - listitem [ref=e248]:
                - generic [ref=e250]: Worked on Real Estate CRM workflows covering lead tracking, site visit schedules, booking pipelines, KYC verification, agreements, and inventory management.
              - listitem [ref=e251]:
                - generic [ref=e253]: Built Dcodetech website features including reusable navigation, course filters, FAQ accordions, testimonial sliders, and dynamic course-detail views.
              - listitem [ref=e254]:
                - generic [ref=e256]: Used Git and GitHub for collaborative development, pull requests, and code reviews.
            - list "BrightWave Software technologies" [ref=e257]:
              - listitem [ref=e258]: React.js
              - listitem [ref=e259]: Next.js
              - listitem [ref=e260]: TypeScript
              - listitem [ref=e261]: Tailwind CSS
              - listitem [ref=e262]: REST APIs
              - listitem [ref=e263]: Git
      - region "Ideas Into Experiences" [ref=e264]:
        - generic [ref=e265]:
          - generic [ref=e266]:
            - generic [ref=e267]:
              - paragraph [ref=e268]: Selected works
              - heading [level=2] [ref=e269]:
                - text: Ideas Into
                - emphasis [ref=e270]: Experiences
            - paragraph [ref=e271]: A selection of digital experiences built with creativity, precision and purpose.
          - list [ref=e275]:
            - listitem [ref=e276]:
              - article [ref=e277]:
                - generic [ref=e278]:
                  - link "View case study for Royal Regency Suites — Dubai Marina" [ref=e280] [cursor=pointer]:
                    - /url: /projects/royal-regency-suites
                    - generic [ref=e282]:
                      - generic [ref=e283]: SP
                      - generic [ref=e284]: Luxury Hospitality Website
                      - paragraph [ref=e285]: Royal Regency Suites — Dubai Marina
                      - generic [ref=e286]: Interactive case study & architecture overview
                  - generic [ref=e287]:
                    - generic [aria-hidden] [ref=e288]: "01"
                    - generic [ref=e289]:
                      - paragraph [ref=e290]: Luxury Hospitality Website
                      - heading "Royal Regency Suites — Dubai Marina" [level=3] [ref=e291]
                      - paragraph [ref=e292]: A luxury hospitality web platform featuring interactive room catalogs, amenities, dining guides, and inquiry flows.
                      - paragraph [ref=e293]: Personal Project · Complete
                      - list [ref=e294]:
                        - listitem [ref=e295]: Three.js
                        - listitem [ref=e296]: JavaScript
                        - listitem [ref=e297]: HTML5
                        - listitem [ref=e298]: CSS3
                        - listitem [ref=e299]: Bootstrap
                    - link "View Case Study" [ref=e300] [cursor=pointer]:
                      - /url: /projects/royal-regency-suites
            - listitem [ref=e304]:
              - article [ref=e305]:
                - generic [ref=e306]:
                  - link "View case study for FoodieDelight — Food Ordering Platform" [ref=e308] [cursor=pointer]:
                    - /url: /projects/foodiedelight
                    - generic [ref=e310]:
                      - generic [ref=e311]: SP
                      - generic [ref=e312]: E-commerce Web Application
                      - paragraph [ref=e313]: FoodieDelight — Food Ordering Platform
                      - generic [ref=e314]: Interactive case study & architecture overview
                  - generic [ref=e315]:
                    - generic [aria-hidden] [ref=e316]: "02"
                    - generic [ref=e317]:
                      - paragraph [ref=e318]: E-commerce Web Application
                      - heading "FoodieDelight — Food Ordering Platform" [level=3] [ref=e319]
                      - paragraph [ref=e320]: A responsive food ordering application with dynamic menus, category filtering, cart management, and checkout functionality.
                      - paragraph [ref=e321]: Personal Project · Complete
                      - list [ref=e322]:
                        - listitem [ref=e323]: JavaScript ES6+
                        - listitem [ref=e324]: HTML5
                        - listitem [ref=e325]: CSS3
                        - listitem [ref=e326]: LocalStorage API
                    - link "View Case Study" [ref=e327] [cursor=pointer]:
                      - /url: /projects/foodiedelight
          - link "View All Projects" [ref=e332] [cursor=pointer]:
            - /url: /projects
      - generic [ref=e337]:
        - paragraph [ref=e339]: 02 — Technology stack
        - heading "Powered by Technology." [level=2] [ref=e342]
        - paragraph [ref=e343]: Frontend engineering, responsive styling, API integration, and 3D exploration — with GSAP clearly marked as currently learning.
        - generic [ref=e345]:
          - article [ref=e348]:
            - generic [ref=e349]:
              - generic "Frontend" [ref=e350]
              - generic [ref=e359]: "01"
            - heading "Frontend" [level=3] [ref=e360]
            - paragraph [ref=e361]: Modern component-based web interfaces and semantic markup.
            - list [ref=e362]:
              - listitem [ref=e363]:
                - generic "React.js" [ref=e364]
              - listitem [ref=e373]:
                - generic "Next.js" [ref=e374]
              - listitem [ref=e383]:
                - generic "TypeScript" [ref=e384]
              - listitem [ref=e393]:
                - generic "JavaScript ES6+" [ref=e394]
              - listitem [ref=e403]:
                - generic "HTML5" [ref=e404]
              - listitem [ref=e413]:
                - generic "CSS3" [ref=e414]
          - article [ref=e425]:
            - generic [ref=e426]:
              - generic "Styling" [ref=e427]
              - generic [ref=e438]: "02"
            - heading "Styling" [level=3] [ref=e439]
            - paragraph [ref=e440]: Responsive layout systems, utility-first CSS, and visual consistency.
            - list [ref=e441]:
              - listitem [ref=e442]:
                - generic "Tailwind CSS" [ref=e443]
              - listitem [ref=e454]:
                - generic "Bootstrap" [ref=e455]
              - listitem [ref=e466]:
                - generic "CSS Grid" [ref=e467]
              - listitem [ref=e478]:
                - generic "Flexbox" [ref=e479]
          - article [ref=e492]:
            - generic [ref=e493]:
              - generic "Core" [ref=e494]
              - generic [ref=e502]: "03"
            - heading "Core" [level=3] [ref=e503]
            - paragraph [ref=e504]: Scalable frontend architecture, data integration, and responsive behavior.
            - list [ref=e505]:
              - listitem [ref=e506]:
                - generic "Component-Based Architecture" [ref=e507]
              - listitem [ref=e515]:
                - generic "REST API Integration" [ref=e516]
              - listitem [ref=e524]:
                - generic "State Management" [ref=e525]
              - listitem [ref=e533]:
                - generic "Responsive Design" [ref=e534]
          - article [ref=e544]:
            - generic [ref=e545]:
              - generic "3D and Animation" [ref=e546]
              - generic [ref=e554]: "04"
            - heading "3D and Animation" [level=3] [ref=e555]
            - paragraph [ref=e556]: Interactive WebGL scenes with Three.js and ongoing GSAP motion study.
            - list [ref=e557]:
              - listitem [ref=e558]:
                - generic "Three.js" [ref=e559]
              - listitem [ref=e567]:
                - generic "GSAP" [ref=e568]
                - generic [ref=e576]: Currently learning
          - article [ref=e579]:
            - generic [ref=e580]:
              - generic "Tools" [ref=e581]
              - generic [ref=e588]: "05"
            - heading "Tools" [level=3] [ref=e589]
            - paragraph [ref=e590]: Version control, API testing, debugging, containers, and package workflows.
            - list [ref=e591]:
              - listitem [ref=e592]:
                - generic "Git" [ref=e593]
              - listitem [ref=e600]:
                - generic "GitHub" [ref=e601]
              - listitem [ref=e608]:
                - generic "VS Code" [ref=e609]
              - listitem [ref=e616]:
                - generic "Chrome DevTools" [ref=e617]
              - listitem [ref=e624]:
                - generic "Postman" [ref=e625]
              - listitem [ref=e632]:
                - generic "Docker" [ref=e633]
              - listitem [ref=e640]:
                - generic "NPM" [ref=e641]
              - listitem [ref=e648]:
                - generic "Yarn" [ref=e649]
          - article [ref=e658]:
            - generic [ref=e659]:
              - generic "Backend" [ref=e660]
              - generic [ref=e668]: "06"
            - heading "Backend" [level=3] [ref=e669]
            - paragraph [ref=e670]: Core Python foundations and basic backend development support.
            - list [ref=e671]:
              - listitem [ref=e672]:
                - generic "Python" [ref=e673]
                - generic [ref=e681]: (Core and Basic Backend Development)
      - generic [ref=e682]:
        - generic [aria-hidden] [ref=e683]:
          - generic [ref=e684]:
            - text: React.js
            - generic [aria-hidden] [ref=e685]: ✦
          - generic [ref=e686]:
            - text: Next.js
            - generic [aria-hidden] [ref=e687]: ✦
          - generic [ref=e688]:
            - text: TypeScript
            - generic [aria-hidden] [ref=e689]: ✦
          - generic [ref=e690]:
            - text: JavaScript ES6+
            - generic [aria-hidden] [ref=e691]: ✦
          - generic [ref=e692]:
            - text: HTML5
            - generic [aria-hidden] [ref=e693]: ✦
          - generic [ref=e694]:
            - text: CSS3
            - generic [aria-hidden] [ref=e695]: ✦
          - generic [ref=e696]:
            - text: Tailwind CSS
            - generic [aria-hidden] [ref=e697]: ✦
          - generic [ref=e698]:
            - text: Bootstrap
            - generic [aria-hidden] [ref=e699]: ✦
          - generic [ref=e700]:
            - text: CSS Grid
            - generic [aria-hidden] [ref=e701]: ✦
          - generic [ref=e702]:
            - text: Flexbox
            - generic [aria-hidden] [ref=e703]: ✦
          - generic [ref=e704]:
            - text: Component-Based Architecture
            - generic [aria-hidden] [ref=e705]: ✦
          - generic [ref=e706]:
            - text: REST API Integration
            - generic [aria-hidden] [ref=e707]: ✦
          - generic [ref=e708]:
            - text: State Management
            - generic [aria-hidden] [ref=e709]: ✦
          - generic [ref=e710]:
            - text: Responsive Design
            - generic [aria-hidden] [ref=e711]: ✦
          - generic [ref=e712]:
            - text: Three.js
            - generic [aria-hidden] [ref=e713]: ✦
          - generic [ref=e714]:
            - text: Git
            - generic [aria-hidden] [ref=e715]: ✦
          - generic [ref=e716]:
            - text: GitHub
            - generic [aria-hidden] [ref=e717]: ✦
          - generic [ref=e718]:
            - text: VS Code
            - generic [aria-hidden] [ref=e719]: ✦
          - generic [ref=e720]:
            - text: Chrome DevTools
            - generic [aria-hidden] [ref=e721]: ✦
          - generic [ref=e722]:
            - text: Postman
            - generic [aria-hidden] [ref=e723]: ✦
          - generic [ref=e724]:
            - text: Docker
            - generic [aria-hidden] [ref=e725]: ✦
          - generic [ref=e726]:
            - text: NPM
            - generic [aria-hidden] [ref=e727]: ✦
          - generic [ref=e728]:
            - text: Yarn
            - generic [aria-hidden] [ref=e729]: ✦
          - generic [ref=e730]:
            - text: Python
            - generic [aria-hidden] [ref=e731]: ✦
          - generic [ref=e732]:
            - text: React.js
            - generic [aria-hidden] [ref=e733]: ✦
          - generic [ref=e734]:
            - text: Next.js
            - generic [aria-hidden] [ref=e735]: ✦
          - generic [ref=e736]:
            - text: TypeScript
            - generic [aria-hidden] [ref=e737]: ✦
          - generic [ref=e738]:
            - text: JavaScript ES6+
            - generic [aria-hidden] [ref=e739]: ✦
          - generic [ref=e740]:
            - text: HTML5
            - generic [aria-hidden] [ref=e741]: ✦
          - generic [ref=e742]:
            - text: CSS3
            - generic [aria-hidden] [ref=e743]: ✦
          - generic [ref=e744]:
            - text: Tailwind CSS
            - generic [aria-hidden] [ref=e745]: ✦
          - generic [ref=e746]:
            - text: Bootstrap
            - generic [aria-hidden] [ref=e747]: ✦
          - generic [ref=e748]:
            - text: CSS Grid
            - generic [aria-hidden] [ref=e749]: ✦
          - generic [ref=e750]:
            - text: Flexbox
            - generic [aria-hidden] [ref=e751]: ✦
          - generic [ref=e752]:
            - text: Component-Based Architecture
            - generic [aria-hidden] [ref=e753]: ✦
          - generic [ref=e754]:
            - text: REST API Integration
            - generic [aria-hidden] [ref=e755]: ✦
          - generic [ref=e756]:
            - text: State Management
            - generic [aria-hidden] [ref=e757]: ✦
          - generic [ref=e758]:
            - text: Responsive Design
            - generic [aria-hidden] [ref=e759]: ✦
          - generic [ref=e760]:
            - text: Three.js
            - generic [aria-hidden] [ref=e761]: ✦
          - generic [ref=e762]:
            - text: Git
            - generic [aria-hidden] [ref=e763]: ✦
          - generic [ref=e764]:
            - text: GitHub
            - generic [aria-hidden] [ref=e765]: ✦
          - generic [ref=e766]:
            - text: VS Code
            - generic [aria-hidden] [ref=e767]: ✦
          - generic [ref=e768]:
            - text: Chrome DevTools
            - generic [aria-hidden] [ref=e769]: ✦
          - generic [ref=e770]:
            - text: Postman
            - generic [aria-hidden] [ref=e771]: ✦
          - generic [ref=e772]:
            - text: Docker
            - generic [aria-hidden] [ref=e773]: ✦
          - generic [ref=e774]:
            - text: NPM
            - generic [aria-hidden] [ref=e775]: ✦
          - generic [ref=e776]:
            - text: Yarn
            - generic [aria-hidden] [ref=e777]: ✦
          - generic [ref=e778]:
            - text: Python
            - generic [aria-hidden] [ref=e779]: ✦
        - button "Pause technology marquee" [ref=e780]
      - generic [ref=e785]:
        - generic [ref=e786]:
          - generic [ref=e787]:
            - paragraph [ref=e788]: 03 — What I do
            - heading "Digital Solutions. Crafted for You." [level=2] [ref=e789]
          - paragraph [ref=e790]: Modern, responsive and interactive web experiences, shaped around your business goals.
        - generic [ref=e792]:
          - list [ref=e793]:
            - listitem [ref=e794]:
              - heading [level=3] [ref=e795]:
                - button "01 Frontend Website Development Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript." [expanded] [ref=e796] [cursor=pointer]:
                  - generic [ref=e797]: "01"
                  - generic [ref=e802]:
                    - generic [ref=e803]: Frontend Website Development
                    - generic [ref=e804]: Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript.
              - region "01 Frontend Website Development Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript." [ref=e807]:
                - generic [ref=e808]:
                  - paragraph [ref=e809]: Thoughtfully structured frontend websites focused on readability, responsive layouts, accessible interactions, and maintainable code across devices.
                  - heading "Potential deliverables" [level=4] [ref=e810]
                  - list [ref=e811]:
                    - listitem [ref=e812]:
                      - generic [ref=e815]: Semantic, responsive HTML5 and CSS3 layouts
                    - listitem [ref=e816]:
                      - generic [ref=e819]: Tailwind CSS or Bootstrap component styling
                    - listitem [ref=e820]:
                      - generic [ref=e823]: Accessible navigation and interactive UI states
                    - listitem [ref=e824]:
                      - generic [ref=e827]: SEO-ready page structure and metadata
                  - generic "Relevant technologies" [ref=e828]:
                    - generic [ref=e829]: HTML5
                    - generic [ref=e830]: CSS3
                    - generic [ref=e831]: JavaScript ES6+
                    - generic [ref=e832]: Tailwind CSS
                  - generic [ref=e834]:
                    - 'link "Explore this service: Frontend Website Development" [ref=e835] [cursor=pointer]':
                      - /url: /services#frontend-development
                      - generic [ref=e836]: Explore this service
                    - link "Inquire about Frontend websites" [ref=e839] [cursor=pointer]:
                      - /url: /contact?service=frontend-development
            - listitem [ref=e840]:
              - heading [level=3] [ref=e841]:
                - button "02 React.js and Next.js Applications Modular React.js and Next.js web applications with TypeScript, structured state management, and REST API integration." [ref=e842] [cursor=pointer]:
                  - generic [ref=e843]: "02"
                  - generic [ref=e849]:
                    - generic [ref=e850]: React.js and Next.js Applications
                    - generic [ref=e851]: Modular React.js and Next.js web applications with TypeScript, structured state management, and REST API integration.
              - paragraph [ref=e854]: Component-based React.js and Next.js interfaces designed for dashboards, workflows, course platforms, and interactive client-facing products.
              - heading [level=4] [ref=e855]: Potential deliverables
              - list [ref=e856]:
                - listitem [ref=e857]:
                  - generic [ref=e860]: Reusable React.js and Next.js components
                - listitem [ref=e861]:
                  - generic [ref=e864]: TypeScript types and structured state management
                - listitem [ref=e865]:
                  - generic [ref=e868]: REST API integration and data tables
                - listitem [ref=e869]:
                  - generic [ref=e872]: Interactive form validations and error states
              - generic [ref=e873]:
                - generic [ref=e874]: React.js
                - generic [ref=e875]: Next.js
                - generic [ref=e876]: TypeScript
                - generic [ref=e877]: REST APIs
              - paragraph [ref=e878]: API endpoints, authentication, and backend integration requirements depend on the agreed project brief.
              - generic [ref=e880]:
                - link [ref=e881] [cursor=pointer]:
                  - /url: /services#react-nextjs-applications
                  - generic [ref=e882]: Explore this service
                - link [ref=e885] [cursor=pointer]:
                  - /url: /contact?service=react-nextjs-applications
                  - text: Inquire about React & Next.js apps
            - listitem [ref=e886]:
              - heading [level=3] [ref=e887]:
                - button "03 Full-Stack Web Application Development Frontend-led web applications combining React.js and Next.js interfaces with REST APIs and foundational Python backend support." [ref=e888] [cursor=pointer]:
                  - generic [ref=e889]: "03"
                  - generic [ref=e894]:
                    - generic [ref=e895]: Full-Stack Web Application Development
                    - generic [ref=e896]: Frontend-led web applications combining React.js and Next.js interfaces with REST APIs and foundational Python backend support.
              - paragraph [ref=e899]: Coordinated web application development pairing modern React.js/Next.js frontends with REST API integration and core Python backend development for straightforward workflows.
              - heading [level=4] [ref=e900]: Potential deliverables
              - list [ref=e901]:
                - listitem [ref=e902]:
                  - generic [ref=e905]: Responsive React.js or Next.js user interface
                - listitem [ref=e906]:
                  - generic [ref=e909]: Core Python backend endpoints where scoped
                - listitem [ref=e910]:
                  - generic [ref=e913]: REST API integration and validation
                - listitem [ref=e914]:
                  - generic [ref=e917]: Docker-assisted local environment setup if agreed
              - generic [ref=e918]:
                - generic [ref=e919]: React.js
                - generic [ref=e920]: Next.js
                - generic [ref=e921]: Python
                - generic [ref=e922]: REST APIs
                - generic [ref=e923]: Docker
              - paragraph [ref=e924]: Backend capabilities are scoped honestly around core and basic Python backend development and REST API integration. Complex enterprise infrastructure requires dedicated backend scoping.
              - generic [ref=e926]:
                - link [ref=e927] [cursor=pointer]:
                  - /url: /services#fullstack-web-applications
                  - generic [ref=e928]: Explore this service
                - link [ref=e931] [cursor=pointer]:
                  - /url: /contact?service=fullstack-web-applications
                  - text: Inquire about Full-stack web apps
            - listitem [ref=e932]:
              - heading [level=3] [ref=e933]:
                - button "04 Business Websites and Landing Pages Clear, conversion-minded business websites and focused landing pages shaped around your services and audience." [ref=e934] [cursor=pointer]:
                  - generic [ref=e935]: "04"
                  - generic [ref=e941]:
                    - generic [ref=e942]: Business Websites and Landing Pages
                    - generic [ref=e943]: Clear, conversion-minded business websites and focused landing pages shaped around your services and audience.
              - paragraph [ref=e946]: Purpose-built business websites and landing pages that present your offering clearly, guide visitors to contact actions, and remain easy to navigate on every screen size.
              - heading [level=4] [ref=e947]: Potential deliverables
              - list [ref=e948]:
                - listitem [ref=e949]:
                  - generic [ref=e952]: Custom business or landing page layout
                - listitem [ref=e953]:
                  - generic [ref=e956]: Clear service, FAQ, and inquiry sections
                - listitem [ref=e957]:
                  - generic [ref=e960]: Contact form integration
                - listitem [ref=e961]:
                  - generic [ref=e964]: Responsive mobile and desktop layouts
              - generic [ref=e965]:
                - generic [ref=e966]: Next.js
                - generic [ref=e967]: React.js
                - generic [ref=e968]: Tailwind CSS
                - generic [ref=e969]: TypeScript
              - paragraph [ref=e970]: Design and implementation support clarity and usability without guaranteeing specific commercial or traffic metrics.
              - generic [ref=e972]:
                - link [ref=e973] [cursor=pointer]:
                  - /url: /services#business-websites
                  - generic [ref=e974]: Explore this service
                - link [ref=e977] [cursor=pointer]:
                  - /url: /contact?service=business-websites
                  - text: Inquire about Business websites
            - listitem [ref=e978]:
              - heading [level=3] [ref=e979]:
                - button "05 Responsive Website Redesign Modernize existing websites with updated UI hierarchy, CSS Grid/Flexbox responsiveness, and cleaner frontend structure." [ref=e980] [cursor=pointer]:
                  - generic [ref=e981]: "05"
                  - generic [ref=e986]:
                    - generic [ref=e987]: Responsive Website Redesign
                    - generic [ref=e988]: Modernize existing websites with updated UI hierarchy, CSS Grid/Flexbox responsiveness, and cleaner frontend structure.
              - paragraph [ref=e991]: Refresh outdated pages into responsive, well-spaced, accessible interfaces using modern CSS Grid, Flexbox, Tailwind CSS, or React components.
              - heading [level=4] [ref=e992]: Potential deliverables
              - list [ref=e993]:
                - listitem [ref=e994]:
                  - generic [ref=e997]: UI and typography modernization
                - listitem [ref=e998]:
                  - generic [ref=e1001]: Mobile, tablet, and desktop layout refactoring
                - listitem [ref=e1002]:
                  - generic [ref=e1005]: Accessibility and keyboard navigation improvements
                - listitem [ref=e1006]:
                  - generic [ref=e1009]: Cross-browser layout checks
              - generic [ref=e1010]:
                - generic [ref=e1011]: CSS Grid
                - generic [ref=e1012]: Flexbox
                - generic [ref=e1013]: Tailwind CSS
                - generic [ref=e1014]: React.js
              - paragraph [ref=e1015]: Redesign scope covers agreed pages and components rather than open-ended ongoing maintenance.
              - generic [ref=e1017]:
                - link [ref=e1018] [cursor=pointer]:
                  - /url: /services#responsive-redesign
                  - generic [ref=e1019]: Explore this service
                - link [ref=e1022] [cursor=pointer]:
                  - /url: /contact?service=responsive-redesign
                  - text: Inquire about Responsive redesign
            - listitem [ref=e1023]:
              - heading [level=3] [ref=e1024]:
                - button "06 Interactive UI and 3D Web Experiences Distinctive interactive interfaces and Three.js WebGL experiences with accessible fallbacks and reduced-motion respect." [ref=e1025] [cursor=pointer]:
                  - generic [ref=e1026]: "06"
                  - generic [ref=e1034]:
                    - generic [ref=e1035]: Interactive UI and 3D Web Experiences
                    - generic [ref=e1036]: Distinctive interactive interfaces and Three.js WebGL experiences with accessible fallbacks and reduced-motion respect.
              - paragraph [ref=e1039]: Explore interactive Three.js product or room previews, pointer-responsive visuals, and subtle UI transitions while keeping content fast, readable, and accessible.
              - heading [level=4] [ref=e1040]: Potential deliverables
              - list [ref=e1041]:
                - listitem [ref=e1042]:
                  - generic [ref=e1045]: Interactive Three.js WebGL scene integration
                - listitem [ref=e1046]:
                  - generic [ref=e1049]: Camera controls, hotspots, or visual showcase
                - listitem [ref=e1050]:
                  - generic [ref=e1053]: Subtle UI transitions and micro-interactions
                - listitem [ref=e1054]:
                  - generic [ref=e1057]: Static fallback and prefers-reduced-motion support
              - generic [ref=e1058]:
                - generic [ref=e1059]: Three.js
                - generic [ref=e1060]: JavaScript ES6+
                - generic [ref=e1061]: React.js
                - generic [ref=e1062]: CSS3
              - paragraph [ref=e1063]: Three.js features are planned against device performance budgets and include static fallbacks. GSAP motion is offered selectively as subtle enhancement.
              - generic [ref=e1065]:
                - link [ref=e1066] [cursor=pointer]:
                  - /url: /services#interactive-3d-experiences
                  - generic [ref=e1067]: Explore this service
                - link [ref=e1070] [cursor=pointer]:
                  - /url: /contact?service=interactive-3d-experiences
                  - text: Inquire about Interactive 3D & UI
          - generic [aria-hidden] [ref=e1071]: "Preview: Frontend websites"
        - link "Explore all services" [ref=e1072] [cursor=pointer]:
          - /url: /services
      - generic [ref=e1078]:
        - generic [ref=e1079]:
          - paragraph [ref=e1080]: Academic & Training
          - heading "Education & Certification." [level=2] [ref=e1081]
        - generic [ref=e1082]:
          - article [ref=e1083]:
            - generic [ref=e1084]:
              - paragraph [ref=e1086]: Education
              - heading "B.Sc. in Information Technology" [level=3] [ref=e1091]
              - paragraph [ref=e1092]: Mumbai University
            - paragraph [ref=e1093]: Graduated 2025
          - article [ref=e1094]:
            - generic [ref=e1095]:
              - paragraph [ref=e1097]: Certification
              - heading "Full Stack Python" [level=3] [ref=e1102]
              - paragraph [ref=e1103]: NetTech India, Kalyan (W)
            - paragraph [ref=e1104]: November 2025 – May 2026
      - region "Work Process" [ref=e1105]:
        - generic [ref=e1106]:
          - generic [ref=e1107]:
            - paragraph [ref=e1108]: How I Work
            - heading "From Your Vision To Reality" [level=2] [ref=e1109]:
              - generic [aria-hidden] [ref=e1110]: From
              - generic [aria-hidden] [ref=e1111]: Your
              - generic [aria-hidden] [ref=e1112]: Vision
              - emphasis [ref=e1113]:
                - generic [aria-hidden] [ref=e1114]: To
                - generic [aria-hidden] [ref=e1115]: Reality
            - paragraph [ref=e1116]: Six steps from the first discussion to an approved launch.
          - generic [ref=e1117]:
            - paragraph [aria-hidden] [ref=e1118]: 01 / 06
            - list [ref=e1120]:
              - listitem [ref=e1121]:
                - generic [aria-hidden] [ref=e1126]: "01"
                - generic [ref=e1127]:
                  - heading "Discovery and Requirements" [level=3] [ref=e1128]
                  - paragraph [ref=e1129]: Understand the business, audience and goals.
                  - paragraph [ref=e1130]: We review your existing digital presence, clarify what visitors need to do, and identify the functional requirements for the website.
                  - generic [ref=e1131]:
                    - generic [ref=e1132]:
                      - term [ref=e1133]: Developer
                      - definition [ref=e1134]: Lead discovery and document the requirements.
                    - generic [ref=e1135]:
                      - term [ref=e1136]: Client
                      - definition [ref=e1137]: Share business goals, audience insights and existing materials.
                  - list "Expected deliverables" [ref=e1138]:
                    - listitem [ref=e1139]: Requirements and initial scope
              - listitem [ref=e1140]:
                - generic [aria-hidden] [ref=e1145]: "02"
                - generic [ref=e1146]:
                  - heading "Planning and Proposal" [level=3] [ref=e1147]
                  - paragraph [ref=e1148]: Agree on the scope before design begins.
                  - paragraph [ref=e1149]: I map the pages and features, propose a technical approach, and outline deliverables, estimated milestones and costs.
                  - generic [ref=e1150]:
                    - generic [ref=e1151]:
                      - term [ref=e1152]: Developer
                      - definition [ref=e1153]: Prepare the sitemap, technical approach and proposal.
                    - generic [ref=e1154]:
                      - term [ref=e1155]: Client
                      - definition [ref=e1156]: Confirm priorities and approve the proposal.
                  - list "Expected deliverables" [ref=e1157]:
                    - listitem [ref=e1158]: Sitemap and project proposal
              - listitem [ref=e1159]:
                - generic [aria-hidden] [ref=e1167]: "03"
                - generic [ref=e1168]:
                  - heading "UI/UX Design" [level=3] [ref=e1169]
                  - paragraph [ref=e1170]: Turn the brief into a responsive visual direction.
                  - paragraph [ref=e1171]: I explore layouts, typography and color around your brand, then refine the direction with your feedback.
                  - generic [ref=e1172]:
                    - generic [ref=e1173]:
                      - term [ref=e1174]: Developer
                      - definition [ref=e1175]: Design the interfaces and prepare a prototype where scoped.
                    - generic [ref=e1176]:
                      - term [ref=e1177]: Client
                      - definition [ref=e1178]: Review the direction and share consolidated feedback.
                  - list "Expected deliverables" [ref=e1179]:
                    - listitem [ref=e1180]: Approved visual direction
              - listitem [ref=e1181]:
                - generic [aria-hidden] [ref=e1187]: "04"
                - generic [ref=e1188]:
                  - heading "Development" [level=3] [ref=e1189]
                  - paragraph [ref=e1190]: Build the approved design and functionality.
                  - paragraph [ref=e1191]: I implement responsive pages and integrate content, motion and any backend or API work included in the proposal.
                  - generic [ref=e1192]:
                    - generic [ref=e1193]:
                      - term [ref=e1194]: Developer
                      - definition [ref=e1195]: Build the agreed features and prepare a development version.
                    - generic [ref=e1196]:
                      - term [ref=e1197]: Client
                      - definition [ref=e1198]: Supply approved content and integration access where needed.
                  - list "Expected deliverables" [ref=e1199]:
                    - listitem [ref=e1200]: Functional development version
              - listitem [ref=e1201]:
                - generic [aria-hidden] [ref=e1206]: "05"
                - generic [ref=e1207]:
                  - heading "Testing and Client Review" [level=3] [ref=e1208]
                  - paragraph [ref=e1209]: Check the site across screens and browsers.
                  - paragraph [ref=e1210]: I review functionality, accessibility and performance, then incorporate client feedback within the agreed revision scope.
                  - generic [ref=e1211]:
                    - generic [ref=e1212]:
                      - term [ref=e1213]: Developer
                      - definition [ref=e1214]: Test key flows and address agreed issues.
                    - generic [ref=e1215]:
                      - term [ref=e1216]: Client
                      - definition [ref=e1217]: Review the site and confirm launch readiness.
                  - list "Expected deliverables" [ref=e1218]:
                    - listitem [ref=e1219]: Reviewed website and launch approval
              - listitem [ref=e1220]:
                - generic [aria-hidden] [ref=e1227]: "06"
                - generic [ref=e1228]:
                  - heading "Launch and Support" [level=3] [ref=e1229]
                  - paragraph [ref=e1230]: Deploy the approved site and hand it over.
                  - paragraph [ref=e1231]: I verify the live site and provide the handover and post-launch support specified in the proposal.
                  - generic [ref=e1232]:
                    - generic [ref=e1233]:
                      - term [ref=e1234]: Developer
                      - definition [ref=e1235]: Deploy, verify and provide the agreed handover.
                    - generic [ref=e1236]:
                      - term [ref=e1237]: Client
                      - definition [ref=e1238]: Confirm launch access and sign off against the proposal.
                  - list "Expected deliverables" [ref=e1239]:
                    - listitem [ref=e1240]: Verified deployment and agreed handover
                  - paragraph [ref=e1241]: Domain setup, documentation and ongoing support depend on the proposal.
      - region "Pricing" [ref=e1242]:
        - generic [ref=e1243]:
          - generic [ref=e1244]:
            - paragraph [ref=e1245]: Investment
            - heading "Exceptional Quality Thoughtful Pricing" [level=2] [ref=e1246]:
              - generic [aria-hidden] [ref=e1247]: Exceptional
              - generic [aria-hidden] [ref=e1248]: Quality
              - emphasis [ref=e1249]:
                - generic [aria-hidden] [ref=e1250]: Thoughtful
                - generic [aria-hidden] [ref=e1251]: Pricing
            - paragraph [ref=e1252]: Flexible website scopes, with costs agreed in the proposal.
          - generic [ref=e1253]:
            - article [ref=e1255]:
              - generic [aria-hidden] [ref=e1257]: "01"
              - heading "Starter Website" [level=3] [ref=e1258]
              - paragraph [ref=e1259]: A focused web presence for individuals and local service businesses.
              - paragraph [ref=e1260]: Custom Pricing
              - paragraph [ref=e1261]: Typically 1–3 pages
              - generic [ref=e1263]:
                - paragraph [ref=e1264]: Included
                - list [ref=e1265]:
                  - listitem [ref=e1266]: Responsive layouts
                  - listitem [ref=e1269]: Basic SEO metadata
                  - listitem [ref=e1272]: Contact integration
                  - listitem [ref=e1275]: Deployment assistance
              - link "Review package scope" [ref=e1278] [cursor=pointer]:
                - /url: /pricing#starter
              - link "Inquire about Starter Website" [ref=e1282] [cursor=pointer]:
                - /url: /contact?package=starter
            - article [ref=e1287]:
              - generic [ref=e1288]:
                - generic [aria-hidden] [ref=e1289]: "02"
                - paragraph [ref=e1290]: Featured Package
              - heading "Business Website" [level=3] [ref=e1291]
              - paragraph [ref=e1292]: A broader site with a custom visual direction and room for service content.
              - paragraph [ref=e1293]: Custom Pricing
              - paragraph [ref=e1294]: Typically 5–7 pages
              - generic [ref=e1296]:
                - paragraph [ref=e1297]: Included
                - list [ref=e1298]:
                  - listitem [ref=e1299]: Responsive layouts
                  - listitem [ref=e1302]: Custom UI/UX
                  - listitem [ref=e1305]: Basic SEO metadata
                  - listitem [ref=e1308]: Contact integration
                  - listitem [ref=e1311]: Deployment assistance
              - link "Review package scope" [ref=e1314] [cursor=pointer]:
                - /url: /pricing#business
              - link "Inquire about Business Website" [ref=e1318] [cursor=pointer]:
                - /url: /contact?package=business
            - article [ref=e1323]:
              - generic [aria-hidden] [ref=e1325]: "03"
              - heading "Custom Premium Website" [level=3] [ref=e1326]
              - paragraph [ref=e1327]: A bespoke website or application shaped around an agreed technical brief.
              - paragraph [ref=e1328]: Custom Pricing
              - paragraph [ref=e1329]: Defined in the proposal
              - generic [ref=e1331]:
                - paragraph [ref=e1332]: Included
                - list [ref=e1333]:
                  - listitem [ref=e1334]: Responsive layouts
                  - listitem [ref=e1337]: Custom UI/UX
                  - listitem [ref=e1340]: Basic SEO metadata
                  - listitem [ref=e1343]: Deployment assistance
              - link "Review package scope" [ref=e1346] [cursor=pointer]:
                - /url: /pricing#premium
              - link "Inquire about Custom Premium Website" [ref=e1350] [cursor=pointer]:
                - /url: /contact?package=premium
          - complementary [ref=e1354]:
            - heading "Every Great Project Starts With a Conversation" [level=2] [ref=e1355]
            - paragraph [ref=e1356]: Custom functionality and add-ons are scoped in a written quotation.
            - link "Discuss a Custom Quote" [ref=e1357] [cursor=pointer]:
              - /url: /contact?type=custom
            - link "View Pricing Details" [ref=e1361] [cursor=pointer]:
              - /url: /pricing
      - region "Frequently asked questions" [ref=e1365]:
        - generic [ref=e1366]:
          - generic [ref=e1367]:
            - paragraph [ref=e1368]: Frequently Asked Questions
            - heading "Your Questions Answered" [level=2] [ref=e1369]:
              - generic [aria-hidden] [ref=e1370]: Your
              - generic [aria-hidden] [ref=e1371]: Questions
              - emphasis [ref=e1372]:
                - generic [aria-hidden] [ref=e1373]: Answered
            - paragraph [ref=e1374]: What to expect before, during and after a website project.
            - link "Ask about your project" [ref=e1375] [cursor=pointer]:
              - /url: /contact
          - generic [ref=e1376]:
            - group "Filter questions" [ref=e1377]:
              - button "All Questions" [pressed] [ref=e1378]
              - button "Pricing" [ref=e1379]
              - button "General" [ref=e1380]
              - button "Development" [ref=e1381]
              - button "Creative Animations" [ref=e1382]
              - button "Hosting and Deployment" [ref=e1383]
              - button "Support" [ref=e1384]
            - paragraph [ref=e1385]: 8 questions
            - list [ref=e1386]:
              - listitem [ref=e1387]:
                - heading [level=3] [ref=e1388]:
                  - button "How much does a website cost?" [expanded] [ref=e1389]:
                    - generic [aria-hidden] [ref=e1390]: "01"
                    - text: How much does a website cost?
                - region "How much does a website cost?" [ref=e1392]:
                  - paragraph [ref=e1394]: The quote depends on the pages, design, integrations and content required. The proposal identifies costs and any separately billed items.
              - listitem [ref=e1395]:
                - heading [level=3] [ref=e1396]:
                  - button "How long does website development take?" [ref=e1397]:
                    - generic [aria-hidden] [ref=e1398]: "02"
                    - text: How long does website development take?
                - paragraph [ref=e1400]: The timeline depends on scope, content readiness and review cycles. The proposal outlines estimated milestones.
              - listitem [ref=e1401]:
                - heading [level=3] [ref=e1402]:
                  - button "What information is required to start a project?" [ref=e1403]:
                    - generic [aria-hidden] [ref=e1404]: "03"
                    - text: What information is required to start a project?
                - paragraph [ref=e1406]: Share your business goals, audience, required pages or features, existing branding and any launch constraints.
              - listitem [ref=e1407]:
                - heading [level=3] [ref=e1408]:
                  - button "Will my website be mobile-friendly?" [ref=e1409]:
                    - generic [aria-hidden] [ref=e1410]: "04"
                    - text: Will my website be mobile-friendly?
                - paragraph [ref=e1412]: Responsive layouts are part of the proposed website scope. Key pages and flows are checked across screen sizes.
              - listitem [ref=e1413]:
                - heading [level=3] [ref=e1414]:
                  - button "Do you create animated and interactive 3D websites?" [ref=e1415]:
                    - generic [aria-hidden] [ref=e1416]: "05"
                    - text: Do you create animated and interactive 3D websites?
                - paragraph [ref=e1418]: Motion and 3D can be scoped when they support the experience. Device capabilities, performance and a reduced-motion alternative inform the implementation.
              - listitem [ref=e1419]:
                - heading [level=3] [ref=e1420]:
                  - button "Do you provide domain and hosting?" [ref=e1421]:
                    - generic [aria-hidden] [ref=e1422]: "06"
                    - text: Do you provide domain and hosting?
                - paragraph [ref=e1424]: Deployment assistance can be scoped in the proposal. Hosting, domains and third-party services are billed separately unless the proposal specifies otherwise.
              - listitem [ref=e1425]:
                - heading [level=3] [ref=e1426]:
                  - button "How many revisions are included?" [ref=e1427]:
                    - generic [aria-hidden] [ref=e1428]: "07"
                    - text: How many revisions are included?
                - paragraph [ref=e1430]: The proposal defines the revision rounds, what they cover, and how requests beyond the agreed scope are handled.
              - listitem [ref=e1431]:
                - heading [level=3] [ref=e1432]:
                  - button "Do you provide post-launch support?" [ref=e1433]:
                    - generic [aria-hidden] [ref=e1434]: "08"
                    - text: Do you provide post-launch support?
                - paragraph [ref=e1436]: The proposal identifies any handover or support included and how ongoing maintenance can be quoted separately.
      - region "Create Something Exceptional" [ref=e1437]:
        - generic [ref=e1438]:
          - generic [ref=e1439]:
            - paragraph [ref=e1440]: Get in Touch
            - heading "Create Something Exceptional" [level=2] [ref=e1442]:
              - generic [aria-hidden] [ref=e1444]: Create
              - generic [aria-hidden] [ref=e1446]: Something
              - emphasis [ref=e1449]: Exceptional
            - paragraph [ref=e1450]: Share your goals, scope, and budget to start a conversation about your website.
            - generic [ref=e1451]:
              - link "sanchitpawar53@gmail.com" [ref=e1452] [cursor=pointer]:
                - /url: mailto:sanchitpawar53@gmail.com
              - link "+91 9923960081" [ref=e1456] [cursor=pointer]:
                - /url: tel:+919923960081
              - paragraph [ref=e1459]: Thane, Maharashtra, India
              - paragraph [ref=e1463]: Available for new projects
          - generic [ref=e1464]:
            - status [ref=e1465]: Online inquiries are currently unavailable.
            - form "Project inquiry" [ref=e1466]:
              - group "Project inquiry details" [ref=e1467]:
                - paragraph [ref=e1469]: Fields marked * are required.
                - generic [ref=e1470]:
                  - generic [ref=e1471]:
                    - generic [ref=e1472]: Full name *
                    - textbox "Full name" [disabled] [ref=e1473]
                  - generic [ref=e1474]:
                    - generic [ref=e1475]: Email address *
                    - textbox "Email address" [disabled] [ref=e1476]
                  - generic [ref=e1477]:
                    - generic [ref=e1478]: Project type *
                    - combobox "Project type" [disabled] [ref=e1479]:
                      - option "Choose a service" [disabled] [selected]
                      - option "Frontend Website Development" [disabled]
                      - option "React.js and Next.js Applications" [disabled]
                      - option "Full-Stack Web Application Development" [disabled]
                      - option "Business Websites and Landing Pages" [disabled]
                      - option "Responsive Website Redesign" [disabled]
                      - option "Interactive UI and 3D Web Experiences" [disabled]
                      - option "Other" [disabled]
                  - generic [ref=e1480]:
                    - generic [ref=e1481]: Estimated budget *
                    - combobox "Estimated budget" [disabled] [ref=e1482]:
                      - option "Choose a range" [disabled] [selected]
                      - option "Below INR 5,000" [disabled]
                      - option "INR 5,000–10,000" [disabled]
                      - option "INR 10,000–25,000" [disabled]
                      - option "INR 25,000–50,000" [disabled]
                      - option "INR 50,000 and above" [disabled]
                      - option "Need a custom quotation" [disabled]
                  - generic [ref=e1483]:
                    - generic [ref=e1484]: Phone or WhatsApp (optional)
                    - textbox "Phone or WhatsApp (optional)" [disabled] [ref=e1485]
                  - generic [ref=e1486]:
                    - generic [ref=e1487]: Business or brand (optional)
                    - textbox "Business or brand (optional)" [disabled] [ref=e1488]
                  - generic [ref=e1489]:
                    - generic [ref=e1490]: Existing website (optional)
                    - textbox "Existing website (optional)" [disabled] [ref=e1491]:
                      - /placeholder: https://
                  - generic [ref=e1492]:
                    - generic [ref=e1493]: Preferred timeline (optional)
                    - combobox "Preferred timeline (optional)" [disabled] [ref=e1494]:
                      - option "Choose a preference" [disabled] [selected]
                      - option "Within one week" [disabled]
                      - option "Two to four weeks" [disabled]
                      - option "One to two months" [disabled]
                      - option "Flexible" [disabled]
                      - option "Need to discuss" [disabled]
                  - generic [ref=e1495]:
                    - generic [ref=e1496]: Pricing package (optional)
                    - combobox "Pricing package (optional)" [disabled] [ref=e1497]:
                      - option "No package selected" [disabled] [selected]
                      - option "Starter Website" [disabled]
                      - option "Business Website" [disabled]
                      - option "Custom Premium Website" [disabled]
                - generic [ref=e1498]:
                  - generic [ref=e1499]: Project description *
                  - textbox "Project description" [disabled] [ref=e1500]
                  - paragraph [ref=e1501]: Share the goals, key features and any constraints.
                - generic [aria-hidden]:
                  - text: Leave blank
                  - textbox [disabled]
                - paragraph [ref=e1502]:
                  - text: Your information is used to review and respond to your inquiry. See the
                  - link "Privacy Policy" [ref=e1503] [cursor=pointer]:
                    - /url: /privacy-policy
                  - text: .
                - generic [ref=e1504]:
                  - checkbox "I acknowledge the privacy notice." [disabled] [ref=e1505]
                  - text: I acknowledge the privacy notice.
                - button "Send Project Inquiry" [disabled] [ref=e1506]
  - contentinfo [ref=e1510]:
    - generic [ref=e1511]:
      - generic [ref=e1512]:
        - paragraph [ref=e1513]: Sanchit Pawar
        - heading "Let’s Work Together" [level=2] [ref=e1514]:
          - generic [aria-hidden] [ref=e1515]: Let’s
          - generic [aria-hidden] [ref=e1516]: Work
          - emphasis [ref=e1517]:
            - generic [aria-hidden] [ref=e1518]: Together
        - link "Start a Project" [ref=e1519] [cursor=pointer]:
          - /url: /contact
      - generic [ref=e1523]:
        - navigation "Footer navigation" [ref=e1524]:
          - heading "Explore" [level=2] [ref=e1525]
          - list [ref=e1526]:
            - listitem [ref=e1527]:
              - link "Home" [ref=e1528] [cursor=pointer]:
                - /url: /
                - generic [ref=e1530]:
                  - generic [ref=e1531]: Home
                  - generic [aria-hidden] [ref=e1532]: Home
            - listitem [ref=e1533]:
              - link "About" [ref=e1534] [cursor=pointer]:
                - /url: /about
                - generic [ref=e1536]:
                  - generic [ref=e1537]: About
                  - generic [aria-hidden] [ref=e1538]: About
            - listitem [ref=e1539]:
              - link "Services" [ref=e1540] [cursor=pointer]:
                - /url: /services
                - generic [ref=e1542]:
                  - generic [ref=e1543]: Services
                  - generic [aria-hidden] [ref=e1544]: Services
            - listitem [ref=e1545]:
              - link "Projects" [ref=e1546] [cursor=pointer]:
                - /url: /projects
                - generic [ref=e1548]:
                  - generic [ref=e1549]: Projects
                  - generic [aria-hidden] [ref=e1550]: Projects
            - listitem [ref=e1551]:
              - link "Pricing" [ref=e1552] [cursor=pointer]:
                - /url: /pricing
                - generic [ref=e1554]:
                  - generic [ref=e1555]: Pricing
                  - generic [aria-hidden] [ref=e1556]: Pricing
            - listitem [ref=e1557]:
              - link "Contact" [ref=e1558] [cursor=pointer]:
                - /url: /contact
                - generic [ref=e1560]:
                  - generic [ref=e1561]: Contact
                  - generic [aria-hidden] [ref=e1562]: Contact
            - listitem [ref=e1563]:
              - link "Experience" [ref=e1564] [cursor=pointer]:
                - /url: /#experience
                - generic [ref=e1566]:
                  - generic [ref=e1567]: Experience
                  - generic [aria-hidden] [ref=e1568]: Experience
            - listitem [ref=e1569]:
              - link "Skills" [ref=e1570] [cursor=pointer]:
                - /url: /#skills
                - generic [ref=e1572]:
                  - generic [ref=e1573]: Skills
                  - generic [aria-hidden] [ref=e1574]: Skills
            - listitem [ref=e1575]:
              - link "Education" [ref=e1576] [cursor=pointer]:
                - /url: /#education
                - generic [ref=e1578]:
                  - generic [ref=e1579]: Education
                  - generic [aria-hidden] [ref=e1580]: Education
        - navigation "Footer services" [ref=e1581]:
          - heading "Services" [level=2] [ref=e1582]
          - list [ref=e1583]:
            - listitem [ref=e1584]:
              - link "Frontend websites" [ref=e1585] [cursor=pointer]:
                - /url: /services#frontend-development
            - listitem [ref=e1586]:
              - link "React & Next.js apps" [ref=e1587] [cursor=pointer]:
                - /url: /services#react-nextjs-applications
            - listitem [ref=e1588]:
              - link "Full-stack web apps" [ref=e1589] [cursor=pointer]:
                - /url: /services#fullstack-web-applications
            - listitem [ref=e1590]:
              - link "Business websites" [ref=e1591] [cursor=pointer]:
                - /url: /services#business-websites
            - listitem [ref=e1592]:
              - link "Responsive redesign" [ref=e1593] [cursor=pointer]:
                - /url: /services#responsive-redesign
            - listitem [ref=e1594]:
              - link "Interactive 3D & UI" [ref=e1595] [cursor=pointer]:
                - /url: /services#interactive-3d-experiences
        - navigation "Contact and social links" [ref=e1596]:
          - heading "Connect" [level=2] [ref=e1597]
          - list [ref=e1598]:
            - listitem [ref=e1599]:
              - link "GitHub (opens in a new tab)" [ref=e1600] [cursor=pointer]:
                - /url: https://github.com/san142004
                - generic [ref=e1605]:
                  - generic [ref=e1606]: GitHub
                  - generic [aria-hidden] [ref=e1607]: GitHub
                - generic [ref=e1608]: (opens in a new tab)
            - listitem [ref=e1609]:
              - link "+91 9923960081" [ref=e1610] [cursor=pointer]:
                - /url: tel:+919923960081
                - generic [ref=e1613]:
                  - generic [ref=e1614]: +91 9923960081
                  - generic [aria-hidden] [ref=e1615]: +91 9923960081
            - listitem [ref=e1616]:
              - link "sanchitpawar53@gmail.com" [ref=e1617] [cursor=pointer]:
                - /url: mailto:sanchitpawar53@gmail.com
                - generic [ref=e1621]:
                  - generic [ref=e1622]: sanchitpawar53@gmail.com
                  - generic [aria-hidden] [ref=e1623]: sanchitpawar53@gmail.com
      - generic [ref=e1624]:
        - paragraph [ref=e1625]: © 2026 Sanchit Pawar
        - link "Privacy Policy" [ref=e1626] [cursor=pointer]:
          - /url: /privacy-policy
        - link "Back to top" [ref=e1627] [cursor=pointer]:
          - /url: "#site-top"
  - generic [ref=e1632]:
    - generic [ref=e1633]: Drag to move the badge to another corner. To move it with a keyboard, open Preferences and choose Position.
    - button "Open Next.js Dev Tools" [ref=e1636]
  - alert [ref=e1640]
```

# Test source

```ts
  1   | import { expect, test } from "@playwright/test";
  2   | 
  3   | test("homepage services section and Services navigation destination work", async ({
  4   |   page,
  5   | }) => {
  6   |   await page.goto("/");
  7   |   await expect(page.locator("#services")).toBeAttached();
  8   |   await page.getByRole("button", { name: "Open menu" }).click();
  9   |   const servicesLink = page
  10  |     .getByRole("dialog")
  11  |     .getByRole("link", { name: /Services/ });
> 12  |   await expect(servicesLink).toHaveAttribute("href", "/services");
      |                              ^ Error: expect(locator).toHaveAttribute(expected) failed
  13  |   await page.keyboard.press("Escape");
  14  | });
  15  | 
  16  | test("service accordion updates accessible state and service anchors resolve", async ({
  17  |   page,
  18  | }) => {
  19  |   const errors: string[] = [];
  20  |   page.on("console", (message) => {
  21  |     if (message.type() === "error") errors.push(message.text());
  22  |   });
  23  |   page.on("pageerror", (error) => errors.push(error.message));
  24  |   await page.goto("/services");
  25  |   await expect(page.locator("[data-preloader]")).toHaveCount(0);
  26  |   const accordion = page.locator(".services-overview-section");
  27  |   const frontend = accordion.getByRole("button", {
  28  |     name: /Frontend Website Development/,
  29  |   });
  30  |   const reactApps = accordion.getByRole("button", {
  31  |     name: /React.js and Next.js Applications/,
  32  |   });
  33  |   await reactApps.click();
  34  |   await expect(reactApps).toHaveAttribute("aria-expanded", "true");
  35  |   await expect(frontend).toHaveAttribute("aria-expanded", "false");
  36  |   await expect(page.locator("#react-nextjs-applications")).toBeAttached();
  37  |   await expect(
  38  |     accordion
  39  |       .getByRole("region", { name: /React.js and Next.js Applications/ })
  40  |       .getByRole("link", { name: /Explore this service/ }),
  41  |   ).toHaveAttribute("href", "/services#react-nextjs-applications");
  42  |   await reactApps.focus();
  43  |   await page.keyboard.press("Enter");
  44  |   await expect(reactApps).toHaveAttribute("aria-expanded", "false");
  45  |   expect(errors).toEqual([]);
  46  |   await page.keyboard.press("Space");
  47  |   await expect(reactApps).toHaveAttribute("aria-expanded", "true");
  48  |   await page.keyboard.press("Enter");
  49  |   await expect(reactApps).toHaveAttribute("aria-expanded", "false");
  50  | });
  51  | 
  52  | test("mobile service presentation has inline previews and no horizontal overflow", async ({
  53  |   page,
  54  | }) => {
  55  |   await page.setViewportSize({ width: 320, height: 800 });
  56  |   await page.goto("/services");
  57  |   const trigger = page
  58  |     .getByRole("button", { name: /Frontend Website Development/ })
  59  |     .first();
  60  |   await trigger.click();
  61  |   await expect(
  62  |     page.locator(".service-inline-preview img").first(),
  63  |   ).toBeAttached();
  64  |   const overflow = await page.evaluate(
  65  |     () =>
  66  |       document.documentElement.scrollWidth >
  67  |       document.documentElement.clientWidth,
  68  |   );
  69  |   expect(overflow).toBe(false);
  70  | });
  71  | 
  72  | test("services development preview is available", async ({ page }) => {
  73  |   await page.goto("/dev/services");
  74  |   await expect(
  75  |     page.getByRole("heading", { name: "Service interactions" }),
  76  |   ).toBeVisible();
  77  |   const replay = page.getByRole("button", { name: /Replay line motion/ });
  78  |   await expect(replay).toBeVisible();
  79  |   await replay.click();
  80  |   await page.locator(".dev-fallback-sample").scrollIntoViewIfNeeded();
  81  |   await expect(
  82  |     page.getByRole("img", {
  83  |       name: "Abstract concept preview for Fallback preview",
  84  |     }),
  85  |   ).toBeVisible();
  86  | });
  87  | 
  88  | test("captures Phase 5 visual checkpoints", async ({ page }) => {
  89  |   test.setTimeout(120_000);
  90  |   await page.setViewportSize({ width: 1440, height: 1000 });
  91  |   await page.goto("/");
  92  |   await expect(page.locator("[data-preloader]")).toHaveCount(0);
  93  |   await page.locator("#services").screenshot({
  94  |     path: "artifacts/phase5/home-services-desktop.png",
  95  |   });
  96  |   const firstRow = page
  97  |     .locator("#services")
  98  |     .getByRole("button", { name: /Frontend Website Development/ });
  99  |   await firstRow.hover();
  100 |   await expect(page.locator("#services .service-hover-preview")).toBeVisible();
  101 |   await page.locator("#services").screenshot({
  102 |     path: "artifacts/phase5/home-services-hover-preview.png",
  103 |   });
  104 | 
  105 |   await page.goto("/services");
  106 |   await expect(page.locator("[data-preloader]")).toHaveCount(0);
  107 |   await page.locator(".services-overview-section").screenshot({
  108 |     path: "artifacts/phase5/services-accordion-expanded.png",
  109 |   });
  110 |   await page.screenshot({
  111 |     path: "artifacts/phase5/services-page-desktop.png",
  112 |     fullPage: true,
```