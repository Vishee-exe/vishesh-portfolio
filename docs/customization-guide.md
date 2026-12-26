# Customization Guide (`customization-guide.md`)

> **Rebuild Rule:** Changes inside `src/` or `index.html` take effect immediately in `npm run dev`, and **require `npm run build`** before updating `dist/` for production. Static files inside `public/` are copied directly into `dist/` on build.

| What You Want to Change | Exact File & Property / Location | Rebuild? |
| :--- | :--- | :---: |
| **Your Name / Brand** | `src/data/portfolio.js` -> `personalInfo` (`fullName`, `firstName`, `displayName`, `brandName`) | Yes |
| **Hero Description / Stack** | `src/data/portfolio.js` -> `hero.description`, `hero.techStack` | Yes |
| **Update Internship / Add Experience** | `src/data/portfolio.js` -> `experience` array (add object with unique `id`, `displayOrder`, `responsibilities`) | Yes |
| **Reorder Experience Cards** | `src/data/portfolio.js` -> `experience[i].displayOrder` (`1..N`, lower = higher) | Yes |
| **Add / Remove / Reorder Skills** | `src/data/portfolio.js` -> `skills` array (`featured: true`, `displayOrder: 1..16`, `hoverBg`) | Yes |
| **Add a Project & Screenshot** | Put image + `.webp` in `public/projects/`, add `assets.projects[key]`, append object to `projects` array in `src/data/portfolio.js` | Yes |
| **Update Repo / Live URLs** | `src/data/portfolio.js` -> `projects[i].liveUrl`, `repositoryUrl`, `primaryLink`, `secondaryLinks` | Yes |
| **Update GitHub Username** | `.env` (`VITE_GITHUB_USERNAME=...`) + `SITE_URL`/fallback in `src/data/portfolio.js` + `index.html` JSON-LD `sameAs` | Yes |
| **Add GitHub Achievements** | Save badge PNG/WebP in `public/images/github/`, append to `githubAchievements` in `src/data/portfolio.js` | Yes |
| **Toggle GitHub PRO Badge** | `src/data/portfolio.js` -> `codingStats.githubPro.enabled` (`true` / `false`) | Yes |
| **Enable LeetCode in Future** | Set `VITE_LEETCODE_USERNAME` in `.env`, set `codingStats.secondaryProvider = 'leetcode'`, add `LeetCodeCard.jsx` branch in `CodingStats.jsx` | Yes |
| **Replace Resume PDF** | Replace `public/resume/Vishesh_Mani_Tripathi_Resume.pdf` (keep filename or update `assets.resume.path` + `Hero.jsx` `download`) | Yes |
| **Update LinkedIn / Instagram / Email** | `src/data/portfolio.js` -> `personalInfo.email`, `professionalEmailUrl`, `socialLinks` + `index.html` JSON-LD | Yes |
| **Change Colors / Shadows** | `src/styles/tokens.css` (`--color-neo-*`, `--shadow-hard*`) | Yes |
| **Change Fonts** | Replace `/fonts/*.woff2`, update `src/styles/fonts.css` + `index.html` preloads + `tokens.css` `--font-*` | Yes |
| **Change Favicon / OG Image** | Replace `public/favicon.{svg,ico}`, `public/apple-touch-icon.png`, or `public/images/og-image.png` (`1200x630`) | Yes |
| **Change Domain / SEO** | Update `.env` (`VITE_SITE_URL`), `SITE_URL` in `portfolio.js`, `index.html` (`canonical`, `og:*`, JSON-LD), `public/robots.txt`, `public/sitemap.xml` | Yes |
| **Change Marquee Speed** | `src/styles/animations.css` -> `.marquee-content` (`20s` hero, `40s` principles) | Yes |
| **Disable Custom Cursor** | Remove `<CustomCursor />` in `src/App.jsx` | Yes |
