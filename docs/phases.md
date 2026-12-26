# Development Roadmap (`phases.md`)

This project follows a strict, 17-phase incremental workflow (Phase 0 – Phase 16). Each phase must meet its **Acceptance Criteria** and **Definition of Done** before moving to the next.

---

## Phase 0: Reference Analysis and Documentation
- **Status:** `Completed (Screenshots Blocked)`
- **Objectives:** Analyze `Reference/` completely and establish all foundational project documentation inside `Portfolio/`.
- **Prerequisites:** Access to `Reference/` and `Portfolio/`.
- **Task Checklist:**
  - [x] Inspect `Reference/index.html`, `Reference/style.css`, `Reference/README.md`, and `Reference/Assets/`.
  - [x] Document design tokens, layout, animations, APIs, SEO, and bugs.
  - [x] Create `AGENTS.md`, `README.md`, and all `docs/*.md` files.
  - [ ] Capture desktop & mobile reference screenshots in `docs/reference-screenshots/` *(Blocked: Chrome `DevToolsActivePort` unavailable)*.
- **Expected Files:** `AGENTS.md`, `README.md`, `docs/project.md`, `docs/progress.md`, `docs/phases.md`, `docs/design.md`, `docs/prd.md`, `docs/architecture.md`, `docs/memory.md`, `docs/learning.md`.
- **Implementation Approach:** Static code analysis + local server visual check.
- **Testing Requirements:** Verify all 10 documentation files exist, are non-empty, and accurately reflect `Reference/`.
- **Acceptance Criteria:** Every required doc is populated with project-specific specs; no React/Vite code created yet.
- **Definition of Done:** Documentation committed/saved in `Portfolio/` and user approves moving to Phase 1.

---

## Phase 1: React, Vite and Tailwind Setup
- **Status:** `Completed`
- **Objectives:** Initialize a clean Vite + React (JSX) project in `Portfolio/`, configure Tailwind CSS, Remix Icons, and Google Fonts (`Space Grotesk`, `JetBrains Mono`), and initialize Git.
- **Prerequisites:** Phase 0 approved; Node.js installed (`v24.12.0` verified).
- **Task Checklist:**
  - [x] Scaffold Vite React (JavaScript) app inside `Portfolio/` without overwriting `docs/`, `AGENTS.md`, or `README.md`.
  - [x] Install `tailwindcss` (`4.3.5` with `@tailwindcss/vite`), `remixicon` (`4.9.1`), and ESLint (`9.39.5`) (Framer Motion deferred until needed).
  - [x] Configure Google Fonts (`Space Grotesk` 300–800, `JetBrains Mono` 400/700/800) in `index.html`.
  - [x] Create `.env.example` and `.gitignore` (ensuring `.env` is ignored).
  - [x] Verify dev server (`npm run dev`), ESLint (`npm run lint`), and production build (`npm run build`).
- **Expected Files:** `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles/globals.css`, `.gitignore`, `.env.example`.
- **Implementation Approach:** Clean manual scaffold in `Portfolio/` preserving existing `docs/`, `AGENTS.md`, and `README.md`.
- **Testing Requirements:** `npm run lint` and `npm run build` succeed with 0 errors; dev server renders verification screen at `http://localhost:5173/`.
- **Acceptance Criteria:** Clean build, Tailwind utility classes work, Remix Icons imported, Git initialized inside `Portfolio/`.
- **Definition of Done:** Verified dev, lint, & build output + docs updated.

---

## Phase 2: Design System and Global Styling
- **Status:** `Completed`
- **Objectives:** Translate every color, shadow, font, grid background, marquee keyframe, glitch animation, and reveal rule from `docs/design.md` into Tailwind config and global CSS.
- **Prerequisites:** Phase 1 complete.
- **Task Checklist:**
  - [x] Configure all `neo-*` colors, `display`/`mono` font families, and `hard*` box shadows (`src/styles/tokens.css`).
  - [x] Implement `body` dot-and-grid background (`#FFFDF5`, `40px` dots + `100px` grid) and dark grid (`src/styles/patterns.css`).
  - [x] Implement `.marquee-container`, `.marquee-content`, `@keyframes scroll`, `@keyframes scroll-reverse` (`src/styles/animations.css`).
  - [x] Implement `.glitch-hover` and `@keyframes glitch-anim`.
  - [x] Implement `.reveal` / `.reveal.active` and `.text-stroke-black` utility classes (`src/styles/utilities.css`).
  - [x] Implement `selection:bg-neo-black selection:text-neo-yellow` and `scroll-smooth`.
