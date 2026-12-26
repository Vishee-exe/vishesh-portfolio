# Functional & Regression Test Cases (`test-cases.md`)

**Summary:** `34` Executed Automated & Audited Cases | **Passed:** `33` | **Accepted P3 Limitation:** `1` (`TC-034`) | **Blocked (Requires Deployment):** `0` local (`live DNS/OG` deferred to Phase 15)

| ID | Category | Test Case | Expected Behavior | Actual / Status |
| :--- | :--- | :--- | :--- | :--- |
| `TC-001` | Navbar | Brand & 5 nav links (`/ABOUT`, `/SKILLS`, `/LOGS`, `/WORK`, `HIRE ME`) | All render & scroll with `scroll-mt-20` | **Pass** |
| `TC-002` | Navbar | Active section indicator & `aria-current="location"` | Highlights current section, clears at Hero | **Pass** |
| `TC-003` | Navbar | Mobile hamburger, `Escape` focus restore, outside click | Opens/closes cleanly, restores focus | **Pass** |
| `TC-004` | Hero | `VIEW PROJECTS` CTA & `DOWNLOAD CV` PDF download | Scrolls to `#projects`; downloads `%PDF-1.7` (`119,317 B`) | **Pass** |
| `TC-005` | Hero | Floating shapes, status badge & infinite marquee | Animations run; pause on hover & `prefers-reduced-motion` | **Pass** |
| `TC-006` | About | Anime avatar WebP/JPG, grayscale hover & tap toggle | Loads cleanly, toggles grayscale | **Pass** |
| `TC-007` | Skills | 16 featured skill cells hover & keyboard focus | All 16 render & flip colors on hover/focus | **Pass** |
| `TC-008` | Experience | 6 entries in designation `displayOrder` 1–6 | Exact order, dates, highlights | **Pass** |
| `TC-009` | CodingStats | GitHub `Vishee-exe` + `PRO` badge + non-fork stars/languages | `PRO` separate; `fork: true` excluded | **Pass** |
| `TC-010` | CodingStats | `GITHUB_ACHIEVEMENTS` (`Pair Extraordinaire`, `Pull Shark`) | 2 cards, WebP/PNG badges, direct links | **Pass** |
| `TC-011` | CodingStats | Developer Activity 30-day SVG graph & tap/hover | Renders bars & tooltip metrics | **Pass** |
| `TC-012` | Projects | 6 project cards, 7 images (`<picture>` WebP), Focus Fox toggle | All 6 cards & 7 images load (`0` broken) | **Pass** |
| `TC-013` | Projects | Store/GitHub/Live links & disabled `KIIT Transit` | Valid `rel="noopener noreferrer"`; safe disabled state | **Pass** |
| `TC-014` | Principles | 4 cards (`PRINCIPLE_001`–`004`), marquee & Pause/Resume | `aria-pressed="true"` pauses marquee | **Pass** |
| `TC-015` | Contact | Email copy (`COPIED ✓`), failure handling, `mailto:` subject/body | Copies email; `mailto:` fixed (`BUG-001`) | **Pass** |
| `TC-016` | Contact | Validation (empty, whitespace, invalid email, 400-char, Web3Forms mock) | `aria-invalid`, alert, success banner, form reset | **Pass** |
| `TC-017` | Footer | GitHub, LinkedIn, Instagram, disabled LeetCode, Sitemap, SVG `BRUTAL` | `© 2026 VISHESH.exe // SYSTEM_END` | **Pass** |
| `TC-018` | Cursor | Solid 24px white (`difference`) -> 60px yellow (`normal`) | Resets on scroll & leave; hidden in text inputs & touch | **Pass** |
| `TC-019` | Progress | Fixed top `#progressBar` `scaleX(0..1)` | Tracks `0%..100%` smoothly | **Pass** |
| `TC-020` | Failures | Corrupted `localStorage`, GitHub `500`/`403`, `ghchart` abort, Web3Forms timeout | Graceful fallbacks, zero crashes | **Pass** |
| `TC-021` | Cross-Browser | Chromium, Firefox, WebKit (desktop + mobile) | `0` overflow, `0` page errors | **Pass** |
| `TC-022` | Viewports | 15 viewports (`320x568`–`3440x1440`) | `0` horizontal overflow | **Pass** |
| `TC-023` | Privacy/Dist | Scan `src/` & `dist/` for `Arham`, `Vishee02`, `.env`, old domain | `0` leaks | **Pass** |
| `TC-024` | Security | `npm audit` dependency scan | `0` vulnerabilities | **Pass** |
| `TC-025` | SEO | Title, canonical, OG `1200x630`, Twitter, JSON-LD, `robots.txt`, `sitemap.xml` | All verified in `dist/` | **Pass** |
| `TC-034` | A11y | Automated contrast on `Selected Works` (`-webkit-text-stroke`) | Visual `3px` black stroke verified (`BUG-002` P3) | **Accepted P3** |
