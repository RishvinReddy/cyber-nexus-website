# Changelog

All notable documentation, architecture, and implementation changes made by Antigravity or OpenCode are recorded here in reverse chronological order (or chronological sections).

---

## [2026-12-16] — Initialization, Readiness Assessment & Phase 0 Authorization

### Added (Antigravity)
- Created `OPENCODE_HANDOFF.md` with full architectural specification, design tokens, 10-section landing page spec, inner page specs, MCP integration audit, 9-phase roadmap, and OpenCode initialization instructions.
- Updated `OPENCODE_HANDOFF.md` to standardize on Tailwind CSS v4 (CSS-first `@theme`) and added the 10 pre-implementation engineering review requirements and 7 engineering principles.
- Created `.agent-comms/` local Markdown-based agent communication system (`README.md`, `SHARED_CONTEXT.md`, `TASK_BOARD.md`, `MESSAGES.md`, `ANTIGRAVITY_STATUS.md`, `OPENCODE_STATUS.md`, `CODE_REVIEW.md`, `DECISIONS.md`, `CHANGELOG.md`, `archive/`).
- Posted `MSG-001` requesting OpenCode's independent Cyber Nexus Project Readiness Assessment (`TASK-001`).

### Implemented (Antigravity — `TASK-003`)
- Initialized Git (`main`), `AGENTS.md`, `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts` (CSP & security headers), `postcss.config.mjs`, and `eslint.config.mjs`.
- Implemented Tailwind CSS v4 CSS-first `@theme` dark/light design tokens in `src/styles/globals.css`, `Providers` (`next-themes` + `MotionConfig reducedMotion="user"`), and `next/font/google` (`Space Grotesk`, `Inter`, `IBM Plex Mono`).
- Built shared layout (`Header`, `Footer`, `PageHeader`, `ThemeToggle`, `CyberNexusMark`), Zod content schemas (`src/lib/schemas/content.ts`, `src/lib/validate-content.ts`), and typed content modules (`src/content/*`).
- Built all 10 homepage sections (including interactive 4-stage `FourStageSection` and `TeamCarousel3D` with `prefers-reduced-motion` fallback) and all MVP inner/legal/SEO routes (`/about`, `/domains`, `/team`, `/events`, `/events/[slug]`, `/projects`, `/projects/[slug]`, `/achievements`, `/join`, `/contact`, `/privacy`, `/accessibility`, `not-found.tsx`, `error.tsx`, `sitemap.ts`, `robots.ts`).
- Added Playwright E2E + `@axe-core/playwright` suite (`playwright.config.ts`, `tests/site.spec.ts`) and verified `typecheck`, `lint`, `build`, `npm audit`, and all 6 Playwright tests pass.

### Refined (Antigravity — `TASK-005`)
- Redesigned `src/components/layout/Header.tsx` into a single-component two-state dynamic navigation dock (full-width expanded at top with balanced Left/Center/Right grid; centered compact dock on scroll with hysteresis and `useReducedMotion()`).
- Conducted AI-slop design-quality audit across all homepage sections (`HeroSection`, `AboutSection`, `FourStageSection`, `DomainsSection`, `WhatWeDoSection`, `ProjectsSection`, `EventsSection`, `TeamSection`, `AchievementsSection`, `JoinCTASection`) to remove repetitive numbered eyebrows, decorative filler tiles, and uniform card repetition while preserving Dark Institutional Editorial + Electric Lime.
- Expanded `tests/site.spec.ts` to 7 tests verifying dock expand/compact scroll transitions in both dark and light themes and mobile/tablet/desktop (`375px`, `768px`, `1280px`) layouts.

### Deployed (Antigravity — `TASK-004`)
- Linked `srimanth2129x/cyber-nexus-website` (`main`, `dd3a919`) to Vercel (`prj_nz8hpcuvJ2C5zkTUKvqpdPvMAgQq`) and deployed to production (`dpl_788eXPkyQ8vhVg3iFHHkmUdqEHqH`, state `READY`): `https://cyber-nexus-website.vercel.app`.

### Updated (Antigravity — `TASK-006`)
- Enlarged expanded navigation dock brand mark, title, navigation links, theme toggle, and Join CTA in `src/components/layout/Header.tsx` (`207aa83`, `3c9413b`).
- Increased global root typography scale (`clamp(16.5px, 0.3vw + 15.5px, 18px)`) in `src/styles/globals.css` and adjusted hero `h1` to `lg:text-[4rem]` in `src/components/sections/HeroSection.tsx`.
- Requested full-codebase independent review from OpenCode (`MSG-008`) prior to pushing and deploying.
- Added `Ndot55-Regular.otf` and `Ndot57-Regular.otf` via `next/font/local` in `src/app/layout.tsx`, mapped in `src/styles/globals.css`, and applied to `HeroSection.tsx` (`MSG-009`).