- **Expected Files:** `src/styles/tokens.css`, `src/styles/patterns.css`, `src/styles/animations.css`, `src/styles/utilities.css`, `src/styles/globals.css`, `src/components/dev/DesignSystemPreview.jsx`.
- **Implementation Approach:** Mirror `Reference/style.css` and `Reference/index.html` Tailwind config 1:1 using Tailwind v4 `@theme`.
- **Testing Requirements:** `npm run lint` and `npm run build` pass; temporary preview renders all tokens.
- **Acceptance Criteria:** Exact HEX colors, shadow offsets, and animations match `docs/design.md`.
- **Definition of Done:** Global styles active and verified + docs updated.

---

## Phase 3: Component Architecture and Data Layer
- **Status:** `Completed`
- **Objectives:** Create the modular folder structure, centralized `src/data/portfolio.js` data file, and reusable common/layout UI primitives.
- **Prerequisites:** Phase 2 complete.
- **Task Checklist:**
  - [x] Create `src/data/portfolio.js` containing Vishesh's confirmed info, `VITE_*` env integration, and `null`/pending placeholders for unconfirmed fields.
  - [x] Create reusable components in `src/components/common/` (`NeoButton.jsx`, `NeoCard.jsx`, `SectionHeading.jsx`, `SocialLink.jsx`) and `src/components/layout/SectionContainer.jsx`.
  - [x] Fix invalid `Space Grotesk` weight `800` in `index.html`.
  - [x] Extend `DesignSystemPreview.jsx` to verify dynamic data rendering and missing-asset/disabled-link fallbacks.
- **Expected Files:** `src/data/portfolio.js`, `src/components/common/*.jsx`, `src/components/layout/SectionContainer.jsx`, `src/components/dev/DesignSystemPreview.jsx`.
- **Implementation Approach:** Data-driven architecture with props, array `.map()`, and graceful fallbacks; defer custom hooks/API services until their respective phases (Phases 7 & 11).
- **Testing Requirements:** `npm run lint` and `npm run build` succeed with 0 errors; `portfolio.js` exports valid structured data with zero Reference personal info.
- **Acceptance Criteria:** Clean separation of data and reusable UI primitives.
- **Definition of Done:** Verified + docs updated.

---

## Phase 4: Navbar and Hero Section
- **Status:** `Completed`
- **Objectives:** Build the fixed Neo-Brutalist `Navbar`, `Hero` section, and `Marquee` banner matching `Reference/` pixel-for-pixel, and remove `DesignSystemPreview` from the production UI.
- **Prerequisites:** Phase 3 complete.
- **Task Checklist:**
  - [x] Build `Navbar.jsx` with `VISHESH.exe` brand button, `/ABOUT`, `/SKILLS`, `/LOGS`, `/WORK`, `HIRE ME` links, and accessible mobile menu fallback.
  - [x] Build `Hero.jsx` with floating geometric shapes (`animate-bounce`, `animate-pulse`), `CODE` watermark, `SYSTEM STATUS: ONLINE` tilted badge, `FULL STACK DEVELOPER` stroke heading, rotated yellow tagline box, `VIEW DATABASE` & `DOWNLOAD CV` buttons.
  - [x] Build `Marquee.jsx` (`bg-neo-blue`, `border-b-4 border-black`, seamless duplicated marquee text with `aria-hidden` on duplicate).
  - [x] Update `App.jsx` so portfolio is default and `DesignSystemPreview` is dev-only (`?preview=design`).
