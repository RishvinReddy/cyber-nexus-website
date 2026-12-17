# Cyber Nexus — Development Handoff & Architecture Specification for OpenCode

> **Historical Document Notice (Superseded):** This document is preserved as a **historical pre-implementation planning and handoff specification** written before the application codebase was created. The repository is no longer empty, and current implementation details live in [README.md](./README.md), [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), [docs/LEARNING_ACADEMY.md](./docs/LEARNING_ACADEMY.md), [docs/CONTENT_GUIDELINES.md](./docs/CONTENT_GUIDELINES.md), and [CONTRIBUTING.md](./CONTRIBUTING.md).

**Document Status:** Historical Pre-Implementation Handoff (Superseded)  
**Target Repository:** `d:\club\Club_website`  
**Prepared By:** Lead Software Architect & Frontend Engineering Lead (Antigravity)  
**Date:** 16 December 2026  
**Deployment Target:** Vercel  

> **Important Scope Notice:** This document is a planning, architecture, and handoff specification. No application code has been written yet. The repository at `d:\club\Club_website` is currently empty.

---

## 1. Executive Summary

Cyber Nexus (Woxsen University · Student Technical Community) requires a credible, maintainable, multi-page public web platform that communicates its institutional identity, showcases technical labs, projects, events, and achievements, introduces its leadership and members, and provides a controlled pathway for students to join.

This handoff synthesizes:
- The **Cyber Nexus Website Planning Blueprint (v1.0)**
- The **Cyber Nexus Final Design System & Homepage Specification (v1.1)**
- Visual and narrative interaction patterns adapted from **Akrela** (`https://akrela.com/`)
- A verified inspection of the target workspace (`d:\club\Club_website`) and local development environment

The recommended architecture uses **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui** (selectively), **Lucide React**, **Framer Motion** (purposefully and with reduced-motion support), and **Zod** for schema and form validation, backed by typed Git-managed content (MDX/TS/JSON) for the MVP and deployed to **Vercel**.

---

## 2. Project Purpose and Vision

### Purpose
Serve as the official public digital information hub for Cyber Nexus at Woxsen University—not merely a promotional landing page, but a structured platform for:
- **Students:** Discovering what Cyber Nexus does, attending events/workshops, and applying for membership.
- **Current Members:** Finding upcoming activities, projects, and club updates.
- **Faculty & University Stakeholders:** Reviewing club governance, leadership accountability, and verified outcomes.
- **External Speakers, Partners & Recruiters:** Evaluating technical domains, built projects, achievements, and official contact channels.

### Product Principles
1. **Clarity over decoration:** Prioritize readable content, clear hierarchy, and direct CTAs.
2. **Trust by design:** Publish only verified claims, confirmed dates, consented member profiles, and approved links. Never fabricate statistics, members, events, or achievements.
3. **Security by default:** Keep public repository content strictly separate from private applicant/member records; validate all inputs server-side.
4. **Maintainability:** Use reusable, typed components and a documented content model.
5. **Accessibility & Performance:** Enforce semantic HTML, keyboard navigation, WCAG contrast compliance, `prefers-reduced-motion` support, and optimized assets.

---

## 3. Reference Analysis

### 3.1 Website Blueprint (`cyber_nexus_website_blueprint.html`)
- **Information Architecture:** Multi-page MVP (`/`, `/about`, `/team`, `/events`, `/events/[slug]`, `/projects`, `/projects/[slug]`, `/achievements`, `/join`, `/contact`, `/privacy`, `/accessibility`) plus Phase 2 routes (`/resources`, `/research`).
- **Governance & Data Boundary:** Public repo contains public club information only. No applicant PII, student IDs, private phone numbers, or internal review notes may be committed. Membership intake must not auto-accept applicants.
- **Proposed Roster Governance:** Transcribes tentative leadership roles (Vice President, Secretary, Co Secretary, Treasurer, Co Treasurer, Operational Lead, Technical Lead, Marketing Lead & Digital Media, Outreach Lead, Training and Research) and explicitly flags that names, titles, consent, and an official content approver must be confirmed before public launch.

### 3.2 Final Design System (`cyber_nexus_final_design_system.html`)
- **Aesthetic Direction:** *Dark Institutional Editorial + Electric Lime + Hybrid Layout + Balanced Futuristic Visual Intensity* (superseding earlier Cyber Cyan proposals).
- **Palette:** Deep Space (`#0B0614`), Dark Violet (`#171323`), Elevated Surface (`#211B30`), Electric Lime (`#B7F000`), Neon Highlight (`#D4FF45`), Cloud White (`#F4F2F7`), Muted Silver (`#A9A2B4`), Border Violet (`#393044`).
- **Typography:** `Space Grotesk` (headings), `Inter` (body/UI), `IBM Plex Mono` (technical metadata/labels).
- **Motion Restraint:** Subtle one-time hero entrance, restrained hover elevation/border transitions, static-by-default background geometry, strict `prefers-reduced-motion` support.

