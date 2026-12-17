"use client";

import Link from "next/link";
import { Bookmark, Clock, Compass, PlayCircle } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  authoredLearningPaths,
  getAuthoredLearningPath,
  getTotalMinutes,
  totalAuthoredLessons,
} from "@/content/learning-modules";
import {
  learningCategories,
  learningPaths,
  totalLessons,
  type LearningLevel,
} from "@/content/learning-paths";

type LevelFilter = "all" | LearningLevel;
type StatusFilter = "all" | "available" | "in-progress" | "completed";

interface PathProgressSnapshot {
  completed: string[];
  bookmarks: string[];
}

type DashboardProgressMap = Record<string, PathProgressSnapshot>;

const PROGRESS_EVENT = "cyber-nexus-learning-progress";
const EMPTY_SNAPSHOT: DashboardProgressMap = {};

let cachedSignature: string | null = null;
let cachedSnapshot: DashboardProgressMap = EMPTY_SNAPSHOT;

function safeParseSlugList(raw: string | null, validSlugs: Set<string>): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed.filter(
          (v): v is string => typeof v === "string" && validSlugs.has(v)
        )
      )
    );
  } catch {
    return [];
  }
}

function readAllProgress(): DashboardProgressMap {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;

  try {
    const parts: string[] = [];
    const next: DashboardProgressMap = {};

    for (const path of authoredLearningPaths) {
      const pKey = `cyber-nexus:learning-progress:v1:${path.slug}`;
      const bKey = `cyber-nexus:learning-bookmarks:v1:${path.slug}`;
      const rawP = window.localStorage.getItem(pKey);
      const rawB = window.localStorage.getItem(bKey);
      parts.push(`${path.slug}:${rawP ?? ""}|${rawB ?? ""}`);

      const validSlugs = new Set(path.lessons.map((l) => l.slug));
      const completed = safeParseSlugList(rawP, validSlugs);
      const bookmarks = safeParseSlugList(rawB, validSlugs);

      next[path.slug] = { completed, bookmarks };
    }

    const signature = parts.join(";");
    if (signature === cachedSignature) {
      return cachedSnapshot;
    }
    cachedSignature = signature;
    cachedSnapshot = next;
    return cachedSnapshot;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function subscribeProgress(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(PROGRESS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PROGRESS_EVENT, handler);
  };
}

function getServerSnapshot(): DashboardProgressMap {
  return EMPTY_SNAPSHOT;
}

const levelStyles: Record<LearningLevel, string> = {
  beginner:
    "border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-400",
  intermediate:
    "border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-500/25 dark:text-amber-400",
  advanced:
    "border-rose-600/30 bg-rose-500/10 text-rose-700 dark:border-rose-500/25 dark:text-rose-400",
};

const levels: { value: LevelFilter; label: string }[] = [
  { value: "all", label: "All levels" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const RECOMMENDED_SLUGS = [
  "linux-system-basics",
  "python-basics",
  "network-basics",
  "security-basics",
] as const;

const pathNumbers = new Map<string, string>(
  learningPaths.map(
    (path, index) => [path.slug, String(index + 1).padStart(2, "0")] as const
  )
);

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

export function LearnCatalog() {
  const progressMap = useSyncExternalStore(
    subscribeProgress,
    readAllProgress,
    getServerSnapshot
  );

  const [search, setSearch] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const normalizedSearch = search.trim().toLowerCase();

  // Compute overall learning dashboard metrics
  const {
    overallCompletedCount,
    overallPercent,
    inProgressPathCount,
    completedPathCount,
    continueTarget,
    bookmarkedLessons,
  } = useMemo(() => {
    let totalDone = 0;
    let startedPaths = 0;
    let donePaths = 0;

    let resumeCandidate: {
      pathTitle: string;
      pathSlug: string;
      pathLevel: LearningLevel;
      lessonSlug: string;
      lessonTitle: string;
      lessonNumber: number;
      totalLessonsInPath: number;
      moduleTitle: string;
      minutes: number;
      completedInPath: number;
      isResuming: boolean;
    } | null = null;

    const savedBookmarks: Array<{
      pathSlug: string;
      pathTitle: string;
      lessonSlug: string;
      lessonTitle: string;
    }> = [];

    for (const path of authoredLearningPaths) {
      const snap = progressMap[path.slug];
      const completed = snap?.completed ?? [];
      const bookmarks = snap?.bookmarks ?? [];

      totalDone += completed.length;
      if (completed.length > 0 && completed.length < path.lessons.length) {
        startedPaths += 1;
      }
      if (completed.length >= path.lessons.length && path.lessons.length > 0) {
        donePaths += 1;
      }

      if (
        !resumeCandidate &&
        completed.length > 0 &&
        completed.length < path.lessons.length
      ) {
        const nextIdx = path.lessons.findIndex(
          (l) => !completed.includes(l.slug)
        );
        const nextLesson = nextIdx >= 0 ? path.lessons[nextIdx] : undefined;
        if (nextLesson) {
          const mod = path.modules.find((m) =>
            m.lessonSlugs.includes(nextLesson.slug)
          );
          resumeCandidate = {
            pathTitle: path.title,
            pathSlug: path.slug,
            pathLevel: path.level,
            lessonSlug: nextLesson.slug,
            lessonTitle: nextLesson.title,
            lessonNumber: nextIdx + 1,
            totalLessonsInPath: path.lessons.length,
            moduleTitle: mod?.title ?? path.category,
            minutes: nextLesson.minutes,
            completedInPath: completed.length,
            isResuming: true,
          };
        }
      }

      for (const bSlug of bookmarks) {
        const lesson = path.lessons.find((l) => l.slug === bSlug);
        if (lesson) {
          savedBookmarks.push({
            pathSlug: path.slug,
            pathTitle: path.title,
            lessonSlug: lesson.slug,
            lessonTitle: lesson.title,
          });
        }
      }
    }

    if (!resumeCandidate) {
      const starterPath = authoredLearningPaths[0];
      const starterLesson = starterPath?.lessons[0];
      const starterMod = starterPath?.modules[0];
      if (starterPath && starterLesson) {
        const starterCompleted =
          progressMap[starterPath.slug]?.completed.length ?? 0;
        resumeCandidate = {
          pathTitle: starterPath.title,
          pathSlug: starterPath.slug,
          pathLevel: starterPath.level,
          lessonSlug: starterLesson.slug,
          lessonTitle: starterLesson.title,
          lessonNumber: 1,
          totalLessonsInPath: starterPath.lessons.length,
          moduleTitle: starterMod?.title ?? starterPath.category,
          minutes: starterLesson.minutes,
          completedInPath: starterCompleted,
          isResuming: false,
        };
      }
    }

    const percent =
      totalAuthoredLessons > 0
        ? Math.round((totalDone / totalAuthoredLessons) * 100)
        : 0;

    return {
      overallCompletedCount: totalDone,
      overallPercent: percent,
      inProgressPathCount: startedPaths,
      completedPathCount: donePaths,
      continueTarget: resumeCandidate,
      bookmarkedLessons: savedBookmarks,
    };
  }, [progressMap]);

  const filteredCategories = useMemo(() => {
    return learningCategories
      .filter(
        (category) =>
          selectedCategory === "all" || category.slug === selectedCategory
      )
      .map((category) => ({
        ...category,
        paths: category.paths.filter((path) => {
          const authored = getAuthoredLearningPath(path.slug);
          const completedCount = progressMap[path.slug]?.completed.length ?? 0;

          if (statusFilter === "available" && !authored) return false;
          if (
            statusFilter === "in-progress" &&
            (!authored || completedCount === 0)
          ) {
            return false;
          }
          if (
            statusFilter === "completed" &&
            (!authored || completedCount < authored.lessons.length)
          ) {
            return false;
          }

          const matchesLevel =
            selectedLevel === "all" || path.level === selectedLevel;

          const authoredTerms = authored
            ? [
                ...authored.modules.map((m) => m.title),
                ...authored.lessons.map((l) => l.title),
              ]
            : [];

          const searchableContent = [
            path.title,
            path.description,
            category.title,
            ...authoredTerms,
          ]
            .join(" ")
            .toLowerCase();

          const matchesSearch =
            normalizedSearch.length === 0 ||
            searchableContent.includes(normalizedSearch);

          return matchesLevel && matchesSearch;
        }),
      }))
      .filter((category) => category.paths.length > 0);
  }, [
    normalizedSearch,
    progressMap,
    selectedCategory,
    selectedLevel,
    statusFilter,
  ]);

  const visiblePaths = filteredCategories.reduce(
    (total, category) => total + category.paths.length,
    0
  );

  const visibleLessons = filteredCategories.reduce(
    (total, category) =>
      total +
      category.paths.reduce(
        (categoryTotal, path) => categoryTotal + path.lessons,
        0
      ),
    0
  );

  const levelCounts: Record<LevelFilter, number> = {
    all: learningPaths.length,
    beginner: learningPaths.filter((path) => path.level === "beginner").length,
    intermediate: learningPaths.filter(
      (path) => path.level === "intermediate"
    ).length,
    advanced: learningPaths.filter((path) => path.level === "advanced").length,
  };

  const hasFilters =
    search.length > 0 ||
    selectedLevel !== "all" ||
    selectedCategory !== "all" ||
    statusFilter !== "all";

  function clearFilters() {
    setSearch("");
    setSelectedLevel("all");
    setSelectedCategory("all");
    setStatusFilter("all");
  }

  return (
    <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent-ink/[0.025] blur-[130px]"
      />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Learning Dashboard Overview Metrics */}
        <div className="mb-10 grid gap-6 border-b border-border-subtle pb-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-3xl font-semibold text-accent-ink">
              {authoredLearningPaths.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Available Paths ({learningPaths.length} Planned)
            </p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold text-text-primary">
              {totalAuthoredLessons.toString().padStart(3, "0")}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Authored Lessons ({totalLessons} Planned)
            </p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold text-text-primary">
              {overallPercent}%
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Your Progress ({overallCompletedCount}/{totalAuthoredLessons})
            </p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold text-text-primary">
              {bookmarkedLessons.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Saved Bookmarks
            </p>
          </div>
        </div>

        {/* Continue Learning + Recommended Starting Points / Bookmarks */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          {/* Continue Learning Card */}
          {continueTarget && (
            <div className="relative overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8 lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-ink/[0.06] blur-3xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
                  <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {continueTarget.isResuming
                    ? "CONTINUE LEARNING"
                    : "RECOMMENDED START"}
                </span>
                <span
                  className={`rounded-full border px-3 py-0.5 font-mono text-[9px] uppercase tracking-wider ${levelStyles[continueTarget.pathLevel]}`}
                >
                  {continueTarget.pathLevel}
                </span>
              </div>

              <h2 className="relative mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                {continueTarget.pathTitle}
              </h2>
              <p className="relative mt-2 font-mono text-xs text-text-secondary">
                {continueTarget.moduleTitle} · Lesson{" "}
                {continueTarget.lessonNumber} of{" "}
                {continueTarget.totalLessonsInPath} · ~
                {continueTarget.minutes} min
              </p>
              <p className="relative mt-3 text-base font-medium text-text-primary">
                Next up: {continueTarget.lessonTitle}
              </p>

              <div className="relative mt-5">
                <div className="flex items-center justify-between font-mono text-[10px] text-text-secondary">
                  <span>PATH PROGRESS</span>
                  <span>
                    {continueTarget.completedInPath}/
                    {continueTarget.totalLessonsInPath} LESSONS
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-elevated">
                  <div
                    className="h-full rounded-full bg-accent-primary transition-all duration-500"
                    style={{
                      width: `${Math.round(
                        (continueTarget.completedInPath /
                          continueTarget.totalLessonsInPath) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/learn/${continueTarget.pathSlug}/${continueTarget.lessonSlug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-on-primary transition-opacity hover:opacity-90"
                >
                  {continueTarget.isResuming
                    ? "Resume lesson"
                    : "Start your first lesson"}{" "}
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={`/learn/${continueTarget.pathSlug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-emphasis px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors hover:border-accent-ink/50"
                >
                  Path overview
                </Link>
              </div>
            </div>
          )}

          {/* Right Panel: Bookmarks (when present) or Recommended Starting Points */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-7 lg:col-span-5">
            {bookmarkedLessons.length > 0 ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    SAVED BOOKMARKS
                  </span>
                  <span className="font-mono text-[10px] text-text-secondary">
                    {bookmarkedLessons.length} SAVED
                  </span>
                </div>
                <ul className="mt-4 divide-y divide-border-subtle">
                  {bookmarkedLessons.slice(0, 4).map((item) => (
                    <li key={`${item.pathSlug}/${item.lessonSlug}`}>
                      <Link
                        href={`/learn/${item.pathSlug}/${item.lessonSlug}`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-accent-ink"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-text-primary group-hover:text-accent-ink">
                            {item.lessonTitle}
                          </span>
                          <span className="block font-mono text-[10px] text-text-secondary">
                            {item.pathTitle}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 font-mono text-xs text-text-secondary group-hover:text-accent-ink"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    WHERE TO START
                  </span>
                  <span className="font-mono text-[10px] text-text-secondary">
                    BEGINNER TRACKS
                  </span>
                </div>
                <ul className="mt-4 divide-y divide-border-subtle">
                  {RECOMMENDED_SLUGS.map((slug) => {
                    const p = getAuthoredLearningPath(slug);
                    if (!p) return null;
                    return (
                      <li key={p.slug}>
                        <Link
                          href={`/learn/${p.slug}`}
                          className="group flex items-center justify-between gap-3 py-2.5 transition-colors hover:text-accent-ink"
                        >
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-text-primary group-hover:text-accent-ink">
                              {p.title}
                            </span>
                            <span className="block font-mono text-[10px] text-text-secondary">
                              {p.category} · {p.lessons.length} lessons
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-mono text-xs text-text-secondary group-hover:text-accent-ink"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <p className="mt-4 border-t border-border-subtle pt-4 text-[11px] leading-relaxed text-text-secondary">
              Your learning progress, bookmarks and notes are saved locally in
              this browser. No account is required. Your data is not
              synchronised across browsers or devices. Clearing browser data
              may remove your saved learning activity.
            </p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="mb-10 rounded-2xl border border-border-emphasis bg-bg-secondary p-5 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full flex-1">
              <label
                htmlFor="learn-search"
                className="mb-3 block font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary"
              >
                Search paths, modules, and lessons
              </label>
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                >
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="m16 16 4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  id="learn-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search Linux, Python, subnetting, Wireshark, JWT, EXIF..."
                  className="h-12 w-full rounded-xl border border-border-emphasis bg-bg-elevated pl-11 pr-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/70 focus:border-accent-ink"
                />
              </div>
            </div>

            <div className="w-full lg:w-56">
              <label
                htmlFor="learn-level"
                className="mb-3 block font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary"
              >
                Difficulty level
              </label>
              <select
                id="learn-level"
                value={selectedLevel}
                onChange={(event) =>
                  setSelectedLevel(event.target.value as LevelFilter)
                }
                className="h-12 w-full rounded-xl border border-border-emphasis bg-bg-elevated px-4 text-sm text-text-primary outline-none transition-colors focus:border-accent-ink"
              >
                {levels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Domain filters */}
          <div className="mt-7 border-t border-border-subtle pt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                Explore by domain
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer text-xs font-medium text-accent-ink transition-colors hover:text-text-primary"
                >
                  Clear all filters ×
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                aria-pressed={selectedCategory === "all"}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-wider transition-all ${
                  selectedCategory === "all"
                    ? "border-accent-primary bg-accent-primary font-semibold text-accent-on-primary"
                    : "border-border-emphasis bg-bg-elevated text-text-secondary hover:border-accent-ink/50 hover:text-text-primary"
                }`}
              >
                All Domains
              </button>

              {learningCategories.map((category) => {
                const active = selectedCategory === category.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setSelectedCategory(category.slug)}
                    aria-pressed={active}
                    className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-wider transition-all ${
                      active
                        ? "border-accent-primary bg-accent-primary font-semibold text-accent-on-primary"
                        : "border-border-emphasis bg-bg-elevated text-text-secondary hover:border-accent-ink/50 hover:text-text-primary"
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Learning status filters & difficulty counts */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { value: "all", label: `All Paths (${learningPaths.length})` },
                  {
                    value: "available",
                    label: `Available (${authoredLearningPaths.length})`,
                  },
                  {
                    value: "in-progress",
                    label: `My Learning (${inProgressPathCount + completedPathCount})`,
                  },
                  {
                    value: "completed",
                    label: `Completed (${completedPathCount})`,
                  },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setStatusFilter(tab.value)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      active
                        ? "border-accent-primary bg-accent-primary font-semibold text-accent-on-primary"
                        : "border-border-emphasis bg-bg-elevated text-text-secondary hover:border-accent-ink/50 hover:text-text-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {levels.slice(1).map((level) => (
                <div key={level.value} className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      level.value === "beginner"
                        ? "bg-emerald-500"
                        : level.value === "intermediate"
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    }`}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    {level.label} · {levelCounts[level.value]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search result summary */}
        <div
          aria-live="polite"
          className="mb-8 flex flex-wrap items-center justify-between gap-3"
        >
          <div>
            <p className="text-lg font-semibold text-text-primary">
              {hasFilters ? "Filtered learning paths" : "All learning paths"}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Showing {visiblePaths} of {learningPaths.length} learning paths
              {visibleLessons > 0 ? ` · ${visibleLessons} lessons` : ""}
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
            CYBER NEXUS / LEARNING LIBRARY
          </span>
        </div>

        {/* Grouped learning paths */}
        <div className="space-y-16">
          {filteredCategories.map((category) => {
            const originalIndex = learningCategories.findIndex(
              (item) => item.slug === category.slug
            );

            return (
              <section
                key={category.slug}
                aria-labelledby={`category-${category.slug}`}
              >
                <div className="mb-7 flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-ink">
                      DOMAIN / {String(originalIndex + 1).padStart(2, "0")}
                    </p>
                    <h2
                      id={`category-${category.slug}`}
                      className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
                    >
                      {category.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      {category.description}
                    </p>
                  </div>

                  <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-text-secondary">
                    {String(category.paths.length).padStart(2, "0")} PATHS
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {category.paths.map((path) => {
                    const authored = getAuthoredLearningPath(path.slug);
                    const completedCount =
                      progressMap[path.slug]?.completed.length ?? 0;
                    const pathPercent = authored
                      ? Math.round(
                          (completedCount / authored.lessons.length) * 100
                        )
                      : 0;
                    const duration = authored
                      ? formatDuration(getTotalMinutes(authored))
                      : null;

                    return (
                      <article
                        key={path.slug}
                        data-cursor="card"
                        className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-ink/50 hover:shadow-[0_18px_50px_rgba(0,0,0,0.22)]"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-accent-ink/[0.035] blur-3xl transition-all duration-500 group-hover:bg-accent-ink/[0.10]"
                        />

                        <div className="relative flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary">
                            PATH / {pathNumbers.get(path.slug)}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                                authored
                                  ? "border-accent-ink/40 bg-accent-surface text-accent-surface-ink"
                                  : "border-border-subtle bg-bg-elevated text-text-secondary"
                              }`}
                            >
                              {authored ? "Available" : "Planned"}
                            </span>
                            <span
                              className={`rounded-full border px-3 py-0.5 font-mono text-[9px] uppercase tracking-wider ${levelStyles[path.level]}`}
                            >
                              {path.level}
                            </span>
                          </div>
                        </div>

                        <h3 className="relative mt-6 text-xl font-semibold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent-ink">
                          {path.title}
                        </h3>

                        <p className="relative mt-3 flex-1 text-sm leading-6 text-text-secondary">
                          {path.description}
                        </p>

                        {authored && completedCount > 0 && (
                          <div className="relative mt-4">
                            <div className="flex items-center justify-between font-mono text-[10px] text-accent-ink">
                              <span>
                                {completedCount}/{authored.lessons.length} DONE
                              </span>
                              <span>{pathPercent}%</span>
                            </div>
                            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-bg-elevated">
                              <div
                                className="h-full rounded-full bg-accent-primary"
                                style={{ width: `${pathPercent}%` }}
                              />
                            </div>
                          </div>
                        )}

                        <div className="relative mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                          <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-base font-semibold tabular-nums text-text-primary">
                                {String(path.lessons).padStart(2, "0")}
                              </span>
                              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary">
                                Lessons
                              </span>
                            </div>
                            {authored && duration && (
                              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-secondary">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                {authored.modules.length} mod · {duration}
                              </span>
                            )}
                          </div>
                          {authored ? (
                            <Link
                              href={`/learn/${path.slug}`}
                              className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-ink transition-opacity hover:opacity-80"
                            >
                              {completedCount >= authored.lessons.length
                                ? "Review"
                                : completedCount > 0
                                ? "Continue"
                                : "Open path"}{" "}
                              <span aria-hidden="true">→</span>
                            </Link>
                          ) : (
                            <span className="font-mono text-[9px] uppercase tracking-wider text-text-secondary">
                              Coming soon
                            </span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Empty search state */}
        {filteredCategories.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border-emphasis bg-bg-secondary px-6 py-16 text-center">
            <p className="text-xl font-semibold text-text-primary">
              No learning paths found.
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-text-secondary">
              Try another search term or adjust your selected domain, difficulty,
              or status filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 cursor-pointer rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-accent-on-primary transition-opacity hover:opacity-90"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Catalogue footer */}
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
            CYBER NEXUS / TECHNICAL LEARNING
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
            LEARN WITH PURPOSE · BUILD WITH INTEGRITY
          </p>
        </div>
      </div>
    </section>
  );
}
