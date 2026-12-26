# Design Specification (`design.md`)

> **Source of Truth:** Extracted directly from `Reference/index.html` and `Reference/style.css`.  
> **Rule:** Do not redesign or introduce unrequested visual changes. Match these exact tokens, patterns, and behaviors.

---

## 1. Color Palette (Exact HEX & RGBA)

| Token Name | Value | Usage |
| :--- | :--- | :--- |
| `neo-yellow` | `#FBFF48` | Cursor hover fill, Hero tagline box, `HIRE ME` CTA, `Selected Works` section bg, `START A PROJECT` badge, input focus bg |
| `neo-pink` | `#FF70A6` | Hero floating circle, `HIRE ME` & `DOWNLOAD CV` hover, footer link underline, skill/exp/report accents |
| `neo-blue` | `#3B82F6` | Hero floating square, Hero marquee banner bg, Contact `TRANSMIT DATA` button, `LIVE_FEED` badge |
| `neo-green` | `#33FF57` | Scroll progress bar, `ONLINE` dot, `TECH_STACK` accents, `VIEW DATABASE` hover, GitHub stats theme, Project arrow button, Footer top border (`border-t-8`) |
| `neo-purple` | `#A855F7` | About quote left border (`border-l-4`), skill/project/report/social accents |
| `neo-orange` | `#FF9F1C` | LeetCode stats theme, skill/project/report accents |
| `neo-red` | `#FF2A2A` | `.glitch-hover:hover` text color, `AVATAR.JPG` badge, `Experience_Log` title accent |
| `neo-white` | `#FFFDF5` | Page `body` background, Navbar logo, Hero status badge, `DOWNLOAD CV` button |
| `neo-black` | `#121212` | Base text color, `TECH_STACK`, `CODING_STATS`, and `USER_REPORTS` section backgrounds |
| Pure Black | `#000000` | All borders (`2px` / `4px`), hard box shadows, Hero `VIEW DATABASE` button, Footer bg |
| Pure White | `#FFFFFF` | Card backgrounds (`About`, `Experience`, `Contact`), stroke text fill |
| Grid Light | `#e5e5e5` | Body 100px background grid lines |
| Grid Dark | `#333333` | Dark section 40px background grid lines |

---

## 2. Typography

- **Display Font:** `'Space Grotesk', sans-serif` (Google Fonts weights: `300, 400, 500, 600, 700, 800`)
- **Monospace Font:** `'JetBrains Mono', monospace` (Google Fonts weights: `400, 700, 800`)
- **Base Body Classes:** `text-neo-black font-display antialiased selection:bg-neo-black selection:text-neo-yellow`

| Element | Font | Size | Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero `h1` | `display` | `text-[13vw] md:text-[10vw]` | `font-black` (900/800) | `leading-[0.8] uppercase tracking-tighter` |
| Section `h2` (`TECH_STACK`, `Experience_Log`) | `display` | `text-5xl md:text-8xl` / `text-6xl md:text-8xl` | `font-black` | `uppercase tracking-tighter` |
| Section `h2` (`Selected Works`) | `display` | `text-6xl md:text-9xl` | `font-black` | `uppercase tracking-tighter`, `-webkit-text-stroke: 3px black`, `drop-shadow-[4px_4px_0_rgba(0,0,0,1)]` |
| Section `h2` (`Who am I?`, `Let's Talk Code.`) | `display` | `text-6xl` | `font-black` | `uppercase` (`leading-[0.85]` on Contact) |
| Section `h2` (`CODING_STATS`) | `display` | `text-4xl md:text-5xl` | `font-black` | `uppercase tracking-tight` |
| Project / Footer `h3`/`h2` | `display` | `text-3xl` / `text-4xl` | `font-black` | `uppercase` |
| Navbar Brand (`VISHESH.exe`) | `display` | `text-2xl` | `font-black` | default |
| Navbar Links | `mono` | `text-sm` | `font-bold` | default |
| Hero Tagline | `mono` | `text-lg md:text-2xl` | regular + `<b>` | default |
| Marquee Banner | `mono` | `text-2xl` | `font-bold` | default |
| Body / Card Descriptions | `mono` | `text-sm` / `text-lg` / `text-xl` | regular / `font-bold` | `leading-relaxed` / `leading-snug` |
| Micro Labels (`>_ CATEGORY`, `REPORT_001.log`) | `mono` | `text-[8px]`–`text-xs` | `font-bold` | `uppercase tracking-widest` |

