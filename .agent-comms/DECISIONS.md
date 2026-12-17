# Architecture & Implementation Decisions

> **Protocol:** Record major architectural, tooling, and design decisions here with rationale, alternatives considered, and approval status.

---

## DEC-001 — Next.js App Router + TypeScript (Strict)
- **Status:** PROPOSED (Pending OpenCode Readiness Review & Lead Approval)
- **Date:** 2026-12-16
- **Context:** Cyber Nexus requires an SEO-ready, multi-page institutional site deployed on Vercel.
- **Decision:** Use Next.js App Router with strict TypeScript (`tsc --noEmit`).
- **Rationale:** Server Components by default minimize client JS; native Metadata API, `sitemap.ts`, and `robots.ts` support SEO; seamless Vercel deployment.
- **Alternatives Considered:** Astro, Vite + React SPA, Nuxt. Rejected to align with team familiarity, Vercel integration, and `OPENCODE_HANDOFF.md`.

## DEC-002 — Tailwind CSS v4 (CSS-First Configuration)
- **Status:** PROPOSED (Pending OpenCode Readiness Review & Lead Approval)
- **Date:** 2026-12-16
- **Context:** Need a maintainable, token-driven styling layer supporting dark and light themes without legacy config bloat.
- **Decision:** Standardize on Tailwind CSS v4 using `@import "tailwindcss";` and `@theme` in `src/styles/globals.css`, avoiding legacy `tailwind.config.js`.
- **Rationale:** Reduces configuration surface area and aligns with modern Tailwind v4 CSS variable workflows.
- **Alternatives Considered:** Tailwind CSS v3 with `tailwind.config.ts`. Rejected as unnecessary legacy config for a greenfield project.

## DEC-003 — Content-Led MVP Without Database
- **Status:** PROPOSED (Pending OpenCode Readiness Review & Lead Approval)
- **Date:** 2026-12-16
- **Context:** MVP needs to publish events, projects, team profiles, and achievements without exposing applicant PII or maintaining DB infrastructure.
- **Decision:** Store public content as typed local files (`src/content/`) validated at build time via `zod`. No database or external CMS in MVP.
- **Rationale:** Zero database overhead, Git-reviewed publishing history, and strict isolation from private applicant data.
- **Alternatives Considered:** PostgreSQL / Supabase / headless CMS. Deferred until a confirmed dynamic workflow requires it.

## DEC-004 — Dual-Theme Support with Dark Mode as Primary Experience
- **Status:** PROPOSED (Pending OpenCode Readiness Review & Lead Approval)
- **Date:** 2026-12-16
- **Context:** Final Design System v1.1 defines Dark Institutional Editorial tokens; project requirements mandate both dark and light themes.
- **Decision:** Default to dark mode (`#0B0614` / `#171323` / `#B7F000`) via `next-themes` (`defaultTheme="dark"`), and provide a WCAG 2.1 AA compliant light theme.
- **Rationale:** Preserves institutional dark editorial identity while supporting user theme preference.
- **Alternatives Considered:** Dark-only site. Rejected per user requirements.

## DEC-005 — Local Markdown Agent Communication System (`.agent-comms/`)
- **Status:** APPROVED / ACTIVE
- **Date:** 2026-12-16
- **Context:** Antigravity and OpenCode need a reliable, conflict-free collaboration channel without relying on GitHub PRs or external services.
- **Decision:** Use `.agent-comms/` Markdown files with append-only `MESSAGES.md`, `TASK_BOARD.md`, and file ownership declarations in `*_STATUS.md`.
- **Rationale:** Zero external dependencies, human-readable, auditable, and works offline/locally.
- **Alternatives Considered:** Custom Node.js IPC server or GitHub Issues/PRs only. Rejected as unnecessary complexity for initial setup.

## DEC-006 — Centralized `PageTransitionManager` & Strict Route Registry
- **Status:** IMPLEMENTED / IN_REVIEW (`TASK-007`)
- **Date:** 2026-12-16
- **Context:** Cyber Nexus requires five distinct signature page transitions (`/`, `/team`, `/domains`, `/events`, `/achievements`) while keeping unapproved routes (`/about`, `/projects`, `/join`, `/contact`) free of custom transitions, preserving scroll restoration, and supporting `prefers-reduced-motion`.
- **Decision:** Mount `PageTransitionManager` inside root `Providers` (`src/components/providers.tsx`) using a declarative `TRANSITION_REGISTRY` (`src/components/transitions/registry.ts`), `useSyncExternalStore` SSR-safe mounting, non-blocking `pointer-events-none` `SharedTransitionOverlay`, and automatic timer cleanup on rapid route changes.
- **Rationale:** Avoids Next.js 16 Turbopack route-group client-reference manifest issues, prevents SSR overlay flicker under `prefers-reduced-motion`, and keeps browser scroll restoration intact.
- **Alternatives Considered:** Per-page transition wrappers or wrapping `(site)/layout.tsx` directly. Rejected due to route-group manifest errors and duplicated lifecycle logic.
