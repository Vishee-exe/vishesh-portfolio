# Learning Journal (`learning.md`)

Welcome to your project-specific learning journal! Har phase ke saath hum yahan samjhenge ki humne **kya** banaya, **kyun** banaya, aur **kaise** kaam karta hai — simple English + beginner-friendly Hinglish mein.

---

## Phase 0: Reference Analysis & Documentation

### 1. What We Did (Humne Kya Kiya?)
Humne abhi ek bhi line React code nahi likha — aur yeh **intentional** hai! Phase 0 mein humne:
1. `Reference/` folder ki har file (`index.html`, `style.css`, `README.md`, `Assets/`) ko line-by-line padha.
2. Uske exact colors, fonts, borders, shadows, animations, aur bugs ko `docs/design.md` mein note kiya.
3. Project ki requirements (`prd.md`), technical blueprint (`architecture.md`), roadmap (`phases.md`), aur AI rules (`AGENTS.md`) banaye.

### 2. Why We Did This First (Coding Se Pehle Documentation Kyun?)
Socho agar tum bina blueprint ke ghar banana shuru kar do — baad mein rooms todne padenge. Software engineering mein bhi:
- **`prd.md`** batata hai *kya* banana hai (features & requirements).
- **`design.md`** batata hai *kaisa dikhega* (colors, fonts, spacing).
- **`architecture.md`** batata hai *kaise banega* (components, hooks, APIs).

Isse jab hum Phase 1–15 mein code likhenge, koi confusion nahi hoga.

### 3. Key Concepts from Reference Analysis

#### A. Neo-Brutalism in CSS (Design Concept)
Reference website **Neo-Brutalist** style follow karti hai. Iska formula simple hai:
- **Zero Softness:** Rounded corners nahi (`border-radius: 0`), sirf sharp boxes.
- **Thick Black Borders:** `border-2 border-black` ya `border-4 border-black`.
- **Hard Offset Shadows:** Blur bilkul `0px` hota hai! Example:
  ```css
  box-shadow: 4px 4px 0px 0px #000;
  ```
  Jab button hover hota hai, shadow gayab (`shadow-none`) aur button `4px` right-down (`translate-x-1 translate-y-1`) move hota hai — aisa lagta hai button sach mein press hua!

#### B. Multi-Layer CSS Background (`Reference/style.css`)
```css
body {
    background-color: #FFFDF5;
    background-image:
        radial-gradient(#000 1px, transparent 1px),
        linear-gradient(to right, #e5e5e5 1px, transparent 1px),
        linear-gradient(to bottom, #e5e5e5 1px, transparent 1px);
    background-size: 40px 40px, 100px 100px, 100px 100px;
}
```
Yahan 3 backgrounds ek ke upar ek stack kiye gaye hain:
1. `40px × 40px` ke dots (`radial-gradient`).
2. `100px` spacing ki vertical lines (`linear-gradient(to right, ...)`).
3. `100px` spacing ki horizontal lines (`linear-gradient(to bottom, ...)`).

#### C. Why Move from Single `index.html` to React + `portfolio.js`?
Reference website ek **1,204-line single HTML file** hai. Agar usme ek project ya experience add karna ho, toh raw HTML dhoondh ke copy-paste karna padta hai (aur copy-paste mein bugs aate hain — jaise Reference mein `USER_REPORTS.txt` ke duplicate cards ka text alag ho gaya tha!).
React mein hum:
- Data ko `src/data/portfolio.js` mein rakhenge.
- UI ko reusable components (`ProjectCard.jsx`, `Skills.jsx`, etc.) mein tod denge.

### 4. Common Mistakes Spotted in Reference
1. **Protocol missing in URL:** `href="arham43-ops.netlify.app"` likhne par browser usse relative path samajh leta hai (`yoursite.com/arham43-ops.netlify.app`). Hamesha `https://` lagana chahiye.
2. **Cursor disappearing on tablets:** `body { cursor: none; }` har screen par laga tha, par custom cursor `#cursor` sirf `lg` (`1024px+`) par dikhta tha.

### 5. Interview Questions (Phase 0)
- **Q1:** *What is the difference between a soft drop shadow and a Neo-Brutalist hard shadow in CSS?*  
  **A:** Soft shadow uses a non-zero blur radius (`0 4px 12px rgba(0,0,0,0.15)`), while a Neo-Brutalist hard shadow uses `0px` blur and solid `#000` (`4px 4px 0px 0px #000`).
- **Q2:** *Why separate `portfolio.js` data from React components?*  
  **A:** Separation of concerns — content updates require zero JSX changes, reducing regression risk and eliminating duplicated markup.

### 6. Practice Exercise
Open `Portfolio/docs/design.md` and check the 9 `neo-*` HEX colors. Try opening `Reference/index.html` in your browser directly (double-click it) and hover over the `TECH_STACK` tiles and buttons to see the `duration-0` color flips and `shadow-hard` press-in effect in action!

---

## Phase 1: Project Initialization & Development Environment Setup

### 1. Application Startup Flow (Mermaid Diagram)

```mermaid
flowchart LR
    Browser["Browser opens http://localhost:5173/"] --> IndexHTML["index.html (<div id='root'>)"]
    IndexHTML --> MainJSX["src/main.jsx (createRoot)"]
    MainJSX --> CSS["remixicon.css + globals.css"]
    MainJSX --> AppJSX["src/App.jsx (VISHESH.exe UI)"]
    AppJSX --> Render["Rendered DOM on Screen"]
```

### 2. Core Concepts Explained (Simple Hinglish)

1. **What React is:**
   React ek JavaScript library hai jo UI (User Interface) ko chote-chote reusable **components** mein tod ke banati hai (jaise LEGO blocks). Pure HTML mein ek change karne ke liye poora page dhoondhna padta hai, React mein har section apna component hota hai.

2. **What Vite is & Why we are using Vite:**
   Vite ek modern build tool aur dev server hai. Purane tools (jaise Create React App / Webpack) poora project bundle karke start hote the, jo slow tha. Vite sirf wahi file serve karta hai jo browser maangta hai — isliye hamara dev server sirf **374 ms** mein start ho gaya!

3. **What Tailwind CSS is:**
   Tailwind ek utility-first CSS framework hai. Alag CSS file mein `.box { border: 2px solid black; padding: 32px; }` likhne ke bajaye, hum seedhe JSX mein classes likhte hain:
   ```jsx
   <div className="border-2 border-black bg-white p-8 text-center">
   ```

4. **What `npm install` does:**
   `npm install` `package.json` padhta hai, internet se saare required packages download karta hai, unhe `node_modules/` folder mein rakhta hai, aur exact versions `package-lock.json` mein lock kar deta hai.

5. **What `package.json` does:**
   Yeh project ka **ID card & recipe book** hai. Isme project ka naam (`vishesh-portfolio`), scripts (`dev`, `build`, `lint`), aur dependencies (`react`, `vite`, `tailwindcss`, etc.) likhi hoti hain.

6. **What `package-lock.json` does:**
   `package.json` mein version range hoti hai (jaise `^19.0.0`). `package-lock.json` exact version (`19.3.1`) record karta hai taaki kisi aur laptop par bhi bilkul same packages install hon.

7. **What `node_modules/` contains:**
   Isme saari installed libraries aur unki sub-dependencies (166 packages) ka actual code hota hai. Yeh bahut bhari hota hai, isliye hum isse `.gitignore` mein daalte hain aur Git par upload nahi karte.

8. **What `main.jsx` does:**
   Yeh React app ka **entry point** hai. Yeh `index.html` ke `<div id="root"></div>` ko pakadta hai aur uske andar `<App />` ko render karta hai:
   ```jsx
   createRoot(document.getElementById('root')).render(
     <StrictMode>
       <App />
     </StrictMode>,
   )
   ```

9. **What `App.jsx` does:**
   Yeh hamara **root component** hai. Abhi Phase 1 mein isme sirf verification screen (`VISHESH.exe` + `Development environment initialized successfully.`) hai; aage chal kar yahi Navbar, Hero, About, Projects, etc. ko jodega.

10. **How React renders into `index.html`:**
    Browser sabse pehle `index.html` load karta hai. Usme ek khali `<div id="root"></div>` aur `<script type="module" src="/src/main.jsx"></script>` hota hai. `main.jsx` JS chala kar us khali `div` ke andar poora React UI inject kar deta hai.

11. **How CSS is imported:**
    Humne `src/main.jsx` mein CSS import ki hai:
    ```js
    import 'remixicon/fonts/remixicon.css'
    import './styles/globals.css'
    ```
    Aur `globals.css` mein `@import "tailwindcss";` likha hai taaki Vite + Tailwind v4 plugin saari Tailwind classes generate kar sake.

12. **What `vite.config.js` does:**
    Yeh Vite ki settings file hai. Isme humne `react()` (JSX samajhne ke liye) aur `tailwindcss()` (Tailwind v4 compile karne ke liye) plugins lagaye hain.

13. **What ESLint does:**
    ESLint ek **code quality guard** hai jo bina code chalaye mistakes pakad leta hai — jaise unused variables, galat React Hooks usage, ya syntax errors (`eslint.config.js` mein rules set hain).

14. **What environment variables are:**
    Environment variables (`.env`) mein hum config ya keys rakhte hain (jaise `VITE_GITHUB_USERNAME=Vishee02` ya `VITE_WEB3FORMS_ACCESS_KEY`). `.env.example` template dikhata hai, aur `.env` ko `.gitignore` mein rakhte hain taaki secrets leak na hon. **Important:** `VITE_` prefix wali values browser bundle mein public hoti hain, isliye kabhi private/secret server keys `VITE_` mein mat rakhna!

15. **What `npm run dev` does:**
    Yeh local development server (`http://localhost:5173/`) start karta hai with **HMR (Hot Module Replacement)** — matlab code save karte ही browser bina full reload ke update ho jaata hai.

16. **What `npm run build` does:**
    Yeh production ke liye code ko optimize, minify aur bundle karke `dist/` folder mein static HTML/CSS/JS files banata hai (hamara build **687 ms** mein complete hua!).

17. **How Git initialization works:**
    `git init` ne `Portfolio/` ke andar ek hidden `.git/` folder banaya jo ab file changes track karega. Humne abhi koi commit ya remote add nahi kiya hai — woh sirf aapki permission ke baad karenge.

---

## Phase 2: Design System & Global Styling

### Core Concepts Explained (Simple Hinglish + Actual Project Examples)

1. **What is a design system?**
   Design system ek shared rulebook hai — colors, fonts, shadows, borders, aur buttons ke fixed rules — taaki poori website ek hi style mein dikhe (hamare case mein Neo-Brutalist).

2. **What are design tokens?**
   Design tokens raw values ke meaningful names hote hain. Jaise `#FBFF48` ko baar-baar likhne ke bajaye hum usse `--color-neo-yellow` naam dete hain.

3. **What are CSS variables?**
   CSS variables (`--variable-name: value`) reusable values hain jo CSS mein store hoti hain aur `var(--variable-name)` se use hoti hain. Example (`src/styles/patterns.css`):
   ```css
   background-color: var(--color-neo-white);
   ```

4. **What is Tailwind `@theme`?**
   Tailwind CSS v4 mein `@theme` (`src/styles/tokens.css`) CSS variables ko directly Tailwind utility classes mein convert kar deta hai! Jaise `--color-neo-yellow: #FBFF48;` likhne se `bg-neo-yellow`, `text-neo-yellow`, aur `border-neo-yellow` classes automatically ban jaati hain.

5. **What are reusable utility classes?**
   Ek choti class jo ek specific style apply kare — jaise `src/styles/utilities.css` mein `.neo-border-4` (`border: 4px solid #000000;`) ya `.neo-btn`. Isse har button par same 5 lines dubara nahi likhni padti.

6. **How does `box-shadow` work?**
   Syntax: `box-shadow: offset-x offset-y blur-radius spread-radius color;`
   Neo-Brutalism mein blur `0px` hota hai! Example (`--shadow-hard: 4px 4px 0px 0px #000000;`): `4px` right, `4px` down, `0px` blur, solid black.

7. **How do CSS borders work?**
   `border: width style color;` — jaise `.neo-border-2` mein `2px solid #000000` aur `.neo-border-4` mein `4px solid #000000`. Sharp corners rakhne ke liye hum `border-radius` `0` rakhte hain.

8. **How are background patterns created?**
   CSS `background-image` mein multiple gradients comma `,` se stack karke (`src/styles/patterns.css`):
   - `radial-gradient(#000000 1px, transparent 1px)` `40px 40px` par dots banata hai.
   - `linear-gradient` `100px 100px` par horizontal aur vertical grid lines banata hai.

