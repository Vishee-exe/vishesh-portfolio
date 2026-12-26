# Release Notes — `Vishesh-Portfolio-v1.0.0` (`release-notes.md`)

**Release Candidate:** `v1.0.0`  
**Date:** 2026-12-26  
**Target Domain:** `https://visheshtripathi.in`

---

## 1. Implemented Features
- **Neo-Brutalist UI:** Faithful React + Vite + Tailwind CSS v4 implementation with `Space Grotesk` + `JetBrains Mono`, `#FFFDF5` dot-grid / `#121212` dark grid backgrounds, hard offset shadows, and approved solid `24px`/`60px` `CustomCursor` + `ScrollProgressBar`.
- **Navigation & Hero:** Fixed `Navbar` with `IntersectionObserver` active link indicator (`aria-current="location"`), mobile drawer (`Escape`/outside-click/focus-restore), `Skip to main content` link, `VIEW PROJECTS` CTA, live `DOWNLOAD CV` (`Vishesh_Mani_Tripathi_Resume.pdf`), and hero marquee.
- **About & Skills:** Finalized anime avatar (`avatar.webp`/`avatar.jpg`, grayscale-to-color hover + tap toggle) and 16-cell `TECH_STACK` grid.
- **Experience & Coding Stats:** 6 designation-ordered `EXPERIENCE_LOG` entries, live GitHub REST API integration (`Vishee-exe`, `PRO` highlight, paginated non-fork stars & languages, 30-min cache), 30-day Developer Activity SVG graph, and `GITHUB_ACHIEVEMENTS` (`Pair Extraordinaire`, `Pull Shark`).
- **Selected Works & Engineering Principles:** 6 featured projects (`YONAS`, `Orbital`, `Focus Fox` with mobile crossfade/toggle, `KIIT Transit`, `Switch Challenge`, `Deductive Challenge`) and 4-card `ENGINEERING_PRINCIPLES.txt` marquee with Pause/Resume.
- **Contact & Footer:** Accessible Web3Forms contact form, Clipboard email copy (`COPIED ✓`), `mailto:` with professional subject/body, and `Footer` with `BRUTAL` SVG watermark.

## 2. Major Optimizations
- Self-hosted 7 Latin WOFF2 fonts (`public/fonts/`, SIL OFL 1.1) with `700` weight preloads.
- Subsetted 46 used Remix Icons (`src/styles/icons.css`), removing `4.68 MB` of unused icon font files and shrinking CSS from `181.31 kB` to `95.27 kB` (`21.62 kB` gzip).
- Generated `.webp` variants via `sharp` (`5.95 MB -> 314 KB`, `94.7%` savings) served via `<picture>`.
- Static SEO, Open Graph (`1200x630` `og-image.png`), Twitter Card, Schema.org `WebSite` + `Person` JSON-LD, `robots.txt`, and `sitemap.xml`.

## 3. Known Limitations
- Desktop Lighthouse Accessibility is `96` solely due to `-webkit-text-stroke: 3px #000` on `Selected Works` (`#FFFFFF` on `#FBFF48`), which automated contrast tools cannot evaluate.
- Annual GitHub contribution total (`835`) is omitted because unauthenticated GitHub REST API v3 does not expose it without tokens; the live `ghchart` heatmap is displayed instead.