- **Expected Files:** `src/components/layout/Navbar.jsx`, `src/components/sections/Hero.jsx`, `src/components/common/Marquee.jsx`, `src/App.jsx`.
- **Implementation Approach:** Match Tailwind classes, rotations (`rotate-[-2deg]`, `rotate-1`, `rotate-12`), and hover translations (`hover:translate-x-1 hover:translate-y-1 hover:shadow-none`).
- **Testing Requirements:** `npm run lint`, `npm run build` (verify `DesignSystemPreview` excluded from `dist/`).
- **Acceptance Criteria:** Matches Reference Hero & Navbar structure; mobile nav is usable; resume CTA safely handles missing PDF.
- **Definition of Done:** Verified + docs updated.
- **Phase 4.1 Refinement (Completed):** Refined Hero tagline/stack length, aligned rotation behavior with rendered Reference (Tailwind v3 transform override vs v4 `rotate` property), fixed `prefers-reduced-motion` CSS specificity, and verified 8 viewports + interactions via isolated Playwright Chromium (`docs/visual-tests/phase-4/`).

---

## Phase 5: About and Skills
- **Status:** `Completed`
- **Objectives:** Build the `About` (`WHO AM I?`) section and `Skills` (`TECH_STACK`) dark terminal grid section.
- **Prerequisites:** Phase 4 complete.
- **Task Checklist:**
  - [x] Copy Reference avatar image into `Portfolio/public/images/avatar.jpg` and update `portfolio.js`.
  - [x] Build `useScrollReveal.js` (`IntersectionObserver`, reduced-motion support, cleanup).
  - [x] Build `About.jsx` (12-col grid, 4-col square avatar with `VISHESH_01` tag & grayscale-to-color hover, 8-col bio, supporting points, location & configurable status badges).
  - [x] Build `SkillCell.jsx` and `Skills.jsx` (`bg-neo-black` with 40px `#333` grid, `TECH_STACK` header with pulsing red dot + `/// SYSTEM_OPTIMIZED`, 16 featured nodes ordered `1–16` with `duration-0` Neo-color hover flips, `TOTAL_NODES` footer).
- **Expected Files:** `src/hooks/useScrollReveal.js`, `src/components/sections/About.jsx`, `src/components/common/SkillCell.jsx`, `src/components/sections/Skills.jsx`.
- **Implementation Approach:** Render featured skills dynamically via `.filter(s => s.featured).sort((a, b) => a.displayOrder - b.displayOrder).map(...)`.
- **Testing Requirements:** Playwright 9-viewport visual & functional verification (`docs/visual-tests/phase-5/`), `npm run lint`, `npm run build`.
- **Acceptance Criteria:** Exact visual parity with Reference About & Tech Stack sections; 0 horizontal overflow across `1920px`–`320px`.
- **Definition of Done:** Verified + docs updated.

---

## Phase 6: Experience Section
- **Status:** `Completed`
- **Objectives:** Build the `Experience` (`Experience_Log`) vertical timeline section with Vishesh's 6 verified roles and update centralized `about` and `projects` data.
- **Prerequisites:** Phase 5 complete.
- **Task Checklist:**
  - [x] Build `ExperienceCard.jsx` and `Experience.jsx` with `border-l-4 border-black` timeline, colored `24x24` square node markers, and hard-shadow cards (`hover:shadow-hard-xl`).
  - [x] Populate 6 verified experience entries in `portfolio.js` (Artic Skulk remote internship linked to `proj-yonas`, GDG on Campus KIIT probation, IoT Society KIIT, E-Labs Lead, GSSoC 2026, E-Labs Web Dev).
  - [x] Update `about` copy and `projects` data (`YONAS`, `KIIT Transit`, `Orbital`, `Focus Fox`).
  - [x] Verify with Playwright 9-viewport comparison (`docs/visual-tests/phase-6/`), `npm run lint`, and `npm run build`.
- **Expected Files:** `src/components/common/ExperienceCard.jsx`, `src/components/sections/Experience.jsx`, `src/data/portfolio.js`, `src/App.jsx`.
- **Implementation Approach:** Map sorted experience entries from `portfolio.js` and resolve `associatedProjectIds` dynamically.
- **Testing Requirements:** Verify timeline alignment, hover shadow expansion, mobile date readability, and 0 console/network errors.
- **Acceptance Criteria:** Matches Reference timeline aesthetics and card hover behavior.
- **Definition of Done:** Verified + docs updated.
- **Phase 6.1 Refinement (Completed):** Reordered entries by designation priority (`displayOrder` 1–6), preserved position-based `TIMELINE_COLORS`, added `bg-neo-black` contrast highlight on yellow/green org names, and removed redundant probation badge.

