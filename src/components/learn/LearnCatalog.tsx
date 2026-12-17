"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  authoredLearningPaths,
  isAuthoredLearningPath,
  totalAuthoredLessons,
} from "@/content/learning-modules";
import {
  learningCategories,
  learningPaths,
  totalLessons,
  type LearningLevel,
} from "@/content/learning-paths";

type LevelFilter = "all" | LearningLevel;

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

const pathNumbers = new Map<string, string>(
  learningPaths.map(
    (path, index) => [path.slug, String(index + 1).padStart(2, "0")] as const
  )
);

export function LearnCatalog() {
  const [search, setSearch] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const normalizedSearch = search.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return learningCategories
      .filter(
        (category) =>
          selectedCategory === "all" || category.slug === selectedCategory
      )
      .map((category) => ({
        ...category,
        paths: category.paths.filter((path) => {
          const matchesAvailability =
            !onlyAvailable || isAuthoredLearningPath(path.slug);
          const matchesLevel =
            selectedLevel === "all" || path.level === selectedLevel;
          const searchableContent = [
            path.title,
            path.description,
            category.title,
          ]
            .join(" ")
            .toLowerCase();
          const matchesSearch =
            normalizedSearch.length === 0 ||
            searchableContent.includes(normalizedSearch);
          return matchesAvailability && matchesLevel && matchesSearch;
        }),
      }))
      .filter((category) => category.paths.length > 0);
  }, [normalizedSearch, onlyAvailable, selectedCategory, selectedLevel]);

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
    onlyAvailable;

  function clearFilters() {
    setSearch("");
    setSelectedLevel("all");
    setSelectedCategory("all");
    setOnlyAvailable(false);
  }

  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent-ink/[0.025] blur-[130px]"
      />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Catalogue overview */}
        <div className="mb-12 grid gap-7 border-b border-border-subtle pb-10 sm:grid-cols-2 lg:grid-cols-4">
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
              {totalAuthoredLessons.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Authored Lessons ({totalLessons} Planned)
            </p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold text-text-primary">
              {learningCategories.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Technical Domains
            </p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold text-text-primary">
              03
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Skill Levels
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
                Search the learning library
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
                  placeholder="Search cybersecurity, Python, networking, forensics..."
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

          {/* Difficulty overview & availability toggle */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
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

            <button
              type="button"
              onClick={() => setOnlyAvailable((prev) => !prev)}
              aria-pressed={onlyAvailable}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                onlyAvailable
                  ? "border-accent-primary bg-accent-primary font-semibold text-accent-on-primary"
                  : "border-border-emphasis bg-bg-elevated text-text-secondary hover:border-accent-ink/50 hover:text-text-primary"
              }`}
            >
              Available Now ({authoredLearningPaths.length})
            </button>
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
                  {category.paths.map((path) => (
                    <article
                      key={path.slug}
                      data-cursor="card"
                      className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-ink/50 hover:shadow-[0_18px_50px_rgba(0,0,0,0.22)]"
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
                              isAuthoredLearningPath(path.slug)
                                ? "border-accent-ink/40 bg-accent-surface text-accent-surface-ink"
                                : "border-border-subtle bg-bg-elevated text-text-secondary"
                            }`}
                          >
                            {isAuthoredLearningPath(path.slug)
                              ? "Available"
                              : "Planned"}
                          </span>
                          <span
                            className={`rounded-full border px-3 py-0.5 font-mono text-[9px] uppercase tracking-wider ${levelStyles[path.level]}`}
                          >
                            {path.level}
                          </span>
                        </div>
                      </div>

                      <h3 className="relative mt-7 text-xl font-semibold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent-ink">
                        {path.title}
                      </h3>

                      <p className="relative mt-3 flex-1 text-sm leading-6 text-text-secondary">
                        {path.description}
                      </p>

                      <div className="relative mt-6 flex items-center justify-between border-t border-border-subtle pt-5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-lg font-semibold tabular-nums text-text-primary">
                            {String(path.lessons).padStart(2, "0")}
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary">
                            Lessons
                          </span>
                        </div>
                        {isAuthoredLearningPath(path.slug) ? (
                          <Link
                            href={`/learn/${path.slug}`}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-ink transition-opacity hover:opacity-80"
                          >
                            Open path <span aria-hidden="true">→</span>
                          </Link>
                        ) : (
                          <span className="font-mono text-[9px] uppercase tracking-wider text-text-secondary">
                            Coming soon
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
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
              Try another search term or adjust your selected domain and
              difficulty filters.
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
