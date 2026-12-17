# Deployment Guide — Vercel

The Cyber Nexus website is deployed on **Vercel** from the GitHub repository (`RishvinReddy/cyber-nexus-website`) to https://cybernexuswoxsen.vercel.app.

---

## 1. Local Development vs. Deployed Production

| Aspect | Local Development | Deployed Production (Vercel) |
| --- | --- | --- |
| Command | `npm run dev` (`next dev --turbopack`) | `npm run build` (`npm run content:validate && next build`) |
| Origin | `http://localhost:3000` (or `:3001` for Playwright) | `https://cybernexuswoxsen.vercel.app` |
| CSP `script-src` | Includes `'unsafe-eval'` in development (`next.config.ts`) | Strict (`'self' 'unsafe-inline'`, no `'unsafe-eval'`) |
| `metadataBase` | Falls back to `http://localhost:3000` unless `NEXT_PUBLIC_SITE_URL` is set | Uses `NEXT_PUBLIC_SITE_URL` or Vercel URL env vars (`src/app/layout.tsx`) |

---

## 2. Vercel Project Configuration

- **GitHub Integration:** Connect `RishvinReddy/cyber-nexus-website` to Vercel.
- **Production Branch:** `main`
- **Framework Preset:** Next.js (auto-detected)
- **Install Command:** `npm ci` (or Vercel default `npm install`)
- **Build Command:** `npm run build` (runs `npm run content:validate && next build`)
- **Output Directory:** Default Next.js (`.next`)

---

## 3. Environment Variables

No custom environment variables are required to build or run the current static/SSG site.

- Optional: `NEXT_PUBLIC_SITE_URL` can be set to `https://cybernexuswoxsen.vercel.app` if you want an explicit canonical origin override; otherwise `src/app/layout.tsx` checks `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL`.
- Never commit `.env*` secrets to Git.

---

## 4. Preview & Production Deployments

- **Preview Deployments:** Pull requests to `main` generate isolated Vercel preview URLs for visual, responsive, and link verification before merging.
- **Production Deployments:** Merging to `main` triggers a production build and updates `https://cybernexuswoxsen.vercel.app`.

---

## 5. Post-Deployment Smoke Checks

After a production deployment, verify:

1. **Homepage (`/`):** Hero, Digital Ecosystem Globe (interactive mode cycling), mission section, and team carousel render without console errors.
2. **Learning Academy (`/learn`):** Catalogue loads, search/filters work, and a sample lesson (`/learn/your-first-ctf/what-is-a-ctf`) loads and persists local progress.
3. **Team & Policy Routes:** `/team`, `/team/rishvin-reddy`, `/privacy`, `/accessibility`, and `/register` return HTTP 200.
4. **Metadata & Assets:** `/favicon.ico`, `/manifest.webmanifest`, `/sitemap.xml`, `/robots.txt`, and `/images/og-preview.png` resolve cleanly.

---

## 6. Rollback & Troubleshooting

- **Build failures:** Run `npm run content:validate && npm run typecheck && npm run lint && npm run build` locally to reproduce schema, TypeScript, or ESLint errors before pushing.
- **Production rollback:** Use the Vercel Deployments dashboard to promote the previous healthy deployment while investigating on a branch.
