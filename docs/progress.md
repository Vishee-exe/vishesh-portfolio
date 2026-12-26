# Project Progress Dashboard (`progress.md`)

**Last Updated:** 2026-12-26 15:05 IST  
**Current Phase:** Phase 16 — Final Documentation, Knowledge Transfer and Project Completion  
**Current Task:** All Planned Development Phases Complete (`Phases 0–16`)  
**Overall Completion:** `100%` (17 of 17 planned phases completed: Phases 0–16)

---

## Phase Progress Overview

| Phase | Name | Status | Completion |
| :---: | :--- | :--- | :---: |
| 0 | Reference Analysis and Documentation | Completed (Screenshots Blocked) | 95% |
| 1 | React, Vite and Tailwind Setup | Completed | 100% |
| 2 | Design System and Global Styling | Completed (Manual Browser Check Pending) | 100% |
| 3 | Component Architecture and Data Layer | Completed | 100% |
| 4 | Navbar and Hero Section (incl. 4.1 Visual Refinement) | Completed (Playwright Verified) | 100% |
| 5 | About and Skills | Completed (Playwright Verified) | 100% |
| 6 | Experience Section (incl. 6.1 Refinement) | Completed (Playwright Verified) | 100% |
| 7 | GitHub and Coding Statistics (incl. 7.1 `Vishee-exe` Live Verification) | Completed (Live API + Playwright Verified) | 100% |
| 8 | Projects Section (incl. 8.1 6-Project Refinement) | Completed (Playwright Verified) | 100% |
| 9 | Engineering Principles Section | Completed (Playwright Verified) | 100% |
| 10 | Contact Form and Footer | Completed (Playwright + Manual Web3Forms Email Verified) | 100% |
| 11 | Animations and Micro-interactions (incl. 11.1 UI Polish) | Completed (Playwright Verified) | 100% |
| 12 | Responsive Design and Accessibility | Completed (20 Viewports, Cross-Browser & Axe Verified) | 100% |
| 13 | SEO and Performance Optimization (incl. 13.1 Refinement) | Completed (Mobile 100/100/100/100, Desktop Perf 98) | 100% |
| 14 | Testing and Visual Regression | Completed (QA, Cross-Browser, Failure & Asset Audits) | 100% |
| 15 | Production Build and Deployment Preparation | Completed (`v1.0.0` Zip + Smoke Tested) | 100% |
| 16 | Final Documentation and Knowledge Transfer | Completed (18 Docs, Guides & Interview Prep) | 100% |

---

## Completed Tasks (Phase 16)

- [x] Audited complete codebase (`46` `src/` files, `48` `dist/` files) and resolved doc inconsistencies.
- [x] Created `docs/codebase-guide.md`, `docs/customization-guide.md`, `docs/troubleshooting.md`, and `docs/interview-guide.md` (`40` Q&As).
- [x] Finalized `README.md`, `architecture.md` (14 Mermaid diagrams), `design.md`, `prd.md`, `learning.md` (`Ch. 1–38`), `memory.md`, `project.md`, `progress.md` (`100%`), and `phases.md`.

## Pending Post-Development Tasks (External / User-Triggered)

- [x] GitHub repository creation, first commit, and push (`https://github.com/Vishee-exe/vishesh-portfolio.git`, branch `main`)
- [ ] Hosting platform setup & environment variable configuration (`VITE_SITE_URL`, `VITE_GITHUB_USERNAME`, `VITE_WEB3FORMS_ACCESS_KEY`)
- [ ] Live deployment, domain DNS configuration (`visheshtripathi.in`), and HTTPS verification
- [ ] Google Search Console verification & `sitemap.xml` submission
- [ ] Live OG image social preview check, real-device testing, live PageSpeed/CrUX verification, and post-deploy contact form delivery check

## Completed Tasks (Phase 15)

