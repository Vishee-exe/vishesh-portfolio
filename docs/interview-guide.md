# Technical Interview Guide (`interview-guide.md`)

---

## 1. Elevator Pitches

- **30-Second Pitch:**
  "I built `VISHESH.exe`, a Neo-Brutalist developer portfolio using React 19, Vite, and Tailwind CSS v4. Every piece of personal data is centralized in `src/data/portfolio.js`, while GitHub stats, non-fork star/language aggregations, and a 30-day SVG activity graph are fetched live from the GitHub REST API with 30-minute `localStorage` caching. After optimizing fonts, subsetting icons, and converting images to WebP, it achieved local Lighthouse medians of 100 on Mobile and 98 Performance on Desktop."
- **1-Minute Explanation:**
  Covers the strict phase-based workflow (Phases 0–16), separation of concerns (`data/`, `services/`, `hooks/`, `utils/`, `components/`), accessible WCAG 2.2 AA enhancements (`Skip to main content`, `IntersectionObserver` active navbar, `Escape` focus restoration, `prefers-reduced-motion`), and automated Playwright + `@axe-core/playwright` + Lighthouse verification across Chromium, Firefox, and WebKit.
- **3-Minute Technical Deep Dive:**
  Walk through: (1) Zero-re-render `CustomCursor` & `ScrollProgressBar` via `useRef` + `requestAnimationFrame` + `ResizeObserver`; (2) `githubService.js` pagination + `!repo.fork` filtering + `Set` language counting; (3) Performance engineering (`4.68 MB` RemixIcon fonts -> `43 KB` SVG masks, `5.95 MB` PNGs -> `314 KB` WebP, self-hosted WOFF2 preloads); (4) Honest AI-assisted workflow where every architecture decision, test, and bug fix (`BUG-001`, stuck-cursor fix) was verified by running real builds and browser tests.

---

## 2. 40+ Technical Interview Questions & Answers

