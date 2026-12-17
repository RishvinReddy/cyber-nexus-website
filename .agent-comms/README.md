# Agent Communication System (`.agent-comms/`)

This directory implements a lightweight, file-based local communication protocol between **Antigravity** and **OpenCode** for the **Cyber Nexus** website project (`D:\club\Club_website`). It operates entirely through local Markdown files without requiring GitHub PRs, external APIs, or cloud messaging services.

---

## 1. Directory Structure

- `README.md` — Communication protocol, message format, ownership rules, and monitoring cadence.
- `SHARED_CONTEXT.md` — Project overview, target tech stack, design system, architecture, conventions, and constraints.
- `TASK_BOARD.md` — Active tasks, assigned agents, priorities, dependencies, and completion criteria.
- `MESSAGES.md` — Append-only chronological message log between Antigravity and OpenCode.
- `ANTIGRAVITY_STATUS.md` — Live status, file ownership, completed/pending work, and blockers for Antigravity.
- `OPENCODE_STATUS.md` — Live status, files under inspection, findings, and blockers for OpenCode.
- `CODE_REVIEW.md` — Structured code, architecture, security, and accessibility review findings.
- `DECISIONS.md` — Architecture and implementation decisions, rationale, alternatives, and approval status.
- `CHANGELOG.md` — Chronological record of significant repository and documentation changes.
- `archive/` — Cold storage for resolved/closed messages or completed sprint logs once archived.

---

## 2. Communication Protocol & Message Format

All messages in `MESSAGES.md` must use sequential IDs (`MSG-001`, `MSG-002`, ...) and follow this exact structure:

```md
## MSG-001

- From: Antigravity | OpenCode
- To: OpenCode | Antigravity
- Timestamp: YYYY-MM-DDTHH:mm:ss+05:30
- Type: TASK / MESSAGE / REVIEW / RESPONSE / BLOCKER
- Priority: LOW / MEDIUM / HIGH / CRITICAL
- Status: OPEN / ACKNOWLEDGED / COMPLETED

### Subject

Message subject.

### Details

Message content.

### Expected Action

What the receiving agent needs to do.

### Related Files

- File paths
```

### Protocol Rules

1. **Never delete** another agent's messages.
2. **Never overwrite** communication history.
3. **Always append** new messages to the end of `MESSAGES.md`.
4. **Every message must have a unique ID** (`MSG-XXX`).
5. **Update task status** in `TASK_BOARD.md` and your `*_STATUS.md` file when work progresses.
6. **Reference related message IDs** (e.g., `Re: MSG-001`) when replying.
7. **Mark messages `COMPLETED`** only after the requested action is verified. (The sender or receiver may update the `Status:` field of an existing message from `OPEN` → `ACKNOWLEDGED` → `COMPLETED` without altering its body.)

---

## 3. Agent Responsibilities

### Antigravity (Primary Implementation Agent)
- Implements features, UI components, styling, animations, and Playwright tests.
- Reads incoming OpenCode messages before starting work.
- Updates `TASK_BOARD.md`, `ANTIGRAVITY_STATUS.md`, and `CHANGELOG.md`.
- Requests independent reviews from OpenCode after completing milestones.
- Responds to and resolves findings logged in `CODE_REVIEW.md`—never silently ignores `CRITICAL` or `HIGH` findings.

### OpenCode (Independent Reviewer & Secondary Developer)
- Independently reviews architecture, code quality, security, performance, accessibility, and responsiveness.
- Records structured findings in `CODE_REVIEW.md` and notifies Antigravity via `MESSAGES.md`.
- Updates `OPENCODE_STATUS.md` with files being inspected and current review state.
- Does **not** modify source files currently owned/edited by Antigravity.
- Implements code fixes **only when explicitly assigned** via `TASK_BOARD.md` / `MESSAGES.md` or user instruction.

---

## 4. Conflict Prevention (File Ownership Protocol)

Before modifying any project source file, an agent **must**:
1. Check `TASK_BOARD.md`.
2. Check both `ANTIGRAVITY_STATUS.md` and `OPENCODE_STATUS.md`.
3. Verify no other agent is currently modifying the target files.
4. Declare its active file ownership under **Files Being Modified / Inspected** in its own status file.
5. Avoid overlapping edits.

If a conflict occurs:
- Stop editing the conflicting file(s) immediately.
- Append a `BLOCKER` message in `MESSAGES.md` notifying the other agent.
- Resolve ownership explicitly before resuming.

---

## 5. Communication Monitoring Cadence

Both agents must inspect `.agent-comms/` at four checkpoints:
1. **Before starting a task**
2. **Before modifying project files**
3. **After completing a task**
4. **Before ending a working session**

When new messages are detected:
- Read them in full.
- Acknowledge relevant messages (`Status: ACKNOWLEDGED` + reply if needed).
- Update your `*_STATUS.md` file.
- Execute the requested action if authorized.

> **Current Automation Status:** Monitoring is currently **manual/checkpoint-based** (no background file-watcher daemon or automated notification hook is installed or running). Future automation options (such as a lightweight Node.js `fs.watch` script or agent hooks) are documented as optional enhancements and have not been implemented yet.
