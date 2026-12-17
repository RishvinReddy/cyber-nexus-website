import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/PageHeader";
import { LearningPathExperience } from "@/components/learn/LearningPathExperience";
import {
  authoredLearningPaths,
  getAuthoredLesson,
} from "@/content/learning-modules";

type PageProps = {
  params: Promise<{ slug: string; lessonSlug: string }>;
};

export function generateStaticParams() {
  return authoredLearningPaths.flatMap((path) =>
    path.lessons.map((lesson) => ({
      slug: path.slug,
      lessonSlug: lesson.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug, lessonSlug } = await params;
  const resolved = getAuthoredLesson(slug, lessonSlug);

  if (!resolved) {
    return { title: "Lesson Not Found" };
  }

  return {
    title: `${resolved.lesson.title} · ${resolved.path.title}`,
    description: resolved.lesson.summary,
  };
}

export default async function LearningLessonPage({ params }: PageProps) {
  const { slug, lessonSlug } = await params;
  const resolved = getAuthoredLesson(slug, lessonSlug);

  if (!resolved) {
    notFound();
  }

  const { path, lesson, index } = resolved;

  return (
    <>
      <PageHeader
        eyebrow="CYBER NEXUS / LEARNING ACADEMY"
        title={lesson.title}
        description={lesson.summary}
        breadcrumbs={[
          { label: "Learn", href: "/learn" },
          { label: path.title, href: `/learn/${path.slug}` },
          { label: `Lesson ${index + 1}` },
        ]}
      />

      <LearningPathExperience
        key={`${path.slug}:${lesson.slug}`}
        path={path}
        lesson={lesson}
        lessonIndex={index}
      />
    </>
  );
}
