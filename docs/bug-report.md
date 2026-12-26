# Bug Report & Defect Log (`bug-report.md`)

**Severity Scale:** `P0` Critical | `P1` High | `P2` Medium | `P3` Low

---

## BUG-001 — Contact `mailto:` Link Missing Professional Subject & Body

- **Severity:** `P2` (Medium)
- **Affected Component:** `src/components/sections/Contact.jsx`
- **Reproduction Steps:** Inspect the `<a href="mailto:...">` link beside `officialvisheshtri@gmail.com` in the Contact section.
- **Expected Behavior:** Link should use `contact.emailHref` (`mailto:officialvisheshtri@gmail.com?subject=Application%20Response&body=I%20am%20pleased%20to%20inform%20you%20that%20we%20would%20like%20to%20offer%20you%20the%20position.`).
- **Actual Behavior:** Rendered `mailto:officialvisheshtri@gmail.com` without the prefilled subject/body query string.
- **Root Cause:** `Contact.jsx` interpolated `` `mailto:${contact.email}` `` instead of reading `contact.emailHref`.
- **Fix Implemented:** Updated `Contact.jsx` line 109 to `href={contact.emailHref || \`mailto:${contact.email}\`}` and rebuilt `dist/`.
- **Retest Result:** Verified in `verify-phase14.mjs` (`mailtoHref` matched exact query parameters).
- **Current Status:** **Fixed & Verified**

---

## BUG-002 — Automated Contrast Tool Limitation on `Selected Works` (`-webkit-text-stroke`)

- **Severity:** `P3` (Low — Automated Tool Limitation)
- **Affected Component:** `src/components/sections/Projects.jsx` (`<h2>Selected Works</h2>`)
- **Reproduction Steps:** Run Lighthouse Desktop or `@axe-core/playwright` on `#projects`.
- **Expected Behavior:** Readable heading with high contrast against `#FBFF48`.
- **Actual Behavior:** Automated tools compute `#FFFFFF` against `#FBFF48` (`1.07:1`) and ignore `-webkit-text-stroke: 3px rgb(0, 0, 0)` + `drop-shadow(4px 4px 0 #000)`.
- **Root Cause:** `axe-core` / Lighthouse color-contrast formulas do not factor `-webkit-text-stroke` borders into luminance calculations.
- **Fix Implemented:** None (intentionally preserved per strict Reference Neo-Brutalist design constraint; verified stroke `3px rgb(0, 0, 0)` programmatically and visually).
- **Current Status:** **Documented (Accepted P3 Aesthetic Constraint)**