### 3.3 Visual & Interaction Reference (`https://akrela.com/`)
Inspection of Akrela's pre-rendered Nuxt application reveals key structural and storytelling patterns to adapt (not blindly copy):
- **Focused Hero (`section.hero`):** Crisp editorial headline (*"Learn to hack, one flag at a time"*), concise value proposition, immediate action path, and restrained dark technical aesthetic without neon clutter.
- **Interactive Four-Stage Narrative (`section#how.route` — "How it works"):** Breaks the user journey into four sequential, digestible stages (*Learn the idea → Try it in a shell → Capture the flag → Play with others*). Cyber Nexus adapts this exact four-stage storytelling cadence into **Discover → Learn → Build → Compete** for the *What We Do* section.
- **Structured Domain Curriculum (`section.big`):** Groups technical tracks cleanly by domain with difficulty/scope indicators and concise descriptions—an effective model for Cyber Nexus's *Technical Domains* and *Labs & Projects* showcases.
- **High-Intent Closing CTA (`section.end`):** Clean conversion band leading directly into participation.

---

## 4. Existing Repository Assessment

Inspected directory: `d:\club\Club_website`

| Aspect | Observed State | Notes |
|---|---|---|
| **Repository Contents** | Empty directory (`0` files) | No source files, `package.json`, assets, or configs exist yet. |
| **Git Status** | Not initialized | `git status` fails (`not a git repository`). |
| **Framework & Version** | None | Greenfield; ready for Next.js App Router initialization. |
| **Dependencies** | None | No `node_modules` or lockfile present. |
| **Routing / Components / Styling / Theme / Animations** | None | All to be established from scratch per this specification. |
| **Assets & Branding** | None in repo | Final Cyber Nexus emblem and wordmark files must be supplied and approved. |
| **Build & Dev Scripts** | None | To be defined in `package.json` during Phase 0/1. |
| **Deployment Setup** | None | Target is Vercel; no `vercel.json` or project link exists yet. |

**Verified Local Host Toolchain:**
- **Node.js:** `v24.19.0`
- **npm:** `11.17.0`
- **Git:** `2.55.0.windows.3`
- **GitHub CLI (`gh`):** `2.101.0`
- **SonarQube CLI (`sonar`):** `1.13.1`

---

## 5. Design Philosophy

Cyber Nexus combines:
1. **Dark Institutional Editorial:** Authoritative university technical community tone—structured grids, crisp typography, deliberate whitespace, and factual copy.
2. **Akrela-Inspired Storytelling:** Progressive, interactive narrative pacing (especially the 4-stage *What We Do* experience) rather than static brochure walls of text.
3. **Purposeful Motion:** Animations clarify hierarchy, stage transitions, and spatial relationships (e.g., 3D rolling team-card carousel, animated emblem, stage progression).
4. **Strict Visual Restraint:**
   - **No blue** as a dominant accent colour.
   - **No excessive neon**, multi-stop rainbow gradients, generic gaming/esports aesthetics, or excessive glitch effects.
   - Reserve Electric Lime (`#B7F000`) for primary CTAs, active states, technical tags, and subtle geometric accents—never for long body paragraphs or large text-heavy backgrounds.
   - **Dual Theme Support:** Dark mode is the primary experience; light mode must also be fully supported with accessible contrast.

---

## 6. Complete Design Tokens

### 6.1 Colour Tokens

#### Dark Theme (Primary Experience — From Final Design System v1.1)
| Token Name | CSS Variable | Hex | Usage |
|---|---|---|---|
| Deep Space | `--bg-primary` | `#0B0614` | Main page background |
| Dark Violet | `--bg-secondary` | `#171323` | Section surfaces, cards |
| Elevated Surface | `--bg-elevated` | `#211B30` | Nested panels, dropdowns, modals |
| Electric Lime | `--accent-primary` | `#B7F000` | Primary CTAs, active indicators, badges |
| Neon Highlight | `--accent-highlight` | `#D4FF45` | Hover/selected accent states |
| Cloud White | `--text-primary` | `#F4F2F7` | Primary headings and body text |
| Muted Silver | `--text-secondary` | `#A9A2B4` | Secondary copy, captions, metadata |
| Border Violet | `--border-subtle` | `#393044` | Card borders, dividers, outlines |

#### Light Theme (Proposed Semantic Defaults — Requires Design Sign-Off)
> *Note: The Final Design System v1.1 specifies dark-mode hex values only. Light-mode tokens below are proposed to maintain brand continuity and WCAG AA contrast (≥ 4.5:1 for normal text).*

| Token Name | CSS Variable | Proposed Hex | Usage |
|---|---|---|---|
| Light Canvas | `--bg-primary` | `#F8F7FA` | Main page background |
| Soft Surface | `--bg-secondary` | `#FFFFFF` | Cards and section surfaces |
| Elevated Light | `--bg-elevated` | `#EFECE6` / `#EEECF4` | Nested panels, hover surfaces |
| Accent Fill (Dark Text) | `--accent-primary` | `#B7F000` | Primary button fill (paired with `#0B0614` text) |
| Accent Text / Indicator | `--accent-ink` | `#4A6600` | Accessible lime-olive for text/icons on light backgrounds |
| Primary Ink | `--text-primary` | `#120D1D` | Primary headings and body text |
| Secondary Ink | `--text-secondary` | `#524B61` | Secondary copy and metadata |
| Light Border | `--border-subtle` | `#DCD7E5` | Dividers and card outlines |

