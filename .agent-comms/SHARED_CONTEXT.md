# Shared Project Context — Cyber Nexus

**Project:** Cyber Nexus Website (Woxsen University · Student Technical Community)  
**Workspace:** `D:\club\Club_website`  
**Primary Specification:** [OPENCODE_HANDOFF.md](../OPENCODE_HANDOFF.md)  

---

## 1. Current Repository State (Verified)

- **Source Code:** Greenfield (`0` application files; no `package.json`, no `src/`, no `.git` initialized yet).
- **Existing Documentation:** `OPENCODE_HANDOFF.md` and `.agent-comms/`. (`AGENTS.md` is **not** currently present in the repository.)
- **Host Toolchain:** Node.js `v24.19.0`, npm `11.17.0`, Git `2.55.0.windows.3`, GitHub CLI `2.101.0`, SonarQube CLI `1.13.1`.

---

## 2. Target Technology Stack

- **Framework:** Next.js (App Router, latest stable) + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS **v4** (CSS-first `@import "tailwindcss";` and `@theme` in `src/styles/globals.css`, avoiding legacy `tailwind.config.js`) + CSS custom properties
- **UI Primitives:** `shadcn/ui` (selectively) + custom Cyber Nexus components
- **Icons:** `lucide-react`
- **Animations:** `framer-motion` (selectively, wrapped in `<MotionConfig reducedMotion="user">`)
- **Theme Management:** `next-themes` (`attribute="class"`, `defaultTheme="dark"`)
- **Validation:** `zod` (content schemas + client/server form validation)
- **Content (MVP):** Typed local files (`src/content/`) in Git — no database or external CMS in MVP
- **Testing:** Playwright (E2E, responsive, reduced-motion, `@axe-core/playwright`) + `tsc --noEmit` + `eslint`
- **Deployment Target:** Vercel (serverless-compatible)

---

## 3. Design System Summary

- **Direction:** Dark Institutional Editorial · Electric Lime · Hybrid Layout · Balanced Futuristic Visual Intensity (adapted with Akrela-inspired 4-stage storytelling).
- **Dark Theme (Primary):**
  - Background Primary (`Deep Space`): `#0B0614`
  - Background Secondary (`Dark Violet`): `#171323`
  - Elevated Surface: `#211B30`
  - Primary Accent (`Electric Lime`): `#B7F000`
  - Highlight (`Neon Highlight`): `#D4FF45`
  - Primary Text (`Cloud White`): `#F4F2F7`
  - Secondary Text (`Muted Silver`): `#A9A2B4`
  - Border (`Border Violet`): `#393044`
- **Light Theme:** Must be fully supported with WCAG 2.1 AA contrast (`≥ 4.5:1` normal text, `≥ 3:1` UI/large text). Exact light-mode palette defaults are proposed in `OPENCODE_HANDOFF.md` §6.1 and require review/sign-off.
- **Typography (`next/font/google`):** `Space Grotesk` (headings), `Inter` (body/UI), `IBM Plex Mono` (technical metadata/labels).
- **Visual Constraints:** No blue as dominant accent; no excessive neon, rainbow gradients, generic gaming aesthetics, or excessive glitch effects.

---

## 4. Architecture & Scope

- **Landing Page (10 Sections):** Hero (with animated emblem), About Cyber Nexus, Technical Domains, What We Do (interactive 4-stage storytelling: Discover → Learn → Build → Compete), Labs & Projects, Events & Activities, Meet the Team (interactive 3D rolling carousel separating Core Leadership from Wider Team), Achievements, Join Cyber Nexus, Footer.
- **MVP Inner Routes:** `/about`, `/domains`, `/events`, `/events/[slug]`, `/projects`, `/projects/[slug]`, `/team`, `/achievements`, `/join`, `/contact`, `/privacy`, `/accessibility`, `not-found.tsx`, `error.tsx`.
- **Phase 2 Routes:** `/resources`, `/research`.

---

## 5. Coding Conventions & Constraints

- **Truthfulness:** Never fabricate team members, photos, statistics, events, or achievements.
- **Security & Privacy:** Never store applicant PII, student IDs, private phone numbers, or secrets in Git. Public forms on Vercel serverless must use a distributed rate-limiting strategy (or an approved external form provider).
- **Accessibility:** Keyboard navigation, visible `focus-visible` states, `prefers-reduced-motion` fallbacks on all motion/3D components, and verified contrast in both themes.
- **Simplicity:** Avoid unnecessary dependencies, client components, and premature abstractions.
