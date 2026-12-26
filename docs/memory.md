# Project Memory (`memory.md`)

> **Purpose:** Concise persistent context so any AI agent can resume or maintain this project immediately without full conversation history. Never store secret values or credentials here.

---

## 1. Project Identity & Owner

- **Project:** `VISHESH.exe` — Neo-Brutalist Personal Portfolio (React 19 + Vite 6 + Tailwind CSS v4)
- **Workspace:** `c:\Users\vishe\Desktop\My Portfolio\Portfolio\` (build target) | `Reference/` (strictly READ-ONLY)
- **Owner:** Vishesh Mani Tripathi (`VISHESH.exe`, Full Stack & Flutter Developer, B.Tech CSE 2nd Year, KIIT University, Bhubaneswar)
- **Confirmed Domain:** `https://visheshtripathi.in/`
- **Email:** `officialvisheshtri@gmail.com` (`professionalEmailUrl` includes prefilled subject & body)
- **GitHub:** `https://github.com/Vishee-exe` | **LinkedIn:** `https://www.linkedin.com/in/vishesh-mani-tripathi-4108b4273/` | **Instagram:** `https://www.instagram.com/vishesh._tripathi/`

---

## 2. Current Implementation Status & Key Commands

- **Status:** **100% Complete (`Phases 0–16`)** — pushed to `https://github.com/Vishee-exe/vishesh-portfolio.git` (`main` branch); `release/Vishesh-Portfolio-v1.0.0.zip` (`7,072,360` bytes) & `dist/` (`48` files, `7,971,372` bytes) verified locally. Not yet deployed to Vercel/hosting.
- **Key Commands:**
  - `npm ci` (clean install, Node `v24.12.0`, npm `11.6.2`)
  - `npm run dev` (`http://localhost:5173/`)
  - `npm run lint` (`eslint .`)
  - `npm run build` (`dist/`)
  - `npm run preview` (`http://localhost:4173/`)

---

## 3. Architecture & Folder Structure

- **Data Layer:** `src/data/portfolio.js` (single source of truth).
- **Services & Utils:** `src/services/{githubService,contactService}.js`, `src/utils/githubStats.js`.
- **Hooks:** `src/hooks/{useScrollReveal,useScrollProgress,useGitHubStats,useDeveloperActivity}.js`.
- **Components:** `src/components/{common,layout,sections,dev}/` (`30` `.jsx` files incl. `App.jsx`).
- **Styles:** `src/styles/{tokens,patterns,animations,utilities,fonts,icons,globals}.css`.
- **Assets:** `public/{fonts,images,projects,resume,favicon.*,robots.txt,sitemap.xml}`.

---

## 4. Permanent Design & Personalization Decisions

- **Final Avatar:** Keep `public/images/avatar.{jpg,webp}` (anime avatar + `VISHESH_01` badge); never replace with personal photo.
- **Final Favicon:** `</V>` monogram (`/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png`).
- **Final Custom Cursor:** Solid Phase 11 cursor (`24px` `#FFFFFF` `difference` -> `60px` `#FBFF48` `normal`, no border/outline/shadow). Transparent ring rejected.
- **Cancelled Feature:** Project Details Modal cancelled (Phase 11.2).
- **Content Rules:** `Engineering Principles` replaced testimonials; `Developer Activity` temporarily replaces `LeetCode`; `Experience` uses designation priority (`displayOrder` 1–6); `githubAchievements` (`Pair Extraordinaire`, `Pull Shark`) & `PRO` are manually maintained in `portfolio.js`; annual contributions (`835`) omitted due to GitHub REST API limits.

---

## 5. Important Bugs Fixed & Remaining Limitations

- **Fixed:** Stuck-hover cursor (`<main tabIndex={-1}>` matching `[tabindex]`), `Vishee02 -> Vishee-exe` 404 + cache invalidation, `prefers-reduced-motion` `@layer base` specificity, Contact `mailto:` missing subject/body (`BUG-001`), CSS `4.68 MB` RemixIcon fonts -> 46 SVG masks, external Google Fonts -> self-hosted WOFF2.
- **Remaining P3 Limitation:** Desktop Lighthouse Accessibility `96` solely from `-webkit-text-stroke: 3px #000` on `Selected Works` (`BUG-002`).
- **Pending Post-Development (Manual):** Git init/commit/push to GitHub, hosting env vars (`VITE_SITE_URL`, `VITE_GITHUB_USERNAME`, `VITE_WEB3FORMS_ACCESS_KEY`), live deployment, DNS/HTTPS for `visheshtripathi.in`, Google Search Console/sitemap submission, live OG/email/CrUX verification.
