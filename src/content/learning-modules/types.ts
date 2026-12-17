export type LearningLevel = "beginner" | "intermediate" | "advanced";

export type LessonSection = {
  heading: string;
  paragraphs: string[];
  code?: string;
  note?: string;
};

export type LessonCheck = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type PracticalLab = {
  title: string;
  steps: string[];
  expectedOutcome: string;
};

export type LearningLesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  objectives: string[];
  sections: LessonSection[];
  lab: PracticalLab;
  check: LessonCheck;
};

export type LearningModule = {
  slug: string;
  title: string;
  description: string;
  lessonSlugs: string[];
};

export type LearningModulePath = {
  slug: string;
  title: string;
  level: LearningLevel;
  category: string;
  summary: string;
  description: string;
  prerequisites: string[];
  outcomes: string[];
  labSafety: string;
  modules: LearningModule[];
  lessons: LearningLesson[];
};