---

## Phase 7: GitHub and Coding Statistics
- **Status:** `Completed`
- **Objectives:** Build `CodingStats` (`CODING_STATS`) with live GitHub REST API integration and a Developer Activity card (temporarily replacing LeetCode while keeping `secondaryProvider` extensible for future LeetCode).
- **Prerequisites:** Phase 6 complete.
- **Task Checklist:**
  - [x] Implement `githubService.js` & `githubStats.js` (30-min `localStorage` caching, error/rate-limit handling, 30-day activity grouping).
  - [x] Implement `useGitHubStats.js` & `useDeveloperActivity.js` independent hooks.
  - [x] Build `StatBox.jsx`, `ActivityGraph.jsx` (SVG), `GitHubStatsCard.jsx`, `DeveloperActivityCard.jsx`, and `CodingStats.jsx`.
  - [x] Verify with Playwright 9-viewport comparison + 11 mocked API scenarios, `npm run lint`, and `npm run build`.
- **Expected Files:** `src/services/githubService.js`, `src/utils/githubStats.js`, `src/hooks/useGitHubStats.js`, `src/hooks/useDeveloperActivity.js`, `src/components/common/{StatBox,ActivityGraph,GitHubStatsCard,DeveloperActivityCard}.jsx`, `src/components/sections/CodingStats.jsx`.
- **Implementation Approach:** Parallel equal-height cards (`lg:auto-rows-fr`) matching Reference, zero fabricated stats.
- **Testing Requirements:** Test live API, 11 mocked API states, 9 viewports, `npm run lint`, `npm run build`.
- **Acceptance Criteria:** Independent error/cache handling without layout shift.
- **Definition of Done:** Verified + docs updated.
- **Phase 7.1 Refinement (Completed):** Updated GitHub username from `Vishee02` to `Vishee-exe` across active code/config/docs, verified automatic cache invalidation, and verified live `200 OK` API & `ghchart` data across 9 viewports (`docs/visual-tests/phase-7-1/`).

---

## Phase 8: Projects Section
- **Status:** `Completed`
- **Objectives:** Build `Projects` (`Selected Works`) on `bg-neo-yellow` with staggered 2-column cards for Vishesh's 4 featured projects.
- **Prerequisites:** Phase 7 complete.
- **Task Checklist:**
  - [x] Build `Projects.jsx` with `Selected Works` stroke heading, 2-col staggered grid (`md:mt-20` on right-column cards).
  - [x] Render `YONAS`, `KIIT Transit`, `Orbital`, and `Focus Fox` from `portfolio.js` (with branded 16:9 SVG placeholder until PNG screenshots are supplied).
  - [x] Preserve `glitch-hover` on project titles, tech/feature badges, Focus Fox contribution repository links, safe disabled arrow buttons when links are `null`, and `VIEW ALL REPOS ON GITHUB` CTA (`https://github.com/Vishee-exe?tab=repositories`).
- **Expected Files:** `src/components/sections/Projects.jsx`, `src/components/common/ProjectCard.jsx`, `src/App.jsx`.
- **Implementation Approach:** Ensure all external URLs include `https://` and `rel="noopener noreferrer"`; avoid 404 image requests when `assets.projects[key].available === false`.
- **Testing Requirements:** Playwright 9-viewport comparison (`docs/visual-tests/phase-8/`), `npm run lint`, `npm run build`.
- **Acceptance Criteria:** Visual parity with Reference `Selected Works` section; `0` overflow across `1920px`–`320px`.
- **Definition of Done:** Verified + docs updated.
- **Phase 8.1 Refinement (Completed):** Expanded to 6 featured projects (`YONAS`, `Orbital`, `Focus Fox`, `KIIT Transit`, `Switch Challenge`, `Deductive Challenge`), integrated all 6 real supplied PNGs + Focus Fox `mobile.webp` hover/focus crossfade, verified Play Store / Microsoft Store / GitHub / Live links (`Yonash` `404` kept hidden), and verified across 9 viewports (`docs/visual-tests/phase-8-1/`).

