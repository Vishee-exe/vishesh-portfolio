# Production Deployment Checklist (`production-checklist.md`)

**Target Domain:** `https://visheshtripathi.in`

---

## 1. Pre-Deployment Checks (Local Verified)
- [x] `npm run lint` passes with `0` errors.
- [x] `npm run build` completes cleanly and emits `dist/index.html`, `robots.txt`, `sitemap.xml`, `og-image.png`, `favicon.*`, `fonts/*.woff2`, and `resume/Vishesh_Mani_Tripathi_Resume.pdf`.
- [x] `npm ci` reproducible build verified in isolated copy.
- [x] Zero `.env`, secrets, `DesignSystemPreview`, or `Reference/` leaks in `dist/`.
- [x] `release/Vishesh-Portfolio-v1.0.0.zip` archive extracted and smoke-tested locally.

## 2. Hosting & DNS Setup (Manual User Action)
- [ ] Push `Portfolio/` repository to GitHub (private or public).
- [ ] Configure `VITE_SITE_URL=https://visheshtripathi.in`, `VITE_GITHUB_USERNAME=Vishee-exe`, and `VITE_WEB3FORMS_ACCESS_KEY` on hosting platform.
- [ ] Point `visheshtripathi.in` DNS (`A` / `ALIAS` / `CNAME`) to hosting provider and enable automatic HTTPS/SSL (`www` → apex redirect).

## 3. Post-Deployment Live Verification
- [ ] Open `https://visheshtripathi.in/` and verify HTTPS padlock, `</V>` favicon, custom cursor, and all 6 projects.
- [ ] Verify `https://visheshtripathi.in/robots.txt`, `https://visheshtripathi.in/sitemap.xml`, and `https://visheshtripathi.in/images/og-image.png`.
- [ ] Test live `DOWNLOAD CV` PDF download (`Vishesh_Mani_Tripathi_Resume.pdf`).
- [ ] Send one real Contact form test message to confirm live Web3Forms delivery to `officialvisheshtri@gmail.com`.
- [ ] Test social previews using LinkedIn Post Inspector, WhatsApp, and Facebook Sharing Debugger.
- [ ] Verify `https://visheshtripathi.in/` in **Google Search Console** and submit `https://visheshtripathi.in/sitemap.xml`.
- [ ] Run live PageSpeed Insights / Lighthouse against `https://visheshtripathi.in/` to monitor real-user CrUX / INP field metrics.
