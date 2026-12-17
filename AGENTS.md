# Agent Instructions — Cyber Nexus Website

**Current Architecture & Standards:**
- [Architecture Specification](./docs/ARCHITECTURE.md)
- [Contribution Guide](./CONTRIBUTING.md)
- [Content Publishing Guidelines](./docs/CONTENT_GUIDELINES.md)
- [Learning Academy Guide](./docs/LEARNING_ACADEMY.md)
- [Agent Communication Protocol](./.agent-comms/README.md)

*(Note: [OPENCODE_HANDOFF.md](./OPENCODE_HANDOFF.md) is preserved as a historical pre-implementation specification and is superseded by the documents above.)*

## Agent Roles
- **Antigravity:** Primary implementation agent (architecture, frontend, UI/UX, animations, Playwright testing).
- **OpenCode:** Independent engineering reviewer (architecture, code quality, security, accessibility, performance) and secondary developer when explicitly assigned.

## Mandatory Rules
1. Check `.agent-comms/MESSAGES.md`, `.agent-comms/TASK_BOARD.md`, and both `*_STATUS.md` files before modifying any files.
2. Declare active file ownership in your `*_STATUS.md` file; never edit the same files simultaneously.
3. Follow the approved Dark Institutional Editorial + Electric Lime design system (`#0B0614`, `#171323`, `#211B30`, `#B7F000`, `#D4FF45`) with WCAG 2.1 AA contrast in both dark and light themes.
4. Standardize on Tailwind CSS v4 CSS-first `@theme` in `src/styles/globals.css` (no legacy `tailwind.config.*`).
5. Never fabricate club statistics, team members, photographs, events, or achievements.
6. Never commit applicant PII, student IDs, or secrets to Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