- [x] Verified Mobile Lighthouse median `100` (`98, 98, 100, 100, 100`) and Desktop median `98` (`98, 91, 98`) in `docs/performance/phase-15/`.
- [x] Verified clean reproducible `npm ci` + `lint` + `build` (`Node v24.12.0`, `npm 11.6.2`) and `dist/` (`48` files, `7,971,372` bytes).
- [x] Updated `.gitignore` (`release/`, `*.webm`), packaged `release/Vishesh-Portfolio-v1.0.0.zip` (`7,072,360` bytes), and smoke-tested extracted archive.
- [x] Created `docs/deployment.md`, `docs/production-checklist.md`, and `docs/release-notes.md`.

## Completed Tasks (Phase 14)

- [x] Audited `src/`, `dist/`, Resume PDF (`%PDF-1.7`), and `npm audit` (`0` leaks, `0` vulnerabilities).
- [x] Discovered and fixed `BUG-001` (P2: Contact `mailto:` link missing `contact.emailHref` subject/body) and documented `BUG-002` (P3: `Selected Works` `-webkit-text-stroke` automated contrast limitation).
- [x] Verified all sections, failure simulations, 15 viewports, Chromium/Firefox/WebKit, and Lighthouse (`docs/performance/phase-14/`).
- [x] Created `docs/testing.md`, `docs/bug-report.md`, and `docs/test-cases.md`.

## Completed Tasks (Phase 13.1 — Performance & A11y Refinement)

- [x] Replaced full `remixicon.css` (`4.68 MB` fonts) with subsetted 46-icon SVG-mask `src/styles/icons.css` (`95.27 kB` total CSS, `21.62 kB` gzip).
- [x] Self-hosted 7 Latin WOFF2 fonts (`public/fonts/`, SIL OFL 1.1) with `font-display: swap` and critical `700` weight preloads.
- [x] Converted `Footer` `BRUTAL` decorative watermark to `<svg aria-hidden="true">` (Mobile A11y -> `100`).
- [x] Verified 3× Mobile & 3× Desktop Lighthouse medians (`Mobile: 100/100/100/100`; `Desktop: 98/96/100/100`, `CLS: 0`, `FCP/LCP: 0.9s`), Playwright preview regression (`docs/visual-tests/phase-13-1/`), `npm run lint`, and `npm run build`.

## Completed Tasks (Phase 13)

- [x] Added static SEO metadata, Open Graph (`og-image.png` `1200x630`), Twitter Card, and Schema.org `WebSite` + `Person` JSON-LD in `index.html` for `https://visheshtripathi.in/`.
- [x] Created `public/robots.txt` and `public/sitemap.xml`; removed unused Space Grotesk weight `300`; configured `react-vendor` manual chunk in `vite.config.js`.
- [x] Generated WebP variants for 9 local images via `sharp` (`5.95 MB -> 314 KB`, `94.7%` savings) and served them via `<picture>` with explicit `width`/`height` and `decoding="async"`.
- [x] Verified Lighthouse (`Mobile Perf 99, SEO 100`; `Desktop SEO 100`), Playwright WebP & JSON-LD checks (`docs/visual-tests/phase-13/`), `npm run lint`, and `npm run build`.

## Completed Tasks (Custom Cursor Rollback & Bug Fix — Post Phase 12)

- [x] Restored solid Phase 11 custom cursor (`24px` solid `#FFFFFF` `difference` normal; `60px` solid `#FBFF48` `normal` hover, no border/outline/shadow) in `CustomCursor.jsx` (rejected transparent ring).
- [x] Fixed stuck-hover bug caused by `<main tabIndex={-1}>` matching `[tabindex]` (switched to `[tabindex]:not([tabindex="-1"])`) and added `rAF` + `elementFromPoint` recalculation on `scroll`, `mousemove`, `blur`, and `visibilitychange`.
- [x] Verified via Playwright (`docs/visual-tests/cursor-rollback/` + `cursor-rollback-demo.webm`), `npm run lint`, and `npm run build` (`76.47%` completion unchanged).

## Completed Tasks (Phase 12)

