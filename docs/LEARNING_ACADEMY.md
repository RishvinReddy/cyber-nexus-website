# Learning Academy Architecture & Authoring Guide

The **Cyber Nexus Learning Academy** is a public, account-free learning platform built into `/learn`. Students can browse learning paths, study lessons, complete knowledge checks, bookmark lessons, write personal notes, and track progress without creating an account or logging in.

---

## 1. Key Components

- **Catalogue & Dashboard (`src/components/learn/LearnCatalog.tsx`):**
  - Displays overall authored progress, **Continue Learning** resume card (pointing to the next unfinished lesson or first lesson), search across paths/modules/lessons, and filters by domain, difficulty (`beginner`, `intermediate`, `advanced`), and completion status.
  - Distinguishes between **Available** paths (present in `authoredLearningPaths`) and **Planned** paths (`Coming soon` if not yet authored).
- **Path & Lesson Experience (`src/components/learn/LearningPathExperience.tsx`):**
  - Renders both `/learn/[slug]` (overview, prerequisites, outcomes, lab safety note, and module list) and `/learn/[slug]/[lessonSlug]` (lesson sections, code blocks, practical lab steps, knowledge-check quiz, bookmarks, personal notes, previous/next navigation, and desktop/mobile curriculum sidebar).

---

## 2. Browser-Local Persistence (`localStorage`)

All student activity is stored strictly in the visitor's current browser using `localStorage` and synchronized via `useSyncExternalStore`:

| Data Type | `localStorage` Key Pattern |
| --- | --- |
| Completed lesson slugs | `cyber-nexus:learning-progress:v1:<slug>` |
| Bookmarked lesson slugs | `cyber-nexus:learning-bookmarks:v1:<slug>` |
| Personal lesson notes | `cyber-nexus:learning-notes:v1:<slug>:<lessonSlug>` |

### Important Limitations

- **No Cyber Nexus account is required.**
- **Browser-local only:** Data stays in the current browser on the current device and does **not** synchronize across devices or browsers.
- **No cloud backup:** Clearing browser site data removes saved progress, bookmarks, and notes.
- **No sensitive input:** Visitors should not enter passwords, student IDs, or sensitive personal information into lesson notes.
- **Storage resilience:** Corrupted JSON or blocked `localStorage` (`SecurityError`) is handled gracefully without crashing the page.

---

## 3. Quiz & Completion Behaviour

- Each lesson includes a `check` object (`question`, `options`, `correctIndex`, `explanation`).
- Selecting and submitting the correct answer records the lesson slug into `cyber-nexus:learning-progress:v1:<slug>` (deduplicated) and updates the path and dashboard progress indicators.
- Navigating between sibling lessons resets transient quiz-selection UI state cleanly.

---

## 4. Authoring & Editing Curriculum Content

### Types & Registry

- **Data types:** Defined in [src/content/learning-modules/types.ts](../src/content/learning-modules/types.ts):
  - `LearningModulePath`: `slug`, `title`, `level` (`"beginner" | "intermediate" | "advanced"`), `category`, `summary`, `description`, `prerequisites`, `outcomes`, `labSafety`, `modules`, `lessons`.
  - `LearningModule`: `slug`, `title`, `description`, `lessonSlugs`.
  - `LearningLesson`: `slug`, `title`, `summary`, `minutes`, `objectives`, `sections`, `lab`, `check`.
- **Catalogue index:** [src/content/learning-paths.ts](../src/content/learning-paths.ts) lists path catalogue metadata.
- **Authored registry:** [src/content/learning-modules/index.ts](../src/content/learning-modules/index.ts) exports `authoredLearningPaths` and helper lookups.

### Authoring Requirements

1. Every lesson must have:
   - `minutes > 0`
   - `objectives.length >= 2`
   - `sections.length >= 1` (each with non-empty `heading` and `paragraphs`)
   - `lab.steps.length >= 2` and non-empty `lab.expectedOutcome`
   - `check.options.length >= 3`, valid `correctIndex`, and non-empty `explanation`
2. `modules.flatMap((m) => m.lessonSlugs)` must match `lessons.map((l) => l.slug)` in exact 1:1 order with unique slugs.
3. Practical labs must remain safe, local/sandbox-only, and educational—never targeting external or university infrastructure.

---

## 5. Validation & Testing

Run the following after any curriculum edit:

```bash
npm run content:validate
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Playwright tests in `tests/e2e/learning/` cover onboarding, search/filters, navigation, quiz completion, progress persistence, bookmarks, notes, responsive drawers, storage resilience, account-free network checks, and route coverage across all authored paths.
