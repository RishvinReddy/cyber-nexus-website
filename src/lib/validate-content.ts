import { z } from "zod";
import {
  AchievementSchema,
  DomainSchema,
  EventSchema,
  ProjectSchema,
  StageSchema,
  TeamMemberSchema,
} from "./schemas/content";
import { siteConfig } from "../content/site";
import { domains } from "../content/domains";
import { stages } from "../content/stages";
import { projects } from "../content/projects";
import { events } from "../content/events";
import { teamMembers } from "../content/team";
import { achievements } from "../content/achievements";
import { learningCategories, learningPaths } from "../content/learning-paths";
import { authoredLearningPaths } from "../content/learning-modules";

const LessonSectionSchema = z.object({
  heading: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
  code: z.string().optional(),
  note: z.string().optional(),
});

const LessonCheckSchema = z
  .object({
    question: z.string().min(1),
    options: z.array(z.string().min(1)).min(3),
    correctIndex: z.number().int().nonnegative(),
    explanation: z.string().min(1),
  })
  .refine((c) => c.correctIndex < c.options.length, {
    message: "correctIndex must be within options bounds",
  });

const PracticalLabSchema = z.object({
  title: z.string().min(1),
  steps: z.array(z.string().min(1)).min(2),
  expectedOutcome: z.string().min(1),
});

const LearningLessonSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  minutes: z.number().int().positive(),
  objectives: z.array(z.string().min(1)).min(2),
  sections: z.array(LessonSectionSchema).min(1),
  lab: PracticalLabSchema,
  check: LessonCheckSchema,
});

const LearningModuleSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  lessonSlugs: z.array(z.string().min(1)).min(1),
});

const LearningModulePathSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  category: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  prerequisites: z.array(z.string().min(1)).min(1),
  outcomes: z.array(z.string().min(1)).min(2),
  labSafety: z.string().min(1),
  modules: z.array(LearningModuleSchema).min(1),
  lessons: z.array(LearningLessonSchema).min(1),
});

function validateLearningAcademy() {
  const registeredSlugs = new Set<string>();
  for (const cat of learningCategories) {
    for (const p of cat.paths) {
      if (registeredSlugs.has(p.slug)) {
        throw new Error(`Duplicate registered learning path slug: ${p.slug}`);
      }
      registeredSlugs.add(p.slug);
    }
  }

  let totalModules = 0;
  let totalLessons = 0;
  const authoredSlugs = new Set<string>();

  for (const path of authoredLearningPaths) {
    LearningModulePathSchema.parse(path);

    if (!registeredSlugs.has(path.slug)) {
      throw new Error(
        `Authored path "${path.slug}" is not registered in learning-paths.ts`
      );
    }
    if (authoredSlugs.has(path.slug)) {
      throw new Error(`Duplicate authored learning path slug: ${path.slug}`);
    }
    authoredSlugs.add(path.slug);

    const modSlugs = new Set<string>();
    const orderedModuleLessonSlugs: string[] = [];
    for (const mod of path.modules) {
      if (modSlugs.has(mod.slug)) {
        throw new Error(
          `Duplicate module slug "${mod.slug}" in path "${path.slug}"`
        );
      }
      modSlugs.add(mod.slug);
      orderedModuleLessonSlugs.push(...mod.lessonSlugs);
    }

    const lessonSlugs = path.lessons.map((l) => l.slug);
    const uniqueLessonSlugs = new Set(lessonSlugs);
    if (uniqueLessonSlugs.size !== lessonSlugs.length) {
      throw new Error(`Duplicate lesson slug found in path "${path.slug}"`);
    }

    if (orderedModuleLessonSlugs.length !== lessonSlugs.length) {
      throw new Error(
        `Module lesson count (${orderedModuleLessonSlugs.length}) !== lessons.length (${lessonSlugs.length}) in "${path.slug}"`
      );
    }

    for (let i = 0; i < lessonSlugs.length; i++) {
      if (orderedModuleLessonSlugs[i] !== lessonSlugs[i]) {
        throw new Error(
          `Module-to-lesson ordering mismatch at index ${i} in "${path.slug}": module has "${orderedModuleLessonSlugs[i]}", lessons has "${lessonSlugs[i]}"`
        );
      }
    }

    totalModules += path.modules.length;
    totalLessons += path.lessons.length;
  }

  const plannedCount = learningPaths.length - authoredLearningPaths.length;
  console.log(
    `Learning Academy validated: ${authoredLearningPaths.length}/${learningPaths.length} available (${plannedCount} planned) | ${totalModules} modules | ${totalLessons} authored lessons.`
  );
}

function validateAll() {
  if (!siteConfig.name || !siteConfig.institution) {
    throw new Error("siteConfig is missing required identity fields.");
  }
  z.array(DomainSchema).parse(domains);
  z.array(StageSchema).parse(stages);
  z.array(ProjectSchema).parse(projects);
  z.array(EventSchema).parse(events);
  z.array(TeamMemberSchema).parse(teamMembers);
  const seenSlugs = new Set<string>();
  for (const member of teamMembers) {
    if (seenSlugs.has(member.slug)) {
      throw new Error(`Duplicate team member slug detected: ${member.slug}`);
    }
    seenSlugs.add(member.slug);
  }
  z.array(AchievementSchema).parse(achievements);
  validateLearningAcademy();
  console.log("All Cyber Nexus content files validated successfully.");
}

validateAll();