- [x] Installed `@axe-core/playwright` (`devDependency`) and Playwright Firefox & WebKit binaries; ran baseline + post-fix WCAG 2.2 AA audits (reduced violations from 25 nodes to 2 intentional stroked/decorative elements; `0` `aria-prohibited-attr`).
- [x] Added `Skip to main content` link + `<main id="main-content">`, fixed `SocialLink` `sr-only`, improved `SkillCell` & `PrincipleCard` contrast, added `Escape`/outside-click/focus-restore on mobile nav, added Focus Fox touch preview toggle, avatar/chart tap support, and Contact `autoComplete`/`aria-invalid`/`aria-describedby`.
- [x] Verified `0` horizontal overflow across 20 viewports (`320x568`–`3440x1440` + landscape) and cross-browser parity on Chromium, Firefox, and WebKit (`docs/visual-tests/phase-12/`).

## Completed Tasks (Phase 11.2 — GitHub Achievements & Stats Enhancement)

- [x] Saved official GitHub badge PNGs (`pair-extraordinaire.png`, `pull-shark.png`) in `public/images/github/` and added manually maintained `githubAchievements` + configurable `githubPro` to `portfolio.js`.
- [x] Added paginated `fetchAllGitHubPublicRepos` and non-fork `totalStars` / `primaryLanguagesCount` aggregation (`vishesh_portfolio_gh_profile_v2` cache).
- [x] Documented annual contribution API limitation (omitted hardcoded `835`, preserved `ghchart` heatmap).
- [x] Built `AchievementCard.jsx` and `GitHubAchievements.jsx` (`GITHUB_ACHIEVEMENTS`, `/// UNLOCKED (2)`) and added purple `PRO` highlight to `GitHubStatsCard.jsx`.
- [x] Verified across 9 viewports (`docs/visual-tests/phase-11-2/`), `npm run lint`, and `npm run build` (`0` overflow, `0` console errors).

## Completed Tasks (Phase 11.1 — UI Polish & Refinement)

- [x] Updated `CustomCursor.jsx` hover cursor to `48px` transparent center with `3px` `#FBFF48` border + dark outer contrast ring, and restored native `text` cursor inside inputs/textareas.
- [x] Updated Hero primary CTA from `VIEW DATABASE` to `VIEW PROJECTS` in `portfolio.js`.
- [x] Implemented `IntersectionObserver` active navbar indicator (`aria-current="location"`) across `/ABOUT`, `/SKILLS`, `/LOGS`, `/WORK`, `HIRE ME`.
- [x] Added Clipboard API email copy button (`COPIED ✓` / `FAILED`) in `Contact.jsx` and audited `scroll-mt-20` on `#projects` and `#reports`.
- [x] Audited all 7 project images (confirmed zero exposed emails/credentials in `orbital.png`) and verified with mocked GitHub API Playwright suite (`0` console errors, `0` overflow across 9 viewports).

## Completed Tasks (Phase 11)

- [x] Implemented `CustomCursor.jsx` (`useRef` + `rAF`, desktop fine-pointer only, event delegation, viewport leave hide, clean unmount).
- [x] Scoped `cursor: none !important` behind `html.has-custom-cursor` in `src/styles/globals.css`.
- [x] Implemented `useScrollProgress.js` (`rAF` + `scroll` + `resize` + `ResizeObserver`) and `ScrollProgressBar.jsx` (`#progressBar`).
- [x] Audited `useScrollReveal.js` with `IntersectionObserver` fallback and wired `<CustomCursor />` + `<ScrollProgressBar />` in `App.jsx`.
- [x] Verified cursor normal/hover, scroll progress (`0%..100%`), reduced motion, touch fallback, 9-viewport overflow (`0` overflow), `.webm` recording (`docs/visual-tests/phase-11/`), `npm run lint`, and `npm run build`.

## Completed Tasks (Phase 10)