9. **How do Google Fonts work?**
   `index.html` ke `<link>` tag se browser Google ke CDN se `Space Grotesk` aur `JetBrains Mono` download karta hai, aur `--font-display` / `--font-mono` unhe apply karte hain.

10. **What is `font-weight`?**
    Text kitna patla ya mota (bold) dikhega (`300` light, `400` normal, `700` bold, `800`/`900` extra-bold/black). Hero heading `font-black` use karti hai.

11. **What is `line-height`?**
    Do lines ke beech ki vertical space. Hero `leading-[0.8]` tight stacking deta hai, jabki `leading-relaxed` (`1.625`) paragraphs ko readable banata hai.

12. **What is `letter-spacing`?**
    Characters ke beech horizontal gap. `tracking-tighter` (`-0.05em`) bade display headings ko punchy banata hai, aur `tracking-widest` (`0.1em`) chote mono labels ko crisp dikhata hai.

13. **What is text stroke?**
    Text ke letters ke chaaron taraf outline. `.text-stroke-black` (`-webkit-text-stroke: 3px #000000;`) white text par 3px black border deta hai (Hero mein `DEVELOPER` word par).

14. **What is CSS specificity?**
    Jab do CSS rules ek hi element ko target karein, browser decide karta hai kaunsa jeetega (Inline > ID > Class > Element). Tailwind v4 `@layer base` ka use karta hai taaki utility classes (`bg-neo-yellow`) base styles ko easily override kar sakein.

15. **What are responsive breakpoints?**
    Screen width ke hisaab se layout badalna: `sm:` (`640px+`), `md:` (`768px+`), `lg:` (`1024px+`), `xl:` (`1280px+`). Example: `text-4xl md:text-5xl`.

16. **How do `:hover` and `:active` states work?**
    `:hover` tab chalta hai jab mouse upar aaye, aur `:active` tab jab user click/press kare. `.neo-btn:hover` button ko `(4px, 4px)` move karke `box-shadow: none` kar deta hai — real physical button press jaisa feel!

17. **Why do we define global CSS?**
    `src/styles/globals.css` poore app par consistent defaults set karta hai (`box-sizing: border-box`, `scroll-behavior: smooth`, `::selection` highlight, `:focus-visible` keyboard ring, aur `prefers-reduced-motion`).

### Practical Example: Ek Token Badlo, Poori Site Update Ho Jaaye!
Maan lo tumhe yellow accent `#FBFF48` se `#FFE600` karna hai. Tum sirf `src/styles/tokens.css` mein ek line badloge:
```css
--color-neo-yellow: #FFE600;
```
Bas! Iske baad `bg-neo-yellow`, `hover:bg-neo-yellow`, `selection:text-neo-yellow`, Hero tagline box, `HIRE ME` button, aur `Selected Works` background — **sab automatically update ho jaayenge** bina ek bhi component file khole!

---

## Phase 3: Component Architecture & Centralized Data Layer

### 1. Data-to-Component Flow (Mermaid Diagram)

```mermaid
flowchart LR
    Env[".env / .env.example (VITE_*)"] --> Data["src/data/portfolio.js (Single Source of Truth)"]
    Data --> Preview["DesignSystemPreview.jsx"]
    Preview --> Btn["NeoButton.jsx"]
    Preview --> Card["NeoCard.jsx"]
    Preview --> Social["SocialLink.jsx"]
    Preview --> Heading["SectionHeading.jsx"]
```

### 2. Core Concepts Explained (Simple Hinglish + Actual Project Code)

1. **What are React components?**
   Reusable UI building blocks (JavaScript functions jo UI return karti hain). Example: hamara `NeoButton.jsx` ek component hai jo poore site par har Neo-Brutalist button banayega.

2. **What is JSX?**
   JavaScript XML — JS ke andar HTML-jaisa syntax likhna. Example: `<NeoCard variant="interactive">...</NeoCard>`.

3. **What are props?**
   Components ko bahar se diya jaane wala data (function arguments ki tarah). Example: `<SectionHeading title="07. Data Layer" accent="_Preview" />`.

4. **What is props destructuring?**
   Function parameter mein seedhe props ke naam nikaalna:
   ```jsx
   export default function NeoCard({ children, variant = 'default', className = '' })
   ```

5. **What are `children` props?**
   Jo bhi JSX kisi component ke opening aur closing tag ke beech likha ho, woh `children` prop mein aata hai:
   ```jsx
   <NeoButton variant="primary">LIVE SITE</NeoButton>
   ```

6. **What are reusable components?**
   Ek hi component ko alag-alag props ke saath baar-baar use karna (jaise `NeoButton` ko `primary`, `secondary`, `accent`, aur `green` variants mein).

7. **What are JavaScript objects?**
   Key-value pairs ka collection `{ key: value }`. Example: `personalInfo` in `src/data/portfolio.js`.

8. **What are arrays of objects?**
   Objects ki list `[ { ... }, { ... } ]`. Example: `projects` array jisme `ApnaWorker`, `Orbital`, `Focus Fox`, aur `Switch Challenge` hain.

9. **What is `import` and `export`?**
   `portfolio.js` se data `export const projects = [...]` karke bhejte hain, aur component mein `import { projects } from '../../data/portfolio.js'` karke mangwate hain.

10. **What is the `.map()` method?**
    Array ke har item ko ek JSX element mein badalne ka tareeqa:
    ```jsx
    {projects.map((project) => (
      <NeoCard key={project.id}>{project.title}</NeoCard>
    ))}
    ```

11. **Why does React need `key`s?**
    `key={project.id}` React ko batata hai kaunsa item add, update, ya remove hua — bina unique `key` ke React list efficiently update nahi kar paata.

12. **What is conditional rendering?**
    Condition ke hisaab se UI dikhana ya chupana:
    ```jsx
    {project.status ? <span>{project.status}</span> : null}
    ```

13. **What is optional chaining (`?.`) & nullish coalescing (`??`)?**
    `codingProfiles.leetcode.username ?? 'null'` — agar value `null` ya `undefined` ho toh fallback text dikhata hai bina crash hue.

14. **What is the spread operator (`...props`)?**
    Baaki saare extra HTML attributes (`aria-label`, `onClick`, `id`, etc.) ko seedhe underlying tag par pass karna:
    ```jsx
    <button className={baseClass} {...props}>
    ```

15. **What is Separation of Concerns?**
    Data (`portfolio.js`), Styling (`src/styles/*`), aur UI (`src/components/*`) ko alag-alag rakhna taaki ek change doosre ko na tode.

