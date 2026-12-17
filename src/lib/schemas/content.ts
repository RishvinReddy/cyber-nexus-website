import { z } from "zod";

export const DomainSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  code: z.string().min(1),
  summary: z.string().min(1),
  focusAreas: z.array(z.string().min(1)).min(1),
  verifiedScope: z.boolean(),
});

export const StageSchema = z.object({
  id: z.enum(["discover", "learn", "build", "compete"]),
  stepNumber: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  activities: z.array(z.string().min(1)).min(1),
  outcome: z.string().min(1),
});

export const ProjectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  domain: z.string().min(1),
  status: z.enum(["Completed", "Active Lab", "Prototype"]),
  problem: z.string().min(1),
  summary: z.string().min(1),
  approach: z.string().min(1),
  technologies: z.array(z.string().min(1)).min(1),
  contributors: z.array(z.string().min(1)),
  repoUrl: z.string().url().optional(),
  demoUrl: z.string().url().optional(),
});

export const EventSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  timeframe: z.enum(["upcoming", "past"]),
  dateLabel: z.string().min(1),
  timezone: z.string().min(1),
  mode: z.enum(["On-Campus", "Online", "Hybrid"]),
  venue: z.string().min(1),
  eligibility: z.string().min(1),
  registrationStatus: z.enum(["Open", "Closed", "Coming Soon", "Completed"]),
  registrationUrl: z.string().url().optional(),
  summary: z.string().min(1),
  agenda: z.array(z.string().min(1)).optional(),
});

export const TeamMemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  designation: z.string().min(1),
  department: z.string().min(1),
  tier: z.enum(["core", "team"]),
  bio: z.string().min(1),
  interests: z.array(z.string().min(1)).min(1),
  photoUrl: z.string().min(1).optional(),
  linkedinUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
});

export const AchievementSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  dateLabel: z.string().min(1),
  organization: z.string().min(1),
  category: z.string().min(1),
  participants: z.array(z.string().min(1)),
  summary: z.string().min(1),
  evidenceUrl: z.string().url().optional(),
});

export type DomainItem = z.infer<typeof DomainSchema>;
export type NarrativeStage = z.infer<typeof StageSchema>;
export type ProjectItem = z.infer<typeof ProjectSchema>;
export type EventItem = z.infer<typeof EventSchema>;
export type TeamMember = z.infer<typeof TeamMemberSchema>;
export type AchievementItem = z.infer<typeof AchievementSchema>;