- [x] Verified `VITE_WEB3FORMS_ACCESS_KEY` configured in `.env` (value kept secret) and restarted Vite dev server.
- [x] Implemented `contactService.js` (`POST https://api.web3forms.com/submit`, 12s timeout, offline/error handling).
- [x] Implemented `Contact.jsx` (`#contact`, accessible labels, client validation, loading/success/error states).
- [x] Implemented `Footer.jsx` (`VISHESH.`, Sitemap, Socials, `BRUTAL` watermark) and wired both in `App.jsx`.
- [x] Verified across 9 viewports (`docs/visual-tests/phase-10/`), `npm run lint`, `npm run build`, and user confirmed actual email delivery to `officialvisheshtri@gmail.com`.

## Completed Tasks (Phase 9)

- [x] Implemented `PrincipleCard.jsx` and `EngineeringPrinciples.jsx` (`#reports`, `ENGINEERING_PRINCIPLES.txt`, `DEV_NOTES`, 4 principles).
- [x] Implemented seamless 40s infinite marquee with identical duplicated set (`aria-hidden="true"`), hover/focus pause, touch `PAUSE`/`RESUME` toggle, and `prefers-reduced-motion` manual scroll.
- [x] Integrated `<EngineeringPrinciples />` after `<Projects />` in `App.jsx`.
- [x] Verified across 9 viewports (`docs/visual-tests/phase-9/`), `npm run lint`, and `npm run build` (`0` overflow, `0` console errors).

## Completed Tasks (Phase 8.1 — Final Assets & Refinement)

- [x] Verified all 6 supplied project PNGs + `focusfox/mobile.webp` in `Portfolio/public/projects/` and set `available: true`.
- [x] Verified `abinashmohanty8059/Yonash` returns `404` unauthenticated; kept `repositoryUrl: null` on YONAS.
- [x] Implemented Focus Fox desktop → `mobile.webp` crossfade on hover and keyboard focus in `ProjectCard.jsx`.
- [x] Verified all 6 real images (`naturalWidth > 0`), `0` SVG placeholders, `0` overflow across 9 viewports, `npm run lint`, and `npm run build`.

## Completed Tasks (Phase 8)

- [x] Implemented `ProjectCard.jsx` (16:9 Neo-Brutalist SVG placeholder, `glitch-hover`, `48×48` arrow button, Focus Fox contribution repo links).
- [x] Implemented `Projects.jsx` (`#projects`, `Selected Works` stroke heading, staggered `md:mt-20` 2-column grid, dynamic `VIEW ALL REPOS ON GITHUB` CTA).
- [x] Integrated `<Projects />` in `App.jsx` (`/WORK` & `VIEW DATABASE` → `#projects`).
- [x] Verified across 9 viewports (`docs/visual-tests/phase-8/`), `npm run lint`, and `npm run build`.

## Completed Tasks (Phase 7.1 — Refinement)

- [x] Replaced all active `Vishee02` references with `Vishee-exe` across `.env.example`, `portfolio.js`, `README.md`, and active docs.
- [x] Verified automatic `Vishee02` cache invalidation without touching unrelated `localStorage` keys.
- [x] Verified live `200 OK` responses from GitHub REST API (`/users/Vishee-exe`, `/events/public`, `/repos`) and `ghchart.rshah.org/33FF57/Vishee-exe`.
- [x] Captured 9-viewport live screenshots in `docs/visual-tests/phase-7-1/` (`0` overflow, `0` console errors).

## Completed Tasks (Phase 7)

- [x] Implemented `githubService.js`, `githubStats.js` (30-min cache), `useGitHubStats.js`, `useDeveloperActivity.js`, `StatBox.jsx`, `ActivityGraph.jsx`, `GitHubStatsCard.jsx`, `DeveloperActivityCard.jsx`, and `CodingStats.jsx`.
- [x] Verified across 9 viewports (`0` overflow) + 11 mocked API scenarios + `npm run lint` + `npm run build`.

## Completed Tasks (Phase 6.1 — Refinement)