### 6.2 Typography Tokens
Loaded via `next/font/google` in `src/app/layout.tsx`:
- **Headings (`--font-heading`):** `Space Grotesk` (weights: `500`, `600`, `700`; tight tracking `-0.02em` to `-0.03em`)
- **Body & UI (`--font-sans`):** `Inter` (weights: `400`, `500`, `600`)
- **Technical Labels (`--font-mono`):** `IBM Plex Mono` (weights: `400`, `500`; uppercase metadata, tags, dates, status badges)

| Role | Desktop (`clamp()`) | Mobile (`clamp()`) | Line Height |
|---|---|---|---|
| Hero Heading (`h1`) | `64–76px` | `38–48px` | `1.05` |
| Section Heading (`h2`) | `36–44px` | `28–34px` | `1.15` |
| Card Heading (`h3`) | `20–24px` | `18–22px` | `1.25` |
| Body Copy | `16–18px` | `15–17px` | `1.6` |
| Navigation / UI | `14–15px` | `14–16px` | `1.4` |
| Mono Metadata | `12–13px` | `11–12px` | `1.4` |

### 6.3 Spacing, Layout & Radii
- **Container Max Width:** `1240px` (within `1200–1280px` spec), horizontal padding `16px` (mobile) to `32px` (desktop).
- **Spacing Scale:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px` (section vertical rhythm).
- **Grid:** 12-column desktop (`lg+`), 2-column tablet (`md`), 1-column mobile.
- **Border Radius:** `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-pill: 9999px`.

---

## 7. Landing Page Specification (10 Sections)

1. **Hero Section (`HeroSection`)**
   - Editorial headline (e.g., *"Engineering the Digital Frontier."*), concise institutional description (*"A student-led technical community at Woxsen University focused on cybersecurity, blockchain, IoT, and engineering innovation."*), and clear dual CTAs (*Explore Cyber Nexus* / *Join the Club*).
   - Subtle cinematic dark-editorial visuals (restrained grid/geometric depth, no heavy particle noise) + **animated Cyber Nexus emblem** (SVG/Framer Motion with static fallback for `prefers-reduced-motion`).
2. **About Cyber Nexus (`AboutSection`)**
   - Concise institutional introduction, mission & vision summary, club-at-a-glance verified metrics (only published once verified; otherwise qualitative scope), and link to `/about`.
3. **Technical Domains (`DomainsSection`)**
   - Structured domain cards: **Cybersecurity**, **Blockchain**, **Internet of Things (IoT)**, and **Research & Engineering** (pending final leadership scope confirmation).
   - Mono technical tags, concise scope descriptions, and link to `/domains` or filtered projects.
4. **What We Do (`WhatWeDoSection`)**
   - **Interactive 4-Stage Storytelling Experience** inspired by Akrela's `section#how.route`:
     1. **Discover** — Explore security concepts, emerging tech, and real-world problem spaces.
     2. **Learn** — Hands-on workshops, guided labs, and peer-led technical sessions.
     3. **Build** — Collaborative engineering labs, open-source tools, and research prototypes.
     4. **Compete** — CTFs, hackathons, and national/international technical competitions.
   - Interactive stage selector (click, keyboard arrow/tab support, and optional scroll-linked active state on desktop) paired with a synchronized detail/visual panel.
5. **Labs and Projects (`ProjectsSection`)**
   - Visually rich showcase cards displaying: title, problem statement, description, technology stack badges, contributors, current status (`Completed`, `Active Lab`, `Prototype`), and approved external repository/demo links. Links to `/projects` and `/projects/[slug]`.
6. **Events and Activities (`EventsSection`)**
   - Split or filterable view of **Upcoming** and **Past** events.
   - Displays title, summary, confirmed date/time with timezone (`IST`), venue or online mode, eligibility, and explicit registration status (`Open`, `Closed`, `Coming Soon`—never imply registration is open unless verified). Links to `/events` and `/events/[slug]`.
7. **Meet the Team (`TeamSection`)**
   - **Interactive 3D Rolling Team-Card Carousel** (`TeamCarousel3D`) with keyboard controls (Prev/Next, arrow keys), drag/swipe support, and accessible reduced-motion fallback (flat horizontal/grid card switcher).
   - **Clear separation** between **Core Leadership** and **Wider Team / Division Leads** (via tabs or grouped carousels).
   - Card fields: approved member photograph, name, designation, department, short description, technical interests (mono tags), and LinkedIn / GitHub icon links where available and consented.
   - **Strict Rule:** Only verified, consented members from the approved roster may be rendered.
8. **Achievements (`AchievementsSection`)**
   - Verified awards, CTF placements, competition milestones, and institutional recognitions with date, event/organization, participants, and evidence/verification links. Links to `/achievements`.
9. **Join Cyber Nexus (`JoinCTASection`)**
   - Clear value proposition (*"Be Part of What Comes Next."*), eligibility overview, 4-step selection process summary, application window status (only shown as open when confirmed), and primary CTA to `/join`.
10. **Footer (`Footer`)**
    - Approved Cyber Nexus emblem & wordmark, institutional motto, structured quick links, official club contact email, approved social links (LinkedIn, GitHub, Instagram—only after ownership confirmation), and links to `/privacy` and `/accessibility`.

