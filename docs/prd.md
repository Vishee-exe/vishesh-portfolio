# Product Requirements Document (`prd.md`)

---

## 1. Product Overview & Vision

**Product:** `VISHESH.exe` — Personal Developer Portfolio  
**Owner:** Vishesh Mani Tripathi (B.Tech CSE, 2nd Year, KIIT University, Bhubaneswar)  
**Vision:** Build a high-contrast, Neo-Brutalist personal portfolio website from scratch using React, Vite, and Tailwind CSS that preserves the exact visual identity and interactive feel of the reference design while serving as a real, maintainable, and accessible showcase of Vishesh's engineering work, skills, and live coding activity.

---

## 2. Objectives

1. Replicate the Reference Neo-Brutalist UI/UX, layout, colors, typography, borders, shadows, and animations with high fidelity.
2. Centralize all personal data in `src/data/portfolio.js` for effortless updates.
3. Replace all Reference personal content (`ARHAM.exe`) with Vishesh's authentic branding (`VISHESH.exe`), education, experience, and projects.
4. Fix functional, responsiveness, accessibility, and SEO defects present in the static Reference HTML.
5. Serve as a structured, phase-by-phase learning project.

---

## 3. Target Audience

- Technical recruiters and hiring managers evaluating Full Stack / Frontend internship & entry-level candidates.
- Open-source maintainers and hackathon/club collaborators (e.g., E-Labs KIIT, IoT Society KIIT, GSSoC).
- Freelance or project clients seeking web development work.

---

## 4. User Stories

- **US-01:** As a recruiter, I want to quickly view Vishesh's role, tech stack, experience, and resume PDF so I can assess his fit in under 60 seconds.
- **US-02:** As a technical reviewer, I want to inspect Vishesh's live GitHub stats and selected projects (`YONAS`, `KIIT Transit`, `Orbital`, `Focus Fox`) with accurate descriptions and links.
- **US-03:** As a mobile visitor, I want to navigate between sections and read all content without horizontal overflow or broken hover-only interactions.
- **US-04:** As a potential client, I want to submit the contact form and receive immediate confirmation that my message was transmitted.
- **US-05:** As the site owner (Vishesh), I want to edit a single data file (`src/data/portfolio.js`) to update projects, skills, or experience without rewriting UI components.

---

## 5. Functional Requirements

| ID | Requirement | Status | Evidence / Notes |
| :--- | :--- | :--- | :--- |
| **FR-001** | Fixed navbar (`VISHESH.exe`), smooth-scroll links, active indicator, mobile drawer (`Escape`/outside-click/focus-restore). | **Implemented & Verified Locally** | `Navbar.jsx` (Phase 4, 11.1, 12, 14) |
| **FR-002** | Hero section, status badge, `FULL STACK DEVELOPER`, `VIEW PROJECTS` CTA, `DOWNLOAD CV` PDF (`Vishesh_Mani_Tripathi_Resume.pdf`). | **Implemented & Verified Locally** | `Hero.jsx` (Phase 4, 11.1, Resume integration) |
| **FR-003** | Infinite horizontal marquee banner below Hero with hover/reduced-motion pause. | **Implemented & Verified Locally** | `Marquee.jsx` (Phase 4, 12) |
| **FR-004** | About section (`#about`) with finalized anime avatar, grayscale hover/tap, bio, KIIT education, location. | **Implemented & Verified Locally** | `About.jsx` (Phase 5, 12, 13) |
| **FR-005** | Tech Stack grid (`#skills`) rendering 16 featured skills with category labels and instant hover/focus flips. | **Implemented & Verified Locally** | `Skills.jsx`, `SkillCell.jsx` (Phase 5, 12) |
| **FR-006** | Experience timeline (`#experience`) displaying 6 designation-ordered roles. | **Implemented & Verified Locally** | `Experience.jsx`, `ExperienceCard.jsx` (Phase 6, 6.1) |
| **FR-007** | Coding Stats (`#coding-stats`): GitHub `Vishee-exe`, `PRO` badge, paginated non-fork stars/languages, Developer Activity SVG graph, `GITHUB_ACHIEVEMENTS` (`Pair Extraordinaire`, `Pull Shark`). | **Implemented & Verified Locally** (LeetCode **Deferred**) | `CodingStats.jsx`, `GitHubStatsCard.jsx`, `GitHubAchievements.jsx` (Phase 7, 7.1, 11.2) |
| **FR-008** | Projects (`#projects`): 6 featured projects (`YONAS`, `Orbital`, `Focus Fox`, `KIIT Transit`, `Switch Challenge`, `Deductive Challenge`) with `<picture>` WebP + Focus Fox mobile toggle. *(Project Details Modal **Cancelled**)* | **Implemented & Verified Locally** | `Projects.jsx`, `ProjectCard.jsx` (Phase 8, 8.1, 12, 13) |
| **FR-009** | Engineering Principles marquee (`#reports`) with terminal header, 4 cards, Pause/Resume control. | **Implemented & Verified Locally** | `EngineeringPrinciples.jsx`, `PrincipleCard.jsx` (Phase 9) |
| **FR-010** | Contact (`#contact`): Web3Forms delivery, validation, Clipboard email copy (`COPIED ✓`), `mailto:` subject/body. | **Implemented & Verified Locally** (Post-deploy live re-check pending) | `Contact.jsx`, `contactService.js` (Phase 10, 11.1, 14) |
| **FR-011** | Footer (`VISHESH.`, Sitemap, Socials, copyright, `<svg>` `BRUTAL` watermark). | **Implemented & Verified Locally** | `Footer.jsx` (Phase 10, 13.1) |
| **FR-012** | Solid `24px`/`60px` `CustomCursor`, native `text` cursor in inputs, `ScrollProgressBar`, `useScrollReveal`. | **Implemented & Verified Locally** | `CustomCursor.jsx`, `ScrollProgressBar.jsx` (Phase 11, Cursor Rollback) |
| **FR-013** | All personal content sourced from `src/data/portfolio.js`. | **Implemented & Verified Locally** | `src/data/portfolio.js` (Phase 3–15) |