- [x] Reordered `experience` by `displayOrder` 1–6 (Artic Skulk → E-Labs Lead → IoT Society → GDG KIIT → GSSoC 2026 → E-Labs Web Dev).
- [x] Preserved position-based timeline color sequence (`TIMELINE_COLORS`) in `Experience.jsx`.
- [x] Added compact `#121212` (`bg-neo-black`) highlight behind yellow/green org names in `ExperienceCard.jsx`.
- [x] Removed redundant `[PROBATION MEMBER]` metadata on GDG KIIT and verified `320x568` `0` overflow + `npm run lint` + `npm run build`.

## Completed Tasks (Phase 6)

- [x] Implemented `ExperienceCard.jsx` and `Experience.jsx` (`#experience`, 6 timeline entries, hover `shadow-hard-xl`, `useScrollReveal`).
- [x] Updated `portfolio.js` with 6 verified experiences (Artic Skulk remote internship linked to YONAS, GDG KIIT probation, IoT Society, E-Labs Lead, GSSoC 2026, E-Labs Web Dev).
- [x] Updated `portfolio.js` `about` copy and `projects` data (`YONAS`, `KIIT Transit`, `Orbital`, `Focus Fox`).
- [x] Integrated `<Experience />` in `App.jsx` (`/LOGS` -> `#experience`).
- [x] Verified with Playwright (`docs/visual-tests/phase-6/`), `npm run lint`, and `npm run build`.

## Completed Tasks (Phase 5)

- [x] Copied `Reference/Assets/images/img.jpg` to `Portfolio/public/images/avatar.jpg`.
- [x] Implemented `useScrollReveal.js` (`IntersectionObserver`, `prefers-reduced-motion` support, cleanup).
- [x] Implemented `About.jsx` (`#about`, `VISHESH_01`, highlighted intro, supporting points, location & configurable status badges).
- [x] Implemented `SkillCell.jsx` and `Skills.jsx` (`#skills`, exact 16 featured nodes ordered `1–16` with instant hover color flips & keyboard focus).
- [x] Verified across 9 viewports (`1920x1080`–`320x568`) with Playwright (`0` overflow, `0` console/network errors) + `npm run lint` + `npm run build`.

## Completed Tasks (Phase 4.1 — Refinement & Browser Verification)

- [x] Refined Hero tagline (`I build software that solves real problems.`) & bold stack (`React • Node.js • MongoDB • Java`) in `portfolio.js` and `Hero.jsx`.
- [x] Investigated & fixed Tailwind v3 vs v4 rotation/transform difference (removed `rotate-12`, `rotate-[-2deg]`, `rotate-1` overridden in Reference).
- [x] Installed Playwright (`devDependency`) + isolated Chromium; captured 8-viewport screenshots in `docs/visual-tests/phase-4/{reference,portfolio}/`.
- [x] Fixed `prefers-reduced-motion` CSS layer specificity bug in `globals.css`.
- [x] Verified all interactions, 0 console/network errors, 0 horizontal overflow across 8 viewports, `npm run lint`, and `npm run build`.

## Completed Tasks (Phase 4)

- [x] Implemented `src/components/layout/Navbar.jsx` (`VISHESH.exe` + accessible mobile menu fix).
- [x] Implemented `src/components/sections/Hero.jsx` (decorative shapes, stroke H1, tagline, `VIEW DATABASE` & safe `DOWNLOAD CV` CTAs).
- [x] Implemented `src/components/common/Marquee.jsx` (seamless loop, `aria-hidden` duplicate, pause on hover).
- [x] Updated `src/App.jsx` so portfolio is default and `DesignSystemPreview` is dev-only (`?preview=design`) and excluded from `dist/`.
- [x] Verified `npm run lint` (0 errors) and `npm run build` (`785ms`, 35 modules).

## Completed Tasks (Phase 3)

