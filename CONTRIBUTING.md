# Contributing to Cyber Nexus Website

Thank you for your interest in contributing to the **Cyber Nexus** website. Please read this guide carefully before opening an issue or submitting a pull request.

---

## Before Contributing

1. Read [README.md](./README.md) to understand the platform's scope, stack, and routes.
2. Review [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) to see how App Router pages, typed content, and components fit together.
3. Read [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) — all contributors are expected to uphold these standards.
4. Check existing GitHub issues and pull requests to avoid duplicate work.
5. Open an issue to discuss significant architectural, UI, or curriculum changes before writing code.

---

## Development Workflow

1. **Fork or clone** the repository (where permitted).
2. **Create a focused feature branch** from `main` (for example, `docs/setup-guide` or `fix/lesson-progress-cap`). Do not push changes directly to `main`.
3. **Keep changes small and scoped** to a single concern.
4. **Verify locally** before opening a pull request:
   ```bash
   npm run content:validate
   npm run typecheck
   npm run lint
   npm run build
   npm run test:e2e
   ```
   *(If you only edited documentation, run `npm run content:validate`, `npm run typecheck`, `npm run lint`, and `npm run build` to confirm nothing in the codebase was affected, and verify all Markdown links.)*
5. **Submit a descriptive pull request** using [the PR template](./.github/PULL_REQUEST_TEMPLATE.md). All pull requests are reviewed by maintainers before any merge decision; opening a PR does not guarantee acceptance.

---

## Commit Conventions

Use clear, imperative commit subjects with a concise scope prefix where helpful:

- `docs: improve project setup guide`
- `fix: correct lesson progress calculation`
- `feat: add team profile metadata`
- `test: expand learning navigation coverage`

Keep commits focused and avoid bundling unrelated formatting changes.

---

## Code Quality Standards

- **TypeScript Strictness:** `strict: true` and `noUncheckedIndexedAccess: true` are enabled in [tsconfig.json](./tsconfig.json). Avoid `any` and unsafe casts.
- **Next.js App Router Conventions:** Keep pages as Server Components by default; add `"use client"` only where browser APIs, state, or interactive motion require it.
- **Reusable Component Architecture:** Reuse shared UI primitives (`src/components/ui/`), layout wrappers, and typed content helpers (`src/lib/content.ts`).
- **Styling:** Standardize on Tailwind CSS v4 CSS-first `@theme` tokens in `src/styles/globals.css`. Do not reintroduce legacy `tailwind.config.*` files.
- **Semantic HTML & Accessibility:** Maintain WCAG 2.1 AA contrast in both dark and light themes, proper heading hierarchy, keyboard navigation, visible focus states, and `aria-*` labels.
- **Responsive Implementation:** Verify layouts across mobile (`320px`–`430px`), tablet (`768px`), and desktop (`1280px`+) with zero horizontal overflow.
- **Reduced Motion:** Respect `prefers-reduced-motion` in animations and 3D visuals.
- **Error Handling & Resilience:** Guard browser `localStorage` reads/writes against malformed JSON or blocked storage (`SecurityError`).
- **Content Schema Validation:** All content changes must pass `npm run content:validate` (Zod schemas + curriculum invariants).
- **Secure External Links:** External `target="_blank"` links must include `rel="noopener noreferrer"`.
- **Tests:** Add or update Playwright tests in `tests/` for meaningful behavioural changes.

---

## Content Contribution Standards

Never fabricate:
- Team member details, biographies, or photographs
- Club achievements or metrics
- Events, dates, or active registration links
- Project outcomes or deployment claims
- Learning statistics or institutional claims

Always respect member consent and personal-data boundaries. For Learning Academy and public content rules, read:
- [docs/LEARNING_ACADEMY.md](./docs/LEARNING_ACADEMY.md)
- [docs/CONTENT_GUIDELINES.md](./docs/CONTENT_GUIDELINES.md)
- [docs/PRIVACY_AND_DATA_HANDLING.md](./docs/PRIVACY_AND_DATA_HANDLING.md)

---

## Dependency Management

Do not add new npm dependencies without a clear, justified need. Before proposing a dependency, evaluate:
- Compatibility with Next.js 16 and React 19
- Active maintenance status
- Client bundle size impact
- Security posture
- Package licensing compatibility

> **Architectural Boundary:** Do **not** introduce a backend database, user authentication system, or remote sync service for Learning Academy progress, bookmarks, or notes.

---

## Licensing and Contributions

This repository currently has **no explicit licence** (see [README.md#licence-status](./README.md#licence-status)). Public visibility does not grant external contributors open-source reuse rights, and no Contributor License Agreement (CLA) or Developer Certificate of Origin (DCO) is currently in place. Repository licensing should be resolved by the repository owner before broadly inviting external code contributions.
