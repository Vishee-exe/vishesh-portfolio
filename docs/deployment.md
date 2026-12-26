# Deployment Guide (`deployment.md`)

**Official Production Domain:** `https://visheshtripathi.in`  
**Stack:** React 19 + Vite 6 + Tailwind CSS v4 (Static SPA)  
**Required Runtime:** Node.js `>= 20.x` (verified on `v24.12.0`) & npm `>= 10.x` (verified on `11.6.2`)

---

## 1. Required Environment Variables

Configure these variables on your hosting platform **before** running `npm run build` (Vite embeds `VITE_*` variables at build time):

| Variable | Value / Purpose | Public? |
| :--- | :--- | :---: |
| `VITE_SITE_URL` | `https://visheshtripathi.in` | Yes |
| `VITE_GITHUB_USERNAME` | `Vishee-exe` | Yes |
| `VITE_WEB3FORMS_ACCESS_KEY` | Your Web3Forms public access key (from `.env`, never commit!) | Yes (client form key) |
| `VITE_LEETCODE_USERNAME` | Optional (leave empty until LeetCode integration is enabled) | Yes |

---

## 2. Hosting Options & Configuration

All four platforms use the exact same build settings:
- **Framework Preset:** `Vite`
- **Root Directory:** `Portfolio` (if repo root contains both `Reference/` and `Portfolio/`, otherwise `.`)
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

### Option A: Vercel (Recommended)
1. Import the GitHub repository in Vercel and set Root Directory to `.` (or `Portfolio`).
2. Select **Vite** framework preset (`npm ci` / `npm run build` / `dist`).
3. Add `VITE_SITE_URL`, `VITE_GITHUB_USERNAME`, and `VITE_WEB3FORMS_ACCESS_KEY` in **Project Settings → Environment Variables**.
4. Deploy, then add custom domain `visheshtripathi.in` + `www.visheshtripathi.in` (redirect `www` → apex `https://visheshtripathi.in`). Vercel provisions Let's Encrypt HTTPS automatically.

### Option B: Cloudflare Pages
1. Connect GitHub repo → **Framework preset: Vite**, Build command `npm run build`, Build output `dist`.
2. Add environment variables in **Settings → Environment variables**.
3. Attach `visheshtripathi.in` via Cloudflare DNS (`CNAME` flattening / `Full (strict)` SSL/TLS).

### Option C: Netlify
1. New site from Git → Build command `npm run build`, Publish directory `dist`.
2. Add environment variables in **Site configuration → Environment variables**.
3. Configure custom domain `visheshtripathi.in` with automatic Let's Encrypt SSL and `https://` redirect.

### Option D: Coolify / Self-Hosted Static Server
1. Deploy as a **Static Site** (or Nginx container serving `dist/`).
2. Set build command `npm ci && npm run build` and publish directory `dist`.
3. Attach `https://visheshtripathi.in` with Traefik/Caddy automatic Let's Encrypt TLS.

---

## 3. Recommended Cache Headers

- `/assets/*` (content-hashed JS/CSS): `Cache-Control: public, max-age=31536000, immutable`
- `/fonts/*`, `/images/*`, `/projects/*`: `Cache-Control: public, max-age=2592000`
- `/index.html`, `/robots.txt`, `/sitemap.xml`: `Cache-Control: public, max-age=0, must-revalidate`

---

## 4. Rollback Procedure & Common Errors

- **Rollback:** In Vercel/Netlify/Cloudflare Pages, open **Deployments**, select the previous known-good deployment, and click **Promote to Production / Rollback** (zero rebuild needed). With `release/Vishesh-Portfolio-v1.0.0.zip`, re-upload the archive to restore `v1.0.0` immediately.
- **Common Errors:**
  - *Contact form says missing key:* `VITE_WEB3FORMS_ACCESS_KEY` was added after build — trigger a fresh redeploy.
  - *404 on assets:* Ensure `index.html` is at the root of `dist/` and Root Directory is set accurately.
