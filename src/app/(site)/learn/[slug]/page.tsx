import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/PageHeader";
import {
  authoredLearningPaths,
  getAuthoredLearningPath,
  getTotalMinutes,
} from "@/content/learning-modules";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return authoredLearningPaths.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = getAuthoredLearningPath(slug);

  if (!path) {
    return { title: "Learning Path" };
  }

  return {
    title: `${path.title} · Learn`,
    description: path.description,
  };
}

export default async function LearningPathOverviewPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const path = getAuthoredLearningPath(slug);

  if (!path) {
    notFound();
  }

  const totalMinutes = getTotalMinutes(path);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const firstLessonSlug = path.lessons[0]?.slug ?? "";

  return (
    <>
      <PageHeader
        eyebrow="CYBER NEXUS / LEARNING PATH"
        title={path.title}
        description={path.description}
        breadcrumbs={[{ label: "Learn", href: "/learn" }, { label: path.title }]}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
              {path.level.toUpperCase()} / {path.category.toUpperCase()}
            </p>
            <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              {path.summary}
            </h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-text-secondary sm:text-base">
              Work through structured modules, hands-on labs, and interactive
              knowledge checks at your own pace. Progress, bookmarks, and notes
              are saved locally in your browser.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {firstLessonSlug && (
                <Link
                  href={`/learn/${path.slug}/${firstLessonSlug}`}
                  className="inline-flex items-center justify-center rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-accent-on-primary transition-opacity hover:opacity-90"
                >
                  Start learning →
                </Link>
              )}
              <Link
                href="/learn"
                className="inline-flex items-center justify-center rounded-lg border border-border-emphasis px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent-ink/50"
              >
                All learning paths
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              PATH AT A GLANCE
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5">
              <div>
                <p className="text-2xl font-semibold text-text-primary">
                  {path.lessons.length}
                </p>
                <p className="mt-1 text-xs text-text-secondary">Lessons</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-text-primary">
                  {path.modules.length}
                </p>
                <p className="mt-1 text-xs text-text-secondary">Modules</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-text-primary">
                  {hours}h {minutes}m
                </p>
                <p className="mt-1 text-xs text-text-secondary">
                  Estimated reading and lab time
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold capitalize text-text-primary">
                  {path.level}
                </p>
                <p className="mt-1 text-xs text-text-secondary">Difficulty</p>
              </div>
            </div>
            <div className="mt-6 border-t border-border-subtle pt-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                PREREQUISITES
              </p>
              <ul className="mt-3 space-y-2">
                {path.prerequisites.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-xs leading-6 text-text-secondary"
                  >
                    <span className="text-accent-ink">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-text-primary">
              What you will learn
            </h2>
            <ul className="mt-5 space-y-3">
              {path.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex gap-3 text-sm leading-7 text-text-secondary"
                >
                  <span className="text-accent-ink">✓</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-600/25 bg-amber-500/[0.04] p-6 sm:p-8 dark:border-amber-500/20">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
              LAB SAFETY
            </p>
            <p className="mt-4 text-sm leading-8 text-text-secondary">
              {path.labSafety}
            </p>
          </div>
        </section>

        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
                CURRICULUM
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-text-primary sm:text-3xl">
                Modules and lessons
              </h2>
            </div>
            <span className="font-mono text-xs text-text-secondary">
              {path.lessons.length} LESSONS
            </span>
          </div>

          <div className="mt-7 space-y-5">
            {path.modules.map((module, moduleIndex) => (
              <section
                key={module.slug}
                className="rounded-2xl border border-border-emphasis bg-bg-secondary p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink">
                      MODULE {String(moduleIndex + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-text-primary">
                      {module.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-text-secondary">
                      {module.description}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-text-secondary">
                    {module.lessonSlugs.length} LESSONS
                  </span>
                </div>

                <ol className="mt-5 divide-y divide-border-subtle border-t border-border-subtle">
                  {module.lessonSlugs.map((lessonSlug) => {
                    const lesson = path.lessons.find(
                      (item) => item.slug === lessonSlug
                    );
                    if (!lesson) return null;

                    const lessonIndex = path.lessons.findIndex(
                      (item) => item.slug === lesson.slug
                    );

                    return (
                      <li key={lesson.slug}>
                        <Link
                          href={`/learn/${path.slug}/${lesson.slug}`}
                          className="group flex flex-wrap items-center justify-between gap-3 py-4 transition-colors hover:text-accent-ink"
                        >
                          <span className="flex min-w-0 items-start gap-3">
                            <span className="mt-0.5 font-mono text-[10px] text-text-secondary">
                              {String(lessonIndex + 1).padStart(2, "0")}
                            </span>
                            <span>
                              <span className="block text-sm font-medium text-text-primary group-hover:text-accent-ink">
                                {lesson.title}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-text-secondary">
                                {lesson.summary}
                              </span>
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-text-secondary">
                            {lesson.minutes} MIN · OPEN →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