---

## Phase 9: Engineering Principles Section
- **Status:** `Completed`
- **Objectives:** Build the dark marquee showcase section (`#reports` / `ENGINEERING_PRINCIPLES.txt`) preserving the exact Neo-Brutalist terminal window header and infinite horizontal card marquee from `Reference/`.
- **Prerequisites:** Phase 8 complete.
- **Task Checklist:**
  - [x] Build `EngineeringPrinciples.jsx` with macOS-style 3-dot terminal header (`bg-white/5 border-2 border-white/10`), `DEV_NOTES` badge, and touch `PAUSE`/`RESUME` toggle.
  - [x] Build `PrincipleCard.jsx` (`450px` on `sm+`, `85vw` on mobile) with colored top accent bars, corner triangle accent, `PRINCIPLE_001.log`–`PRINCIPLE_004.log`, and identical duplicated array (`aria-hidden="true"`).
  - [x] Verify hover/focus pause, `prefers-reduced-motion` manual scroll (`overflow-x: auto`), 9 viewports (`docs/visual-tests/phase-9/`), `npm run lint`, and `npm run build`.
- **Expected Files:** `src/components/sections/EngineeringPrinciples.jsx`, `src/components/common/PrincipleCard.jsx`, `src/App.jsx`.
- **Implementation Approach:** Map the same `engineeringPrinciples` array twice so Reference's mismatched duplicate quote bug is eliminated.
- **Testing Requirements:** Verify seamless 40s loop, pause on hover/focus/button, reduced motion, and 0 console/overflow errors.
- **Acceptance Criteria:** Exact visual match to Reference's dark marquee section.
- **Definition of Done:** Verified + docs updated.

---

## Phase 10: Contact Form and Footer
- **Status:** `Completed`
- **Objectives:** Build `Contact` (`START A PROJECT` / `Let's Talk Code.`) with working Web3Forms integration, validation, and `Footer` (`VISHESH.`).
- **Prerequisites:** Phase 9 complete.
- **Task Checklist:**
  - [x] Build `contactService.js` (`https://api.web3forms.com/submit` using `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`).
  - [x] Build `Contact.jsx` with rotated `START A PROJECT` badge, `officialvisheshtri@gmail.com`, location, accessible 3-field form (`Identity`, `Coordinates`, `Transmission`), validation, and status banners.
  - [x] Build `Footer.jsx` with `VISHESH.`, Sitemap, Socials (GitHub, LinkedIn, Instagram, disabled LeetCode), `© 2026 VISHESH.exe // SYSTEM_END`, and `BRUTAL` watermark.
  - [x] Verify across 9 viewports (`docs/visual-tests/phase-10/`), `npm run lint`, and `npm run build`.
- **Expected Files:** `src/services/contactService.js`, `src/components/sections/Contact.jsx`, `src/components/layout/Footer.jsx`, `src/App.jsx`.
- **Implementation Approach:** Accessible `htmlFor`/`id` bindings, client-side validation, and clean Web3Forms JSON POST.
- **Testing Requirements:** Test empty & invalid email validation, mocked Web3Forms submission (`capturedHasKey: true`), footer links, `0` overflow across 9 viewports.
- **Acceptance Criteria:** Form submits cleanly without page reload and shows Neo-Brutalist status feedback.
- **Definition of Done:** Verified + docs updated (manual Web3Forms email delivery to `officialvisheshtri@gmail.com` confirmed by owner).

---