---

## 3. Background Patterns

### Light Page Grid (`body`)
```css
background-color: #FFFDF5;
background-image:
    radial-gradient(#000 1px, transparent 1px),
    linear-gradient(to right, #e5e5e5 1px, transparent 1px),
    linear-gradient(to bottom, #e5e5e5 1px, transparent 1px);
background-size: 40px 40px, 100px 100px, 100px 100px;
```

### Dark Section Grid (`#skills`, `#coding-stats`)
```css
background-image:
    linear-gradient(#333 1px, transparent 1px),
    linear-gradient(90deg, #333 1px, transparent 1px);
background-size: 40px 40px;
opacity: 0.2;
```

---

## 4. Borders, Shadows & Rotations

- **Border Radius:** `0px` everywhere except circular indicators/dots/cursor (`rounded-full`).
- **Border Widths:** `border` (`1px`), `border-2` (`2px`), `border-4` (`4px`), `border-8` (`8px` on footer top).
- **Hard Shadows:**
  - `shadow-hard-sm`: `2px 2px 0px 0px #000`
  - `shadow-hard`: `4px 4px 0px 0px #000`
  - `shadow-hard-lg`: `8px 8px 0px 0px #000`
  - `shadow-hard-xl`: `12px 12px 0px 0px #000`
  - Dark cards custom shadows: `shadow-[8px_8px_0_rgba(0,0,0,1)]`, `shadow-[4px_4px_0_rgba(51,255,87,0.1)]`, `shadow-[4px_4px_0_rgba(255,107,0,0.1)]`
- **Rotations:**
  - Hero status badge: `rotate-[-2deg]`
  - Hero floating square: `rotate-12`
  - Hero yellow tagline box: `rotate-1`
  - Contact `START A PROJECT` badge: `rotate-[-5deg]`
  - Report card corner accent: `rotate-45`

---

## 5. Component & Button Styles

- **Neo-Brutalist Interactive Button:**
  - `border-2 border-black shadow-hard transition-all`
  - Hover press-in effect: `hover:translate-x-1 hover:translate-y-1 hover:shadow-none` (or `hover:translate-y-1` on submit button)
- **Skill Tile (`TECH_STACK`):**
  - `h-24 border-r-2 border-b-2 border-white/20 bg-neo-black transition-all duration-0 hover:z-10`
  - Responsive widths: `w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 xl:w-[12.5%]`
- **Project Card:**
  - `bg-white border-4 border-black p-4 shadow-hard`
  - Right-column stagger on desktop: `mt-0 md:mt-20`
  - Image container: `bg-black border-2 border-black aspect-video mb-6` (`opacity-80 group-hover:opacity-100`)

---

## 6. Animations, Transitions & Custom Cursor

- **Custom Cursor (`#cursor`):**
  - Fixed `24px × 24px` (`w-6 h-6`) white circle, `z-[9999]`, `pointer-events-none`, `mix-blend-mode: difference`, `transform: translate(-50%, -50%)`.
  - Hover state on `.cursor-hover, a, button, input, textarea`: expands to `60px × 60px`, `background-color: #FBFF48`, `mix-blend-mode: normal`, `border: 2px solid black`.
  - Transition: `width 0.2s, height 0.2s, background-color 0.2s, transform 0.1s`.
  - *Note:* In `Reference/`, `#cursor` is `hidden lg:block`, while `body` has `cursor: none`. In our rebuild, `cursor: none` should only apply at `lg:` (`>= 1024px`) so tablet/mobile users don't lose their cursor.
- **Scroll Progress Bar (`#progressBar`):**
  - `fixed top-0 left-0 h-2 bg-neo-green z-[60] border-b-2 border-black`, width updated dynamically on scroll (`0%`–`100%`).
- **Marquee (`scroll` & `scroll-reverse`):**
  - `.marquee-content`: `display: flex; width: max-content; animation: scroll 40s linear infinite;` (`translateX(0)` -> `translateX(-50%)`).
  - Pauses on `.marquee-container:hover`.