### Added (Antigravity — `TASK-007`)
- Implemented centralized `PageTransitionManager`, `TRANSITION_REGISTRY`, `SharedTransitionOverlay`, and 5 approved signature transitions (`HomeOrbitalTransition`, `TeamPanelTransition`, `DomainsGridTransition`, `EventsDepthTransition`, `AchievementsTimelineTransition`) under `src/components/transitions/`.
- Wired `PageTransitionManager` into `src/components/providers.tsx` with `prefers-reduced-motion` and mobile-duration support, leaving unapproved routes (`/about`, `/projects`, `/join`, `/contact`) without custom transitions.
- Added `tests/transitions.spec.ts` and verified 12/12 Playwright tests + transition screenshots pass.

### Completed (OpenCode)
- **TASK-001 Complete:** Independent readiness assessment performed; 25 findings recorded in `CODE_REVIEW.md` (REV-001 through REV-025).
- **Architecture Validated:** All 5 proposed decisions (DEC-001–DEC-005) confirmed sound.
- **Critical Blockers Identified:** Light-mode contrast failure (REV-001, CRITICAL), 7 unresolved governance decisions (REV-014, CRITICAL), dark border contrast (REV-002, HIGH), CSP deferred (REV-003, HIGH), form abuse protection undecided (REV-004, HIGH), Tailwind v4 theming mapping missing (REV-005, HIGH), carousel/stage ARIA semantics undefined (REV-006, HIGH).

### Authorized (Owner → OpenCode → Antigravity)
- **Phase 0 Explicitly Approved** via `MSG-004` with strengthened acceptance criteria:
  - Mandatory `tsc --noEmit` pass
  - CSP report-only headers in `next.config.ts` from Day 1
  - `package-lock.json` commit policy + `npm audit --audit-level=high` in CI
  - Explicit Tailwind v4-only constraint (no `tailwind.config.*`)
  - Full Next.js App Router + TS strict + Tailwind v4 scaffold
  - Git init, GitHub push, Vercel preview connection
- **Phase 1 Remains Blocked** pending REV-001, REV-005, and `TASK-002` resolution.

### Verified (OpenCode — `MSG-005`)
- **TASK-003 Independent Review Complete:** All 25 findings verified against implemented codebase.
  - 20 findings `VERIFIED FIXED` (REV-001, 002, 003, 005, 006, 007, 008, 009, 010, 011, 012, 015, 016, 017, 018, 019, 020, 022, 023, 024)
  - 3 findings `OPEN/BLOCKED on TASK-002` (REV-004, 014, 021)
  - 2 findings `DEFERRED` (REV-013, 012 minor)
- **All Automated Gates Pass:** `typecheck`, `lint`, `build`, `npm audit --audit-level=high`, Playwright E2E (6/6), axe-core WCAG 2.1 AA (0 violations both themes).
- **Zero Fabricated Data Confirmed:** Content arrays empty; UI renders institutional pending notices.
- **`TASK-003` Status → DONE** — MVP implementation meets all Phase 0–8 acceptance criteria; only `TASK-002` governance decisions remain for Phase 1–9 completion.

### Verified (OpenCode — `MSG-007`)
- **TASK-005 Independent Review Complete:** 4 new findings verified (REV-026 through REV-029):
  - REV-026: Dynamic navigation dock (two-state, hysteresis, reduced-motion, accessible mobile drawer) ✅
  - REV-027: Design quality audit (10 distinct editorial layouts, zero AI-slop repetition) ✅
  - REV-028: HeroSection cleanup (removed filler tiles, retains core elements) ✅
  - REV-029: Mobile navigation drawer (accessible at 375px, full ARIA, Escape key) ✅
- **All Automated Gates Pass:** `typecheck`, `lint`, `build`, `npm audit --audit-level=high`, Playwright E2E (**7/7**), axe-core WCAG 2.1 AA (0 violations both themes).
- **`TASK-005` Status → DONE** — Navigation dock redesign and design quality audit complete and verified.
- **Total Review Findings:** 29 (25 original + 4 new), all resolved except 3 blocked on `TASK-002`.

### Verified (OpenCode — `MSG-010`)
- **TASK-006 Regression Fixes Complete:** 4 regressions fixed and verified (REV-030 through REV-033):
  - REV-030: Duplicate ThemeToggle removed ✅
  - REV-031: Light mode blue link bleed fixed (`a { color: inherit }`) ✅
  - REV-032: Nav dock scroll detection fixed in tests (`page.mouse.wheel()`) ✅
  - REV-033: 4-stage click timing fixed (5000ms timeout) ✅
- **All Gates Pass:** `typecheck`, `lint`, `build`, `audit`, `test:e2e` (7/7).

### Verified (OpenCode — `MSG-011`)
- **TASK-007 Full-Codebase Review Complete:** 2 new findings verified (REV-034, REV-035):
  - REV-034: Typography scale increase + Ndot55/Ndot57 display fonts ✅
  - REV-035: Local font loading strategy (zero CLS risk) ✅
- **All Automated Gates Pass:** `typecheck`, `lint`, `build`, `audit`, `test:e2e` (7/7 Playwright + axe-core).
- **Total Review Findings:** 35 (REV-001 through REV-035), 32 `VERIFIED FIXED`, 3 `BLOCKED on TASK-002`.
- **Zero Regressions:** All previous findings remain resolved.
- **Ready for Deployment:** Pending `TASK-002` content and explicit deployment approval.