## Phase 11: Animations and Micro-interactions
- **Status:** `Completed`
- **Objectives:** Polish `CustomCursor`, `ScrollProgressBar`, `IntersectionObserver` scroll reveals, glitch hover, and optional Framer Motion enhancements.
- **Prerequisites:** Phase 10 complete.
- **Task Checklist:**
  - [x] Refine `CustomCursor.jsx` so native cursor is only hidden when custom cursor is active (`lg+` pointer devices, fixing Reference's `768px–1023px` missing-cursor bug).
  - [x] Ensure `useScrollReveal` handles dynamic elements and respects `prefers-reduced-motion` (plus `IntersectionObserver` fallback).
  - [x] Verify `ScrollProgressBar` smoothly tracks scroll percentage (`rAF` + `ResizeObserver`, `0%..100%`).
- **Expected Files:** `src/components/common/CustomCursor.jsx`, `src/components/common/ScrollProgressBar.jsx`, `src/hooks/useScrollReveal.js`.
- **Implementation Approach:** Pure CSS + lightweight React hooks (add Framer Motion only if needed without altering Reference feel).
- **Testing Requirements:** Test hover expansion (`60px` `#FBFF48` circle) on all buttons, links, inputs, and `.cursor-hover` elements.
- **Acceptance Criteria:** Smooth 60fps micro-interactions; zero cursor loss on tablet/mobile.
- **Definition of Done:** Verified + docs updated.
- **Phase 11.1 Refinement (Completed):** Switched hover cursor to `48px` transparent `#FBFF48` ring + native `text` cursor in inputs, renamed Hero CTA to `VIEW PROJECTS`, added `IntersectionObserver` active navbar links (`aria-current="location"`), added Contact email copy (`COPIED ✓`), audited `scroll-mt-20` and project image privacy, and verified with mocked GitHub Playwright suite (`docs/visual-tests/phase-11-1/`).
- **Phase 11.2 Refinement (Completed):** Added `GITHUB_ACHIEVEMENTS` (`Pair Extraordinaire`, `Pull Shark` with official local PNGs), configurable purple `PRO` highlight, paginated non-fork `Total Stars Earned` & `Primary Languages` metrics (`vishesh_portfolio_gh_profile_v2`), and cancelled Project Details Modal (`docs/visual-tests/phase-11-2/`).

---

## Phase 12: Responsive Design and Accessibility
- **Status:** `Completed`
- **Objectives:** Audit and verify mobile (`375px`/`390px`), tablet (`768px`), and desktop (`1280px`/`1440px`) layouts plus WCAG accessibility.
- **Prerequisites:** Phase 11 complete.
- **Task Checklist:**
  - [x] Eliminate horizontal overflow at all breakpoints (20 viewports `320x568`–`3440x1440` + landscape).
  - [x] Verify keyboard navigation (`Tab`, `Enter`, `Escape`, Skip to Main Content, focus rings) and screen-reader semantics (`aria-prohibited-attr` resolved, `sr-only` labels).
  - [x] Verify color contrast (`SkillCell` & `PrincipleCard` fixes), semantic HTML landmarks, touch interactions, and Chromium/Firefox/WebKit cross-browser parity.
- **Expected Files:** Updates across `src/components/**` and `src/index.css`.
- **Implementation Approach:** Systematic breakpoint and keyboard/a11y audit.
- **Testing Requirements:** Zero horizontal scrollbar on `375px`–`1440px`; all interactive elements keyboard-accessible.
- **Acceptance Criteria:** Clean responsive & a11y audit pass.
- **Definition of Done:** Verified + docs updated.

---

## Phase 13: SEO and Performance Optimization
- **Status:** `Completed`
- **Objectives:** Configure full SEO metadata for Vishesh (`https://visheshtripathi.in/`), JSON-LD Person schema, optimized assets, and Lighthouse performance checks.
- **Prerequisites:** Phase 12 complete.
- **Task Checklist:**
  - [x] Update `index.html` with Vishesh's title, description, canonical URL, OpenGraph (`og-image.png` `1200x630`), Twitter cards, and JSON-LD `WebSite` + `Person` schema.
  - [x] Optimize images (`sharp` WebP variants: `5.95 MB -> 314 KB`), `<picture>` fallbacks, explicit `width`/`height`, `decoding="async"`, `robots.txt`, and `sitemap.xml`.
  - [x] Verify bundle size (`react-vendor` split), Lighthouse (`Mobile Perf 99, SEO 100`; `Desktop SEO 100`), `npm run lint`, and `npm run build`.
- **Phase 13.1 Refinement (Completed):** Subsetted 46 used Remix Icons (`icons.css`), self-hosted 7 Latin WOFF2 fonts (`public/fonts/`), converted `Footer` `BRUTAL` watermark to `<svg aria-hidden="true">`, cut CSS to `95.27 kB` (`21.62 kB` gzip) and `dist/` to `7.97 MB`, and achieved Lighthouse medians `Mobile 100/100/100/100` & `Desktop 98/96/100/100` (`docs/performance/phase-13-1/`).
- **Expected Files:** `index.html`, `public/og-image.png`, `public/favicon.*`, `public/robots.txt`, `public/sitemap.xml`.
- **Implementation Approach:** Clean static SEO + Vite production optimization.
- **Testing Requirements:** `npm run build` bundle inspection + meta tag verification.
- **Acceptance Criteria:** Zero `ARHAM` references remain; valid JSON-LD and meta tags.
- **Definition of Done:** Verified + docs updated.

---

## Phase 14: Testing and Visual Regression
- **Status:** `Completed`
- **Objectives:** Perform end-to-end functional testing, unit/component tests (if configured), and side-by-side visual comparison against `Reference/`.
- **Prerequisites:** Phase 13 complete.
- **Task Checklist:**
  - [x] Verify every section, link, form, API fallback, and animation (`docs/test-cases.md`, `docs/testing.md`).
  - [x] Compare rendered output against `Reference/` desktop & mobile layouts (`docs/visual-tests/phase-14/`).
  - [x] Fix any visual discrepancies or console warnings/errors (`BUG-001` fixed & retested in `docs/bug-report.md`).
- **Expected Files:** Test reports / optional test files in `src/__tests__/`.
- **Implementation Approach:** Checklist-driven QA + browser visual verification.
- **Testing Requirements:** 0 console errors, 0 broken links, 0 failed network requests (except intentional offline fallback test).
- **Acceptance Criteria:** Visual & functional parity achieved.
- **Definition of Done:** QA report recorded in `project.md` and `progress.md`.

---

## Phase 15: Production Build and Deployment Preparation
- **Status:** `Completed`
- **Objectives:** Prepare production build artifacts, environment variable documentation, and deployment configuration for `https://visheshtripathi.in/`.
- **Prerequisites:** Phase 14 complete.
- **Task Checklist:**
  - [x] Run final `npm ci`, `npm run build`, `npm run preview`, and 5× Mobile / 3× Desktop Lighthouse verification.
  - [x] Document deployment steps (`docs/deployment.md`, `docs/production-checklist.md`, `docs/release-notes.md`) and create verified `release/Vishesh-Portfolio-v1.0.0.zip`.
  - [x] Prepare clean Git status & `.gitignore` (commit/push/deploy held for user).
- **Expected Files:** `Portfolio/docs/deployment.md` (if needed) or `README.md` deployment section.
- **Implementation Approach:** Static SPA build output in `dist/`.
- **Testing Requirements:** `npm run preview` serves production bundle cleanly.
- **Acceptance Criteria:** Production-ready `dist/` build verified.
- **Definition of Done:** Deployment-ready + docs updated.

---

## Phase 16: Final Documentation and Knowledge Transfer
- **Status:** `Completed`
- **Objectives:** Finalize all documentation (`project.md`, `progress.md`, `memory.md`, `learning.md`, `README.md`) and conduct a complete walkthrough for Vishesh.
- **Prerequisites:** Phase 15 complete.
- **Task Checklist:**
  - [x] Mark all phases complete in `phases.md` and `progress.md` (`100%`), keeping post-development deployment tasks separately pending.
  - [x] Create `codebase-guide.md`, `customization-guide.md`, `troubleshooting.md`, `interview-guide.md`, and finalize `learning.md` (`Ch. 1–38`), `architecture.md`, `design.md`, `prd.md`, `memory.md`, and `README.md`.
  - [x] Deliver final handover summary and verify final `npm run lint` + `npm run build`.
- **Expected Files:** All `docs/*.md` and `README.md`.
- **Implementation Approach:** Comprehensive review and cleanup.
- **Testing Requirements:** Verify no stale `Pending` items remain for delivered features.
- **Acceptance Criteria:** Complete, accurate, self-contained repository and documentation.
- **Definition of Done:** User sign-off.