- **Scroll Reveal (`.reveal` / `.reveal.active`):**
  - Initial: `opacity: 0; transform: translateY(40px); transition: all 0.6s cubic-bezier(0.25, 1, 0.5, 1);`
  - Active: `opacity: 1; transform: translateY(0);` (triggered via `IntersectionObserver` at `threshold: 0.1`).
- **Glitch Hover (`.glitch-hover:hover`):**
  - `animation: glitch-anim 0.3s cubic-bezier(.25, .46, .45, .94) both infinite; color: #FF2A2A;` (`±2px` X/Y jitter keyframes).

---

## 7. Responsive Breakpoints (Tailwind Defaults)

- **Mobile:** `< 640px` (1-col grids, `w-1/2` skill tiles, `13vw` hero H1)
- **`sm`:** `>= 640px` (`w-1/3` skill tiles)
- **`md`:** `>= 768px` (Desktop navbar visible, `10vw` hero H1, 2-col projects with `md:mt-20` stagger, 12-col about grid, 4-col footer)
- **`lg`:** `>= 1024px` (Custom cursor + floating hero shapes visible, 2-col Coding Stats with `lg:auto-rows-fr`, `w-1/6` skill tiles)
- **`xl`:** `>= 1280px` (`w-[12.5%]` = 8 skill tiles per row)

---

## 8. Section Order (Top to Bottom)

1. Custom Cursor (`#cursor`) + Top Scroll Progress Bar (`#progressBar`)
2. Fixed Navbar (`VISHESH.exe` + 5 nav items)
3. Hero Section (`min-h-screen`, `border-b-4 border-black`)
4. Blue Marquee Banner (`bg-neo-blue`, `border-b-4 border-black`)
5. About Section (`#about`, `max-w-7xl`, `border-x-4 border-black`, `bg-white`, `shadow-hard-lg`)
6. Tech Stack Section (`#skills`, `bg-neo-black`, `border-y-4 border-black`)
7. Experience Log Section (`#experience`, `max-w-7xl`, timeline)
8. Coding Stats Section (`#coding-stats`, `bg-neo-black`, `border-y-4 border-black`)
9. Selected Works Section (`#projects`, `bg-neo-yellow`, `border-t-4 border-black`)
10. Engineering Principles / Reports Marquee Section (`#reports`, `bg-neo-black`, `border-t-4 border-black`)
11. Contact Section (`#contact`, `max-w-5xl`, `shadow-hard-xl` card)
12. Footer (`bg-black`, `border-t-8 border-neo-green`, `BRUTAL` watermark)

---

## 9. Implemented Tailwind v4 Tokens & CSS Utilities (Phase 2)

All tokens are defined in `src/styles/tokens.css` using Tailwind CSS v4's `@theme` directive and imported by `src/styles/globals.css`:

- **CSS Files:**
  - `src/styles/tokens.css`: `--color-neo-*`, `--font-display`, `--font-mono`, `--shadow-hard*`.
  - `src/styles/patterns.css`: `.bg-neo-light-pattern`, `.bg-neo-dots`, `.bg-neo-grid-light`, `.bg-neo-dark-grid`.
  - `src/styles/animations.css`: `.marquee-container`, `.marquee-content`, `.marquee-content-reverse`, `.reveal`, `.reveal.active`, `.glitch-hover`.
  - `src/styles/utilities.css`: `.text-stroke-black`, `.neo-border-2`, `.neo-border-4`, `.neo-btn`, `.neo-card`, `.neo-card-interactive`, `.neo-section-container`.
  - `src/styles/globals.css`: `@import "tailwindcss";` + `@layer base` resets (`box-sizing`, `scroll-behavior`, `body` pattern, `::selection`, `:focus-visible`, `prefers-reduced-motion`).

### Usage Example
```jsx
<button className="neo-btn bg-neo-yellow text-black px-6 py-3 hover:bg-neo-pink">
  HIRE ME
</button>
```

---

## 10. Phase 4 Visual & Usability Notes (`Navbar`, `Hero`, `Marquee`)

