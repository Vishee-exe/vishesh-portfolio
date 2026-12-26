# VISHESH.exe // Neo-Brutalist Developer Portfolio

A documentation-driven, phase-based **React 19 + Vite 6 + Tailwind CSS v4** personal portfolio for **Vishesh Mani Tripathi**, built from scratch with Neo-Brutalist aesthetics, centralized content management, live GitHub REST API integration, Web3Forms contact delivery, WCAG 2.2 AA accessibility, and production performance optimizations.

> **Status:** Development Complete (`Phases 0–16`, `100%` local implementation & verification complete; ready for deployment to `https://visheshtripathi.in/`).

![Portfolio Preview](./docs/visual-tests/phase-14/desktop-1440-preview.png)

---

## Features

- **Neo-Brutalist UI & Micro-Interactions:** `#FFFDF5` dot-grid / `#121212` dark-grid surfaces, `Space Grotesk` + `JetBrains Mono` typography, hard offset shadows, `CustomCursor` (`24px` solid white `difference` -> `60px` solid `#FBFF48` on hover), `ScrollProgressBar`, and `IntersectionObserver` scroll reveals.
- **Navbar & Hero:** Fixed `Navbar` with active section indicator (`aria-current="location"`), mobile drawer (`Escape`/outside-click/focus-restore), `Skip to main content`, `VIEW PROJECTS` CTA, live `DOWNLOAD CV` (`Vishesh_Mani_Tripathi_Resume.pdf`), and continuous Hero marquee.
- **About & Skills:** Finalized anime avatar (`avatar.webp`/`avatar.jpg` with grayscale-to-color hover & tap toggle) and 16-cell `TECH_STACK` grid.
- **Experience Timeline:** 6 designation-ordered `EXPERIENCE_LOG` entries (Artic Skulk, E-Labs KIIT, IoT Society KIIT, GDG on Campus KIIT, GSSoC 2026).
- **Live GitHub Stats, Activity & Achievements:** GitHub REST API integration (`Vishee-exe`), `PRO` highlight, paginated non-fork stars & primary languages, 30-min `localStorage` cache, 30-day Developer Activity SVG graph, contribution heatmap, and `GITHUB_ACHIEVEMENTS` (`Pair Extraordinaire`, `Pull Shark`).
- **Selected Works & Engineering Principles:** 6 featured projects (`YONAS`, `Orbital`, `Focus Fox` with mobile preview crossfade/toggle, `KIIT Transit`, `Switch Challenge`, `Deductive Challenge`) and 4-card `ENGINEERING_PRINCIPLES.txt` marquee with Pause/Resume control.
- **Contact & Footer:** Validated Web3Forms contact form, Clipboard API email copy (`COPIED ✓`), `mailto:` with prefilled subject/body, and `Footer` with `BRUTAL` SVG watermark.

---

## Technology Stack

- **Frontend:** React `19.x` (JSX), Vite `6.4.6`, Tailwind CSS `4.x` (`@tailwindcss/vite`)
- **Icons & Fonts:** 46 subsetted RemixIcon SVG masks (`src/styles/icons.css`) & 7 self-hosted Latin WOFF2 fonts (`public/fonts/`, SIL OFL 1.1)
- **Integrations:** GitHub REST API v3, Web3Forms API
- **QA & Build Tooling (Dev Only):** Playwright (Chromium, Firefox, WebKit), `@axe-core/playwright`, Lighthouse, Sharp, ESLint 9

---

## Architecture & Folder Structure

All personal data lives in [src/data/portfolio.js](./src/data/portfolio.js), cleanly separated from UI components (`src/components/`), custom hooks (`src/hooks/`), API services (`src/services/`), and utilities (`src/utils/`).

```text
Portfolio/
├── docs/                  # 18 engineering, QA, deployment & learning docs
├── public/                # Static assets, WOFF2 fonts, favicons, resume, WebP/PNGs
├── release/               # Verified Vishesh-Portfolio-v1.0.0.zip (gitignored)
├── src/
│   ├── components/
│   │   ├── common/        # 17 reusable UI & feature components
│   │   ├── dev/           # DesignSystemPreview (dev-only)
│   │   ├── layout/        # Navbar, Footer, SectionContainer
│   │   └── sections/      # Hero, About, Skills, Experience, CodingStats, Projects, EngineeringPrinciples, Contact
│   ├── data/              # Centralized portfolio.js
│   ├── hooks/             # useScrollReveal, useScrollProgress, useGitHubStats, useDeveloperActivity
│   ├── services/          # githubService.js, contactService.js
│   ├── styles/            # tokens, patterns, animations, utilities, fonts, icons, globals
│   ├── utils/             # githubStats.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Local Setup & Commands

**Prerequisites:** Node.js `>= 20.x` (verified on `v24.12.0`) and npm `>= 10.x` (verified on `11.6.2`).

```bash
# 1. Install dependencies cleanly
npm ci

