# Architecture — Cyber Nexus Website

This document describes the implemented architecture of the Cyber Nexus website based on the Next.js App Router codebase in `src/`.

---

## High-Level System Flow

```mermaid
flowchart TD
  AppRouter["Next.js App Router (src/app)"] --> RootLayout["RootLayout + Providers (Theme + Custom Cursor)"]
  RootLayout --> SiteGroup["(site) Route Group (Header + Footer)"]
  RootLayout --> Standalone["Standalone Policy Routes (/privacy, /accessibility)"]

  SiteGroup --> PublicPages["Public Pages (Home, About, Domains, Events, Register, Projects, Team, Achievements, Join, Contact)"]
  SiteGroup --> LearnApp["Learning Academy (/learn, /learn/[slug], /learn/[slug]/[lessonSlug])"]

  PublicPages --> ContentLayer["Typed Content Modules (src/content/)"]
  LearnApp --> LearningModules["Authored Learning Modules (src/content/learning-modules/)"]
  LearnApp --> LocalStorage["Browser localStorage (Progress, Bookmarks, Notes)"]

  ContentLayer --> ContentLoaders["Content Loaders (src/lib/content.ts)"]
  LearningModules --> ContentLoaders
  ContentLayer --> ZodSchemas["Zod Schemas (src/lib/schemas/content.ts)"]
  LearningModules --> Validator["Content Validator (src/lib/validate-content.ts)"]
  ZodSchemas --> Validator
```

---

## 1. Next.js App Router & Route Groups

All routes live under `src/app/`:

- **Root Layout (`src/app/layout.tsx`):** Loads `JetBrains_Mono` via `next/font/google`, imports `src/styles/globals.css`, wraps children in `Providers` (`src/components/providers.tsx`), and configures `metadataBase`, `icons`, `manifest`, `openGraph`, `twitter`, and search verification metadata.
- **`(site)` Route Group (`src/app/(site)/`):** Shares the main site navigation shell (`Header` and `Footer` in `src/components/layout/`). Houses `/`, `/about`, `/domains`, `/learn`, `/learn/[slug]`, `/learn/[slug]/[lessonSlug]`, `/events`, `/events/[slug]`, `/register`, `/projects`, `/projects/[slug]`, `/team`, `/team/[slug]`, `/achievements`, `/join`, and `/contact`.
- **Standalone Policy Routes:** `/privacy` (`src/app/privacy/page.tsx`) and `/accessibility` (`src/app/accessibility/page.tsx`) render with `Header`, `PageHeader`, and `Footer`.
- **Metadata & PWA Routes:** `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/manifest.ts`.

---

## 2. Server and Client Component Boundaries

- **Server Components (default):** All route `page.tsx` files, metadata exports, `generateStaticParams()` builders, and static sections render on the server / at build time.
- **Client Components (`"use client"`):** Strictly scoped to browser-interactive UI:
  - `src/components/providers.tsx` (`ThemeProvider` from `next-themes` + custom cursor/motion context)
  - `src/components/hero/` (Three.js / React Three Fiber 3D Digital Ecosystem Globe)
  - `src/components/learn/LearnCatalog.tsx` and `src/components/learn/LearningPathExperience.tsx` (`localStorage` progress, quizzes, bookmarks, notes, search/filters, mobile curriculum drawer)
  - `src/components/team/TeamHorizontalCarousel.tsx` and `src/components/team/TeamCarousel3D.tsx` (carousel navigation and division filters)
  - `src/components/join/MembershipInterestForm.tsx` (preview-only membership interest UI)
  - `src/components/layout/Header.tsx` and `src/components/layout/ThemeToggle.tsx`

---

## 3. Content Architecture & Validation

All site data is stored as typed TypeScript modules rather than an external CMS or runtime database:

- **Site & Club Modules (`src/content/`):** `site.ts`, `domains.ts`, `team.ts`, `events.ts`, `projects.ts`, `achievements.ts`, `registrations.ts`, `stages.ts`, and `learning-paths.ts`.
- **Learning Academy Modules (`src/content/learning-modules/`):** `types.ts`, `index.ts`, and one module file per authored learning path.
- **Schemas (`src/lib/schemas/content.ts`):** Zod schemas for domains, events, projects, team members, achievements, and learning paths.
- **Loaders (`src/lib/content.ts`):** Typed query helpers consumed by App Router pages and `generateStaticParams()`.
- **Validator (`src/lib/validate-content.ts`):** Executed by `npm run content:validate` (and automatically before `next build` via `npm run build`). Verifies all Zod schemas, unique slugs across all modules/lessons, and exact 1:1 ordering between `modules[].lessonSlugs` and `lessons[].slug`.

---

## 4. Hero & Digital Ecosystem Globe

Located in `src/components/hero/`:

- `CyberGlobe.tsx` mounts the React Three Fiber `<Canvas>` with pointer interaction, click-to-cycle domain modes (`all` -> `cybersecurity` -> `iot` -> `blockchain` -> `all`), and a `prefers-reduced-motion` static fallback.
- `Earth.tsx` & `GlobeAtmosphere.tsx` render the textured 3D Earth (`public/textures/`) and atmospheric glow.
- `src/components/hero/layers/` renders the three domain overlays:
  - **Cybersecurity:** Protective shield / defensive perimeter layer
  - **Internet of Things (IoT):** Connected sensor/device network layer
  - **Blockchain:** Distributed-ledger node/block visualization
- `OrbitalSatellites.tsx`, `GlobeHUD.tsx`, and `globeData.ts` provide supporting markers, HUD labels, and illustrative coordinates (anchored near Woxsen University).

---

## 5. Team Directory & Individual Profiles

- **Data source:** `src/content/team.ts` defines all published members, designations, divisions, biographies, technical interests, and optional verified fields (photograph, academic details, projects, skills, responsibilities, external links).
- **Homepage Carousel:** `TeamHorizontalCarousel.tsx` allows filtering by division and links to `/team/[slug]` via `View Profile` as well as an inline info toggle.
- **Directory (`/team`) & Profiles (`/team/[slug]`):** `src/components/team/` renders `TeamMemberCard`, `TeamAvatar` (real photo when supplied or initials fallback without impersonating a photo), `TeamProfileHero`, `TeamProfileAbout`, `TeamProfileResponsibilities`, `TeamProfileSkills`, `TeamProfileProjects`, `TeamProfileCredentials`, and `TeamSocialLinks`. Optional sections are omitted when not supplied.

---

## 6. Learning Academy Architecture

See [docs/LEARNING_ACADEMY.md](./LEARNING_ACADEMY.md) for the complete specification of `LearnCatalog.tsx`, `LearningPathExperience.tsx`, `localStorage` keys, quiz gating, and lesson authoring.

---

## 7. Theme System & Styling

- **Tailwind CSS v4:** Configured CSS-first via `@theme` and CSS custom properties in `src/styles/globals.css` (no `tailwind.config.*`).
- **Dark & Light Themes:** Managed by `next-themes` (`ThemeProvider` in `src/components/providers.tsx` and `ThemeToggle.tsx` in the header dock).
- **Typography:** Editorial headings (`Georgia`), body (`Times New Roman`), technical UI/navigation (`JetBrains Mono`), and code blocks (`Courier New`).

---

## 8. Security Headers & Metadata

Configured in [next.config.ts](../next.config.ts):

- `Content-Security-Policy` (`default-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, etc.)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`

---

## 9. Playwright & Accessibility Testing

Configured in [playwright.config.ts](../playwright.config.ts) targeting `http://127.0.0.1:3001` (`npm run start -- -p 3001`):

- `tests/site.spec.ts`: Core routes, console-error checks, theme toggle, 4-stage narrative, navigation dock, responsive overflow, reduced motion, typography, and `axe-core` WCAG 2.1 AA audits.
- `tests/e2e/learning/`: Onboarding, search/filters, navigation, quiz/completion, progress persistence, bookmarks, notes, responsive drawer, storage resilience, account-free privacy checks, and full 45-path / lesson route coverage.
- `tests/e2e/team-profiles.spec.ts`: Team directory, all 18 `/team/[slug]` routes, 404 handling, and `axe-core` checks.
- `tests/e2e/ecosystem-globe.spec.ts`: Globe click-to-cycle modes, responsive viewports, and reduced-motion fallback.
