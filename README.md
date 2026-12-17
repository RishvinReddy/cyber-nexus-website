# Cyber Nexus — Official Website

A student-led technical community at **Woxsen University** exploring cybersecurity, blockchain, Internet of Things (IoT), and software engineering through hands-on learning, research, and collaboration.

The Cyber Nexus website is a public digital platform for discovering the community, exploring technical domains, accessing structured learning resources, meeting its team, and finding verified participation opportunities.

> **Affiliation Note:** Cyber Nexus is a student technical community at Woxsen University. This repository and website represent the Cyber Nexus community and are not the main institutional website of Woxsen University.

- **Official Website:** https://cybernexuswoxsen.vercel.app
- **Repository:** https://github.com/RishvinReddy/cyber-nexus-website
- **Contact Email:** `cybernexus@woxsen.edu.in`
- **Instagram:** [@woxsen_cybernexus](https://www.instagram.com/woxsen_cybernexus/)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Application Routes](#application-routes)
- [Prerequisites and Installation](#prerequisites-and-installation)
- [Development Commands](#development-commands)
- [Deployment](#deployment)
- [Privacy, Security, and Learning Data](#privacy-security-and-learning-data)
- [Contribution, Support, and Licence](#contribution-support-and-licence)

---

## Project Overview

The platform serves students, club members, faculty stakeholders, and visitors by providing:

- **Public Community Information:** Club mission, operating principles, and governance notices.
- **Technical Domains:** Core focus areas across Cybersecurity, Blockchain, Internet of Things (IoT), and Research & Engineering.
- **Learning Academy:** A public, account-free curriculum library with interactive lessons, practical labs, knowledge checks, and browser-local progress tracking.
- **Team Directory & Individual Profiles:** Data-driven leadership and member directory with dedicated profile pages for published members.
- **Projects & Achievements:** Curated club initiatives and verified milestones.
- **Events & Registration Hub:** Confirmed club activities and an honest registration hub that reflects active or unscheduled intake status.
- **Membership & Contact Information:** Transparent membership expectations, intake status, and official communication channels.

---

## Features

### Institutional Website
- Editorial homepage with mission statement, technical domains overview, interactive narrative stages, and team carousel.
- Dedicated pages for mission/principles (`/about`), technical domains (`/domains`), events (`/events`), registration status (`/register`), projects (`/projects`), achievements (`/achievements`), membership (`/join`), and contact (`/contact`).
- Dual dark and light theme support via `next-themes` with WCAG 2.1 AA contrast compliance and `prefers-reduced-motion` support.

### Interactive Digital Ecosystem Globe
- Built with Three.js and React Three Fiber on the homepage hero.
- Interactive click-to-cycle and keyboard-accessible modes highlighting three domains:
  - **Cybersecurity:** Digital defence visualization.
  - **Internet of Things (IoT):** Connected-device network visualization.
  - **Blockchain:** Distributed-ledger visualization.
- Includes a static fallback when `prefers-reduced-motion` is active.
- *Disclaimer:* The Digital Ecosystem Globe is an illustrative 3D educational visualization representing Cyber Nexus domains—it is not an operational threat-monitoring platform or live network telemetry service.

### Learning Academy
- **Account-free and public:** No registration, login, or backend user account is required.
- Structured into **learning paths**, **modules**, and **individual lessons** with objectives, conceptual sections, practical lab steps, and knowledge-check quizzes.
- **Dashboard & Discovery:** Search across paths and lessons, filter by domain/difficulty/status, and resume via **Continue Learning**.
- **Browser-Local Persistence:** Lesson completion, bookmarks, and personal notes are stored locally in the visitor's browser `localStorage`. Progress does **not** synchronize across devices or browsers, and there are no cloud backups. Clearing browser site data removes saved activity. See [docs/LEARNING_ACADEMY.md](./docs/LEARNING_ACADEMY.md) for storage keys and authoring details.

### Team Directory & Individual Profiles
- `/team` organizes published members by division (`TeamCarousel3D` / division filters and cards).
- `/team/[slug]` renders individual member profiles dynamically from typed content records (`src/content/team.ts`).
- Only approved public details are published; optional fields (photos, academic details, projects, external links) are omitted gracefully when not supplied.

---

## Technology Stack

Verified from [package.json](./package.json):

| Category | Technology | Package / Version |
| --- | --- | --- |
| Framework | Next.js (App Router) | `next` `^16.5.2` |
| UI Library | React & React DOM | `react`, `react-dom` `^19.3.1` |
| Language | TypeScript (strict mode) | `typescript` `^6.0.3` |
| Styling | Tailwind CSS v4 (`@theme` CSS-first) | `tailwindcss` `^4.3.5`, `@tailwindcss/postcss` `^4.3.5` |
| 3D Graphics | Three.js & React Three Fiber / Drei | `three` `^0.187.0`, `@react-three/fiber` `^9.8.2`, `@react-three/drei` `^10.7.9` |
| Motion & Icons | Framer Motion & Lucide React | `framer-motion` `^15.0.3`, `lucide-react` `^1.93.0` |
| Validation | Zod | `zod` `^4.6.7` |
| Theming | Next Themes | `next-themes` `^0.4.6` |
| Testing & A11y | Playwright & axe-core | `@playwright/test` `^1.66.0`, `@axe-core/playwright` `^4.14.1` |
| Tooling | ESLint & tsx | `eslint` `^9.39.5`, `tsx` `^4.23.16` |

---

## Repository Structure

```text
.
├── .github/                  # GitHub issue and pull request templates
├── docs/                     # Architecture, Learning Academy, content, privacy, and deployment docs
├── public/                   # Static favicons, app icons, OG preview, team images, and Earth textures
├── src/
│   ├── app/                  # Next.js App Router pages, layouts, manifest, robots, and sitemap
│   │   ├── (site)/           # Main site routes (home, about, domains, learn, events, team, join, etc.)
│   │   ├── accessibility/    # Accessibility statement route
│   │   └── privacy/          # Canonical public Privacy Policy route
│   ├── components/           # Reusable UI, hero globe, layout, learn, team, join, and section components
│   ├── content/              # Typed TypeScript content modules (paths, lessons, team, events, site config)
│   ├── lib/                  # Content loaders, Zod schemas, and content validator
│   └── styles/               # Tailwind CSS v4 @theme tokens and global styles (globals.css)
├── tests/                    # Playwright end-to-end and axe-core accessibility test suites
├── AGENTS.md                 # AI coding agent roles and repository rules
├── CODE_OF_CONDUCT.md        # Community behaviour and enforcement standards
├── CONTRIBUTING.md           # Contribution workflow and engineering standards
├── SECURITY.md               # Vulnerability reporting and responsible disclosure policy
├── SUPPORT.md                # Support channels and issue reporting guide
├── next.config.ts            # Next.js configuration and HTTP security headers
├── playwright.config.ts      # Playwright configuration (port 3001 against production server)
└── package.json              # Scripts and dependencies
```

---

## Application Routes

Discovered directly from `src/app/`:

| Route | Purpose |
| --- | --- |
| `/` | Homepage with hero, Digital Ecosystem Globe, mission overview, and team carousel |
| `/about` | Club mission, institutional identity, operating principles, and learning philosophy |
| `/domains` | Technical domains (Cybersecurity, Blockchain, IoT, Research & Engineering) |
| `/learn` | Learning Academy dashboard, search, filters, and path catalogue |
| `/learn/[slug]` | Dynamic learning-path overview, prerequisites, outcomes, and module curriculum |
| `/learn/[slug]/[lessonSlug]` | Individual lesson view with lab steps, knowledge check, notes, and bookmarks |
| `/events` | Events and activities index |
| `/events/[slug]` | Dynamic event detail page |
| `/register` | Registration hub showing current availability across activity categories |
| `/projects` | Club projects showcase |
| `/projects/[slug]` | Dynamic project detail page |
| `/team` | Team directory grouped by division |
| `/team/[slug]` | Individual member profile page |
| `/achievements` | Verified club achievements |
| `/join` | Membership overview, intake status, selection stages, and interest preview |
| `/contact` | Official contact channels |
| `/privacy` | Public Privacy Policy and browser-local learning data disclosure |
| `/accessibility` | Accessibility statement and commitments |

Additional generated routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`.

---

## Prerequisites and Installation

- **Node.js:** Node.js 20.9+ (compatible with Next.js 16)
- **npm:** Bundled with Node.js
- **Git:** For cloning and branch management

### Local Setup

```bash
git clone https://github.com/RishvinReddy/cyber-nexus-website.git
cd cyber-nexus-website
npm ci
```

### Environment Variables

No environment variables are required for local development or building.

- In [src/app/layout.tsx](./src/app/layout.tsx), `NEXT_PUBLIC_SITE_URL` (optional) or Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` are used if present to construct `metadataBase` for OpenGraph and Twitter URLs, falling back to `http://localhost:3000` locally.

---

## Development Commands

All scripts defined in [package.json](./package.json):

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack (`next dev --turbopack`) |
| `npm run content:validate` | Runs Zod schema and curriculum integrity checks via `npx tsx src/lib/validate-content.ts` |
| `npm run typecheck` | Runs strict TypeScript typechecking (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint across the repository (`eslint .`) |
| `npm run build` | Runs `npm run content:validate` followed by `next build` for production |
| `npm run start` | Serves the production build (`next start`) |
| `npm run test:e2e` | Runs the Playwright test suite (`playwright test`) |

### Playwright E2E Notes

As configured in [playwright.config.ts](./playwright.config.ts), `npm run test:e2e` launches `npm run start -- -p 3001` against an existing production build on `http://127.0.0.1:3001`. Before running E2E tests for the first time:

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Install the Playwright Chromium browser if not already installed:
   ```bash
   npx playwright install chromium
   ```
3. Run the suite:
   ```bash
   npm run test:e2e
   ```

---

## Deployment

The live website is deployed on **Vercel** at https://cybernexuswoxsen.vercel.app from the GitHub repository.

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for the full deployment workflow, build settings, preview vs. production checks, and post-deployment verification.

---

## Privacy, Security, and Learning Data

- **Account-Free Learning Data:** Learning Academy progress, bookmarks, and notes stay strictly in your browser's `localStorage` under `cyber-nexus:learning-*` keys. No Cyber Nexus account or remote progress database is used.
- **Public Policy:** [/privacy](https://cybernexuswoxsen.vercel.app/privacy) (source: [src/app/privacy/page.tsx](./src/app/privacy/page.tsx)) and [/accessibility](https://cybernexuswoxsen.vercel.app/accessibility).
- **Engineering Privacy Boundaries:** [docs/PRIVACY_AND_DATA_HANDLING.md](./docs/PRIVACY_AND_DATA_HANDLING.md)
- **Vulnerability Disclosure:** [SECURITY.md](./SECURITY.md)

*Note:* While the Learning Academy operates locally in the browser, standard hosting infrastructure, external links, or future approved intake channels may process technical request metadata as disclosed in `/privacy`.

---

## Contribution, Support, and Licence

- **Contributing:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Code of Conduct:** [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- **Security Policy:** [SECURITY.md](./SECURITY.md)
- **Support:** [SUPPORT.md](./SUPPORT.md)
- **Additional Docs:** [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), [docs/LEARNING_ACADEMY.md](./docs/LEARNING_ACADEMY.md), [docs/CONTENT_GUIDELINES.md](./docs/CONTENT_GUIDELINES.md)

### Licence Status

No licence has currently been specified for this repository. Public availability does not grant permission to copy, modify, distribute, or otherwise reuse its code or assets.

> **Internal TODO (Repository Owner):** Before selecting and adding a formal licence file, assess and obtain explicit approval covering:
> - Ownership of the website source code
> - Contributions from individual student authors
> - Woxsen University intellectual property requirements
> - Third-party images and Earth textures (`public/textures/`)
> - Fonts and icons
> - Cyber Nexus logos and institutional branding
> - External datasets and educational content references