---

## 8. Inner Page Specifications

All inner pages share a consistent layout shell: **Global Header → Breadcrumbs → Page Title & Intro → Structured Content → Contextual CTA → Global Footer**.

### MVP Routes
- `/about`: Full mission, vision, Woxsen University affiliation wording, activity formats, and operating principles.
- `/domains`: Deep-dive into each technical domain, focus areas, and related projects/events.
- `/events` & `/events/[slug]`: Filterable upcoming/past events list + individual event detail page (agenda, speakers, venue/mode, timezone, eligibility, registration CTA).
- `/projects` & `/projects/[slug]`: Filterable project grid by domain/status + technical case study pages (problem, architecture, technologies, contributors, approved links).
- `/team`: Full approved leadership and division directory (without 3D carousel constraints for scannability, or with division filters).
- `/achievements`: Chronological/categorized ledger of verified awards and milestones with evidence links.
- `/join`: Eligibility criteria, expected commitment, selection stages, privacy notice at point of collection, and controlled application form/link.
- `/contact`: Official club mailbox, enquiry guidance, and approved social channels.
- `/privacy` & `/accessibility`: Data collection/retention notice and WCAG accessibility statement.
- `not-found.tsx` & `error.tsx`: Branded 404 and safe error boundaries (no stack traces or internal details exposed).

### Phase 2 Routes (Post-MVP)
- `/resources`: Curated learning paths and workshop materials with source attribution and review dates.
- `/research`: Research themes, publications, preprints, and technical write-ups.

---

## 9. Component Architecture

```text
src/
├── app/
│   ├── (site)/
│   │   ├── page.tsx                  # Landing page (10 sections)
│   │   ├── about/page.tsx
│   │   ├── domains/page.tsx
│   │   ├── events/page.tsx
│   │   ├── events/[slug]/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── projects/[slug]/page.tsx
│   │   ├── team/page.tsx
│   │   ├── achievements/page.tsx
│   │   ├── join/page.tsx
│   │   └── contact/page.tsx
│   ├── api/                          # Protected form/health endpoints (if needed)
│   ├── privacy/page.tsx
│   ├── accessibility/page.tsx
│   ├── layout.tsx                    # Root layout, fonts, ThemeProvider, metadata
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/                       # Header, MobileNav, Footer, Breadcrumbs, ThemeToggle, SectionShell
│   ├── home/                         # HeroSection, AnimatedEmblem, WhatWeDoStory, TeamCarousel3D, etc.
│   ├── cards/                        # EventCard, ProjectCard, AchievementCard, TeamCard, DomainCard
│   ├── forms/                        # JoinApplicationForm, ContactForm (client + Zod)
│   └── ui/                           # shadcn/ui primitives (Button, Badge, Tabs, Dialog, Input, etc.)
├── content/                          # Typed local content (events, projects, team, achievements, domains)
├── lib/
│   ├── schemas/                      # Zod schemas for content validation & forms
│   ├── content.ts                    # Typed content loaders & filters
│   ├── rate-limit.ts                 # Abuse protection for API routes
│   └── utils.ts                      # cn() and formatting helpers
├── styles/
│   └── globals.css                   # Tailwind CSS v4 (@import "tailwindcss"; @theme) + dark & light tokens
└── types/                            # Shared TypeScript interfaces inferred from Zod schemas
```

---

## 10. Technical Architecture

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | Next.js (App Router, latest stable) + TypeScript (strict) | Server Components by default, static generation for content pages, native metadata/sitemap APIs. |
| **Styling** | Tailwind CSS v4 + CSS Custom Properties | CSS-first `@theme` configuration, token-driven dark/light theming, no legacy `tailwind.config.js`, zero runtime CSS overhead. |
| **UI Primitives** | `shadcn/ui` (selectively) + custom brand components | Accessible Radix primitives for dialogs, tabs, forms, and focus management. |
| **Icons** | `lucide-react` | Consistent, lightweight, tree-shakeable iconography. |
| **Animations** | `framer-motion` (selectively) | Smooth 3D carousel transitions, stage storytelling, and emblem entrance with `MotionConfig reducedMotion="user"`. |
| **Theme Management** | `next-themes` (`attribute="class"`, `defaultTheme="dark"`) | Flicker-free SSR-safe dark/light switching with dark as primary experience. |
| **Validation** | `zod` | Single source of truth for content schemas (events, projects, team) and form/API payload validation. |
| **Content Management (MVP)** | Typed TS/JSON/MDX files in `src/content/` | Git-reviewed publishing workflow; zero database overhead or exposure risk in MVP. |
| **Testing** | Playwright (E2E, responsive, a11y, theme/interactive flows) + TypeScript/ESLint | Real browser verification across desktop and mobile viewports. |
| **Hosting** | Vercel | Preview deployments per PR, edge caching, environment variable isolation. |

---

## 11. Animation and Interaction Specifications