# 2. Configure environment variables
cp .env.example .env
# Set VITE_WEB3FORMS_ACCESS_KEY in .env (never commit .env)

# 3. Start local dev server (http://localhost:5173/)
npm run dev

# 4. Lint & build production bundle (dist/)
npm run lint
npm run build

# 5. Preview production build locally (http://localhost:4173/)
npm run preview
```

---

## Local Performance Results (Lighthouse Medians)

*Measured locally against `vite preview` in Phase 15 (5 Mobile runs, 3 Desktop runs); live field CrUX metrics require deployment.*

| Device | Performance | Accessibility | Best Practices | SEO | FCP / LCP | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Mobile (Median of 5)** | **100** | **100** | **100** | **100** | `0.9 s` | `0` |
| **Desktop (Median of 3)** | **98** | **96** | **100** | **100** | `0.9 s` | `0` |

---

## Customization & Documentation Index

See [docs/customization-guide.md](./docs/customization-guide.md) for step-by-step instructions on updating projects, experience, skills, resume, colors, or domain.

| Document | Purpose |
| :--- | :--- |
| [AGENTS.md](./AGENTS.md) | AI agent rules and documentation workflow |
| [docs/project.md](./docs/project.md) | Chronological prompt journal (`PROMPT-001`–`PROMPT-029`) & index |
| [docs/progress.md](./docs/progress.md) | Phase completion dashboard & post-development checklist |
| [docs/phases.md](./docs/phases.md) | 17-phase roadmap (`Phase 0`–`Phase 16`) |
| [docs/prd.md](./docs/prd.md) | Product Requirements Document (`FR-001`–`FR-013`, `NFR-001`–`NFR-007`) |
| [docs/architecture.md](./docs/architecture.md) | Final HLD/LLD with 14 Mermaid diagrams |
| [docs/design.md](./docs/design.md) | Complete Neo-Brutalist design system & permanent decisions |
| [docs/codebase-guide.md](./docs/codebase-guide.md) | File-by-file source code explanation |
| [docs/customization-guide.md](./docs/customization-guide.md) | How to safely update any portfolio content or style |
| [docs/troubleshooting.md](./docs/troubleshooting.md) | Actual bugs encountered & deployment prevention guide |
| [docs/learning.md](./docs/learning.md) | Beginner-to-intermediate English + Hinglish learning curriculum |
| [docs/interview-guide.md](./docs/interview-guide.md) | Pitches & 40 technical interview Q&As |
| [docs/testing.md](./docs/testing.md), [bug-report.md](./docs/bug-report.md), [test-cases.md](./docs/test-cases.md) | QA strategy, defect log (`BUG-001`, `BUG-002`), and 34 test cases |
| [docs/deployment.md](./docs/deployment.md), [production-checklist.md](./docs/production-checklist.md), [release-notes.md](./docs/release-notes.md) | Hosting setup, pre/post-deploy checklist, and `v1.0.0` notes |
| [docs/memory.md](./docs/memory.md) | Persistent context for future sessions |

---

## Author & Attributions

- **Author:** Vishesh Mani Tripathi (`VISHESH.exe`) — B.Tech CSE, KIIT University, Bhubaneswar
- **Target Domain:** `https://visheshtripathi.in` | **Email:** `officialvisheshtri@gmail.com`
- **GitHub:** [Vishee-exe](https://github.com/Vishee-exe) | **LinkedIn:** [vishesh-mani-tripathi-4108b4273](https://www.linkedin.com/in/vishesh-mani-tripathi-4108b4273/) | **Instagram:** [vishesh._tripathi](https://www.instagram.com/vishesh._tripathi/)
- **Attributions:** `Space Grotesk` and `JetBrains Mono` fonts licensed under SIL Open Font License 1.1 (`public/fonts/OFL.txt`); `RemixIcon` SVGs (`Apache-2.0`); GitHub achievement badges from `github.githubassets.com`.
