# Testing Strategy & QA Report (`testing.md`)

**Last Updated:** 2026-12-26  
**Target Build:** Production preview (`vite preview --port 4174`)  
**Overall Result:** **PASS** (0 P0/P1 defects; 1 P2 bug discovered & fixed; 1 documented P3 automated tool limitation)

---

## 1. Testing Strategy

1. **Static & Security Audit:** `eslint .`, `vite build`, `npm audit`, and automated leakage scans across `src/`, `index.html`, `public/`, and `dist/` (`Arham`, `Vishee02`, `vishesh.codeblooded.space`, `.env`, `DesignSystemPreview`).
2. **Functional & E2E Testing:** Automated Playwright checks against the production preview build covering every section, form validation, mocked Web3Forms submission, Clipboard copy, Resume download, and GitHub stats/achievements.
3. **Failure & Network Simulation:** Simulated GitHub `403`/`404`/`500`, corrupted `localStorage` cache, `ghchart` abort, and Web3Forms network timeout.
4. **Cross-Browser & Responsive Matrix:** Verified across Chromium, Firefox, and WebKit and 15+ viewports (`320x568` to `3440x1440`, plus landscape & touch emulation).
5. **Accessibility & Performance Regression:** `@axe-core/playwright` WCAG 2.2 AA scans and Lighthouse Mobile + Desktop audits.

---

## 2. Tools Used

- **Playwright (`1.59.x`):** Chromium, Firefox (`firefox-1589`), WebKit (`webkit-2413`)
- **`@axe-core/playwright`:** Automated WCAG 2.0/2.1/2.2 A & AA rules
- **`lighthouse` (`13.x`):** Laboratory Performance, Accessibility, Best Practices, SEO
- **ESLint + Vite (`6.4.6`):** Static lint and production bundle verification

---

## 3. Browser & Device Compatibility Matrix

| Engine / Viewport | Scope | Overflow | Page Errors | Status |
| :--- | :--- | :---: | :---: | :---: |
| **Chromium** | Desktop (`1440x900`) & Mobile (`390x844`) | `0` | `0` | Pass |
| **Firefox** | Desktop (`1440x900`) & Mobile (`390x844`) | `0` | `0` | Pass |
| **WebKit** | Desktop (`1440x900`) & Mobile (`390x844`) | `0` | `0` | Pass |
| **15+ Viewports** | `320x568` – `3440x1440` + landscape/touch | `0` | `0` | Pass |

*(Note: Browser emulation verifies engine layout/JS behavior, not physical iOS/Android hardware.)*

---

## 4. Testing Commands

```bash
npm run lint
npm run build
npm audit
node verify-phase14.mjs
node run-lighthouse.mjs final phase-14
```

---

## 5. Remaining Limitations

- Live public domain indexing, external social preview scraping, and real-user field Core Web Vitals (INP) require Phase 15 deployment to `https://visheshtripathi.in/`.
- Lighthouse Desktop Accessibility reports `96` solely due to `-webkit-text-stroke: 3px #000` on `Selected Works` (`#FFFFFF` on `#FBFF48`), which automated contrast formulas cannot measure.