- **Global Rule:** Wrap app in `<MotionConfig reducedMotion="user">` and respect `@media (prefers-reduced-motion: reduce)`.
- **Hero & Emblem:** One-time subtle entrance (`opacity` + small `translateY` ≤ `16px`, `duration: 0.5–0.6s`). Emblem may use subtle SVG stroke/layer reveal on load; no infinite pulsing or distracting glow loops.
- **What We Do (4-Stage Storytelling):** Smooth crossfade/slide transitions (`0.3s`) between **Discover**, **Learn**, **Build**, and **Compete** panels; supports click, keyboard navigation (`ArrowLeft`/`ArrowRight` or `Tab`), and URL/state sync.
- **3D Rolling Team-Card Carousel:** CSS 3D perspective (`perspective: 1200px`, `rotateY`, `translateZ`, `scale`, `opacity`) driven by active index via Framer Motion or CSS transitions. Must include Prev/Next buttons, dot/index indicators, and swipe support. Under `prefers-reduced-motion: reduce`, degrade gracefully to a clean 2D slide/fade.
- **Cards & Buttons:** Subtle border colour shift (`#393044` → `#B7F000`/40%) and slight lift (`-2px`) on hover/focus-visible.

---

## 12. Responsive Design Requirements

| Breakpoint | Target Behaviour |
|---|---|
| `320–374px` | Single column, compact header with accessible drawer menu, zero horizontal overflow, stacked CTAs. |
| `375–767px` | Single-column cards, touch-friendly targets (≥ `44×44px`), simplified hero visual, swipeable team carousel. |
| `768–1023px` | 2-column card grids, balanced hero spacing, tablet-adapted 4-stage storytelling layout. |
| `1024–1439px` | Full 12-column editorial layout, side-by-side storytelling stage & visual, multi-card 3D carousel depth. |
| `1440px+` | Constrained `1240px` container, generous margins, comfortable reading line length (`65–75ch`). |

---

## 13. Accessibility Requirements

