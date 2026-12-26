# Final Architecture Document (`architecture.md`)

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    User["Visitor Browser"] --> Static["Static SPA (index.html + dist/)"]
    Static --> Data["src/data/portfolio.js"]
    Static --> GH["GitHub REST API v3"]
    Static --> Chart["ghchart.rshah.org"]
    Static --> W3F["Web3Forms API"]
    GH --> LS["localStorage Cache (30 min TTL)"]
```

## 2. React Component Hierarchy

```mermaid
flowchart TD
    App["App.jsx"] --> Skip["Skip Link (#main-content)"]
    App --> Cursor["CustomCursor"]
    App --> Progress["ScrollProgressBar"]
    App --> Navbar["Navbar"]
    App --> Main["main#main-content"]
    Main --> Hero["Hero"]
    Main --> Marquee["Marquee"]
    Main --> About["About"]
    Main --> Skills["Skills -> SkillCell (x16)"]
    Main --> Exp["Experience -> ExperienceCard (x6)"]
    Main --> Coding["CodingStats"]
    Coding --> GHCard["GitHubStatsCard + StatBox"]
    Coding --> DevCard["DeveloperActivityCard + ActivityGraph"]
    Coding --> Ach["GitHubAchievements -> AchievementCard (x2)"]
    Main --> Proj["Projects -> ProjectCard (x6)"]
    Main --> Prin["EngineeringPrinciples -> PrincipleCard (x4 x2)"]
    Main --> Contact["Contact"]
    App --> Footer["Footer -> SocialLink"]
```

## 3. Application Startup Flow

```mermaid
flowchart LR
    HTML["index.html (Meta + OG + JSON-LD + Font Preloads)"] --> Main["src/main.jsx"]
    Main --> CSS["fonts.css + icons.css + globals.css"]
    Main --> Root["React createRoot(#root)"]
    Root --> App["App.jsx"]
```

## 4. Centralized Portfolio Data Flow

```mermaid
flowchart LR
    PJS["src/data/portfolio.js"] --> Hero["Hero & Marquee"]
    PJS --> About["About & Skills"]
    PJS --> Exp["Experience (sorted by displayOrder)"]
    PJS --> Proj["Projects (6 cards, assetKey)"]
    PJS --> Ach["GitHubAchievements + PRO"]
    PJS --> Contact["Contact & Footer & SEO"]
```

## 5. GitHub API Integration

```mermaid
sequenceDiagram
    participant Hook as useGitHubStats
    participant Svc as githubService.js
    participant API as api.github.com
    Hook->>Svc: Promise.all(fetchProfile, fetchAllPublicRepos)
    Svc->>API: GET /users/Vishee-exe + paginated /repos?per_page=100
    API-->>Svc: 200 JSON (or 403/404/500)
    Svc-->>Hook: Processed non-fork stars & languages (or GitHubApiError)
```

## 6. GitHub Caching Mechanism

```mermaid
flowchart TD
    Read["readCache(key, username)"] -->|"Corrupted or username mismatch"| Clear["removeItem() -> Fetch Live"]
    Read -->|"Fresh (< 30m)"| Use["Use Cached Data"]
    Read -->|"Stale (> 30m)"| Fetch["Fetch Live API"]
    Fetch -->|"Success"| Write["writeCache(v2, username, timestamp)"]
    Fetch -->|"API Error"| Fallback["Show Stale Cache or ERR"]
```

## 7. Web3Forms Contact Submission

```mermaid
sequenceDiagram
    participant User as Visitor
    participant Form as Contact.jsx
    participant Svc as contactService.js
    participant W3F as api.web3forms.com
    User->>Form: Submit (Identity, Email, Message)
    Form->>Form: Trim & validate (role=alert, aria-invalid)
    Form->>Svc: submitContactTransmission(data)
    Svc->>W3F: POST JSON (VITE_WEB3FORMS_ACCESS_KEY, 12s timeout)
    W3F-->>Form: 200 OK -> Reset form & show role=status
```

## 8. Custom Cursor Implementation

```mermaid
flowchart LR
    Check["Desktop >= 1024px + fine pointer + no reduced-motion"] -->|"True"| Listen["mousemove / scroll -> rAF"]
    Listen --> Hit["document.elementFromPoint(posX, posY)"]
    Hit -->|"Text input/textarea"| Hide["opacity: 0 (native cursor: text)"]
    Hit -->|"Interactive (.cursor-hover, a, button)"| Expand["60px #FBFF48, mix-blend: normal"]
    Hit -->|"Non-interactive"| Normal["24px #FFFFFF, mix-blend: difference"]
```

## 9. Scroll Progress Calculation

```mermaid
flowchart LR
    Events["scroll + resize + ResizeObserver(documentElement)"] --> rAF["requestAnimationFrame"]
    rAF --> Math["ratio = scrollHeight - clientHeight <= 0 ? 0 : scrollY / max"]
    Math --> DOM["#progressBar.style.transform = scaleX(ratio)"]
```

## 10. IntersectionObserver Reveal Animation

```mermaid
flowchart LR
    Mount["useScrollReveal()"] -->|"reduced-motion or no IO"| Show["isVisible = true immediately"]
    Mount -->|"IO supported"| Observe["observe(node, threshold: 0.1)"]
    Observe -->|"isIntersecting"| Active["setIsVisible(true) + observer.disconnect()"]
```

## 11. Responsive Layout Architecture

```mermaid
flowchart TD
    Mobile["320px–767px: 1-col stacks, hamburger drawer, touch toggles"] --> Tablet["768px–1023px: 2-col About/Projects, desktop nav, native cursor"]
    Tablet --> Desktop["1024px–3440px: 2-col CodingStats, staggered Projects, CustomCursor"]
```

## 12. Image Loading & WebP Fallback

```mermaid
flowchart LR
    Pic["<picture>"] --> WebP["<source srcSet=*.webp type=image/webp>"]
    Pic --> Fallback["<img src=*.png|jpg loading=lazy decoding=async onError>"]
```

## 13. Production Build Pipeline

```mermaid
flowchart LR
    Src["src/ + index.html + public/"] -->|"vite build (esbuild + Rollup + Tailwind v4)"| Dist["dist/ (48 files, 7.97 MB)"]
    Dist --> Zip["release/Vishesh-Portfolio-v1.0.0.zip (7.07 MB)"]
```

## 14. Proposed Deployment Architecture

```mermaid
flowchart LR
    GitHub["GitHub Repository"] -->|"CI/CD (npm ci && npm run build)"| Host["Vercel / Cloudflare / Netlify / Coolify"]
    Host -->|"CDN + Let's Encrypt HTTPS"| Domain["https://visheshtripathi.in/"]
```

---

## 15. Architectural Decision Log (Summary)

- **`ADL-001`–`ADL-023`:** Centralized data (`portfolio.js`), CSS-first Tailwind v4 tokens (`tokens.css`), `useRef` + `rAF` zero-re-render cursor & scroll progress, `IntersectionObserver` navbar & reveals, paginated non-fork GitHub stats with 30-min `localStorage` caching, `<picture>` WebP delivery (`94.7%` savings), self-hosted WOFF2 fonts, 46-icon subsetted `icons.css`, and `react-vendor` chunk splitting.