- **Navbar (`src/components/layout/Navbar.jsx`):** Exact fixed `z-50`, `max-w-7xl`, `VISHESH.exe` press-in brand button, and desktop link box. Added an intentional `md:hidden` hamburger button + Neo-Brutalist dropdown menu for `< 768px` viewports (fixing Reference's missing mobile nav).
- **Hero (`src/components/sections/Hero.jsx`):** Exact `min-h-screen`, `border-b-4 border-black`, `13vw`/`10vw` stroke H1, tilted `SYSTEM STATUS: ONLINE` badge (`rotate-[-2deg]`), rotated tagline (`rotate-1`), and 3 `aria-hidden` decorative elements (`animate-bounce`, `animate-pulse`, `CODE` watermark).
- **Marquee (`src/components/common/Marquee.jsx`):** Fixed Reference's short marquee text by rendering two identical `shrink-0 whitespace-nowrap pr-4` spans (second span `aria-hidden="true"`), guaranteeing a seamless `-50%` loop on wide screens.

---

## 11. Phase 4.1 Tailwind v3 vs v4 Transform & Visual Regression Findings

- **Rotation Root Cause:** In `Reference/index.html` (Tailwind v3 CDN), `rotate-12`, `rotate-[-2deg]`, and `rotate-1` compile to `transform: rotate(...)`. On the rendered page, `animate-bounce` (`transform: translateY(...)`) and `.reveal.active` (`transform: translateY(0)`) override `transform`, so those elements appear **straight (`0deg`)**. In Tailwind v4 (`Portfolio/`), `rotate-*` compiles to the standalone CSS `rotate` property, which is not overridden by `transform`. Removing those 3 rotation classes in `Hero.jsx` restored 1:1 visual parity with the rendered Reference.
- **Reduced Motion Specificity Fix:** Moved `@media (prefers-reduced-motion: reduce)` outside `@layer base` in `src/styles/globals.css` with `animation: none !important;` so it overrides unlayered `.marquee-content`.

---

## 12. Phase 5 `About` & `Skills` Visual Parity Notes

- **About (`src/components/sections/About.jsx`):** `1280px × 573px` on `1440x900`, `shadow-hard-lg`, `373px × 373px` square avatar (`public/images/avatar.jpg`, `736×736` natural, `grayscale group-hover:grayscale-0 transition-all duration-500`), `VISHESH_01` red tag, `whitespace-nowrap` on highlighted `real-world products` badge, `flex-wrap` on location/status badges (preventing `320px` overflow), and `scroll-mt-24` to prevent fixed Navbar overlap.
- **Skills (`src/components/sections/Skills.jsx` + `SkillCell.jsx`):** `1440px × 592px` on `1440x900`, `40px` dark grid overlay, `TECH_STACK` (`96px` on `md+`), 16 featured cells (`171px × 96px` each on `1440x900`, `2/3/4/6/8` responsive columns) with `duration-0` instant hover & keyboard focus color flips.

---

## 13. Phase 6 `Experience_Log` Visual Parity Notes

- **Timeline (`src/components/sections/Experience.jsx` + `ExperienceCard.jsx`):** `1280px` max-width (`96px 16px` padding), `EXPERIENCE_LOG` heading (`96px` on `md+`, `text-3xl sm:text-5xl` on mobile to prevent `320px` overflow), `4px` left black border timeline (`ml-4 md:ml-10`), `24px × 24px` colored square markers (`-left-[14px] top-2`, `neo-yellow`, `neo-red`, `neo-green`, `neo-blue`, `neo-pink`, `neo-purple`), `1140px` white cards (`p-6`, `border-4 border-black`, `shadow-hard` expanding to `shadow-hard-xl` on hover), dashed header separator, and subtle inline `[INTERNSHIP • REMOTE • PROJECT: YONAS]` metadata.
- **Phase 6.1 Contrast & Order Polish:** Organization names using bright `text-neo-yellow` or `text-neo-green` on white cards now render with `bg-neo-black px-2 py-0.5 inline-block` for accessible contrast, and `TIMELINE_COLORS` are assigned by `displayOrder` index (`yellow → red → green → blue → pink → purple`).

---

## 14. Phase 7 `CODING_STATS` Visual Parity & Future LeetCode Notes

- **Layout:** `1440px` dark section (`bg-neo-black border-y-4 border-black`), `48px` `CODING_STATS` header, `LIVE` / `SYNCING` / `OFFLINE` / `UNAVAILABLE` status dot, equal-height 2-column grid (`608px` per column on `1440x900`).
- **Left Card (Green):** `GITHUB`, `2x2` `StatBox` grid (`Repositories`, `Followers`, `Following`, `Joined`), `ghchart.rshah.org/33FF57/Vishee-exe` heatmap with fallback, `$ gh --stats _` + `VIEW GITHUB →`.
- **Right Card (Orange):** `DEVELOPER ACTIVITY` (temporarily replacing `LEETCODE`), `2x2` `StatBox` grid (`Public Pushes`, `Pull Requests`, `Active Repos`, `Last Active`), custom 30-day SVG `ActivityGraph`, `$ gh --activity _` + `VIEW ACTIVITY →`.
- **Future LeetCode Integration:** Set `VITE_LEETCODE_USERNAME` in `.env`, set `codingStats.secondaryProvider = 'leetcode'` in `src/data/portfolio.js`, and add a `LeetCodeCard.jsx` branch in `CodingStats.jsx`.

---

## 15. Phase 8 `Selected Works` (`#projects`) Visual Parity Notes

- **Section:** `bg-neo-yellow` (`rgb(251, 255, 72)`), `1440px` wide, `128px` `Selected Works` heading (`text-stroke-black`, `drop-shadow-[4px_4px_0_rgba(0,0,0,1)]`, scaled `text-5xl sm:text-6xl` on narrow mobile).
- **Grid & Stagger:** `grid-cols-1 md:grid-cols-2 gap-12 items-start`, `616px` card width on `1440x900`, `80px` (`md:mt-20`) vertical stagger on right-column cards (02. `KIIT Transit`, 04. `Focus Fox`).
- **Media & Placeholder:** `576×324` (`aspect-video` 16:9) container with branded Neo-Brutalist SVG placeholders while `assets.projects[key].available === false` (0 broken requests).
- **Arrow Button & CTA:** `48×48` (`w-12 h-12`) green button (`aria-disabled="true"` when links are `null`) + `VIEW ALL REPOS ON GITHUB` linking to `https://github.com/Vishee-exe?tab=repositories`.

---

## 16. Phase 8.1 6-Project Grid & Multi-Link CTA Notes

- **Grid:** Expanded from 4 to 6 featured projects (`3` staggered 2-column rows on desktop, `1`-column on mobile).
- **Real Screenshots:** `public/projects/orbital.png`, `public/projects/switch-challenge.png`, and `public/projects/deductive-challenge.png` (`1280×720` 16:9) render via `<img>`; `yonas.png`, `focusfox.png`, and `kiit-transit.png` retain branded 16:9 SVG placeholders (`available: false`).
- **Multi-Link CTAs:** Primary `48×48` green button (`primaryLink` — `ri-google-play-fill`, `ri-arrow-right-up-line`, or `ri-github-fill`) + optional `48×40` white secondary button (`secondaryLinks` — `ri-github-fill` on Orbital, `ri-windows-fill` on Focus Fox).
- **Final Phase 8.1 Real Assets & Crossfade:** All 6 cards now render supplied `public/projects/*.png` assets (`available: true`), and Focus Fox crossfades `focusfox.png` → `/projects/focusfox/mobile.webp` (`duration-500`) on `group-hover` and `group-focus-within`.

---

## 17. Phase 9 `ENGINEERING_PRINCIPLES.txt` (`#reports`) Visual Parity Notes

- **Section:** `bg-neo-black` (`rgb(18, 18, 18)`), `border-t-4 border-black`, `py-24`.
- **Header:** 3-dot terminal window bar (`ENGINEERING_PRINCIPLES.txt` + `DEV_NOTES` blue badge, `text-[11px] sm:text-xl whitespace-nowrap` for clean single-line fit on `320px`–`390px`) + accessible `PAUSE`/`RESUME` button (`aria-pressed`).
- **Cards & Marquee:** `450px` cards on `sm+` (`85vw` on mobile), `40s` `scroll` animation, identical duplicated set (`aria-hidden="true"`, `tabIndex={-1}`), pauses on hover, `:focus-within`, and button click, and switches to `overflow-x: auto` under `prefers-reduced-motion: reduce`.

---

## 18. Phase 10 `Contact` & `Footer` Visual Parity Notes

- **Contact (`#contact`):** `max-w-5xl`, `shadow-hard-xl`, rotated `START A PROJECT` yellow badge (`-left-2 sm:-left-6` to prevent `320px` overflow), `LET'S TALK CODE.`, `break-all` on `officialvisheshtri@gmail.com`, 3 accessible inputs (`focus:bg-neo-yellow focus:shadow-hard-sm`), `role="alert"` / `role="status"` feedback banners, and `TRANSMIT DATA` blue button.
- **Footer (`<footer>`):** `bg-black`, `border-t-8 border-neo-green`, 4-col grid (`VISHESH.`, `SITEMAP`, `SOCIALS`), `© 2026 VISHESH.exe // SYSTEM_END`, and `BRUTAL` `text-[20vw]` watermark.


---

## 19. Phase 11 `CustomCursor`, `ScrollProgressBar` & Micro-interaction Notes

- **Custom Cursor (`CustomCursor.jsx`):** `24px × 24px` white circle (`bg-white mix-blend-difference`) centered with `translate3d(x, y, 0) translate(-50%, -50%)` via `useRef` + `requestAnimationFrame`, expanding to `60px × 60px` `#FBFF48` (`mix-blend-mode: normal`) when hovering `.cursor-hover`, `a`, `button`, `input`, `textarea`, or `[tabindex]`. Active only on `innerWidth >= 1024`, `(hover: hover) and (pointer: fine)`, and `prefers-reduced-motion: no-preference`, with `html.has-custom-cursor` hiding the native cursor only when active.
- **Scroll Progress Bar (`ScrollProgressBar.jsx`):** Fixed `h-2` (`8px`) `#33FF57` bar with `border-b-2 border-black` at `z-[60]`, scaled horizontally (`transform: scaleX(0..1)`, `transform-origin: left`) via `useScrollProgress` (`scroll` + `resize` + `ResizeObserver`).

## 20. Phase 11.1 UI Polish & Interaction Refinement Notes

- **Cursor Readability:** Hover cursor is `48px × 48px`, `background-color: transparent`, `border: 3px solid #FBFF48`, `box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.85)`, keeping button text, project titles, and icons legible inside the ring; text inputs/textareas hide `#cursor` and use `cursor: text !important`.
- **Navbar Active Indicator:** `IntersectionObserver` (`rootMargin: '-20% 0px -60% 0px'`) highlights `/ABOUT`, `/SKILLS`, `/LOGS`, `/WORK` with `bg-neo-yellow text-black border-black` (`border-transparent` when inactive for zero layout shift) and underlines active `HIRE ME`, setting `aria-current="location"`.
- **Email Copy Button:** Compact Neo-Brutalist copy icon beside `officialvisheshtri@gmail.com` showing `COPIED ✓` (`bg-neo-green`) for 2s on clipboard write success or `FAILED` (`bg-neo-red`) on failure.

## 21. Phase 11.2 GitHub Achievements & PRO Highlight Notes

- **GitHub PRO Badge:** `border border-neo-purple text-neo-purple px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider` beside `Vishee-exe` in `GitHubStatsCard.jsx`, separate from achievements.
- **GITHUB_ACHIEVEMENTS Panel:** Full-width dark terminal panel inside `#coding-stats` (`border-4 border-white/20 bg-black p-6 shadow-[8px_8px_0_rgba(0,0,0,1)]`), `/// UNLOCKED (2)` label, 2-column desktop (`md:grid-cols-2`) / 1-column mobile layout (`AchievementCard.jsx`), with `hover:-translate-y-1 hover:border-neo-green` and `motion-reduce:transform-none`.

## 22. Phase 12 Responsive, Contrast & Accessibility Notes

- **Intentional Reference Contrast Exceptions:** Automated `axe-core` cannot measure `-webkit-text-stroke: 3px #000` + `drop-shadow` on `Selected Works` (`#FFFFFF` on `#FBFF48`), and flags the decorative `aria-hidden="true"` `BRUTAL` footer watermark (`opacity-[0.03]`). Both are intentionally preserved for Reference visual fidelity.
- **Targeted Contrast Fixes:** `SkillCell` category labels increased from `opacity-50` to `opacity-85` (`> 8:1`); `PrincipleCard` secondary labels updated from `text-gray-500`/`opacity-70` to `text-gray-400` and full accent colors (`>= 4.5:1`).
- **Touch & Keyboard Parity:** Added `Skip to main content` link, `Escape`/outside-click/focus-restore on mobile drawer, `MOBILE VIEW`/`DESKTOP VIEW` toggle on Focus Fox, tap-to-colorize on About avatar, and tap-to-inspect on `ActivityGraph`.

## 23. Permanent Avatar Design Decision

- **Final Avatar:** `public/images/avatar.jpg` (the existing anime avatar) is permanently retained as the final portfolio avatar in `About.jsx`.
- **Preserved Styling:** Square `aspect-square` container, `border-4 border-black shadow-hard`, `grayscale group-hover:grayscale-0` (plus tap-to-colorize on touch), and `VISHESH_01` red badge. Do not replace with a personal photograph in future phases.

## 24. `</V>` Monogram Favicon Branding Decision

- **Brand Monogram:** `</V>` developer monogram (`#101010` dark square with `#33FF57` offset hard shadow, `#33FF57` `</>` brackets, and `#FFFFFF` `V`).
- **Assets (`Portfolio/public/`):** `favicon.svg` (`389` bytes), `favicon.ico` (`15,086` bytes), `apple-touch-icon.png` (`7,664` bytes), plus `icon-16.png`..`icon-512.png`, wired in `index.html`.

## 25. Permanent Custom Cursor Design Decision (Rollback from Ring)

- **Approved Design:** Original solid Phase 11 custom cursor is permanently approved; the Phase 11.1 transparent yellow ring cursor is rejected.
- **Normal State:** `24px × 24px` circle, solid `#FFFFFF`, `mix-blend-mode: difference`, no border/outline/shadow.
- **Hover State:** `60px × 60px` circle, solid `#FBFF48`, `mix-blend-mode: normal`, no border/outline/shadow, smooth `0.2s` transition.
- **Input / Scroll Behavior:** Hides (`opacity: 0`) over `input`/`textarea`/`[contenteditable]` so native `text` cursor remains visible; recalculates hover state via `document.elementFromPoint(posX, posY)` on `mousemove` and `scroll`.

## 26. Phase 13 SEO, Social Sharing & Image Optimization Notes

- **OG Image (`public/images/og-image.png`):** Verified `1200x630` PNG preserved in PNG format for broad social crawler compatibility (`https://visheshtripathi.in/images/og-image.png`).
- **WebP Delivery:** Local project, achievement, and avatar images use `<picture><source type="image/webp" /><img ... /></picture>` with explicit `width`/`height` and `decoding="async"`, preserving the exact Neo-Brutalist visual output while reducing image payload by `94.7%`.

## 27. Phase 13.1 Font Self-Hosting & Icon Subsetting Notes

- **Self-Hosted Fonts (`public/fonts/` + `src/styles/fonts.css`):** Latin WOFF2 weights (`Space Grotesk` 400/500/600/700, `JetBrains Mono` 400/700/800) with `font-display: swap` and SIL OFL 1.1 license (`public/fonts/OFL.txt`).
- **Subsetted Icons (`src/styles/icons.css`):** 46 exact RemixIcon SVG masks (`currentColor`) preserving identical vector appearance while removing 4.68 MB of unused icon font files.
- **Footer `BRUTAL` Watermark (`Footer.jsx`):** Rendered as `<svg aria-hidden="true">` at `opacity-[0.03]` for identical visual output without triggering text contrast false positives.

## 28. Summary of Permanent Approved & Cancelled Design Decisions

- **Final Avatar:** Existing anime avatar (`public/images/avatar.{jpg,webp}`) with `VISHESH_01` badge and grayscale-to-color hover + tap toggle is permanent (never replaced with personal photo).
- **Final Monogram & Favicon:** `</V>` developer monogram (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`) is final.
- **Final Custom Cursor:** Original solid Phase 11 cursor (`24px` solid `#FFFFFF` `difference` -> `60px` solid `#FBFF48` `normal`, no border/outline/shadow) is permanently approved; Phase 11.1 transparent yellow ring was rejected and rolled back.
- **Cancelled Feature:** Project Details Modal was cancelled in Phase 11.2.
- **Content Replacements:** `Engineering Principles` (`#reports`) replaced Reference's testimonials; `Developer Activity` temporarily replaces `LeetCode` until LeetCode handle is configured.
- **Ordering & Maintenance:** Experience timeline uses designation priority (`displayOrder` 1–6); GitHub achievements (`Pair Extraordinaire`, `Pull Shark`) and `PRO` badge are manually maintained in `portfolio.js`.
