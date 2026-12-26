# Codebase Guide (`codebase-guide.md`)

A file-by-file walkthrough of `Portfolio/` (`46` source files in `src/` plus root configuration).

---

## 1. Root Configuration & Entry Files

| File | Purpose & Why It Exists | Depends On / Used By | If Removed / Safe Modification |
| :--- | :--- | :--- | :--- |
| `index.html` | HTML shell containing static SEO, Open Graph, Twitter Card, Schema.org JSON-LD, `</V>` favicons, font preloads, and `<div id="root">`. | Loaded by browser; mounts `src/main.jsx`. | App will not boot. Edit `<meta>` / JSON-LD carefully; never leak secrets. |
| `src/main.jsx` | Bootstraps React 19 `createRoot`, imports `fonts.css`, `icons.css`, `globals.css`, and renders `<App />` inside `<StrictMode>`. | `index.html` -> `main.jsx` -> `App.jsx`. | Nothing renders. Keep CSS import order (`fonts` -> `icons` -> `globals`). |
| `src/App.jsx` | Composes Skip link, `CustomCursor`, `ScrollProgressBar`, `Navbar`, `<main id="main-content">` (all 8 sections + `Marquee`), `Footer`, and dev-only `?preview=design`. | Imports all section/layout components. | Controls section order. Keep `<main id="main-content" tabIndex={-1}>` for Skip link. |
| `vite.config.js` | Configures `@vitejs/plugin-react`, `@tailwindcss/vite`, and `manualChunks: { 'react-vendor': ['react', 'react-dom'] }`. | Used by `vite` CLI. | Build fails or loses Tailwind/React transforms. |
| `eslint.config.js` | Flat ESLint 9 config for JS/JSX, React Hooks, and React Refresh rules. | Used by `npm run lint`. | Linting breaks; keep rules strict. |
| `.env.example` | Safe placeholder template for `VITE_SITE_URL`, `VITE_GITHUB_USERNAME`, `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_LEETCODE_USERNAME`. | Reference for `.env` and hosting platforms. | Never put real secret keys in `.env.example`. |

---

## 2. Centralized Data Layer

- **`src/data/portfolio.js`**: Single source of truth exporting `personalInfo`, `socialLinks`, `navigation`, `hero`, `about`, `skills`, `experience`, `codingStats`, `githubAchievements`, `codingProfiles`, `projects`, `engineeringPrinciples`, `contact`, `seo`, and `assets`. Every section component reads from here; removing it breaks all content rendering.

---

## 3. Custom Hooks (`src/hooks/`)

- **`useScrollReveal.js`**: Returns `[ref, isVisible]`. Uses `IntersectionObserver` (`threshold: 0.1`), respects `prefers-reduced-motion: reduce`, falls back to `true` if `IntersectionObserver` is unavailable, and calls `observer.disconnect()` after reveal.
- **`useScrollProgress.js`**: Attaches passive `scroll`, `resize`, and `ResizeObserver` (`document.documentElement`) listeners, updating `node.style.transform = scaleX(...)` inside `requestAnimationFrame` with zero React re-renders.
- **`useGitHubStats.js`**: Reads `vishesh_portfolio_gh_profile_v2` (`localStorage`, 30-min TTL), fetches profile + paginated non-fork repos via `Promise.all`, handles `AbortController` and stale-cache fallbacks.
- **`useDeveloperActivity.js`**: Reads `vishesh_portfolio_gh_activity_v1`, fetches public events + recent repos, and computes 30-day activity series via `processDeveloperActivity`.

---

## 4. Services & Utilities (`src/services/`, `src/utils/`)

- **`githubService.js`**: `fetchGitHubProfile`, `fetchGitHubPublicEvents`, `fetchGitHubPublicRepos`, and `fetchAllGitHubPublicRepos` (paginates `per_page=100`, max 10 pages, handles `403` rate limit, `404`, `10s` timeout, offline).
- **`contactService.js`**: `submitContactTransmission` — reads `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` and sends JSON `POST` to `https://api.web3forms.com/submit` with `12s` timeout.
- **`githubStats.js`**: `readCache`, `writeCache`, `formatShortDate`, `processGitHubProfile` (filters `!repo.fork`, sums `stargazers_count`, counts distinct `repo.language` via `Set`), `buildThirtyDaySeries`, `processDeveloperActivity`.

---

## 5. Components (`src/components/`)

- **Layout (`layout/`):** `Navbar.jsx` (`IntersectionObserver` active section indicator, `aria-current="location"`, mobile drawer with `Escape`/outside-click/focus-restore), `Footer.jsx` (`VISHESH.`, Sitemap, Socials, `<svg>` `BRUTAL` watermark), `SectionContainer.jsx`.
- **Sections (`sections/`):** `Hero.jsx`, `About.jsx`, `Skills.jsx`, `Experience.jsx`, `CodingStats.jsx`, `Projects.jsx`, `EngineeringPrinciples.jsx`, `Contact.jsx`.
- **Common (`common/`):** `CustomCursor.jsx` (solid `24px` white `difference` -> `60px` yellow `normal`, `rAF` + `elementFromPoint` on `mousemove` & `scroll`), `ScrollProgressBar.jsx`, `Marquee.jsx`, `NeoButton.jsx`, `NeoCard.jsx`, `SectionHeading.jsx`, `SocialLink.jsx`, `SkillCell.jsx`, `ExperienceCard.jsx`, `GitHubStatsCard.jsx`, `DeveloperActivityCard.jsx`, `StatBox.jsx`, `ActivityGraph.jsx`, `GitHubAchievements.jsx`, `AchievementCard.jsx`, `ProjectCard.jsx`, `PrincipleCard.jsx`.
- **Dev Only (`dev/`):** `DesignSystemPreview.jsx` — lazy-loaded only when `import.meta.env.DEV && ?preview=design`; tree-shaken out of `dist/`.

---

## 6. Stylesheets (`src/styles/`)

- `tokens.css`: Tailwind `@theme` design tokens (Neo-Brutalist palette, fonts, hard shadows).
- `patterns.css`: Light dot+grid (`#FFFDF5`) and dark grid (`#121212`) backgrounds.
- `animations.css`: `@keyframes marquee`, `scroll`, `glitch`, `.reveal`, `.glitch-hover`.
- `utilities.css`: `.shadow-hard*`, `.text-stroke-black`, `.neo-button`.
- `fonts.css`: 7 `@font-face` rules pointing to `/fonts/*.woff2` (`font-display: swap`).
- `icons.css`: 46 subsetted `.ri-*` SVG mask rules (`--ri-svg`).
- `globals.css`: Base resets, `html.has-custom-cursor` cursor rules, and unlayered `prefers-reduced-motion: reduce` overrides.
