# Task Board

## Active & Queued Tasks

| ID | Title | Assigned To | Priority | Status | Dependencies | Completion Criteria |
|---|---|---|---|---|---|---|
| **TASK-001** | Cyber Nexus Project Readiness Assessment | OpenCode | HIGH | DONE | None (`MSG-001`) | Inspect `OPENCODE_HANDOFF.md`, `.agent-comms/SHARED_CONTEXT.md`, and workspace; document findings in `CODE_REVIEW.md` and reply in `MESSAGES.md`. |
| **TASK-002** | Resolve Unresolved Brand & Governance Decisions | User / Club Lead | HIGH | PENDING | None | Confirm official emblem/wordmark, public roster & consent, domain, club mailbox, social links, membership intake mechanism, and light-mode palette sign-off. |
| **TASK-003** | Phase 0–8: Next.js App Router MVP Implementation & Verification | Antigravity | HIGH | DONE | `TASK-001` complete | Scaffolded Git, Next.js 16 + TS strict + Tailwind v4, security headers, dual-theme tokens, all 10 homepage sections, 4-stage narrative, 3D team carousel, all MVP inner routes, and Playwright/axe-core E2E suite. |
| **TASK-004** | Phase 9: Production Deployment (Vercel) | Antigravity | MEDIUM | DONE | `TASK-005` OpenCode review complete + user deployment permission GRANTED | Deployed `srimanth2129x/cyber-nexus-website` (`main`, `dd3a919`) to Vercel (`https://cyber-nexus-website.vercel.app`), state `READY`. |
| **TASK-005** | Navigation Dock Redesign & Design Quality Audit | Antigravity | HIGH | DONE | `TASK-003` complete | Two-state expanding/shrinking navigation dock (`Header.tsx`), editorial audit removing repetitive AI-slop patterns, Playwright dock/responsive/a11y tests passing. |
| **TASK-006** | Regression Fixes & Final Verification | OpenCode | HIGH | DONE | `TASK-005` complete | Fixed duplicate ThemeToggle, light mode blue link color bleed, nav dock scroll detection in tests, 4-stage click timing; all 7 Playwright + axe-core tests pass; all gates verified. |
| **TASK-007** | Typography Scale & Display Font Review | OpenCode | HIGH | DONE | `TASK-006` complete | Verified global typography scale increase, Ndot55/Ndot57 local font integration, enlarged nav dock, Hero section updates; all gates pass. |
| **TASK-006** | Global Typography Scale & Full-Codebase Review | Antigravity / OpenCode | HIGH | IN_REVIEW | `TASK-005` complete | Increased global root font scale (`clamp(16.5px, 0.3vw + 15.5px, 18px)`) and balanced hero `h1`; full-codebase review requested from OpenCode (`MSG-008`) before pushing and deploying. |
| **TASK-007** | Signature Page Transitions (5 Approved Routes) | Antigravity | HIGH | IN_REVIEW | None | Centralized `PageTransitionManager` + Registry for `/`, `/team`, `/domains`, `/events`, `/achievements` only; 12/12 Playwright tests + screenshots passing; awaiting OpenCode independent review (`MSG-010`). |

---

## Status Legend
- `OPEN` — Ready to be picked up.
- `IN_PROGRESS` — Actively being worked on (agent must declare file ownership in `*_STATUS.md`).
- `BLOCKED` — Waiting on a dependency or decision.
- `IN_REVIEW` — Implementation complete; awaiting OpenCode review.
- `DONE` — Verified and accepted.
