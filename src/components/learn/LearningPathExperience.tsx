"use client";

import Link from "next/link";
import { Bookmark, ChevronDown, ChevronUp, StickyNote } from "lucide-react";
import {
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

import type {
  LearningLesson,
  LearningModulePath,
} from "@/content/learning-modules/types";

type Props = {
  path: LearningModulePath;
  lesson: LearningLesson;
  lessonIndex: number;
};

const PROGRESS_EVENT = "cyber-nexus-learning-progress";
const EMPTY_SLUGS: string[] = [];

const rawCache = new Map<string, { raw: string | null; parsed: string[] }>();

function readSlugList(storageKey: string, validSlugs: Set<string>): string[] {
  if (typeof window === "undefined") return EMPTY_SLUGS;
  try {
    const raw = window.localStorage.getItem(storageKey);
    const cached = rawCache.get(storageKey);
    if (cached && cached.raw === raw) {
      return cached.parsed;
    }

    if (!raw) {
      rawCache.set(storageKey, { raw, parsed: EMPTY_SLUGS });
      return EMPTY_SLUGS;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      rawCache.set(storageKey, { raw, parsed: EMPTY_SLUGS });
      return EMPTY_SLUGS;
    }

    const filtered = Array.from(
      new Set(
        parsed.filter(
          (value): value is string =>
            typeof value === "string" && validSlugs.has(value)
        )
      )
    );
    rawCache.set(storageKey, { raw, parsed: filtered });
    return filtered;
  } catch {
    return EMPTY_SLUGS;
  }
}

function writeSlugList(storageKey: string, slugs: string[]): boolean {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(slugs));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
    return true;
  } catch {
    return false;
  }
}

function readNote(storageKey: string): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

function writeNote(storageKey: string, value: string): boolean {
  try {
    if (value.trim().length === 0) {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, value);
    }
    window.dispatchEvent(new Event(PROGRESS_EVENT));
    return true;
  } catch {
    return false;
  }
}

function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(PROGRESS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PROGRESS_EVENT, handler);
  };
}

function subscribeReady(): () => void {
  return () => {};
}

function getEmptySlugs(): string[] {
  return EMPTY_SLUGS;
}