---

## 6. Non-Functional Requirements

| ID | Category | Requirement |
| :--- | :--- | :--- |
| **NFR-001** | Visual Fidelity | Match `docs/design.md` colors, typography, borders, shadows, and section order with zero unrequested redesigns. |
| **NFR-002** | Performance | Production Vite bundle with self-hosted WOFF2 fonts, 46-icon SVG-mask CSS (`95.27 kB`), `<picture>` WebP images (`94.7%` savings), `react-vendor` split; Lighthouse medians `Mobile 100/100/100/100`, `Desktop 98/96/100/100` (`Verified` — Phase 13.1). |
| **NFR-003** | Responsiveness | Zero horizontal page overflow across `320px`–`3440px` viewports and mobile/tablet landscape (`Verified` — Phase 12). |
| **NFR-004** | Accessibility | Semantic HTML5 landmarks, Skip link, keyboard-focusable controls, `sr-only` labels, `htmlFor`/`id` + `aria-invalid`, `prefers-reduced-motion` (`Verified` — Phase 12 Axe + Playwright). |
| **NFR-005** | SEO | Complete meta tags, canonical URL (`https://visheshtripathi.in/`), OpenGraph (`og-image.png`), Twitter Cards, `robots.txt`, `sitemap.xml`, and JSON-LD `WebSite` + `Person` schema (`Verified` — Phase 13 Lighthouse SEO `100`). |
| **NFR-006** | Security | No secrets committed to Git; Web3Forms access key loaded via `VITE_WEB3FORMS_ACCESS_KEY`; `rel="noopener noreferrer"` on external `target="_blank"` links. |
| **NFR-007** | Maintainability | Modular React JSX components, custom hooks, and clean documentation. |

---

## 7. API & Content Requirements

- **GitHub REST API:** `GET https://api.github.com/users/Vishee-exe` (unauthenticated public endpoint, 60 req/hr/IP rate limit; must handle `403`/`404`/network errors gracefully).
- **GitHub Contribution Chart:** `https://ghchart.rshah.org/33FF57/Vishee-exe` (with image `onError` fallback).
- **Web3Forms API:** `POST https://api.web3forms.com/submit` using `VITE_WEB3FORMS_ACCESS_KEY`.
- **Content Rule:** Keep unprovided personal details (exact experience dates, LeetCode handle, resume PDF) marked as pending until Vishesh supplies them.

---

## 8. Constraints, Out-of-Scope & Future Improvements

- **Constraints:** `Reference/` is read-only; no backend server (pure static SPA); phase-by-phase development.
- **Out-of-Scope (v1):** Blog/CMS backend, user authentication, dark/light theme toggle (site uses fixed Neo-Brutalist palette per section), analytics/cookie banners, interactive project detail modals (cancelled in Phase 11.2).
- **Future Improvements (Post-v1):** Unit/E2E test suite expansion, optional GitHub GraphQL/cached serverless proxy for exact commit counts, interactive project detail modals.

---

## 9. Success Metrics

- 100% of `FR-001`–`FR-013` implemented and verified.
- 0 console errors, 0 broken links, 0 remaining `ARHAM` references.
- Clean `npm run build` and successful deployment to `https://visheshtripathi.in/`.