- [x] Fixed invalid `Space Grotesk:wght@800` in `index.html` (now `300..700`).
- [x] Created centralized `src/data/portfolio.js` (single source of truth for all personal data, 26 skills with 16 featured, 3 experiences, 4 projects, 4 engineering principles, SEO, and asset registry).
- [x] Created reusable components: `NeoButton.jsx`, `NeoCard.jsx`, `SectionHeading.jsx`, `SocialLink.jsx`, `SectionContainer.jsx`.
- [x] Extended `DesignSystemPreview.jsx` to verify dynamic data mapping and missing-data fallbacks.
- [x] Verified `npm run lint` (0 errors) and `npm run build` (`882ms`, 37 modules).

## Completed Tasks (Phase 2)

- [x] Implemented Tailwind v4 `@theme` tokens (`src/styles/tokens.css`).
- [x] Implemented light dotted/grid and dark grid patterns (`src/styles/patterns.css`).
- [x] Implemented marquee, reveal, and glitch keyframes (`src/styles/animations.css`).
- [x] Implemented reusable Neo-Brutalist utility classes (`src/styles/utilities.css`).
- [x] Configured global base styles and `prefers-reduced-motion` (`src/styles/globals.css`).
- [x] Built temporary `DesignSystemPreview.jsx` for visual verification at `http://localhost:5173/`.
- [x] Verified `npm run lint` (0 errors) and `npm run build` (`883ms`).

## Completed Tasks (Phase 1)

- [x] Verified Node.js (`v24.12.0`), npm (`11.6.2`), and Git (`2.56.0.windows.2`).
- [x] Initialized Git inside `Portfolio/` (`git init`).
- [x] Created folder structure (`public/*`, `src/*`).
- [x] Installed React `19.3.1`, React DOM `19.3.1`, Vite `6.4.6`, Tailwind CSS `4.3.5` (`@tailwindcss/vite`), Remix Icons `4.9.1`, and ESLint `9.39.5`.
- [x] Created `.env.example`, `.gitignore`, `vite.config.js`, `eslint.config.js`, `index.html`, `src/styles/globals.css`, `src/main.jsx`, `src/App.jsx`.
- [x] Verified `npm run lint`, `npm run build`, and `npm run dev` (`http://localhost:5173/`).

## Completed Tasks (Phase 0)

- [x] Inspected `Reference/` directory (`index.html`, `style.css`, `README.md`, `Assets/`).
- [x] Analyzed HTML structure, CSS animations, Tailwind config, JS logic, APIs, SEO tags, and existing bugs.
- [x] Created `Portfolio/AGENTS.md`.
- [x] Created `Portfolio/README.md`.
- [x] Created `Portfolio/docs/project.md` with `PROMPT-001`.
- [x] Created `Portfolio/docs/progress.md`.
- [x] Created `Portfolio/docs/phases.md` (Phases 0–16).
- [x] Created `Portfolio/docs/design.md`.
- [x] Created `Portfolio/docs/prd.md`.
- [x] Created `Portfolio/docs/architecture.md` with Mermaid diagrams.
- [x] Created `Portfolio/docs/memory.md`.
- [x] Created `Portfolio/docs/learning.md`.
- [x] Created `Portfolio/docs/reference-screenshots/` directory.

## In-Progress Tasks