16. **What is DRY (Don't Repeat Yourself)?**
    Ek hi button CSS ya card markup 10 jagah copy-paste karne ke bajaye ek `NeoButton` / `NeoCard` banana.

17. **What is Component Composition?**
    Chote components (`SectionHeading`, `NeoButton`, `NeoCard`) ko jod kar bade components (`DesignSystemPreview` ya future sections) banana.

18. **What is a Single Source of Truth?**
    Ek hi jagah (`src/data/portfolio.js`) jahan saara personal data rehta hai — agar email ya project URL badalni ho, sirf ek file edit karo!

### 3. Practical Exercises (Try These Yourself!)

1. **Add a new project:** `src/data/portfolio.js` ke `projects` array mein ek naya object `{ id: 'proj-5', title: '...', shortDescription: '...', technologies: [...], liveUrl: null, image: '/projects/new.png' }` add karo — `07. Data Layer_Preview` mein card turant dikhega!
2. **Add a new skill / toggle featured:** `skills` array mein kisi skill ka `featured: false` se `true` karo (aur kisi aur ko `false` karo taaki 16 nodes bane rahein).
3. **Change a social link:** `socialLinks` array mein apna LeetCode username `.env` (`VITE_LEETCODE_USERNAME=your_handle`) mein daalo — disabled LeetCode icon apne aap clickable link ban jaayega!
4. **Update experience:** `experience` array mein `startDate: 'Jan 2026'` aur `current: true` update karo.
5. **Create another button variant:** `NeoButton.jsx` ke `VARIANT_CLASSES` object mein `danger: 'bg-neo-red text-white hover:bg-black'` add karke `<NeoButton variant="danger">DELETE</NeoButton>` test karo.

---

## Phase 4: Navbar, Hero Section & Blue Marquee

### 1. Component Hierarchy (Mermaid Diagram)

```mermaid
flowchart TD
    App["App.jsx"] -->|"DEV & ?preview=design"| Preview["DesignSystemPreview (Lazy, excluded in prod)"]
    App -->|"Default UI"| Navbar["Navbar.jsx (useState mobile menu)"]
    App --> Main["<main>"]
    Main --> Hero["Hero.jsx"]
    Hero --> CTA1["NeoButton (VIEW DATABASE -> #projects)"]
    Hero --> CTA2["CV Button / NeoButton (DOWNLOAD CV)"]
    Main --> Marquee["Marquee.jsx (Infinite Blue Banner)"]
```

### 2. Core Concepts Explained (Simple Hinglish + Actual Project Examples)

1. **How React renders multiple components:** `App.jsx` ek parent hai jo `<Navbar />`, `<Hero />`, aur `<Marquee />` ko `<>...</>` (Fragment) ke andar sequence mein render karta hai.
2. **How Navbar works:** `Navbar.jsx` top par fixed rehta hai aur `navigation.links.map(...)` se `/ABOUT`, `/SKILLS`, `/LOGS`, `/WORK`, aur `HIRE ME` render karta hai.
3. **How Hero sections are structured:** `min-h-screen` + `flex flex-col justify-center items-center` poore viewport ke center mein content rakhta hai, jabki decorative shapes `absolute` positioning se corners mein rehte hain.
4. **Fixed positioning (`fixed top-0`):** Element viewport se chipak jaata hai — scroll karne par bhi Navbar hamesha top par dikhta hai.
5. **Absolute positioning (`absolute top-1/3 left-[10%]`):** Apne nearest `relative` parent (`Hero` section) ke hisaab se position hota hai — blue square aur pink circle aise hi placed hain.
6. **Relative positioning (`relative`):** Parent container ko reference point banata hai taaki andar ke `absolute` elements uske bahar na bhaagein.
7. **Z-index (`z-50`, `z-20`, `z-10`):** Layers ki stacking order. Navbar (`z-50`) sabse upar, Hero content (`z-10`) decorative watermark ke upar.
8. **Flexbox alignment (`flex justify-between items-center`):** Navbar mein `VISHESH.exe` left aur links right align karne ke liye; Hero mein buttons ko mobile par column (`flex-col`) aur desktop par row (`md:flex-row`) rakhne ke liye.
9. **Responsive typography (`text-[13vw] md:text-[10vw]`):** Screen choti ho toh `13vw`, medium/desktop par `10vw` — taaki `FULL STACK DEVELOPER` kabhi screen se bahar na kate.
10. **Viewport units (`min-h-screen`, `vw`):** `min-h-screen` (`100vh`) poori screen height leta hai; `vw` viewport width ka percentage hai.
11. **Anchor navigation (`href="#projects"`):** Same page par kisi section (`id="projects"`) par smoothly scroll karne ke liye (`scroll-smooth` in `html`).
12. **CSS transforms (`rotate-[-2deg]`, `translate-x-1`):** Element ko rotate karne ya hover par `4px` press-in effect dene ke liye.
13. **CSS keyframes (`@keyframes scroll`):** `0%` (`translateX(0)`) se `100%` (`translateX(-50%)`) tak continuous movement define karta hai.
14. **Infinite marquee animation:** `Marquee.jsx` mein hum same text ko **2 baar** render karte hain. Jab pehla half `-50%` left nikalta hai, doosra half exact same jagah par aa jaata hai — loop bilkul seamless lagta hai!
15. **Conditional rendering:** `assets.resume.available ? <NeoButton download ... /> : <button aria-disabled="true" ... />` — jab tak PDF upload nahi hai, broken download nahi hota.
16. **Mobile menu state using `useState`:**
    ```jsx
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    ```
    Hamburger button click par `true`/`false` toggle hota hai aur mobile drawer khulta/band hota hai.
17. **Event handling (`onClick`):** `onClick={() => setIsMenuOpen((prev) => !prev)}` menu toggle karta hai, aur link click par `handleLinkClick` menu band kar deta hai.
18. **Component composition:** `Hero.jsx` apna primary button khud scratch se likhne ke bajaye `NeoButton` compose karta hai.
19. **Accessibility attributes:** Decorative shapes par `aria-hidden="true"`, duplicate marquee span par `aria-hidden="true"`, hamburger par `aria-expanded={isMenuOpen}` & `aria-controls="mobile-navigation"`.
20. **How `App.jsx` controls page structure:** `App.jsx` decide karta hai ki dev mode mein `?preview=design` dikhana hai ya actual portfolio (`Navbar` → `Hero` → `Marquee`).

### 3. Practical Exercises (Try These Yourself!)

1. **Change Navbar branding:** `src/data/portfolio.js` mein `personalInfo.brandName` ko `'VISHESH.dev'` karke dekho — Navbar turant update hoga.
2. **Update Hero heading:** `portfolio.js` mein `hero.title` badlo (last word par automatic white stroke lagega!).
3. **Change CTA button text:** `portfolio.js` mein `hero.primaryCta.label` (`'VIEW DATABASE'`) edit karo.
4. **Modify marquee speed:** `src/styles/animations.css` mein `.marquee-content` ka `40s` badal kar `20s` (fast) ya `60s` (slow) karo.
5. **Adjust decorative element positions:** `src/components/sections/Hero.jsx` mein blue square ki `top-1/3 left-[10%]` classes change karke dekho.
6. **Update the resume file:** Apni PDF `Portfolio/public/resume/Vishesh_Mani_Tripathi_Resume.pdf` par rakho aur `portfolio.js` mein `assets.resume.available = true` kar do — `DOWNLOAD CV` button automatically active download link ban jaayega!

---

## Phase 4.1: Visual Refinement & Browser Verification (Playwright)

### Core Concepts Explained (Simple Hinglish + Actual Examples)

1. **What is Playwright?**
   Playwright ek browser automation & testing library hai jo ek real isolated Chromium browser ko code se control karti hai — bina tumhari personal Chrome profile ko touch kiye.

2. **What is browser automation?**
   Code likh kar browser se kaam karwana — jaise page kholna, hover karna, mobile menu click karna, `Tab` dabana, aur screenshots lena (`visual-regression-phase4.mjs`).

3. **What is visual regression testing?**
   Purani reference website (`http://localhost:4173/`) aur nayi website (`http://localhost:5173/`) ko alag-alag screen sizes (`1920x1080` se `375x812`) par side-by-side compare karna taaki koi layout ya style mismatch na rahe.

4. **What are computed CSS styles?**
   `window.getComputedStyle(el)` batata hai ki browser ne saari CSS files, cascade, aur animations apply karne ke baad **actually** kya `fontSize`, `transform`, `rotate`, ya `backgroundColor` render kiya.

5. **What is CSS `transform`?**
   Element ko move (`translate`), rotate (`rotate`), ya scale karne ki CSS property — e.g. `transform: translateY(-15px)`.

6. **How can animations override transforms?**
   `@keyframes bounce` har frame par `transform: translateY(...)` set karta hai. Agar rotation bhi `transform` ke andar hai (Tailwind v3 mein aisa hota hai), toh bounce animation rotation ko mita deta hai!

7. **What is a bounding box?**
   `el.getBoundingClientRect()` element ki exact screen position aur size (`x`, `y`, `width`, `height`) pixels mein deta hai. Jaise humne verify kiya ki hamara Hero `h1` aur Reference `h1` dono `x: 359, w: 723, h: 230` par hain!

8. **Why can identical Tailwind classes produce different visual results?**
   Reference **Tailwind v3** use karta hai (jahan `rotate-12` `transform` use karta hai aur `.reveal.active` / `animate-bounce` se override ho jaata hai), jabki hamara project **Tailwind v4** use karta hai (jahan `rotate-12` alag CSS `rotate: 12deg` property use karta hai aur override nahi hota!).

9. **Why does content length affect layout?**
   Pehle hamara description 4 lines ka tha (`h: 176px`), jisse buttons neeche khisak gaye. Short tagline + bold stack (`h: 100px`) karne se vertical composition Reference (`h: 132px`) ke bilkul kareeb aa gayi.

10. **How do developers compare responsive designs?**
    Multiple fixed viewports (`1920x1080`, `1440x900`, `1280x720`, `1024x768`, `768x1024`, `430x932`, `390x844`, `375x812`) par screenshots leke aur `document.documentElement.scrollWidth > window.innerWidth` check karke ensure karte hain ki kahin horizontal overflow na ho.

---

## Phase 5: About Me & Technical Skills Sections

### 1. Mermaid Diagrams

#### Skills Data Rendering Flow
```mermaid
flowchart LR
    Data["portfolio.js (26 skills)"] --> Filter[".filter(s => s.featured) -> 16"]
    Filter --> Sort[".sort((a,b) => a.displayOrder - b.displayOrder)"]
    Sort --> Map[".map(skill => <SkillCell key={skill.id} />)"]
    Map --> Grid["TECH_STACK 16-Node Terminal Grid"]
```

#### Scroll Reveal Lifecycle (`useScrollReveal.js`)
```mermaid
flowchart LR
    Mount["Component Mounts"] --> Check{"prefers-reduced-motion?"}
    Check -->|"Yes"| Show["isVisible = true immediately"]
    Check -->|"No"| Observe["IntersectionObserver.observe(ref.current)"]
    Observe -->|"Enters viewport"| Active["setIsVisible(true) + unobserve()"]
    Mount -->|"Unmount"| Cleanup["observer.disconnect()"]
```

### 2. Core Concepts Explained (Simple Hinglish + Actual Examples)

1. **How images work in React:** `<img src={assets.avatar.path} alt={assets.avatar.alt} onError={...} />` — hum `onError` bhi lagate hain taaki image na mile toh clean fallback dikhe.
2. **Public folder vs imported assets:** `public/images/avatar.jpg` seedhe `/images/avatar.jpg` URL se serve hota hai (easy to swap without changing imports); `src/assets/` Vite bundler se hash hokar bundle hota hai.
3. **Object-fit and aspect ratio:** `aspect-square` container ko `1:1` square rakhta hai aur `object-cover` image ko stretch kiye bina crop karke fill karta hai.
4. **CSS Grid (`grid grid-cols-1 md:grid-cols-12`):** `About.jsx` mein mobile par 1 column aur desktop par 12 columns (`md:col-span-4` avatar + `md:col-span-8` text).
5. **Grid rows and columns:** 12-column grid mein 4 + 8 = 12, isliye dono columns ek row mein perfectly fit hote hain.
6. **CSS Grid vs Flexbox:** `About` 2D/proportional layout ke liye **Grid** use karta hai; `Skills` wrap hone wale 16 equal tiles ke liye **Flexbox** (`flex flex-wrap`) use karta hai.
7. **`Array.filter()`:** Sirf `featured: true` wale 16 skills nikaalna (`skills.filter((s) => s.featured)`).
8. **`Array.sort()`:** Un 16 skills ko `displayOrder` (`1` to `16`) ke exact order mein arrange karna.
9. **`Array.map()`:** Har skill object ko `<SkillCell key={skill.id} skill={skill} />` mein badalna.
10. **Stable React keys:** `key={skill.id}` (jaise `'skill-react'`) taaki React har cell ko uniquely track kar sake.
11. **Dynamic styling:** Har skill ke data mein `hoverBg: 'hover:bg-neo-yellow'` store hai, jo `SkillCell.jsx` mein template literal se lagta hai.
12. **Conditional class names:** `className={\`reveal \${isAvatarVisible ? 'active' : ''}\`}` — scroll par `.active` add hota hai.
13. **Props and reusable components:** `SkillCell.jsx` ek reusable cell hai jo `{ skill }` prop lekar category + name render karta hai.
14. **IntersectionObserver:** Browser API jo bina scroll event spam kiye batati hai ki element screen mein aaya ya nahi.
15. **`useEffect`:** Component mount hone ke baad `IntersectionObserver` start karne ke liye.
16. **`useRef`:** Real DOM element (`ref={avatarRef}`) ko pakadne ke liye taaki observer usse watch kar sake.
17. **Custom React hooks:** `useScrollReveal.js` — reusable logic (`useRef` + `useState` + `useEffect`) jo `About`, `Experience`, `Projects`, etc. sab share kar sakte hain!
18. **Component lifecycle:** Mount (observer start) → Update (`isVisible` true) → Unmount (cleanup).
19. **Observer cleanup:** `return () => observer.disconnect()` memory leaks rokta hai jab component screen se hate.
20. **Responsive grid design:** `w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 xl:w-[12.5%]` — mobile par 2 per row, desktop `xl` par 8 per row!
21. **Scroll navigation:** `scroll-mt-24` (`About`) aur `scroll-mt-20` (`Skills`) taaki `#about` / `#skills` par scroll karne par fixed Navbar heading ko na chupaye.
22. **CSS hover interactions:** `transition-all duration-0` `SkillCell` par instant Neo-Brutalist color flip deta hai (bilkul terminal jaisa!).

### 3. Practical Exercises

1. **Change avatar:** `Portfolio/public/images/avatar.jpg` ko apni photo se replace karo (same filename, ya `portfolio.js` mein `assets.avatar.path` update karo).
2. **Update introduction:** `src/data/portfolio.js` mein `about.introPrefix`, `introHighlight`, aur `supportingPoints` edit karo.
3. **Add a new skill:** `skills` array mein naya object add karo unique `id` ke saath.
4. **Change featured skills:** Kisi skill ka `featured: true` karo aur kisi aur ka `false` (total 16 rakho).
5. **Reorder skill cells:** `displayOrder` numbers (`1`–`16`) swap karo.
6. **Change hover colors:** Skill object mein `hoverBg: 'hover:bg-neo-pink'` (ya koi bhi `neo-*` color) badlo.
7. **Adjust animation speed:** `src/styles/animations.css` mein `.reveal` ka `0.6s` badal kar `0.4s` ya `0.8s` karo.

---

## Phase 6: Experience Timeline & Updated Professional Data

### 1. Mermaid Diagrams

#### Experience Component Hierarchy
```mermaid
flowchart TD
    Experience["Experience.jsx (#experience)"] --> Sort[".sort(displayOrder 1..6)"]
    Sort --> Resolve["Resolve associatedProjectIds -> projects"]
    Resolve --> Card["ExperienceCard.jsx (x6, uses useScrollReveal)"]
```

#### Relationship Between Artic Skulk & YONAS
```mermaid
flowchart LR
    Exp["experience['exp-artic-skulk']"] -->|"associatedProjectIds: ['proj-yonas']"| Proj["projects['proj-yonas'] (YONAS)"]
    Proj -->|"Resolved by Experience.jsx"| Badge["[INTERNSHIP • REMOTE • PROJECT: YONAS]"]
```

#### Centralized Project Data Flow
```mermaid
flowchart LR
    PJS["src/data/portfolio.js (4 projects)"] --> Exp["Phase 6: Experience (YONAS link)"]
    PJS --> ProjSec["Phase 8: Projects Section (YONAS, KIIT Transit, Orbital, Focus Fox)"]
```

### 2. Core Concepts Explained (Simple Hinglish + Actual Examples)

1. **Timeline implementation:** `border-l-4 border-black` ek vertical line banata hai, aur har `ExperienceCard` uske right mein `pl-8 md:pl-16` par render hota hai.
2. **Relative and absolute positioning:** Har card wrapper `relative` hota hai aur uska `24px × 24px` colored square marker `absolute -left-[14px] top-2` se exact `4px` timeline line ke upar baith jaata hai!
3. **Dynamic experience rendering:** `Experience.jsx` 6 objects ko hardcode karne ke bajaye `orderedExperience.map((item) => <ExperienceCard key={item.id} ... />)` se render karta hai.
4. **Reusable card components:** `ExperienceCard.jsx` ek hi layout se Internship, Probation, Lead, aur Open Source (description-only) sabhi cards handle karta hai.
5. **Nested arrays:** Har experience object ke andar `responsibilities: [...]` ek array hai, jisse card ke andar `.map()` se `<li>` bullets bante hain.
6. **Conditional rendering:** `{item.description ? <p>{item.description}</p> : null}` aur `{item.responsibilities?.length > 0 ? <ul>...</ul> : null}` — GSSoC 2026 mein sirf description dikhta hai, baaki mein bullets!
7. **Date formatting:** `formatExperienceDate(item)` helper `displayDate`, `startDate`/`current`, ya `'DATE PENDING'` cleanly return karta hai.
8. **Handling missing values:** Unconfirmed URLs/dates ko `null` rakha gaya hai aur `filter(Boolean)` se empty metadata automatically skip ho jaata hai.
9. **Connecting related data using unique IDs:** `exp-artic-skulk` mein `associatedProjectIds: ['proj-yonas']` hai; `Experience.jsx` `projects.find(p => p.id === id)` se `YONAS` ka title nikaalta hai bina data duplicate kiye!
10. **Dynamic Tailwind styling:** Har experience apna `accentColor` (`bg-neo-yellow`) aur `orgTextColor` (`text-neo-yellow`) data se laata hai.
11. **Array mapping and sorting:** `[...experience].sort((a, b) => a.displayOrder - b.displayOrder)` original array ko mutate kiye bina sort karta hai.
12. **Scroll reveal hook reuse:** Phase 5 ka `useScrollReveal()` bina koi duplicate code likhe har `ExperienceCard` mein reuse hua!
13. **Responsive card layouts:** Mobile par `flex-col` (title ke neeche date badge) aur `md:` par `md:flex-row` (left title, right date badge).
14. **Visual regression testing:** Playwright se 9 viewports par check kiya gaya aur `320px` par `EXPERIENCE_LOG` heading overflow (`text-3xl sm:text-5xl md:text-8xl`) pakad kar fix kiya gaya.

### 3. Practical Exercises

1. **Update your internship:** `portfolio.js` mein `exp-artic-skulk` ke `endDate` ya `responsibilities` edit karo.
2. **Add a project:** `projects` array mein naya object add karo aur kisi experience ke `associatedProjectIds` mein uska `id` daal do.
3. **Change dates:** Kisi bhi experience ka `displayDate` update karo.
4. **Reorder cards:** `displayOrder` numbers (`1`–`6`) swap karke card order badlo!

---

## Phase 6.1: Relevance Ordering & Contrast Polish
- **Position-Based Colors:** `Experience.jsx` passes `TIMELINE_COLORS[index % TIMELINE_COLORS.length]` so reordering `displayOrder` never breaks the `yellow → red → green → blue → pink → purple` timeline sequence.
- **Accessible Contrast:** Bright `text-neo-yellow` and `text-neo-green` organization names automatically receive `bg-neo-black px-2 py-0.5 inline-block` in `ExperienceCard.jsx` so they stay readable on white cards.

---

## Phase 7: GitHub & Developer Activity Statistics

### 1. Mermaid Diagrams

#### GitHub API Request Lifecycle
```mermaid
flowchart LR
    Hook["useGitHubStats"] --> Cache{"Fresh Cache (<30m)?"}
    Cache -->|"Yes"| ReturnCache["Render Cached Data"]
    Cache -->|"No"| Fetch["githubService.fetchGitHubProfile (10s timeout + AbortController)"]
    Fetch -->|"200 OK"| Process["processGitHubProfile + writeCache"]
    Fetch -->|"403/404/5xx/Offline"| Fallback{"Stale Cache Exists?"}
    Fallback -->|"Yes"| Stale["Show Stale Cache + Timestamp"]
    Fallback -->|"No"| Err["Show ERR / UNAVAILABLE"]
```

#### Developer Activity Processing
```mermaid
flowchart LR
    Events["/events/public"] --> Filter["Count Push, PR, Issue, Create Events"]
    Events --> Group["buildThirtyDaySeries (30 UTC Days)"]
    Repos["/repos"] --> Active["Active Repos + Last Active Date"]
    Group --> SVG["ActivityGraph.jsx (SVG Bars)"]
```

#### Cache Workflow
```mermaid
flowchart LR
    Read["readCache(key, username)"] --> Valid{"Valid JSON, Version=1 & Same Username?"}
    Valid -->|"No"| Clear["removeItem + Fetch Live"]
    Valid -->|"Yes"| Age{"Age <= 30 min?"}
    Age -->|"Yes"| Fresh["Use Immediately (0 Network Calls)"]
    Age -->|"No"| Refresh["Fetch Live (Keep as Fallback)"]
```

#### Component Communication
```mermaid
flowchart TD
    CodingStats["CodingStats.jsx"] --> H1["useGitHubStats"]
    CodingStats --> H2["useDeveloperActivity"]
    H1 --> C1["GitHubStatsCard + StatBox (x4)"]
    H2 --> C2["DeveloperActivityCard + StatBox (x4) + ActivityGraph"]
```

#### Future LeetCode Integration
```mermaid
flowchart LR
    Env[".env: VITE_LEETCODE_USERNAME"] --> Config["portfolio.js: secondaryProvider = 'leetcode'"]
    Config --> Switch{"secondaryProvider?"}
    Switch -->|"'developerActivity'"| DevCard["DeveloperActivityCard.jsx"]
    Switch -->|"'leetcode'"| LCCard["LeetCodeCard.jsx (Future Phase)"]
```

### 2. Core Concepts Explained (Simple Hinglish + Actual Examples)

1. **REST API:** Ek web address jahan se hum JSON data mangwate hain (`https://api.github.com/users/Vishee02`).
2. **API endpoints:** Specific URLs har resource ke liye — `/users/:user`, `/users/:user/events/public`, `/users/:user/repos`.
3. **HTTP requests and responses:** Browser `GET` request bhejta hai aur server status code (`200`, `403`, `404`, `500`) + JSON body wapas deta hai.
4. **JSON:** JavaScript Object Notation — API data ka text format jo `response.json()` se JS object banta hai.
5. **Fetch API:** Browser ka built-in `fetch(url, { signal, headers })` function network calls karne ke liye.
6. **Promises:** Future value represent karne wala object (`Pending` → `Fulfilled` or `Rejected`).
7. **Async and await:** Promises ko clean synchronous-looking style mein likhne ka tareeqa (`const res = await fetch(...)`).
8. **Try, catch and finally:** `try` mein network call, `catch` mein error handle, aur `finally` mein `clearTimeout(timeoutId)` hamesha chalta hai!
9. **`useState`:** Component/hook ke andar `data`, `status`, `error`, `isStale` store karne ke liye.
10. **`useEffect`:** Mount hone par ya `username` badalne par API fetch trigger karne ke liye.
11. **Dependency arrays (`[username]`):** Batata hai ki `useEffect` sirf tab dobara chale jab `username` change ho (har render par nahi!).
12. **Custom hooks (`useGitHubStats`, `useDeveloperActivity`):** API + cache + loading/error logic ko UI se alag reusable functions mein rakhna.
13. **Service layers (`githubService.js`):** Saare raw `fetch` URLs aur HTTP error mapping ek jagah rakhna.
14. **`AbortController`:** Component unmount hone par ya React Strict Mode double-mount par purani request cancel karna (`controller.abort()`).
15. **API rate limiting:** GitHub bina token ke 1 ghante mein max 60 requests allow karta hai; exceed hone par `403` aata hai jise hum `RATE_LIMITED` state mein handle karte hain.
16. **`localStorage`:** Browser mein key-value data save karne ki jagah — hum 30 minute ke liye stats cache karte hain.
17. **Cache invalidation:** Agar `username` badle, `version` badle, JSON corrupt ho, ya 30 min guzar jaayein toh cache invalidate ho jaata hai.
18. **Array filtering & reduction:** `events` mein se `PushEvent`, `PullRequestEvent` count karna aur `Math.max(...series.map(d => d.count), 1)` se chart scale nikaalna.
19. **Grouping data by date:** `buildThirtyDaySeries` mein `Map` use karke har `YYYY-MM-DD` din ke events count karna.
20. **SVG charts (`ActivityGraph.jsx`):** `<svg>` aur `<rect>` bars se bina kisi heavy library ke crisp orange terminal bar chart banana.
21. **Conditional rendering:** `loading` → `...`, `error` → `ERR`, `empty` → `NO RECENT PUBLIC EVENTS`, `success` → real numbers!
22. **CORS:** Browser security rule jo cross-origin APIs ko headers restrict karta hai (isliye `x-ratelimit-remaining` header check ke saath `403` fallback bhi rakha).
23. **API mocking:** Playwright mein `page.route('https://api.github.com/**', ...)` se bina real GitHub hit kiye 403/404/500/offline/slow states test karna!
24. **Environment variables:** `.env` mein `VITE_GITHUB_USERNAME` aur future `VITE_LEETCODE_USERNAME` rakhna (bina kisi secret token ke!).

### 3. Practical Exercises
1. **Switch GitHub username:** `.env` mein `VITE_GITHUB_USERNAME=your_actual_handle` daal kar dev server restart karo aur dekho live stats + cache update hote hain!
2. **Change cache TTL:** `src/utils/githubStats.js` mein `CACHE_TTL_MS` ko `5 * 60 * 1000` (5 min) karke test karo.
3. **Add another event metric:** `processDeveloperActivity` mein `ForkEvent` ya `WatchEvent` count add karo.

---

## Phase 7.1: GitHub Username Correction (`Vishee02` → `Vishee-exe`)

### Core Concepts Explained (Simple Hinglish)
1. **Why the previous API returned `404`:** GitHub par `Vishee02` username exist nahi karta tha (aapne apna handle `Vishee-exe` kar liya tha), isliye `api.github.com/users/Vishee02` ne `404 Not Found` diya.
2. **How environment variables override defaults:** `portfolio.js` mein `import.meta.env?.VITE_GITHUB_USERNAME || 'Vishee-exe'` likha hai — agar `.env` mein `VITE_GITHUB_USERNAME` set ho toh woh jeetega, warna `'Vishee-exe'` default chalega.
3. **Why Vite sometimes requires a restart:** `.env` files Vite dev server start hote waqt load hoti hain, isliye `.env` change karne par `npm run dev` restart karna zaroori hota hai.
4. **How cache invalidation works:** `readCache(key, expectedUsername)` check karta hai `parsed.username !== expectedUsername`. Jaise hi username `Vishee02` se `Vishee-exe` hua, purana cache automatic delete ho gaya bina kisi doosre `localStorage` data ko touch kiye!
5. **How dynamic API endpoints are constructed:** `githubService.js` template literals + `encodeURIComponent(username)` se `/users/${encodeURIComponent(username)}` banata hai — ek jagah username badlo aur saare endpoints + `ghchart` URL apne aap update ho jaate hain!

---

## Phase 8: Featured Projects & Selected Works (`#projects`)

### 1. Mermaid Diagrams

#### Project Data Rendering Flow
```mermaid
flowchart LR
    PJS["portfolio.js (projects[])"] --> Filter[".filter(p => p.featured)"]
    Filter --> Sort[".sort(displayOrder 1..4)"]
    Sort --> Map[".map((p, i) => <ProjectCard isStaggered={i % 2 === 1} />)"]
    Map --> Grid["2-Column Staggered Grid"]
```

#### ProjectCard Component Architecture
```mermaid
flowchart TD
    Card["ProjectCard.jsx"] --> Media["16:9 Media Box (<img> or ProjectPlaceholder SVG)"]
    Card --> Header["Glitch Title + Short Description + Badges"]
    Card --> Contrib["Contribution Repos (Focus Fox)"]
    Card --> Arrow["48x48 Arrow Button (<a> or aria-disabled <button>)"]
```

#### Image Loading & Fallback Workflow
```mermaid
flowchart LR
    Check{"assets.projects[key].available?"} -->|"false"| SVG["Render ProjectPlaceholder (0 network requests)"]
    Check -->|"true"| Img["Render <img> with loading='lazy'"]
    Img -->|"onError"| SVG
```

### 2. Core Concepts Explained (Simple Hinglish)

1. **Dynamic project rendering:** `Projects.jsx` hardcoded 4 cards ke bajaye `featuredProjects.map(...)` se cards banata hai.
2. **Reusable cards:** `ProjectCard.jsx` ek hi structure se `YONAS`, `KIIT Transit`, `Orbital`, aur `Focus Fox` sab handle karta hai.
3. **Nested JavaScript objects:** `assets.projects[project.assetKey]` aur `project.contributionRepositories` nested data ko cleanly organize karte hain.
4. **CSS Grid (`grid-cols-1 md:grid-cols-2 gap-12`):** Mobile par 1 column, desktop par 2 columns with `48px` (`gap-12`) spacing.
5. **Staggered layouts:** `index % 2 === 1` wale right-column cards par `md:mt-20` (`80px` top margin) lagakar signature asymmetric Neo-Brutalist look milta hai.
6. **Array filtering & sorting:** `.filter(p => p.featured).sort((a, b) => a.displayOrder - b.displayOrder)`.
7. **Conditional rendering:** Contribution repos sirf `Focus Fox` par dikhte hain kyunki `project.contributionRepositories?.length > 0` sirf wahan true hai.
8. **Image aspect ratios (`aspect-video`):** Container ko hamesha `16:9` (`576×324`) rakhta hai.
9. **`object-fit` (`object-cover`):** Real screenshot aane par image bina stretch hue box fill karegi.
10. **Image loading & fallbacks:** `available: false` hone par `<img>` render hi nahi hota — isliye `404` console error zero rehta hai!
11. **CSS `group-hover`:** Parent `<article className="group">` hover hone par andar ka title color aur image opacity change hote hain.
12. **CSS transitions:** `transition-opacity` aur `transition-colors` smooth hover transitions dete hain.
13. **Glitch animations:** `.glitch-hover` hover par title ko `#FF2A2A` red aur `±2px` jitter deta hai.
14. **Dynamic external links:** `VIEW ALL REPOS ON GITHUB` ka URL `codingStats.githubReposUrl` se aata hai (`https://github.com/Vishee-exe?tab=repositories`).
15. **SVG placeholders:** `<svg>` grid + geometric shapes lightweight aur crisp rehte hain bina fake screenshots banaye.
16. **Accessible disabled links:** Jab `liveUrl` aur `repositoryUrl` dono `null` hon, hum fake `href="#"` ke bajaye `<button aria-disabled="true">` render karte hain.
17. **Scroll navigation:** `scroll-mt-16` ensure karta hai ki `/WORK` ya `VIEW DATABASE` click karne par fixed Navbar heading ko na chupaye.

### 3. Practical Exercises
1. **Add a new project:** `projects` array mein `displayOrder: 5` add karo.
2. **Replace project screenshots:** `Portfolio/public/projects/yonas.png` rakho aur `assets.projects.yonas.available = true` kar do.
3. **Update technology tags:** Kisi bhi project ke `technologies` array mein tags add karo.
4. **Add deployment/GitHub URLs:** `liveUrl` ya `repositoryUrl` ko `null` se `'https://...'` karo — `48×48` green arrow button turant active ho jaayega!
5. **Change display order / hide:** `displayOrder` numbers swap karo ya `featured: false` karo.

---

## Phase 8.1: Real Project Integration & 6-Card Expansion

### Core Concepts Explained (Simple Hinglish + Actual Examples)

1. **Multiple external links in React:** `ProjectCard.jsx` ek `primaryLink` (48×48 green button) aur ek `secondaryLinks` array (`map()` se 48×40 white buttons) render karta hai — jaise `Focus Fox` par Play Store + Microsoft Store!
2. **Dynamic icon rendering:** Icon class string data mein hoti hai (`icon: 'ri-google-play-fill'`, `'ri-windows-fill'`, `'ri-github-fill'`), aur JSX mein `<i className={primaryLink.icon} />` se render hoti hai.
3. **Conditional CTA rendering:** Agar `primaryLink?.url` maujood ho toh `<a>` render hota hai, warna `<button aria-disabled="true">` (jaise `KIIT Transit` par).
4. **Project data normalization:** Har project object mein consistent shape (`liveUrl`, `repositoryUrl`, `playStoreUrl`, `microsoftStoreUrl`, `primaryLink`, `secondaryLinks`) rakhne se UI component simple aur bug-free rehta hai.
5. **Handling multiple link types:** `primaryLink` ke saath fallback chain (`liveUrl || repositoryUrl || playStoreUrl`) ensure karta hai ki hamesha sabse important link primary CTA bane.
6. **External link verification:** Playwright aur `fetch()` se saare GitHub, Vercel, Play Store, aur Microsoft Store URLs par `200 OK` verify kiya gaya.
7. **Image optimization & aspect ratio:** `1280×720` (`16:9`) screenshots `aspect-video` + `object-cover` + `loading="lazy"` ke saath bina stretch hue fast load hote hain.
8. **Screenshot automation & Playwright:** Humne Playwright se `orbital-sk.vercel.app` aur locally run kiye hue `Switch Challenge` & `Deductive Challenge` ke actual gameplay screenshots capture kiye!
9. **Responsive project card layouts:** 6 projects desktop par 3 staggered rows (`md:grid-cols-2`) aur mobile par clean 6-card stack (`grid-cols-1`) banate hain with `0` overflow.
10. **Graceful asset fallbacks:** Jin 3 projects ke screenshots abhi nahi hain (`yonas`, `focusfox`, `kiitTransit`), wahan `available: false` ki wajah se branded SVG placeholder dikhta hai bina `404` console error ke.
11. **Repository ownership vs project contribution:** `Orbital` (`shaswat8584/Orbital`), `YONAS` (Artic Skulk), aur `Focus Fox` collaborative/team projects hain, jabki `Switch Challenge` & `Deductive Challenge` aapke independently maintained repos (`Vishee-exe/...`) hain — `portfolio.js` dono ko honestly distinguish karta hai.

### Practical Exercise
`Portfolio/public/projects/yonas.png` add karne ke baad sirf `src/data/portfolio.js` mein `assets.projects.yonas.available = true` kar do — `ProjectCard` apne aap placeholder hata kar real screenshot dikha dega!

### Phase 8.1 Final Assets & Crossfade Notes (Hinglish)
- **Public Folder Assets & Availability:** `Portfolio/public/projects/` ke andar saari 6 PNGs aur `focusfox/mobile.webp` direct `/projects/...` path se load hoti hain jab `assets.projects[key].available = true` ho.
- **CSS Crossfade Animation:** Focus Fox card par `focusfox.png` default dikhta hai (`opacity-90`), aur hover ya keyboard focus (`group-hover` / `group-focus-within`) par `duration-500` ke saath `mobile.webp` `opacity-0` se `opacity-100` fade-in hota hai!
- **Playwright Image Verification:** `naturalWidth > 0 && naturalHeight > 0` check se confirm hota hai ki har image sach mein browser mein load hui aur broken icon nahi bana.

---

## Phase 9: Engineering Principles Section (`#reports`)

### 1. Marquee & Accessibility Flow (Mermaid Diagram)
```mermaid
flowchart LR
    Data["engineeringPrinciples (4 items)"] --> Set1["Original Set (Accessible, tabIndex=0)"]
    Data --> Set2["Duplicate Set (aria-hidden='true', tabIndex=-1)"]
    Set1 & Set2 --> Track[".marquee-content (40s translateX 0 -> -50%)"]
    Track -->|"Hover / Focus / Pause Btn"| Paused["animationPlayState: paused"]
    Track -->|"prefers-reduced-motion: reduce"| Manual["animation: none + overflow-x: auto"]
```

### 2. Core Concepts Explained (Simple English + Hinglish)
1. **Marquee logic & duplicated content:** `@keyframes scroll` `translateX(0)` se `translateX(-50%)` tak chalta hai. Jab hum exact same 4 cards **2 baar** render karte hain, toh jab pehla set `-50%` left nikalta hai, doosra set bilkul uski jagah par aa jaata hai — isse zero jump aur zero empty gap dikhta hai!
2. **CSS transforms & GPU performance:** `transform: translateX(...)` layout/reflow trigger nahi karta, sirf GPU compositor par chalta hai — isliye 60fps smooth rehta hai.
3. **Reusable React components (`PrincipleCard.jsx`):** Ek hi card component `isDuplicate` prop ke saath original aur duplicate dono sets render karta hai.
4. **Accessibility:** Duplicate set par `aria-hidden="true"` aur `tabIndex={-1}` lagane se screen readers aur keyboard `Tab` users ko 4 principles 2 baar nahi sunne padte! Touch users ke liye `PAUSE`/`RESUME` button (`aria-pressed`) aur `prefers-reduced-motion` par `overflow-x: auto` manual scroll diya gaya hai.
5. **Tailwind v4 dynamic class lesson:** `${item.accentText}/70` jaisi concatenated opacity classes Tailwind v4 scanner miss kar sakta hai; `${item.accentText} opacity-70` use karne se har color (`green`, `blue`, `pink`, `purple`) reliably kaam karta hai!

---

## Phase 10: Contact Form (Web3Forms) & Footer

### Core Concepts Explained (Simple Hinglish + Actual Examples)
1. **Controlled Forms (`value` + `onChange`):** React mein `<input value={formData.name} onChange={handleChange} />` likhne se React state hamesha input ki value control karti hai.
2. **Preventing Page Reload (`e.preventDefault()`):** Default HTML `<form>` submit hone par page reload karta hai; `e.preventDefault()` isse rok kar `fetch()` se background mein data bhejta hai.
3. **Client-Side Validation & `noValidate`:** Hum `noValidate` lagakar apna Neo-Brutalist `role="alert"` error banner dikhate hain jab fields khali hon ya email invalid ho.
4. **Web3Forms Serverless POST:** `contactService.js` `https://api.web3forms.com/submit` par JSON bhejta hai with `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` — bina apna backend server banaye email seedhe inbox mein aati hai!
5. **Footer Landmarks & Watermark:** `<footer>` mein `VISHESH.`, `SITEMAP`, `SOCIALS` (reusing `SocialLink`), aur `aria-hidden="true"` `BRUTAL` watermark `opacity-[0.03]` ke saath background mein rehta hai.


---

## Phase 11: Global Animations, Custom Cursor, Scroll Progress & Micro-interactions

### 1. Mermaid Architecture Flow

```mermaid
flowchart LR
    Mouse["mousemove / mouseover"] -->|"useRef + rAF (0 re-renders)"| Cursor["CustomCursor.jsx (#cursor)"]
    Scroll["scroll / resize / ResizeObserver"] -->|"rAF + scaleX(0..1)"| Bar["ScrollProgressBar.jsx (#progressBar)"]
    IO["IntersectionObserver"] -->|"threshold 0.1 + disconnect()"| Reveal["useScrollReveal.js (.reveal -> .active)"]
```

### 2. Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **`useRef` vs `useState`:** `useState` har update par pura React component re-render karta hai; `useRef` ek mutable box deta hai (`cursorRef.current`) jisse hum seedhe DOM style (`transform`) update kar sakte hain **bina re-render ke** — 60fps cursor ke liye zaroori!
2. **`useEffect` cleanup:** Jab component unmount hota hai (ya React Strict Mode mein dobara mount hota hai), `return () => { ... }` saare `window.removeEventListener`, `cancelAnimationFrame`, `observer.disconnect()`, aur `html.has-custom-cursor` class ko saaf karta hai.
3. **`requestAnimationFrame` (`rAF`):** Browser ke next screen paint frame se pehle callback chalata hai (usually 60/120Hz). Agar mouse 1 frame mein 3 baar hile, toh DOM sirf 1 baar update hota hai — zero wasted work!
4. **Mouse & pointer events:** `mousemove` coordinates (`clientX`, `clientY`) deta hai; `mouseover`/`mouseout` + `.closest(INTERACTIVE_SELECTOR)` event delegation se hum bina har button par alag listener lagaye dynamically loaded buttons/links ko bhi detect kar lete hain. `mouseleave` par cursor hide hota hai.
5. **`IntersectionObserver`:** Scroll event par har element ki position check karne ke bajaye browser khud batata hai jab `.reveal` element viewport mein 10% (`threshold: 0.1`) dikhne lage — aur dikhte hi `observer.disconnect()` ho jaata hai.
6. **`ResizeObserver`:** `document.documentElement` ki height jab dynamic GitHub API data ya lazy images load hone par badalti hai, tab `ResizeObserver` turant `ScrollProgressBar` ki calculation refresh karta hai.
7. **CSS transforms (`translate3d` / `scaleX`):** `left`/`top` ya `width` badalne se browser ko layout/reflow dobara calculate karna padta hai; `transform: translate3d(...)` aur `scaleX(...)` seedhe GPU compositor par chalte hain!
8. **`mix-blend-mode`:** `#cursor` par `mix-blend-mode: difference` lagane se white circle dark background par white aur light background par black inverted dikhta hai; hover par `mix-blend-mode: normal` + `#FBFF48` yellow solid circle ban jaata hai.
9. **Scroll percentage math:** `maxScroll = scrollHeight - clientHeight`. Agar `maxScroll <= 0` ho toh division-by-zero se bachne ke liye `0` return karte hain, warna `Math.min(1, Math.max(0, scrollY / maxScroll))` ko `scaleX(...)` mein dete hain.
10. **Animation performance:** GPU-only properties (`transform`, `opacity`) + `rAF` throttling + CSS transitions (`0.2s` width/height/bg) smooth 60fps dete hain bina main thread block kiye.
11. **Re-render optimization:** `CustomCursor` aur `ScrollProgressBar` sirf mount/media-query change par render hote hain; scroll aur mouse movement par **0 React re-renders** hote hain.
12. **Memory leaks:** Har `addEventListener`, `rAF`, `MediaQueryList` listener, aur `ResizeObserver` ka cleanup `useEffect` ke return function mein hai, isliye React Strict Mode mein bhi koi duplicate listener nahi bachta.
13. **`prefers-reduced-motion`:** Jab user OS mein reduced motion on karta hai, `CustomCursor` disable ho jaata hai (native cursor rehta hai), `.reveal` turant visible rehta hai, smooth scroll off hota hai, aur `ScrollProgressBar` bina decorative motion ke kaam karta rehta hai.
14. **Event listeners:** `{ passive: true }` listeners browser ko batate hain ki hum `preventDefault()` nahi karenge, jisse scroll thread smooth rehta hai.
15. **Browser rendering (Composite vs Layout):** Layout (width/height/top/left) sabse mehenga step hai; `transform: scaleX()` aur `translate3d()` seedhe Composite step par jaate hain!

### 3. Practical Exercises

1. **Test hover selector:** `CustomCursor.jsx` ke `INTERACTIVE_SELECTOR` ko dekho aur samjho ki `a, button, input, textarea, [tabindex], .cursor-hover` kaise dynamically added Experience/Project cards ko bhi cover karta hai.
2. **Inspect GPU transform:** Browser DevTools mein `#progressBar` select karo aur scroll karte waqt dekho ki sirf `transform: scaleX(...)` change ho raha hai, `width` nahi!

---

## Phase 11.1: UI Polish & Interaction Refinement

### Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **Transparent custom cursor (`background: transparent`):** Pehle solid yellow circle button ke text ko chhupa deta tha. `background-color: transparent` rakhne se text aur icons circle ke andar se bilkul saaf dikhte hain!
2. **CSS `outline` / `border` & outer contrast ring:** `3px solid #FBFF48` yellow border + `box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.85)` ek patli dark edge banata hai, jisse yellow ring light `#FFFDF5` aur dark `#121212` dono backgrounds par sharp dikhti hai.
3. **Clipboard API (`navigator.clipboard.writeText`):** Modern browsers mein async Promise ke zariye text clipboard mein copy karta hai (`await navigator.clipboard.writeText(contact.email)`).
4. **Permission failure handling:** Agar user ya browser clipboard permission deny kare, toh `try/catch` block error pakad kar `FAILED` dikhata hai — kabhi jhootha `COPIED ✓` nahi dikhata!
5. **Active section detection:** `Navbar.jsx` user ke scroll position ke hisaab se current section highlight karta hai aur jab Hero par wapas jaao toh highlight clear kar deta hai.
6. **`IntersectionObserver` (`rootMargin: '-20% 0px -60% 0px'`):** Scroll events par har frame `getBoundingClientRect()` chalane ke bajaye browser khud batata hai jab koi section viewport ke active band mein aata ya nikalta hai.
7. **`aria-current="location"`:** Screen readers ko batata hai ki page ke andar user abhi kis section par hai, bina visuals badle.
8. **Scroll margin (`scroll-mt-20`):** Fixed navbar (`~80px` height) anchor jump ke baad section heading ko na dhake, isliye har section par `scroll-mt-20` (`80px`) lagaya gaya hai.
9. **GitHub API rate limits:** Unauthenticated GitHub REST API sirf `60 requests/hour` per IP allow karta hai (`x-ratelimit-limit: 60`); limits khatam hone par `403` aata hai.
10. **Mocked API testing:** Repeated Playwright regression tests mein `page.route('https://api.github.com/**', ...)` se deterministic JSON mock karne par zero `403` errors aate hain aur production mein real API + `localStorage` cache bilkul intact rehta hai!
11. **Image privacy & metadata:** Kisi bhi public project screenshot (`orbital.png`, `yonas.png`, etc.) ko publish karne se pehle personal emails, tokens, ya private account details check karna zaroori hai. `orbital.png` mein sirf public name `Vishesh Mani Tripathi` hai, koi email ya credential nahi.

### Practical Exercises
1. **Test active navbar:** Hero se neeche scroll karo aur dekho `/ABOUT`, `/SKILLS`, `/LOGS`, `/WORK`, aur `HIRE ME` kaise automatically highlight hote hain.
2. **Test email copy:** Contact section mein copy button dabao — `COPIED ✓` 2 second baad wapas icon par reset ho jaata hai.

---

## Phase 11.2: GitHub Achievements & Developer Statistics Enhancement

### 1. Mermaid Architecture Diagram

```mermaid
flowchart TD
    PJS["portfolio.js (githubAchievements + githubPro)"] --> CS["CodingStats.jsx (#coding-stats)"]
    Hook["useGitHubStats.js (v2 cache + Promise.all)"] --> GS["GitHubStatsCard.jsx (PRO + Non-Fork Stars/Languages)"]
    CS --> GS
    CS --> GA["GitHubAchievements.jsx (/// UNLOCKED)"]
    GA --> AC["AchievementCard.jsx (Pair Extraordinaire, Pull Shark)"]
```

### 2. Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **GitHub achievements:** GitHub profile badges (`Pair Extraordinaire`, `Pull Shark`) developer ke open-source milestones dikhate hain.
2. **Static vs dynamic data:** Profile repos, stars, aur languages **dynamic** hain (`api.github.com` se live aate hain), jabki `githubAchievements` aur `githubPro` **manually maintained static data** hain (`portfolio.js` mein) kyunki public REST API inhe return nahi karta.
3. **GitHub API limitations:** GitHub REST API v3 na toh profile achievements deta hai aur na hi rolling 12-month total contribution count (`835` in screenshot) — uske liye authenticated GraphQL chahiye, aur frontend mein secret token rakhna unsafe hai!
4. **Repository pagination:** Ek API call mein max 100 repos aate hain (`per_page=100`). `fetchAllGitHubPublicRepos` loop mein `page=1, 2, ...` tab tak call karta hai jab tak `batch.length < 100` na mile, taaki exact total mile.
5. **Stars calculation:** `nonForkRepos.reduce((sum, repo) => sum + repo.stargazers_count, 0)` sirf aapke khud ke (`!repo.fork`) repos ke stars jodta hai — kisi aur ke forked repo ke 99 stars nahi!
6. **JavaScript `Set`:** `new Set(nonForkRepos.map(r => r.language).filter(Boolean)).size` duplicate languages (jaise 5 JavaScript repos) ko ek baar count karke exact distinct primary languages batata hai.
7. **Array `filter`, `map` and `reduce`:**
   - `filter((r) => !r.fork)` → forks hatata hai
   - `map((r) => r.language)` → har repo ki primary language nikaalta hai
   - `reduce((sum, r) => sum + r.stargazers_count, 0)` → saare stars ka sum banata hai
8. **Reusable React components:** `GitHubAchievements.jsx` aur `AchievementCard.jsx` data-driven hain — kal koi naya achievement (`Galaxy Brain`) aaye toh sirf `portfolio.js` mein 1 object add karna hai!
9. **Conditional rendering:** `proConfig?.enabled ? <span>PRO</span> : null` aur `hasCompleteRepoMetrics ? ... : ...` tabhi render hote hain jab data valid aur complete ho.
10. **Local image optimization:** Official GitHub badge PNGs ko `public/images/github/` mein locally store karne se external CDN failures ya layout shifts nahi hote, aur `onError` fallback `ri-award-fill` icon dikhata hai.
11. **API caching:** `vishesh_portfolio_gh_profile_v2` `localStorage` mein 30 minutes tak result save karta hai — v2 key bump karne se purana v1 cache automatically refresh ho gaya.
12. **Rate limiting:** Unauthenticated GitHub API `60 req/hr` limit deta hai (`403` jab exhaust ho). Playwright tests mein mocked JSON use karne se rate limit hit nahi hota.
13. **Accessibility:** Har `AchievementCard` ek keyboard-focusable `<a>` link hai with `focus-visible:outline-neo-green`, descriptive `alt` text, aur `motion-reduce:transform-none`.

### 3. Practical Exercises
1. **Add a future achievement:** `portfolio.js` ke `githubAchievements` array mein ek naya object (`enabled: true`, `displayOrder: 3`) add karke dekho — `/// UNLOCKED (3)` automatically update ho jaayega!
2. **Toggle PRO badge:** `codingStats.githubPro.enabled` ko `false` karke dekho ki `PRO` pill cleanly gayab ho jaata hai bina layout break kiye.

---

## Phase 12: Responsive Design, Accessibility (WCAG 2.2 AA) & Cross-Browser Compatibility

### 1. Mermaid Accessibility & Responsive Flow

```mermaid
flowchart LR
    Tab["Keyboard Tab"] --> Skip["Skip to main content (#main-content)"]
    Skip --> Nav["Navbar (aria-current, Escape focus restore)"]
    Nav --> Content["Sections (20 viewports: 320px..3440px, 0 overflow)"]
    Content --> Axe["@axe-core/playwright + Chromium/Firefox/WebKit"]
```

### 2. Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **Responsive web design:** Ek hi website jo `320px` phone se lekar `3440px` ultrawide monitor tak bina toote aur bina horizontal scroll ke fit ho.
2. **Mobile-first development:** Tailwind mein pehle chhoti screen ki classes (`grid-cols-1`, `text-5xl`) likhte hain, aur phir `sm:`, `md:`, `lg:` se badi screens par expand karte hain.
3. **CSS media queries:** `@media (prefers-reduced-motion: reduce)` ya `@media (min-width: 768px)` browser se device ki capability pooch kar styles apply karti hain.
4. **Tailwind breakpoints:** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`) — jaise `Skills` grid `2 -> 3 -> 4 -> 6 -> 8` columns mein cleanly shift hota hai.
5. **CSS `clamp()`:** `clamp(min, preferred, max)` font-size ko screen width ke saath smoothly scale karta hai bina abrupt jump ke.
6. **CSS Grid & Flexbox:** `Projects` aur `CodingStats` 2-column `grid` use karte hain, jabki `Navbar` aur `ExperienceCard` header `flex` se alignment aur wrapping handle karte hain.
7. **Viewport units:** `85vw` (`PrincipleCard` mobile width) aur `100vh` screen ke size ke percentage par kaam karte hain.
8. **Horizontal overflow:** Jab koi element screen width (`clientWidth`) se bahar nikal jaata hai (`scrollWidth > clientWidth`) toh side-scroll aata hai — humne root causes fix kiye hain taaki `320px`–`3440px` par `0` overflow rahe.
9. **Touch interactions:** Phone par hover nahi hota! Isliye humne Focus Fox ke liye `MOBILE VIEW`/`DESKTOP VIEW` button, About avatar par tap colorize, aur `ActivityGraph` bars par `onClick` add kiya.
10. **Semantic HTML:** `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`, `<a>` use karne se browser aur screen readers ko page structure khud samajh aata hai.
11. **Accessibility (a11y):** Website sabhi logon (keyboard-only users, screen reader users, low-vision users) ke liye usable honi chahiye.
12. **WCAG:** Web Content Accessibility Guidelines (hum Level AA target karte hain: `4.5:1` normal text, `3:1` large text contrast).
13. **ARIA attributes:** `aria-expanded`, `aria-controls`, `aria-current="location"`, `aria-invalid`, `aria-describedby`, aur `aria-pressed` — sirf tab use karo jab native HTML kaafi na ho! (`SocialLink` mein `<span>` par `aria-label` ki jagah `<span className="sr-only">` use karna sahi fix tha.)
14. **Keyboard navigation:** Bina mouse ke `Tab`, `Shift+Tab`, `Enter`, `Space`, aur `Escape` se har link, button, form, aur mobile drawer chalna chahiye.
15. **Focus management:** Mobile menu `Escape` se band karne par focus wapas hamburger button (`menuButtonRef.current.focus()`) par jaata hai, aur `Skip to main content` link `Tab` dabate hi sabse pehle dikhta hai.
16. **Color contrast:** `SkillCell` (`opacity-50` -> `opacity-85`) aur `PrincipleCard` (`text-gray-500` -> `text-gray-400`) badhane se dark `#121212` background par `>= 4.5:1` contrast mila.
17. **Reduced motion:** `prefers-reduced-motion: reduce` par `CustomCursor` disable hota hai, marquees manual scroll ban jaate hain, aur `.reveal` elements turant visible rehte hain.
18. **Screen readers:** `sr-only` text visually hidden hota hai par screen readers usse padhte hain (jaise `"Skip to main content"` ya `"LeetCode (unavailable)"`).
19. **Cross-browser testing:** Chromium (Chrome/Edge), Firefox (Gecko), aur WebKit (Safari engine) teeno par font loading, SVG, flexbox, aur layout verify karna.
20. **Playwright device emulation:** `hasTouch: true, isMobile: true` se real touch behavior aur viewport sizes test karna.
21. **Axe accessibility testing:** `@axe-core/playwright` automatic WCAG 2.2 AA rules scan karta hai — par `Selected Works` ke `-webkit-text-stroke` jaise visual effects ko human verification se hi judge karna padta hai.

### 3. Practical Exercises
1. **Keyboard-only tour:** Page reload karke sirf `Tab` aur `Enter` dabao — pehla `Tab` `Skip to main content` dikhayega aur `Enter` seedhe `<main>` par le jaayega!
2. **Mobile escape test:** Browser ko `390px` width par karke hamburger menu kholo aur `Escape` dabao — menu band hoga aur focus wapas hamburger icon par aayega.

---

## Custom Cursor Rollback & `elementFromPoint` Bug Fix (Post Phase 12)

1. **Why `[tabindex]` caused a stuck hover bug:** Phase 12 mein `<main id="main-content" tabIndex={-1}>` add karne ke baad `[tabindex]` selector ne poore `<main>` ko interactive maan liya! `[tabindex]:not([tabindex="-1"])` likhne se sirf keyboard-tabbable elements (`tabIndex={0}`) match hote hain.
2. **Scroll par hover recalculation:** Jab mouse ek jagah ruka ho aur user scroll kare, toh `mouseover` fire nahi hota. `scroll` listener + `document.elementFromPoint(posX, posY)` `rAF` ke andar turant check karta hai ki ab cursor ke neeche button hai ya khali background!

---

## Resume PDF Integration & Domain Configuration (Post Phase 12)

1. **`download` attribute on `<a>`:** `<a href="/resume/Vishesh_Mani_Tripathi_Resume.pdf" download="Vishesh_Mani_Tripathi_Resume.pdf">` browser ko batata hai ki PDF ko tab mein kholne ke bajaye seedhe file ke roop mein download karo with exact filename.
2. **Static assets in `public/`:** Vite `public/` ke andar rakhi har file ko bina bundle/hash kiye seedhe `dist/` ke root par copy karta hai (`dist/resume/Vishesh_Mani_Tripathi_Resume.pdf`).
3. **Centralized `SITE_URL`:** `import.meta.env?.VITE_SITE_URL || 'https://visheshtripathi.in'` ek hi jagah (`portfolio.js`) par domain control karta hai taaki SEO, canonical URLs, aur OpenGraph sab automatically sync rahein.

---

## Phase 13: SEO, Social Sharing, Performance & Production Optimization

### 1. Mermaid SEO & Asset Optimization Flow

```mermaid
flowchart LR
    HTML["index.html (Meta + OG + Twitter + JSON-LD)"] --> Crawlers["Search & Social Crawlers"]
    Robots["robots.txt + sitemap.xml"] --> Crawlers
    PNG["Source PNG/JPG (5.95 MB)"] -->|"sharp WebP (quality 82)"| WebP["WebP Variants (314 KB)"]
    WebP -->|"<picture> + lazy + async"| Browser["Fast Paint (Mobile Perf 99, SEO 100)"]
```

### 2. Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **SEO (Search Engine Optimization):** Google/Bing jaise search engines ko aapki website ka topic, author, aur links samajhne mein madad karna.
2. **Search engine crawling:** Googlebot `robots.txt` aur `sitemap.xml` padh kar aapke public URLs par aata hai.
3. **Search engine indexing:** Crawling ke baad Google page ka `<title>`, `<meta name="description">`, `<h1>`, aur JSON-LD apne index mein save karta hai.
4. **Meta tags:** `<meta name="description">`, `author`, `robots`, `theme-color` browser aur search engines ko page summary dete hain.
5. **Canonical URL:** `<link rel="canonical" href="https://visheshtripathi.in/" />` batata hai ki site ka asli official address kaun sa hai (duplicate URLs se bachne ke liye).
6. **Open Graph (`og:*`):** WhatsApp, LinkedIn, Discord par link share karte waqt jo preview card (`og:title`, `og:image` `1200x630`) dikhta hai, woh Open Graph se banta hai.
7. **Twitter Cards (`twitter:*`):** X/Twitter par `summary_large_image` card preview dikhane ke liye.
8. **JSON-LD:** `<script type="application/ld+json">` mein machine-readable data jo bina UI dikhaye Google ko structured facts deta hai.
9. **Schema.org:** Standard vocabulary (`Person`, `WebSite`, `CollegeOrUniversity`, `PostalAddress`) jise sabhi search engines samajhte hain.
10. **`robots.txt`:** Crawlers ko batata hai ki kaun se paths allow hain (`Allow: /`) aur sitemap kahan hai.
11. **`sitemap.xml`:** Indexable pages ki XML list — SPA ke `#about` / `#projects` fragment anchors ko sitemap mein nahi daalte!
12. **Lighthouse:** Google ka automated lab tool jo Performance, Accessibility, Best Practices, aur SEO score (0–100) deta hai.
13. **Core Web Vitals:** Real user experience ke 3 main metrics: **LCP**, **CLS**, aur **INP**.
14. **LCP, CLS, INP:**
    - **LCP (Largest Contentful Paint):** Sabse bada visible element kitni der mein paint hua (`1.7s` mobile / `1.5s` desktop — target `<= 2.5s`).
    - **CLS (Cumulative Layout Shift):** Page load hote waqt layout kitna hila (`0.028` — target `<= 0.1`; `width`/`height` attributes isse kam rakhte hain).
    - **INP (Interaction to Next Paint):** Click/tap par UI kitni jaldi respond karti hai (field metric; lab Lighthouse sirf navigation check karta hai).
15. **FCP, TBT, Speed Index:** First Contentful Paint (`1.7s` / `1.5s`), Total Blocking Time (`0ms`), aur Speed Index (`1.7s` mobile / `1.5s` desktop).
16. **Lazy loading (`loading="lazy"`):** Below-the-fold project/achievement images tabhi download hoti hain jab user unke paas scroll kare.
17. **Image compression:** Quality kharab kiye bina extra file bytes hatana (`5.95 MB -> 314 KB`).
18. **WebP & AVIF:** Modern image formats jo PNG/JPG se 85–96% chhote hote hain; `<picture>` tag browser ko WebP deta hai aur purane browsers ko PNG fallback.
19. **Font optimization:** Unused `300` weight hatana aur `display=swap` + `preconnect` rakhna taaki text turant dikhe.
20. **Code splitting (`manualChunks`):** `react` aur `react-dom` ko alag `react-vendor` chunk (`12.35 kB`) mein rakhna taaki app code badalne par bhi browser React ko cache se utha le.
21. **Tree shaking:** Vite/Rollup unused exports ko final JS bundle se automatic hata deta hai.
22. **Minification:** Production build mein whitespace, comments, aur lambe variable names chhote ho jaate hain (`291.93 kB` raw -> `87.08 kB` gzip).
23. **Browser caching:** Hashed filenames (`index-DHyA3QUu.js`) ki wajah se browser static assets ko safely cache kar sakta hai.
24. **Production builds (`npm run build`):** Optimized `dist/` folder banata hai jisme dev/test tools (`playwright`, `axe`, `lighthouse`, `sharp`) bilkul nahi hote.
25. **SPA SEO limitations:** Client-side React render hone se pehle crawlers ko `index.html` milta hai — isliye humne saare meta tags, Open Graph, aur JSON-LD seedhe `index.html` mein static rakhe hain!

### 3. Practical Exercises
1. **Inspect `<picture>` in DevTools:** Network tab mein `Img` filter lagakar scroll karo — dekhoge ki `yonas.webp` (`~87 KB`) load ho raha hai, `yonas.png` (`1.38 MB`) nahi!
2. **Validate `dist/`:** `npm run build` ke baad `dist/robots.txt`, `dist/sitemap.xml`, aur `dist/images/og-image.png` check karo.

---

## Phase 13.1: Targeted Lighthouse Performance & Accessibility Refinement

### Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **Lighthouse scoring:** Google Lighthouse 4 categories (`Performance`, `Accessibility`, `Best Practices`, `SEO`) ko 0–100 scale par score karta hai.
2. **Weighted performance metrics:** Desktop par `FCP` (10%), `SI` (10%), `LCP` (25%), `TBT` (30%), `CLS` (25%) — kyunki `TBT` `0ms` aur `CLS` `0` tha, `FCP` `1.5s -> 0.9s` hone se Desktop score seedhe `89 -> 98` pahunch gaya!
3. **Median audit scores:** Single run mein CPU/network variance ho sakta hai; isliye 3 runs chalakar middle value (**median**) lena (`100, 100, 100` mobile / `95, 98, 98` desktop) honest aur reliable hota hai.
4. **CSS optimization:** Unused CSS hatane se `181.31 kB` (`29.28 kB` gzip) ghatkar `95.27 kB` (`21.62 kB` gzip) ho gaya.
5. **Tailwind source detection:** Tailwind v4 `.gitignore` (`node_modules/`, `dist/`) ko skip karke sirf `src/` aur `index.html` scan karta hai taaki faltu classes generate na hon.
6. **Icon subsetting (`src/styles/icons.css`):** Pure 2,800+ Remix Icons aur `4.68 MB` font files load karne ke bajaye humne sirf apne **46** used icons ko CSS `--ri-svg` masks mein convert kiya — zero visual change, 4.68 MB saved!
7. **Font self-hosting (`public/fonts/`):** Google Fonts ki external CSS/TLS roundtrip hatakar `Space Grotesk` aur `JetBrains Mono` WOFF2 files apne server se serve ki (`OFL.txt` license ke saath) aur critical `700` weights preload kiye.
8. **Critical rendering path:** Browser HTML -> CSS -> Fonts -> Paint karta hai. External stylesheet hatne se critical path chhota ho gaya!
9. **Render-blocking resources:** `<head>` mein external `<link rel="stylesheet">` page paint ko rokta hai; self-hosted `@font-face` + `font-display: swap` se text turant render hota hai.
10. **Asset compression:** Gzip/Brotli + WebP images (`5.95 MB -> 314 KB`) network transfer ko `453 KB -> 310 KB` par le aaye.
11. **Bundle analysis:** `vite build` output (`react-vendor` `12.35 kB`, `index.js` `292.05 kB`, `index.css` `95.27 kB`) dikhata hai ki har chunk clean aur lean hai.
12. **Accessibility violations:** `Footer` ke decorative `BRUTAL` watermark ko `<svg aria-hidden="true">` mein badalne se Mobile Accessibility `96 -> 100` ho gayi. Desktop par `Selected Works` (`-webkit-text-stroke: 3px #000`) ek automated contrast tool limitation hai.
13. **Production asset management:** Original PNG/JPG files ko `<picture>` fallback ke liye rakhte hue modern browsers ko lightweight `.webp` serve karna best balance deta hai.

### Practical Exercises
1. **Verify subsetted icons:** `src/styles/icons.css` kholo aur dekho ki sirf 46 `.ri-*` classes hain aur har ek `--ri-svg` custom property use karti hai.
2. **Check Lighthouse medians:** `docs/performance/phase-13-1/` mein `mobile-run-1..3.json` aur `desktop-run-1..3.json` compare karo.

---

## Phase 14: Comprehensive Quality Assurance, Testing & Bug Fixing

### 1. Mermaid QA & Release Gate Flow

```mermaid
flowchart LR
    Audit["Static & Privacy Audit (dist/, npm audit, PDF)"] --> E2E["Playwright E2E + Failure Sim + Cross-Browser"]
    E2E -->|"Found BUG-001 (P2)"| Fix["Fix Contact mailto: -> Rebuild -> Retest"]
    Fix --> Docs["testing.md + bug-report.md + test-cases.md"]
```

### 2. Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **Software testing lifecycle (STLC):** Requirements padhna -> test cases likhna -> execute karna -> bugs report/fix karna -> retest karke sign-off dena.
2. **QA engineering:** Sirf "chalta hai" check karna nahi, balki edge cases, network failures, privacy leaks, aur cross-browser bugs dhoondhna.
3. **Functional testing:** Har button, form, copy icon, resume download, aur pause toggle apna expected kaam kar raha hai ya nahi.
4. **Regression testing:** Naya fix (`BUG-001` `mailto:` update) karne ke baad check karna ki purane features (6 Projects, 6 Experiences, Cursor) toote toh nahi.
5. **Visual regression:** Desktop, tablet, aur mobile screenshots compare karke confirm karna ki layout/fonts/colors intact hain.
6. **Smoke testing:** Build ke baad basic check — site khul rahi hai, `0` console errors, aur main sections render ho rahe hain.
7. **Integration testing:** `Contact.jsx` + `contactService.js` ya `useGitHubStats.js` + `githubService.js` milkar sahi kaam kar rahe hain ya nahi.
8. **End-to-end (E2E) testing:** Playwright se real user ki tarah form bharna, submit dabana, aur success banner dekhna.
9. **Cross-browser testing:** Chromium, Firefox, aur WebKit teeno par layout aur JS errors check karna.
10. **Test cases (`docs/test-cases.md`):** Har feature ke liye clear `Expected` vs `Actual` result (`TC-001`..`TC-034`).
11. **Bug severity & priority:** `P0` site crash, `P1` broken core flow, `P2` medium issue (`BUG-001` missing `mailto:` subject/body), `P3` minor/tool limitation (`BUG-002`).
12. **Browser emulation:** Playwright mein viewport aur touch emulate karke mobile/tablet check karna (physical device ki jagah, isliye limitation note karte hain).
13. **API mocking:** `page.route()` se GitHub `500` aur Web3Forms timeout simulate karke error handling verify karna bina live server todhe.
14. **Edge cases:** Whitespace-only input, invalid email, 400-char message, corrupted `localStorage` JSON (`{corrupted-json`).
15. **Production verification:** `vite build` + `vite preview` par test karna, kyunki dev server aur minified production bundle mein farq hota hai!

### 3. Practical Exercises
1. **Inspect `docs/bug-report.md`:** Dekho `BUG-001` kaise repro steps, root cause, fix, aur retest result ke saath document hua hai.
2. **Test corrupted cache:** Browser DevTools -> Application -> Local Storage mein `vishesh_portfolio_gh_profile_v2` ki value `{broken` set karke reload karo — app crash nahi hogi!

---

## Phase 15: Final Production Build & Deployment Preparation

### 1. Mermaid Deployment & DNS Flow

```mermaid
flowchart LR
    Repo["GitHub Repo (Portfolio/)"] -->|"npm ci && npm run build"| Dist["dist/ (48 files, 7.97 MB)"]
    Dist -->|"CDN + SSL/TLS"| Domain["https://visheshtripathi.in/"]
    DNS["DNS (A / CNAME + HTTPS)"] --> Domain
```

### 2. Core Concepts Explained (Beginner-Friendly English + Hinglish)

1. **Development vs production:** `npm run dev` fast HMR ke liye bina minify kiye code chalata hai; `npm run build` minified, tree-shaken, compressed `dist/` banata hai.
2. **`npm install` vs `npm ci`:** `npm install` `package.json` ke hisaab se packages update kar sakta hai; `npm ci` strictly `package-lock.json` se exact same versions clean install karta hai — CI/CD aur servers par hamesha `npm ci` use hota hai!
3. **Vite production build:** Rollup se JS/CSS bundle karta hai, hashed filenames (`index-*.js`) deta hai, aur `public/` ko `dist/` mein copy karta hai.
4. **`dist` directory:** Sirf deployable static files (`index.html`, `assets/`, `fonts/`, `images/`, `projects/`, `resume/`, `robots.txt`, `sitemap.xml`).
5. **Environment variables:** `VITE_*` variables build time par embed hote hain; `.env` local aur secret rehta hai, jabki `.env.example` sirf safe template dikhata hai.
6. **Static hosting:** Bina Node server chalaye sirf `dist/` files CDN se serve karna — super fast aur free/cheap!
7. **Git & GitHub:** Git local version history track karta hai; GitHub usse cloud par host karke Vercel/Netlify/Cloudflare se connect karta hai.
8. **`.gitignore`:** `node_modules/`, `dist/`, `.env`, `release/`, aur `*.webm` ko Git se bahar rakhta hai taaki repo clean aur safe rahe.
9. **CI/CD:** GitHub par push karte hi hosting platform khud `npm ci && npm run build` chalakar site live kar deta hai.
10. **Deployment:** Built `dist/` ko public server/CDN par publish karna.
11. **Hosting providers:** Vercel, Cloudflare Pages, Netlify, aur Coolify — sabhi Vite static builds ko out-of-the-box support karte hain.
12. **Domain names:** `visheshtripathi.in` ek human-readable address hai jo server IP ki jagah use hota hai.
13. **DNS (Domain Name System):** Internet ki phonebook jo `visheshtripathi.in` ko hosting server ke IP/endpoint se jodti hai.
14. **A records:** Root domain (`@`) ko seedhe ek IPv4 address par point karta hai.
15. **CNAME records:** Subdomain (`www`) ko kisi hostname (jaise `cname.vercel-dns.com`) par point karta hai.
16. **Nameservers:** Woh servers jo aapke domain ke saare DNS records manage karte hain (e.g., registrar ya Cloudflare).
17. **SSL/TLS certificates:** Domain aur visitor ke browser ke beech data encrypt karte hain (Let's Encrypt free auto-renews them).
18. **HTTPS:** Encrypted HTTP connection — browser padlock dikhata hai aur Clipboard API / SEO ke liye zaroori hai!
19. **CDN (Content Delivery Network):** Duniya bhar ke edge servers par `dist/` cache karke har user ko fastest speed deta hai.
20. **Cache control:** Hashed `/assets/*` ko 1 year (`immutable`) cache karo, aur `index.html` ko `max-age=0, must-revalidate` taaki naye updates turant dikhein.
21. **Production rollback:** Agar live site mein koi bug aaye, toh hosting dashboard mein pichle deployment par 1-click **Rollback** ya `Vishesh-Portfolio-v1.0.0.zip` re-upload kar sakte hain.

### 3. Practical Exercises
1. **Inspect `docs/deployment.md`:** Vercel aur Cloudflare Pages ke build settings aur cache headers compare karo.
2. **Verify `.gitignore`:** `git check-ignore -v .env release/Vishesh-Portfolio-v1.0.0.zip` chalakar dekho ki secrets aur archives Git se safe hain!

---

## Phase 16: Master Learning Index & Complete Curriculum (`Ch. 1–38`)

> **Preservation Note:** All phase-by-phase explanations above (`Phase 0` through `Phase 15`) are preserved intact. Use this master index to study the entire portfolio from fundamentals to deployment in structured order.

| Ch. | Topic | Simple Hinglish Summary & Where Used in `Portfolio/` | Common Mistake & Exercise |
| :---: | :--- | :--- | :--- |
| **1** | HTML & Semantic Structure | `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` (`App.jsx`, all sections) — screen readers & SEO ke liye sahi tags. | *Mistake:* Har jagah `<div>` use karna. *Ex:* `App.jsx` mein `<main id="main-content">` dekho. |
| **2** | CSS Fundamentals | Box model, `z-index`, borders, shadows (`src/styles/{tokens,utilities,patterns}.css`). | *Mistake:* `overflow-x: hidden` se layout bug chhupana. *Ex:* `tokens.css` edit karo. |
| **3** | JavaScript Fundamentals | `filter`, `map`, `reduce`, `Set`, spread (`[...experience].sort(...)` in `Experience.jsx`, `githubStats.js`). | *Mistake:* `.sort()` se original array mutate karna. |
| **4** | DOM & Browser Events | `mousemove`, `scroll`, `keydown` (`Escape` in `Navbar.jsx`), `elementFromPoint` (`CustomCursor.jsx`). | *Mistake:* Unmount par `removeEventListener` bhoolna. |
| **5** | React Fundamentals | Virtual DOM & declarative UI (`main.jsx` -> `App.jsx`). | *Mistake:* Direct DOM state ko `useState` ke saath mix karna. |
| **6** | JSX | HTML-like JS (`className`, `htmlFor`, `{}` expressions). | *Mistake:* `class` likhna instead of `className`. |
| **7** | Components & Props | Reusable `NeoButton`, `ProjectCard`, `ExperienceCard` driven by props. | *Mistake:* Personal text component ke andar hardcode karna. |
| **8** | State Management | `useState` for form inputs (`Contact.jsx`), mobile drawer (`Navbar.jsx`), pause toggle (`EngineeringPrinciples.jsx`). | *Mistake:* `mousemove` par `useState` lagana (re-renders!). |
| **9** | React Hooks | `useState`, `useEffect` (API + listeners + cleanup), `useRef` (`CustomCursor`, `copyTimerRef`). | *Mistake:* `useEffect` mein missing cleanup (`AbortController`). |
| **10** | Custom Hooks | `useScrollReveal`, `useScrollProgress`, `useGitHubStats`, `useDeveloperActivity` (`src/hooks/`). | *Mistake:* Same fetch logic 2 components mein duplicate karna. |
| **11** | Component Lifecycle | Mount -> Update -> Unmount (`StrictMode` double-invoke check). | *Mistake:* Unmounted component par `setState` call karna. |
| **12** | Vite | Fast ESM dev server + Rollup production bundler (`vite.config.js`). | *Mistake:* Non-`VITE_` env vars client mein expect karna. |
| **13** | Tailwind CSS | Utility-first + CSS-first `@theme` (`tokens.css`) + dynamic class safety. | *Mistake:* `${color}/70` string concatenation (`opacity-70` alag likho). |
| **14** | Responsive Design | Mobile-first `sm:`, `md:`, `lg:`, `xl:`, `85vw`, `0` overflow across `320px–3440px`. | *Mistake:* Hover-only UI bina touch fallback ke chhodna. |
| **15** | Reusable Architecture | `common/`, `layout/`, `sections/`, `services/`, `utils/` separation. | *Mistake:* Fetch + UI + data ek hi 800-line file mein rakhna. |
| **16** | Centralized Data | `src/data/portfolio.js` — single source of truth for all content. | *Mistake:* Resume path ya email 5 files mein alag likhna. |
| **17** | REST APIs | GitHub `/users/Vishee-exe`, paginated `/repos`, `/events/public` (`githubService.js`). | *Mistake:* Forks ke stars apne stars mein gin lena. |
| **18** | Async/Await & Fetch | `Promise.all` + `AbortController` timeouts (`10s` GitHub, `12s` Web3Forms). | *Mistake:* `response.ok` check kiye bina `response.json()` call karna. |
| **19** | Error Handling | `GitHubApiError` (`403`, `404`, `OFFLINE`, `TIMEOUT`), `onError` image fallbacks. | *Mistake:* Silent catch ya broken UI state. |
| **20** | Browser `localStorage` | JSON stringify/parse with `try/catch` (`readCache`/`writeCache` in `githubStats.js`). | *Mistake:* Corrupted JSON par `JSON.parse` crash hone dena. |
| **21** | API Caching | 30-min TTL + `expectedUsername` check + `v2` key invalidation. | *Mistake:* Username badalne par purana cache dikhate rehna. |
| **22** | Form Validation | `noValidate`, `trim()`, email regex, `aria-invalid`, `role="alert"` (`Contact.jsx`). | *Mistake:* Whitespace-only `"   "` submit hone dena. |
| **23** | Web3Forms | Serverless JSON `POST` via `VITE_WEB3FORMS_ACCESS_KEY` (`contactService.js`). | *Mistake:* `.env` key logs ya Git mein print/commit karna. |
| **24** | CSS Animations | GPU `marquee`, `scroll`, `glitch` keyframes + `prefers-reduced-motion` (`animations.css`). | *Mistake:* `@layer base` ke andar `prefers-reduced-motion` rakhna. |
| **25** | `requestAnimationFrame` | 60fps `CustomCursor` & `ScrollProgressBar` updates synced to browser paint. | *Mistake:* Har `scroll` event par layout properties (`width`) badalna. |
| **26** | `IntersectionObserver` | Scroll reveals (`useScrollReveal`) & active navbar (`Navbar.jsx`) without scroll polling. | *Mistake:* Reveal ke baad `observer.disconnect()` na karna. |
| **27** | Accessibility | Skip link, `aria-current`, `Escape` focus restore, `>= 4.5:1` contrast, `@axe-core/playwright`. | *Mistake:* `<span>` par bina role ke `aria-label` lagana. |
| **28** | SEO | Static `<title>`, `canonical`, OG (`1200x630`), Twitter Card, JSON-LD, `robots.txt`, `sitemap.xml`. | *Mistake:* SPA mein meta tags sirf JS se inject karna. |
| **29** | Performance Optimization | WebP `<picture>` (`94.7%` smaller), 46-icon CSS masks (`4.68 MB` saved), self-hosted WOFF2. | *Mistake:* Whole icon library import karna jab 46 icons chahiye hon. |
| **30** | Browser Rendering | Layout vs Paint vs Composite (`translate3d` & `scaleX` skip Layout!). | *Mistake:* `top`/`left` animate karke frame drops laana. |
| **31** | Automated Testing | Functional, regression, failure simulation, and `test-cases.md` (`34` cases). | *Mistake:* Sirf happy path test karna (`403`/`500`/offline chhod dena). |
| **32** | Playwright | Chromium, Firefox, WebKit automation + `page.route` mocking + download verification. | *Mistake:* Repeated CI/Playwright runs se live GitHub 60/hr limit khatam karna. |
| **33** | Lighthouse | Median of 3–5 runs (`Mobile 100`, `Desktop 98`), FCP/LCP/TBT/CLS/SI lab metrics. | *Mistake:* Ek single run ko final truth maan lena. |
| **34** | Git & GitHub | `.gitignore` (`.env`, `node_modules/`, `dist/`, `release/`, `*.webm`), clean commits. | *Mistake:* `.env` ya `node_modules/` commit kar dena. |
| **35** | Production Builds | `npm ci && npm run lint && npm run build` -> clean `48`-file `dist/` & `v1.0.0.zip`. | *Mistake:* Dev-only tools (`DesignSystemPreview`) production bundle mein chhodna. |
| **36** | Deployment | Vercel / Cloudflare Pages / Netlify / Coolify static hosting (`docs/deployment.md`). | *Mistake:* Hosting dashboard mein `VITE_*` env vars build se pehle na daalna. |
| **37** | DNS & Custom Domains | `A` / `CNAME` records, nameservers, Let's Encrypt SSL/TLS HTTPS for `visheshtripathi.in`. | *Mistake:* HTTP redirect ya `www` -> apex canonical bhoolna. |
| **38** | CI/CD Fundamentals | Automated `npm ci && npm run build` on Git push + 1-click deployment rollback. | *Mistake:* Lockfile (`package-lock.json`) commit na karna. |