- **WCAG 2.1 AA Compliance:** Minimum `4.5:1` contrast for normal text and `3:1` for large text/UI components across **both** dark and light themes.
- **Keyboard Navigation:** Full `Tab` / `Shift+Tab` order, skip-to-content link, `Escape` to close modals/drawers, arrow keys for 4-stage tabs and 3D team carousel.
- **Focus States:** High-visibility `focus-visible` ring (`#B7F000` in dark mode, high-contrast ink/accent in light mode) on all interactive elements.
- **Semantics & ARIA:** One `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, `aria-live="polite"` for dynamic carousel/form status announcements, meaningful `alt` text on all member/project/event images.

---

## 14. Security Requirements

- **Data Boundary:** Never store applicant submissions, student IDs, personal phone numbers, or secrets in Git.
- **Forms & API:** Any `/api/*` endpoint (e.g., `/api/contact` or `/api/join` if not using an approved external form) must enforce server-side Zod validation, honeypot/rate limiting, and generic error messages (never leak stack traces or internal state).
- **Security Headers:** Configure `Content-Security-Policy`, `X-Frame-Options: DENY` (or `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` in `next.config.ts`.
- **Secrets & Supply Chain:** Secrets strictly in Vercel environment variables (`.env.local` gitignored). Pin lockfile (`package-lock.json`), run `npm audit` and SonarQube checks before release.

---

## 15. SEO Requirements

- Unique `title` and `description` via Next.js `Metadata` API on every route.
- Dynamic `sitemap.xml` (`src/app/sitemap.ts`) and `robots.txt` (`src/app/robots.ts`).
- Open Graph (`og:title`, `og:description`, `og:image`) and Twitter card metadata.
- Canonical URLs once the official domain is confirmed.
- JSON-LD structured data (`Organization`, `Event`) only where data is verified.
- Semantic URLs (`/events/[slug]`, `/projects/[slug]`) with no keyword stuffing.

---

## 16. MCP Integration Status

Verified against the active Antigravity environment and `C:\Users\srima\.gemini\antigravity\mcp_config.json`:

| Integration | Status | Notes / Action |
|---|---|---|
| **Playwright MCP** | **Configured** | Active as `playwright` MCP server (`browser_navigate`, `browser_snapshot`, `browser_click`, etc.). |
| **Chrome DevTools MCP** | **Configured** | Active as `chrome-devtools-mcp` MCP server (requires Chrome remote debugging port active when used). |
| **Postman MCP** | **Configured** | Active as `postman-mcp-server` MCP server for API testing if backend endpoints are added. |
| **SonarQube** | **CLI & Plugin Skills Installed** | `sonar` CLI (`1.13.1`) and `sonarqube` plugin skills are installed; no dedicated `sonarqube` MCP server is configured. |
| **GitHub MCP** | **Not Configured** | Not present in `mcp_config.json` or active MCP servers. `gh` CLI (`2.101.0`) and `git` (`2.55.0`) are available locally. |
| **Context7 MCP** | **Not Configured** | Not installed (available in Agent Marketplace as `antigravity-plugins-partners/plugin/context7`). |
| **Figma MCP** | **Not Configured** | Not installed (available in Agent Marketplace as `antigravity-plugins-partners/plugin/figma`). |
| **DBCode MCP** | **Configured** | Present in `mcp_config.json`; not required for the static/content-led MVP. |

> **Rule:** Do not install duplicate MCP servers for Playwright, Chrome DevTools, or Postman.

---

## 17. Agent Responsibilities

- **Antigravity (Primary Implementation Agent):**
  - Repository scaffolding, Next.js/Tailwind/shadcn setup, frontend component development, animations, UI/UX refinement, and browser-based visual/Playwright validation.
- **OpenCode (Independent Engineering Reviewer):**
  - Architecture reviews, code quality and maintainability reviews, security & header audits, dependency audits, bug investigation, and independent verification against this specification.
- **GitHub (Shared Source of Truth):**
  - All changes flow through Git branches and Pull Requests.
  - **Concurrency Rule:** Antigravity and OpenCode must **never** modify the same files simultaneously.

---

## 18. Development Roadmap

### Phase 0: Repository and Architecture Analysis
- **Objectives:** Initialize Git repository, scaffold Next.js + TypeScript + Tailwind project, confirm unresolved brand/content decisions.
- **Tasks:** `git init`, `create-next-app` (App Router, TS, Tailwind, ESLint), configure `tsconfig.json` strict mode, set up `.gitignore` and `README.md`.
- **Files/Components:** `package.json`, `tsconfig.json`, `next.config.ts`, `.gitignore`, `src/app/layout.tsx`.
- **Dependencies:** Node `v24.19.0`, npm `11.17.0`, Git.
- **Acceptance Criteria:** Clean `npm run dev`, `npm run build`, and `npm run lint` pass on starter app.
- **Testing Requirements:** Smoke build check.
- **Completion Conditions:** Base repo committed on `main` (or initial branch) and verified by OpenCode.

### Phase 1: Design Tokens and Foundation
- **Objectives:** Implement dark/light colour tokens, typography (`next/font`), spacing, and `next-themes` provider.
- **Tasks:** Configure `Space Grotesk`, `Inter`, `IBM Plex Mono`; standardize on Tailwind CSS v4 (`@import "tailwindcss";` and `@theme` in `src/styles/globals.css`, avoiding legacy `tailwind.config.js`); define CSS variables; configure `ThemeProvider` (`defaultTheme="dark"`).
- **Files/Components:** `src/styles/globals.css`, `postcss.config.mjs`, `src/app/layout.tsx`, `src/components/layout/ThemeProvider.tsx`.
- **Dependencies:** Phase 0 complete; light-mode hex defaults reviewed.
- **Acceptance Criteria:** Dark and light tokens render accurately; zero font-loading layout shift.
- **Testing Requirements:** Visual token check across dark/light modes.
- **Completion Conditions:** Token layer approved and reusable across all components.

### Phase 2: Reusable UI Components & Content Schemas
- **Objectives:** Build core UI primitives, layout shell, cards, and Zod-validated content schemas.
- **Tasks:** Install `lucide-react`, `zod`, `framer-motion`, `next-themes`, and selective `shadcn/ui` primitives; create `Header`, `MobileNav`, `Footer`, `Breadcrumbs`, `ThemeToggle`, `EventCard`, `ProjectCard`, `AchievementCard`, `TeamCard`, `DomainCard`; define Zod schemas in `src/lib/schemas/`.
- **Files/Components:** `src/components/layout/*`, `src/components/cards/*`, `src/components/ui/*`, `src/lib/schemas/*`, `src/types/*`.
- **Dependencies:** Phase 1 complete.
- **Acceptance Criteria:** All components type-check cleanly and support keyboard focus and dark/light themes.
- **Testing Requirements:** TypeScript `tsc --noEmit`, ESLint, unit/schema validation tests on sample data.
- **Completion Conditions:** Shared component library ready for page assembly.

### Phase 3: Homepage and Hero
- **Objectives:** Assemble the `/` landing page shell and implement the Hero + Animated Emblem + About + Footer.
- **Tasks:** Build `HeroSection`, `AnimatedEmblem`, `AboutSection`, and wire `Header`/`Footer`.
- **Files/Components:** `src/app/(site)/page.tsx`, `src/components/home/HeroSection.tsx`, `src/components/home/AnimatedEmblem.tsx`, `src/components/home/AboutSection.tsx`.
- **Dependencies:** Phase 2 complete; approved emblem SVG/assets supplied.
- **Acceptance Criteria:** Hero matches editorial typography, dual CTAs work, emblem animates smoothly with reduced-motion fallback.
- **Testing Requirements:** Playwright viewport check (`375px`, `768px`, `1280px`).
- **Completion Conditions:** Above-the-fold experience verified.

### Phase 4: Main Content Sections
- **Objectives:** Implement the remaining 7 landing page sections using verified data only.
- **Tasks:** Build `DomainsSection`, `WhatWeDoSection` (4-stage interactive storytelling), `ProjectsSection`, `EventsSection`, `TeamSection` (3D rolling carousel with Core Leadership vs. Wider Team separation), `AchievementsSection`, and `JoinCTASection`.
- **Files/Components:** `src/components/home/*`, `src/content/*`.
- **Dependencies:** Phase 3 complete; verified roster, projects, events, and achievements data.
- **Acceptance Criteria:** All 10 landing page sections render with zero fabricated data and full keyboard/touch interactivity.
- **Testing Requirements:** Playwright tests for 4-stage tabs and 3D team carousel navigation.
- **Completion Conditions:** Complete landing page functional end-to-end.

### Phase 5: Inner Pages
- **Objectives:** Implement all MVP inner routes and legal/error pages.
- **Tasks:** Build `/about`, `/domains`, `/events`, `/events/[slug]`, `/projects`, `/projects/[slug]`, `/team`, `/achievements`, `/join`, `/contact`, `/privacy`, `/accessibility`, `not-found.tsx`, and form validation/submission handlers.
- **Files/Components:** `src/app/(site)/*/page.tsx`, `src/components/forms/*`, `src/app/api/*` (if applicable).
- **Dependencies:** Phase 4 complete; membership/contact intake decision finalized.
- **Acceptance Criteria:** Every navigation link resolves; forms validate client and server-side with accessible errors.
- **Testing Requirements:** Playwright route crawl + form validation tests (valid, invalid, empty, rate-limit).
- **Completion Conditions:** All MVP routes complete.

### Phase 6: Animations and Interactions
- **Objectives:** Refine Framer Motion transitions, 3D carousel physics, and reduced-motion compliance.
- **Tasks:** Tune easing/durations, verify `<MotionConfig reducedMotion="user">`, eliminate layout shifts or scroll jank.
- **Files/Components:** `src/components/home/WhatWeDoSection.tsx`, `src/components/home/TeamCarousel3D.tsx`, `src/components/home/AnimatedEmblem.tsx`.
- **Dependencies:** Phase 4/5 complete.
- **Acceptance Criteria:** Zero continuous distracting loops; `prefers-reduced-motion: reduce` disables 3D/entrance motion cleanly.
- **Testing Requirements:** Playwright `emulateMedia({ reducedMotion: 'reduce' })` verification.
- **Completion Conditions:** Motion QA signed off.

### Phase 7: Light and Dark Themes
- **Objectives:** Audit and polish both dark (primary) and light themes across every page and component state.
- **Tasks:** Verify contrast ratios for normal, hover, focus, and disabled states in both themes; ensure theme persistence without hydration mismatch.
- **Files/Components:** `src/styles/globals.css`, `src/components/layout/ThemeToggle.tsx`, all component theme classes.
- **Dependencies:** Phase 5/6 complete.
- **Acceptance Criteria:** Zero unreadable text, zero flash of unstyled/wrong theme on reload, WCAG AA contrast in both modes.
- **Testing Requirements:** Playwright theme-toggle tests + automated contrast audit.
- **Completion Conditions:** Dual-theme parity verified.

### Phase 8: Testing, Security and Performance
- **Objectives:** Execute full QA, security hardening, accessibility, and Core Web Vitals checks.
- **Tasks:** Configure security headers in `next.config.ts`, run `npm audit`, SonarQube scan (`sonar`), Playwright E2E + axe-core accessibility suite, and Lighthouse/Web Vitals audit.
- **Files/Components:** `next.config.ts`, `tests/*.spec.ts`, `playwright.config.ts`.
- **Dependencies:** Phase 7 complete.
- **Acceptance Criteria:** Zero critical/high vulnerabilities, zero axe-core critical violations, all Playwright tests pass, production build succeeds.
- **Testing Requirements:** Full Playwright suite across Chromium/WebKit/mobile viewports; SonarQube quality gate.
- **Completion Conditions:** OpenCode security & quality sign-off.

### Phase 9: Deployment
- **Objectives:** Deploy preview and production builds to Vercel with confirmed domain and governance.
- **Tasks:** Connect Git repo to Vercel, configure production/preview env vars, verify `sitemap.xml` and `robots.txt`, connect approved domain, obtain leadership launch sign-off.
- **Files/Components:** Vercel project settings, DNS records, `src/app/sitemap.ts`, `src/app/robots.ts`.
- **Dependencies:** Phase 8 complete; all pending governance decisions resolved.
- **Acceptance Criteria:** Live production URL serves HTTPS with security headers, valid metadata, and zero console/network errors.
- **Testing Requirements:** Post-deploy smoke test on production URL.
- **Completion Conditions:** Operational handover complete.

---

## 19. Testing Strategy

- **Static & Type Safety:** `tsc --noEmit` (strict TypeScript), `eslint`, and Zod schema validation on all content files at build time.
- **E2E & Visual (Playwright):**
  - Navigation and route availability across all MVP pages.
  - Responsive layout checks (`320px`, `375px`, `768px`, `1280px`, `1440px`) verifying zero horizontal overflow.
  - Interactive flows: *What We Do* 4-stage switching, *Team* 3D carousel controls & leadership/team separation, *Events/Projects* filtering, *ThemeToggle* persistence, and *Join/Contact* form validation.
  - Reduced-motion emulation (`prefers-reduced-motion: reduce`).
- **Accessibility:** Keyboard-only navigation test + automated `@axe-core/playwright` checks on all routes in both dark and light themes.
- **Security & Code Quality:** `npm audit`, `sonar` CLI analysis, and OpenCode independent code/header review.

---

## 20. Acceptance Criteria

The MVP is complete only when:
1. All 10 landing page sections and all MVP inner routes render accurately with zero fabricated data.
2. Dark mode (primary) and light mode both meet WCAG 2.1 AA contrast and persist without hydration flicker.
3. *What We Do* 4-stage storytelling and *Meet the Team* 3D rolling carousel are fully keyboard- and touch-accessible with reduced-motion fallbacks.
4. Forms validate client- and server-side with rate limiting and privacy notices.
5. `npm run build`, `tsc --noEmit`, `eslint`, Playwright E2E/a11y suite, and security header checks all pass.
6. OpenCode completes an independent engineering & security review with no unresolved critical findings.

---

## 21. Known Risks and Unresolved Decisions

The following items from the Blueprint and Design System remain **pending** and must be resolved before public launch (do not fabricate defaults in production):

| Decision / Risk | Current Status | Impact |
|---|---|---|
| **Official Cyber Nexus Emblem & Wordmark** | Not in repository | Blocks final Hero animated emblem and Header/Footer brand assets. |
| **Approved Public Team Roster & Photos** | Draft list in Blueprint; unverified spelling/consent | Blocks publishing real profiles in `TeamSection` and `/team`. |
| **Verified Club Statistics** | Not supplied | `AboutSection` must omit numeric stats until verified figures are provided. |
| **Official Domain & Club Mailbox** | Pending | Blocks canonical URLs, `sitemap.xml`, and `/contact` email. |
| **Approved Social Accounts** | Pending ownership confirmation | Blocks LinkedIn/Instagram/GitHub links in Footer and Contact. |
| **Membership Intake Mechanism** | Pending (external form vs. Next.js API + provider) | Blocks `/join` submission backend implementation. |
| **Light-Mode Exact Hex Palette** | Proposed in Section 6.1 (not in Design System v1.1) | Requires design sign-off before Phase 7 polish. |
| **Content Approver & Data Owner** | Unassigned in Blueprint | Required before publishing announcements or collecting applicant PII. |

---

## 22. Instructions for OpenCode

OpenCode will act as the **Independent Engineering Reviewer** throughout all phases. OpenCode must verify architecture decisions, review PRs/code quality, audit security and dependencies, and validate that implementation matches this handoff and actual repository state without duplicating Antigravity's active edits.

### Additional Engineering Review Requirements (Pre-Implementation)

Before implementation begins, OpenCode must:

1. **Independently verify** the actual repository structure, Git state, dependencies, and installed tooling.
2. **Review the proposed Next.js, TypeScript, and Tailwind CSS architecture** for compatibility and maintainability.
3. **Standardize the project on Tailwind CSS v4** and avoid unnecessary legacy configuration (no legacy `tailwind.config.js`/`tailwind.config.ts` unless strictly required by a plugin).
4. **Verify Vercel serverless deployment compatibility** (stateless route handlers, no in-memory-only assumptions for rate limiting or state, proper edge/node runtime boundaries).
5. **Identify a suitable distributed rate-limiting strategy** (e.g., Upstash Redis / Vercel KV or approved external form provider) before implementing public forms.
6. **Verify colour contrast ratios** for every relevant text and interactive state (default, hover, focus-visible, disabled) in both dark and light themes.
7. **Review route groups and shared layouts** (e.g., `(site)` vs. legal/error routes) to ensure consistent navigation and page structure.
8. **Evaluate accessibility** of the interactive 4-stage storytelling section and 3D team carousel (keyboard navigation, ARIA roles/announcements, reduced-motion fallbacks).
9. **Identify unnecessary dependencies, client components, backend services, and external integrations** to keep the bundle and operational surface minimal.
10. **Review performance implications** of animations, fonts, images, and third-party scripts (Core Web Vitals: LCP, INP, CLS).

### Engineering Principles

- Prefer simple, maintainable implementations over unnecessary complexity.
- Do not introduce a database or CMS without a demonstrated requirement.
- Do not fabricate club information, statistics, team members, or achievements.
- Do not weaken security or accessibility to achieve visual effects.
- Avoid unnecessary dependencies and duplicated functionality.
- Preserve the approved design system.
- Document architectural changes and explain why they are necessary.

OpenCode must provide its review findings and proposed corrections before implementation, and **wait for explicit approval** before modifying project files.

---

## OPEN CODE — INITIALIZATION INSTRUCTIONS

You are being initialized as the **Independent Engineering Reviewer** for the **Cyber Nexus** website project. Follow these instructions strictly:

1. **Read `OPENCODE_HANDOFF.md` completely** before taking any action.
2. **Inspect the repository independently** (`d:\club\Club_website`) to observe its actual file tree, configs, dependencies, and Git state.
3. **Verify the documented architecture against actual files.** Actual repository state always takes precedence over this document when identifying existing implementation details.
4. **Identify missing requirements and inconsistencies** between this handoff, the reference specifications, and the repository state.
5. **Review the proposed development roadmap** (Phases 0–9) for sequencing, dependency gaps, and testability.
6. **Produce an implementation-readiness assessment** summarizing blockers, confirmed prerequisites, and unresolved decisions.
7. **Identify critical architectural problems before development** begins (e.g., security boundaries, theme contrast risks, data validation gaps, or tooling constraints).
8. **Wait for explicit user/lead approval before implementing or modifying any code.** Do not start editing application files until authorized, and never modify files simultaneously with Antigravity.