- None (Phase 0 delivered; waiting for user's next instruction).

## Blocked Tasks

- [ ] **Capture Desktop & Mobile Screenshots of `Reference/`** in `Portfolio/docs/reference-screenshots/`
  - **Blocker:** `chrome_devtools` MCP returned `ENOENT` for `C:\Users\vishe\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`. Chrome remote debugging is not enabled on the host machine.
  - **Resolution:** User can enable remote debugging in Chrome (`chrome://inspect/#remote-debugging`) if they want live screenshots captured, or proceed to Phase 1 using the code-verified `design.md`.

## Pending Tasks

- [ ] Phase 11: Animations and Micro-interactions (`CustomCursor`, `ScrollProgressBar`).
- [ ] Phases 12–16: Sequential implementation per `docs/phases.md`.

---

## Missing Assets & Pending User Inputs

> **Rule:** Never fabricate personal information. The following items are required before or during their respective phases:

| Item | Needed By | Status | Notes |
| :--- | :---: | :--- | :--- |
| Portfolio Avatar (`public/images/avatar.jpg`) | Phase 5 | Finalized (`public/images/avatar.jpg`) | Permanent anime avatar confirmed; will not be replaced with a personal photo |
| `</V>` Monogram Favicon (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`) | Phase 12 / 13 | Finalized (`public/`) | Integrated in `index.html`; `389 B` SVG + `15 KB` ICO + `7.6 KB` PNG |
| Resume PDF (`public/resume/Vishesh_Mani_Tripathi_Resume.pdf`) | Phase 4 / 12 | Finalized (`119,317` bytes, `%PDF-1.7`) | `DOWNLOAD CV` enabled with direct download on desktop & mobile |
| Favicon (`title_icon.png` / `.svg`) | Phase 1/13 | Missing | Reference favicon is 3.5 MB (needs replacement + optimization) |
| OpenGraph Image (`public/images/og-image.png`) | Phase 13 | Finalized (`1200x630`, `690,682` bytes) | Verified in `index.html` and `dist/images/og-image.png` |
| Project Screenshots (6 projects) | Phase 8 | Available (6/6 Real + `focusfox/mobile.webp`) | Verified in `public/projects/` with `naturalWidth > 0` |
| Project Details (descriptions, tech tags, repo URLs, live URLs) | Phase 3/8 | Pending | Only project names are confirmed so far |
| Experience Details (dates, bullet points, org links) | Phase 3/6 | Pending | Roles confirmed: Assistant Lead Web Dev @ E-Labs KIIT, Web Dev @ IoT Society KIIT, Open Source Contributor @ GSSoC 2026 |
| About Bio & Tagline Confirmation | Phase 3/5 | Pending | Confirm exact bio copy, location (`Bhubaneswar, India` / `Remote`), and status |
| Skills List Confirmation | Phase 3/5 | Pending | Confirm exact 16 (or N) skill nodes and categories for Vishesh |
| LeetCode / Second Coding Profile | Phase 7 | Pending | Reference has GitHub + LeetCode (`leetcard`). Confirm Vishesh's LeetCode username or alternative |
| Engineering Principles Content | Phase 9 | Pending | Reference has `USER_REPORTS.txt` testimonials; Phase 9 is "Engineering Principles Section" — confirm cards/content |
| Web3Forms Access Key | Phase 10 | Configured (`.env`) | Verified boolean presence & Vite env injection (`capturedHasKey: true`) |

---

## Known Bugs in `Reference/` (To Avoid / Fix in Rebuild)

1. `Portfolio V1` external link missing `https://` (`href="arham43-ops.netlify.app"`).
2. Contact form has no `action`, `name` attributes, validation, or submission handler.
3. Mobile navigation (`hidden md:flex`) disappears completely on `< 768px` with no mobile menu.
4. `body { cursor: none; }` hides cursor on `768px–1023px` where `#cursor` (`hidden lg:block`) is hidden.
5. `USER_REPORTS.txt` duplicate marquee cards have mismatched quote text compared to the original set.
6. Blue hero marquee text is too short for seamless looping on ultra-wide screens.
7. GitHub commit count is a hardcoded formula `(public_repos * 20) + (followers * 5)+` with no caching.
8. `title_icon.png` is 3.5 MB; `og-image.png` does not exist.
9. Accessibility gaps: missing `aria-label`, `for`/`id` on form fields, and `rel="noopener noreferrer"` on external links.

---

## Technical Debt / Testing / Deployment Status

- **Technical Debt:** None.
- **Testing Status:** Phase 1 `npm run lint` (0 errors), `npm run build` (passed in 687ms), and `npm run dev` (`http://localhost:5173/`) verified.
- **Deployment Status:** Not deployed (Target domain: `https://visheshtripathi.in/`, Phase 15).

---

## Next Recommended Task

Inspect `#contact` and `<footer>` at `http://localhost:5173/`, then instruct the agent to begin **Phase 11: Animations and Micro-interactions**.