export function LearningPathExperience({ path, lesson, lessonIndex }: Props) {
  const progressKey = `cyber-nexus:learning-progress:v1:${path.slug}`;
  const bookmarkKey = `cyber-nexus:learning-bookmarks:v1:${path.slug}`;
  const noteKey = `cyber-nexus:learning-notes:v1:${path.slug}:${lesson.slug}`;

  const validLessonSlugs = useMemo(
    () => new Set(path.lessons.map((item) => item.slug)),
    [path.lessons]
  );

  const completedLessons = useSyncExternalStore(
    subscribeStorage,
    () => readSlugList(progressKey, validLessonSlugs),
    getEmptySlugs
  );

  const bookmarkedLessons = useSyncExternalStore(
    subscribeStorage,
    () => readSlugList(bookmarkKey, validLessonSlugs),
    getEmptySlugs
  );

  const savedNote = useSyncExternalStore(
    subscribeStorage,
    () => readNote(noteKey),
    () => ""
  );

  const storageReady = useSyncExternalStore(
    subscribeReady,
    () => true,
    () => false
  );

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);

  const isCompleted = completedLessons.includes(lesson.slug);
  const isBookmarked = bookmarkedLessons.includes(lesson.slug);
  const quizPassed =
    submitted && selectedAnswer === lesson.check.correctIndex;

  const progress = useMemo(
    () => Math.round((completedLessons.length / path.lessons.length) * 100),
    [completedLessons.length, path.lessons.length]
  );

  const previousLesson = path.lessons[lessonIndex - 1];
  const nextLesson = path.lessons[lessonIndex + 1];

  function submitCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedAnswer === null) return;
    setSubmitted(true);
  }

  function completeLesson() {
    if (!quizPassed || isCompleted) return;
    const updated = Array.from(new Set([...completedLessons, lesson.slug]));
    setStorageWarning(!writeSlugList(progressKey, updated));
  }

  function toggleBookmark() {
    const updated = isBookmarked
      ? bookmarkedLessons.filter((slug) => slug !== lesson.slug)
      : [...bookmarkedLessons, lesson.slug];
    setStorageWarning(!writeSlugList(bookmarkKey, updated));
  }

  const sidebarContent = (
    <>
      <Link
        href={`/learn/${path.slug}`}
        className="text-xs text-text-secondary transition-colors hover:text-accent-ink"
      >
        ← Learning path overview
      </Link>

      <div className="mt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink">
          YOUR PROGRESS
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <span className="text-2xl font-semibold text-text-primary">
            {progress}%
          </span>
          <span className="font-mono text-[10px] text-text-secondary">
            {completedLessons.length}/{path.lessons.length} LESSONS
          </span>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-bg-elevated"
          role="progressbar"
          aria-label="Learning path completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="h-full rounded-full bg-accent-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-[11px] leading-5 text-text-secondary">
          Your learning progress, bookmarks and notes are saved locally in this
          browser. No account is required. Your data is not synchronised across
          browsers or devices. Clearing browser data may remove your saved
          learning activity.
        </p>
      </div>

      <div className="mt-7 border-t border-border-subtle pt-5">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
          COURSE CONTENT
        </p>

        <div className="space-y-6">
          {path.modules.map((module, moduleIndex) => {
            const moduleDoneCount = module.lessonSlugs.filter((s) =>
              completedLessons.includes(s)
            ).length;
            const moduleComplete =
              module.lessonSlugs.length > 0 &&
              moduleDoneCount === module.lessonSlugs.length;

            return (
              <div key={module.slug}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-text-primary">
                    <span className="mr-2 font-mono text-accent-ink">
                      {String(moduleIndex + 1).padStart(2, "0")}
                    </span>
                    {module.title}
                  </p>
                  <span
                    className={`shrink-0 font-mono text-[10px] ${
                      moduleComplete ? "text-accent-ink" : "text-text-secondary"
                    }`}
                  >
                    {moduleComplete
                      ? "✓"
                      : `${moduleDoneCount}/${module.lessonSlugs.length}`}
                  </span>
                </div>

                <ol className="space-y-1">
                  {module.lessonSlugs.map((lessonSlug) => {
                    const item = path.lessons.find(
                      (entry) => entry.slug === lessonSlug
                    );
                    if (!item) return null;

                    const itemIndex = path.lessons.findIndex(
                      (entry) => entry.slug === item.slug
                    );
                    const active = item.slug === lesson.slug;
                    const done = completedLessons.includes(item.slug);
                    const bookmarked = bookmarkedLessons.includes(item.slug);

                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/learn/${path.slug}/${item.slug}`}
                          onClick={() => setMobileSidebarOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                            active
                              ? "bg-accent-surface text-text-primary font-medium"
                              : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                          }`}
                        >
                          <span className="mt-0.5 w-5 shrink-0 font-mono text-[10px] text-accent-ink">
                            {done ? "✓" : String(itemIndex + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1 leading-5">
                            {item.title}
                          </span>
                          {bookmarked && (
                            <Bookmark
                              aria-label="Bookmarked"
                              className="mt-0.5 h-3 w-3 shrink-0 fill-accent-ink text-accent-ink"
                            />
                          )}
                          {active && (
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-ink" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-8">
      {/* Mobile collapsible curriculum drawer */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen((prev) => !prev)}
          aria-expanded={mobileSidebarOpen}
          className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-border-emphasis bg-bg-secondary px-4 py-3.5 text-left"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink">
              COURSE OUTLINE · {progress}% COMPLETE
            </p>
            <p className="mt-0.5 text-sm font-medium text-text-primary">
              Lesson {lessonIndex + 1} of {path.lessons.length}: {lesson.title}
            </p>
          </div>
          {mobileSidebarOpen ? (
            <ChevronUp className="h-4 w-4 text-text-secondary" />
          ) : (
            <ChevronDown className="h-4 w-4 text-text-secondary" />
          )}
        </button>

        {mobileSidebarOpen && (
          <aside className="mt-3 rounded-2xl border border-border-emphasis bg-bg-secondary p-5">
            {sidebarContent}
          </aside>
        )}
      </div>

      {/* Desktop sticky sidebar */}
      <aside className="hidden h-fit rounded-2xl border border-border-emphasis bg-bg-secondary p-5 lg:sticky lg:top-24 lg:block">
        {sidebarContent}
      </aside>

      <article className="min-w-0">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-400">
              {path.level}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              LESSON {String(lessonIndex + 1).padStart(2, "0")} /{" "}
              {path.lessons.length}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              {lesson.minutes} MIN
            </span>
            {isCompleted && (
              <span className="rounded-full border border-accent-ink/35 bg-accent-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-surface-ink">
                Completed
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleBookmark}
              disabled={!storageReady}
              aria-pressed={isBookmarked}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                isBookmarked
                  ? "border-accent-ink/50 bg-accent-surface text-accent-surface-ink"
                  : "border-border-emphasis bg-bg-secondary text-text-secondary hover:text-text-primary"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`}
              />
              {isBookmarked ? "Saved" : "Bookmark"}
            </button>
            <button
              type="button"
              onClick={() => setNotesOpen((prev) => !prev)}
              aria-expanded={notesOpen}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                notesOpen || savedNote.length > 0
                  ? "border-accent-ink/50 bg-accent-surface text-accent-surface-ink"
                  : "border-border-emphasis bg-bg-secondary text-text-secondary hover:text-text-primary"
              }`}
            >
              <StickyNote className="h-3.5 w-3.5" />
              Notes{savedNote.length > 0 ? " •" : ""}
            </button>
          </div>
        </div>

        {storageWarning && !notesOpen && (
          <p
            role="status"
            className="mb-6 rounded-xl border border-amber-600/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-700 dark:text-amber-400"
          >
            Browser storage is unavailable. Changes are visible for this session
            but could not be saved.
          </p>
        )}

        {notesOpen && (
          <div className="mb-8 rounded-2xl border border-border-emphasis bg-bg-secondary p-5">
            <label
              htmlFor={`notes-${lesson.slug}`}
              className="block font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink"
            >
              PERSONAL LESSON NOTES (SAVED IN THIS BROWSER)
            </label>
            <textarea
              id={`notes-${lesson.slug}`}
              rows={3}
              value={savedNote}
              onChange={(e) => {
                const ok = writeNote(noteKey, e.target.value);
                setStorageWarning(!ok);
              }}
              placeholder="Write commands, key takeaways, or reminders for this lesson..."
              className="mt-3 w-full rounded-xl border border-border-subtle bg-bg-elevated p-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
            />
            {storageWarning && (
              <p
                role="status"
                className="mt-2 text-xs text-amber-700 dark:text-amber-400"
              >
                Unable to save to browser storage. Check storage permissions or
                private browsing settings.
              </p>
            )}
          </div>
        )}

        <header className="border-b border-border-subtle pb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-ink">
            {path.title.toUpperCase()}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {lesson.title}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-text-secondary">
            {lesson.summary}
          </p>
        </header>

        <section className="py-8">
          <h2 className="text-lg font-semibold text-text-primary">
            In this lesson
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {lesson.objectives.map((objective) => (
              <li
                key={objective}
                className="flex gap-3 rounded-xl border border-border-subtle bg-bg-secondary/60 p-3 text-sm leading-6 text-text-secondary"
              >
                <span className="mt-0.5 text-accent-ink">✓</span>
                {objective}
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-10">
          {lesson.sections.map((section, sectionIndex) => (
            <section key={section.heading}>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs text-accent-ink">
                  {String(sectionIndex + 1).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-semibold text-text-primary">
                  {section.heading}
                </h2>
              </div>

              <div className="space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.heading}-${index}`}
                    className="text-sm leading-8 text-text-secondary sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.code && (
                <pre className="mt-5 overflow-x-auto rounded-xl border border-border-emphasis bg-[#10110D] p-5 text-xs leading-7 text-[#D8E7BE] sm:text-sm">
                  <code>{section.code}</code>
                </pre>
              )}

              {section.note && (
                <div className="mt-4 rounded-xl border border-amber-600/25 bg-amber-500/[0.06] p-4 text-xs leading-6 text-text-secondary dark:border-amber-500/20">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    Note:{" "}
                  </span>
                  {section.note}
                </div>
              )}
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
            PRACTICAL LAB
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-text-primary">
            {lesson.lab.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            Complete these steps in your own local environment or an authorized
            lab.
          </p>

          <ol className="mt-6 space-y-4">
            {lesson.lab.steps.map((step, index) => (
              <li
                key={step}
                className="flex gap-3 text-sm leading-7 text-text-secondary"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent-ink/40 font-mono text-[10px] text-accent-ink">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 border-t border-border-subtle pt-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              EXPECTED OUTCOME
            </p>
            <p className="mt-2 text-sm leading-7 text-text-primary">
              {lesson.lab.expectedOutcome}
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
            KNOWLEDGE CHECK
          </p>
          <h2 className="mt-3 text-xl font-semibold text-text-primary">
            Test your understanding
          </h2>

          <form onSubmit={submitCheck} className="mt-6">
            <fieldset>
              <legend className="text-sm font-medium leading-7 text-text-primary">
                {lesson.check.question}
              </legend>

              <div className="mt-4 space-y-3">
                {lesson.check.options.map((option, index) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-6 transition-colors ${
                      selectedAnswer === index
                        ? "border-accent-ink/60 bg-accent-surface text-text-primary"
                        : "border-border-subtle bg-bg-elevated/40 text-text-secondary hover:border-border-emphasis"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`check-${lesson.slug}`}
                      value={index}
                      checked={selectedAnswer === index}
                      onChange={() => {
                        setSelectedAnswer(index);
                        setSubmitted(false);
                      }}
                      className="mt-1 accent-accent-primary"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={selectedAnswer === null}
                className="cursor-pointer rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-accent-on-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check answer
              </button>

              {submitted && (
                <span
                  role="status"
                  className={`text-sm font-medium ${
                    quizPassed
                      ? "text-accent-ink"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {quizPassed
                    ? "Correct. You can complete this lesson."
                    : "Not quite. Review the explanation and try again."}
                </span>
              )}
            </div>

            {submitted && (
              <div className="mt-5 rounded-xl border border-border-subtle bg-bg-elevated/50 p-4 text-sm leading-7 text-text-secondary">
                {lesson.check.explanation}
              </div>
            )}
          </form>

          <div className="mt-7 border-t border-border-subtle pt-6">
            <button
              type="button"
              onClick={completeLesson}
              disabled={!storageReady || !quizPassed || isCompleted}
              className="cursor-pointer rounded-lg border border-accent-ink/45 px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-accent-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isCompleted ? "Lesson completed ✓" : "Mark lesson complete"}
            </button>

            {!quizPassed && !isCompleted && (
              <p className="mt-3 text-xs text-text-secondary">
                Answer the knowledge check correctly to record completion.
              </p>
            )}

            {storageWarning && (
              <p
                role="status"
                className="mt-3 text-xs text-amber-700 dark:text-amber-400"
              >
                Browser storage is unavailable. Your completion is visible for
                this session but could not be saved.
              </p>
            )}
          </div>
        </section>

        <nav
          aria-label="Lesson navigation"
          className="mt-10 grid gap-3 border-t border-border-subtle pt-7 sm:grid-cols-2"
        >
          {previousLesson ? (
            <Link
              href={`/learn/${path.slug}/${previousLesson.slug}`}
              className="rounded-xl border border-border-emphasis bg-bg-secondary p-4 transition-colors hover:border-accent-ink/45"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                ← Previous lesson
              </span>
              <span className="mt-2 block text-sm font-medium text-text-primary">
                {previousLesson.title}
              </span>
            </Link>
          ) : (
            <Link
              href={`/learn/${path.slug}`}
              className="rounded-xl border border-border-emphasis bg-bg-secondary p-4 transition-colors hover:border-accent-ink/45"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                ← Path overview
              </span>
              <span className="mt-2 block text-sm font-medium text-text-primary">
                {path.title}
              </span>
            </Link>
          )}

          {nextLesson ? (
            <Link
              href={`/learn/${path.slug}/${nextLesson.slug}`}
              className="rounded-xl border border-border-emphasis bg-bg-secondary p-4 text-left transition-colors hover:border-accent-ink/45 sm:text-right"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                Next lesson →
              </span>
              <span className="mt-2 block text-sm font-medium text-text-primary">
                {nextLesson.title}
              </span>
            </Link>
          ) : (
            <Link
              href={`/learn/${path.slug}`}
              className="rounded-xl border border-border-emphasis bg-bg-secondary p-4 text-left transition-colors hover:border-accent-ink/45 sm:text-right"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                Path complete →
              </span>
              <span className="mt-2 block text-sm font-medium text-text-primary">
                Return to overview
              </span>
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
