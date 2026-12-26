# Troubleshooting Guide (`troubleshooting.md`)

---

## Part A: Issues Actually Encountered & Resolved During Development

1. **GitHub API 404 (`Vishee02` -> `Vishee-exe`):**
   - *Symptoms:* Profile card showed `ERR`; console logged `404` for `/users/Vishee02`.
   - *Root Cause:* GitHub handle changed to `Vishee-exe`, and old `localStorage` cache held stale keys.
   - *Solution:* Updated `.env`, `.env.example`, `portfolio.js`; restarted Vite; invalidated cache via `expectedUsername` check + `v2` cache key.
2. **GitHub API 403 Rate Limit (`x-ratelimit-remaining: 0`):**
   - *Symptoms:* Repeated automated Playwright runs exhausted the 60 req/hr unauthenticated IP quota.
   - *Solution:* Handled `403` cleanly in `githubService.js`, used `localStorage` 30-min caching in production, and mocked `api.github.com` in repeated Playwright regression runs.
3. **Custom Cursor Stuck in Expanded State:**
   - *Symptoms:* Cursor remained expanded over non-interactive `<main>` content.
   - *Root Cause:* `<main id="main-content" tabIndex={-1}>` matched `[tabindex]` in `INTERACTIVE_SELECTOR`.
   - *Solution:* Changed selector to `[tabindex]:not([tabindex="-1"])` and switched to `document.elementFromPoint` on `mousemove` + `scroll`.
4. **Reduced Motion Overridden by Tailwind Layer Specificity:**
   - *Symptoms:* `.marquee-content` kept animating under `prefers-reduced-motion: reduce`.
   - *Root Cause:* `@media (prefers-reduced-motion: reduce)` was inside `@layer base`, losing specificity to unlayered `.marquee-content`.
   - *Solution:* Moved `@media (prefers-reduced-motion: reduce)` outside `@layer base` in `globals.css`.
5. **Tailwind v4 Rotation Differences (`Reference/` vs Rebuild):**
   - *Symptoms:* Hero badge/box appeared straight in rendered `Reference/` video despite Tailwind v3 rotation classes.
   - *Solution:* Inspected computed styles and removed conflicting rotation classes in `Hero.jsx` to match rendered `Reference/`.
6. **Horizontal Overflow at `320px`–`390px`:**
   - *Symptoms:* `EXPERIENCE_LOG`, `ENGINEERING_PRINCIPLES.txt`, and `START A PROJECT` badge caused overflow on narrow phones.
   - *Solution:* Added responsive mobile font sizes (`text-3xl sm:text-5xl`), `flex-wrap`, and `-left-2 sm:-left-6` offsets.
7. **Lighthouse Score Fluctuations (Mobile `86` vs `100`):**
   - *Symptoms:* Single Mobile run scored `86` (`TBT 560ms`) while 5 consecutive runs scored `98, 98, 100, 100, 100` (median `100`).
   - *Solution:* Always run 3–5 sequential Lighthouse audits and report median values.
8. **Desktop Lighthouse `89` & `4.68 MB` Icon Overhead:**
   - *Symptoms:* External Google Fonts & full `remixicon.css` delayed FCP (`1.5s`) and added `4.68 MB` unused font files.
   - *Solution:* Self-hosted 7 Latin WOFF2 fonts (`public/fonts/`) and subsetted 46 used icons (`src/styles/icons.css`) -> Desktop median `98`, Mobile `100`.
9. **Node.js `EPERM` on `mkdir` / Port `5173` in Use:**
   - *Solution:* Re-run sandboxed Node command or stop the conflicting process / pass `--port 5174`.

---

## Part B: Hypothetical Post-Deployment Issues (Prevention Guide)

*(Not yet observed live; documented for Phase 15+ hosting)*

1. **Web3Forms Fails After Deployment:**
   - *Cause:* `VITE_WEB3FORMS_ACCESS_KEY` was missing during `npm run build` on Vercel/Netlify/Cloudflare.
   - *Fix:* Add env var in hosting dashboard and trigger a fresh redeploy.
2. **Broken OG Image Preview on WhatsApp/LinkedIn:**
   - *Cause:* `og:image` points to `localhost` or relative `/images/og-image.png` instead of `https://visheshtripathi.in/images/og-image.png`.
   - *Fix:* Already configured with absolute HTTPS URL in `index.html`; verify with LinkedIn Post Inspector after DNS goes live.
3. **DNS / HTTPS Propagation Delay:**
   - *Cause:* `A`/`CNAME` records or Let's Encrypt certificate still provisioning.
   - *Fix:* Wait 5–30 min and verify SSL mode (`Full (strict)` on Cloudflare).
