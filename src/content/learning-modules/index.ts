import { linuxSystemBasics } from "@/content/learning-modules/linux-system-basics";
import { networkBasics } from "@/content/learning-modules/network-basics";
import { osintBasics } from "@/content/learning-modules/osint-basics";
import { packetCaptures } from "@/content/learning-modules/packet-captures";
import { pythonBasics } from "@/content/learning-modules/python-basics";
import { securityBasics } from "@/content/learning-modules/security-basics";
import { webAccess } from "@/content/learning-modules/web-access";
import type {
  LearningLesson,
  LearningModulePath,
} from "@/content/learning-modules/types";

export const authoredLearningPaths: readonly LearningModulePath[] = [
  linuxSystemBasics,
  pythonBasics,
  networkBasics,
  packetCaptures,
  securityBasics,
  webAccess,
  osintBasics,
];

const PATHS_BY_SLUG = new Map<string, LearningModulePath>(
  authoredLearningPaths.map((path) => [path.slug, path])
);

export function getAuthoredLearningPath(
  slug: string
): LearningModulePath | undefined {
  return PATHS_BY_SLUG.get(slug);
}

export function isAuthoredLearningPath(slug: string): boolean {
  return PATHS_BY_SLUG.has(slug);
}

export function getAuthoredLesson(
  pathSlug: string,
  lessonSlug: string
): { path: LearningModulePath; lesson: LearningLesson; index: number } | undefined {
  const path = PATHS_BY_SLUG.get(pathSlug);
  if (!path) return undefined;
  const index = path.lessons.findIndex((item) => item.slug === lessonSlug);
  const lesson = index >= 0 ? path.lessons[index] : undefined;
  if (!lesson) return undefined;
  return { path, lesson, index };
}

export function getTotalMinutes(path: LearningModulePath): number {
  return path.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
}

export const totalAuthoredLessons = authoredLearningPaths.reduce(
  (sum, path) => sum + path.lessons.length,
  0
);