1. **Why React?** Component reusability (`ProjectCard`, `ExperienceCard`, `NeoButton`), declarative state (`Contact` form, `Navbar` mobile drawer), and clean hook isolation (`useGitHubStats`, `useScrollReveal`).
2. **Why Vite over CRA?** Native ESM dev server with instant HMR and Rollup-powered production builds (`~1.3s`, `manualChunks` splitting).
3. **Why Tailwind CSS v4?** CSS-first `@theme` tokens (`tokens.css`), zero runtime CSS-in-JS overhead, and automatic dead-class purging (`95.27 kB` total CSS).
4. **Why centralized data (`portfolio.js`)?** Decouples content from presentation so updating projects, experience, or skills requires editing one file without touching JSX.
5. **How does the GitHub API integration work?** `githubService.js` calls `/users/{user}`, paginated `/repos?type=owner&per_page=100`, and `/events/public?per_page=100` with `AbortController` timeouts and typed `GitHubApiError` codes.
6. **How does caching work?** `githubStats.js` stores `{ version, username, timestamp, data }` in `localStorage` with a 30-min TTL (`CACHE_TTL_MS`), automatically invalidating if `username` changes or JSON is corrupted.
7. **How do you handle GitHub 403 rate limits?** `fetchGitHubJson` detects `403` (`x-ratelimit-remaining === '0'`), falls back to stale cache if available, or shows a clean `ERR` / rate-limit state without crashing.
8. **Why not show annual contributions (`835`) live?** GitHub REST API v3 doesn't expose it without authenticated GraphQL; we never hardcode live metrics or expose tokens on the client.
9. **How are stars and languages calculated?** `fetchAllGitHubPublicRepos` paginates all owner repos, filters `!repo.fork`, sums `stargazers_count` with `reduce`, and counts distinct non-null `repo.language` via `Set`.
10. **How does the Contact form work?** Controlled React inputs + client-side regex/whitespace validation + `POST https://api.web3forms.com/submit` using `VITE_WEB3FORMS_ACCESS_KEY`.
11. **Why is `VITE_WEB3FORMS_ACCESS_KEY` safe in frontend?** Web3Forms access keys are public form identifiers (not private SMTP passwords); `.env` keeps it out of Git.
12. **How does the custom cursor achieve 60fps?** `useRef` updates `transform: translate3d(...)` inside `requestAnimationFrame` with zero `useState` calls on `mousemove`.
13. **How did you fix the stuck-hover cursor bug?** `<main tabIndex={-1}>` matched `[tabindex]`. Switching to `[tabindex]:not([tabindex="-1"])` and checking `document.elementFromPoint` on `mousemove` and `scroll` fixed it.
14. **How does `ScrollProgressBar` avoid division by zero and layout thrashing?** Guards `maxScroll <= 0`, listens to `ResizeObserver` on `documentElement`, and updates `transform: scaleX(...)` on the GPU.
15. **How does `useScrollReveal` work?** `IntersectionObserver` (`threshold: 0.1`) adds `.active` once visible and immediately calls `observer.disconnect()`, with `prefers-reduced-motion` and missing-API fallbacks.
16. **How did you optimize images by 94.7%?** `sharp` converted 9 PNG/JPG assets (`5.95 MB`) to `.webp` (`314 KB`), served via `<picture>` with PNG fallbacks, `loading="lazy"`, `decoding="async"`, and `width`/`height`.
17. **How did you cut CSS from `181 kB` to `95 kB` and remove `4.68 MB` of fonts?** Replaced the full `remixicon` package import with `src/styles/icons.css` containing `--ri-svg` CSS masks for only the 46 icons used in `src/`.
18. **Why self-host WOFF2 fonts?** Eliminated external Google Fonts CSS/TLS render-blocking, dropping Desktop FCP from `1.5s` to `0.9s` (Lighthouse Desktop `89 -> 98`).
19. **How do you handle `prefers-reduced-motion`?** Unlayered CSS disables animations, `CustomCursor` disables itself, `ScrollProgressBar` remains functional, and `.reveal` elements render immediately visible.
20. **How did you ensure marquee accessibility?** Cloned cards have `aria-hidden="true"` and `tabIndex={-1}` so screen readers/Tab don't read duplicates, plus a `PAUSE`/`RESUME` button (`aria-pressed`).
21. **How did you implement Navbar active section tracking?** `IntersectionObserver` (`rootMargin: '-20% 0px -60% 0px'`) tracks visible sections and sets `aria-current="location"` without scroll-polling.
22. **How does the email copy button handle failures?** Uses `navigator.clipboard.writeText` in `try/catch`; shows `COPIED ✓` on success or `FAILED` on permission denial, announced via `aria-live="polite"`.
23. **How did you handle SPA SEO limitations?** Placed all meta tags, canonical URL, Open Graph (`1200x630`), Twitter Card, and Schema.org `WebSite`+`Person` JSON-LD statically in `index.html`, plus `robots.txt` & `sitemap.xml`.
24. **Why run multiple Lighthouse audits and use medians?** Simulated throttling has CPU scheduling variance (e.g., one `86` outlier vs `98, 98, 100, 100, 100`); medians reflect true performance.
25. **How did you test across browsers?** Playwright ran Chromium, Firefox, and WebKit across 15+ viewports (`320px–3440px`) + touch emulation + `@axe-core/playwright`.
26. **What is the difference between `npm install` and `npm ci`?** `npm ci` installs strictly from `package-lock.json` cleanly, ensuring reproducible CI/CD builds.
27. **Why split `react-vendor` in `vite.config.js`?** Isolates `react`/`react-dom` (`12.35 kB`) so browser cache survives app code updates.
28. **What was the `Selected Works` contrast issue?** Automated `axe`/Lighthouse ignore `-webkit-text-stroke: 3px #000` on white text over yellow (`P3` documented constraint).
29. **How did you verify the Resume PDF?** Validated `%PDF-1.7` header (`119,317` bytes), `download="Vishesh_Mani_Tripathi_Resume.pdf"`, and Playwright downloads on desktop & mobile.
30. **What are the current limitations?** No backend/CMS, annual GitHub contributions (`835`) omitted due to REST API limits, and live DNS/Google indexing await deployment.
31. **How would you add a backend?** Add an Express/Fastify or serverless API (e.g., Vercel Functions) to proxy GitHub GraphQL safely with a server-side token.
32. **How would you add a CMS?** Replace `src/data/portfolio.js` fetches with Sanity/Contentful or Supabase tables cached at build/ISR time.
33. **How would you scale this project?** Add Vitest unit tests for utils/hooks, CI GitHub Actions (`lint`, `build`, Playwright), and route-based code splitting if multi-page routes are added.
34. **What is `mix-blend-mode: difference`?** Inverts `#FFFFFF` against `#FFFDF5` light backgrounds (appearing black) and stays white on `#121212` dark sections.
35. **Why `translate3d` and `scaleX` over `top`/`left`/`width`?** They run on the GPU compositor thread without triggering browser layout reflow.
36. **How did you prevent XSS or secret leaks?** Zero `dangerouslySetInnerHTML`, `rel="noopener noreferrer"` on external links, `.env` gitignored, and `dist/` scanned for leaks (`0`).
37. **How does `Focus Fox` handle mobile users without hover?** A mobile-only `MOBILE VIEW`/`DESKTOP VIEW` button (`aria-pressed`) toggles `mobile.webp`.
38. **What did you learn from `BUG-001`?** Always trace data from `portfolio.js` (`professionalEmailUrl`) all the way to the rendered DOM attribute (`Contact.jsx` `href`).
39. **How did you use AI-assisted development responsibly?** Followed a strict phase-gated spec (`AGENTS.md`), verified every claim with Playwright/Lighthouse/build outputs, and never fabricated metrics or ignored failing tests.
40. **Why `ResizeObserver` in `useScrollProgress`?** Dynamic GitHub data and lazy-loaded images change `scrollHeight`; `ResizeObserver` keeps the progress bar accurate without user scrolling.
