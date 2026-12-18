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
  dateStatus: z.enum(["tentative", "confirmed"]).optional(),
  timezone: z.string().min(1).optional(),
  mode: z.enum(["On-Campus", "Online", "Hybrid"]),
  venue: z.string().min(1),
  eligibility: z.string().min(1),
  registrationStatus: z.enum(["Open", "Closed", "Coming Soon", "Completed"]),
  registrationUrl: z.string().url().optional(),
  summary: z.string().min(1),
  agenda: z.array(z.string().min(1)).optional(),
  tagline: z.string().min(1).optional(),
  overview: z.array(z.string().min(1)).optional(),
  highlights: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      })
    )
    .optional(),
  focusAreas: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      })
    )
    .optional(),
  schedule: z
    .array(
      z.object({
        day: z.string().min(1),
        title: z.string().min(1),
        dateLabel: z.string().min(1).optional(),
        items: z.array(z.string().min(1)).min(1),
      })
    )
    .optional(),
  developmentSteps: z.array(z.string().min(1)).optional(),
  detailsPending: z
    .array(
      z.object({
        item: z.string().min(1),
        status: z.string().min(1),
      })
    )
    .optional(),
  faqs: z
    .array(
      z.object({
        question: z.string().min(1),
        answer: z.string().min(1),
      })
    )
    .optional(),
});

const SafeHttpUrlSchema = z
  .string()
  .url()
  .refine(
    (val) => val.startsWith("https://") || val.startsWith("http://"),
    "URL must use http:// or https://"
  );

export const TeamProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  contribution: z.string().min(1).optional(),
  technologies: z.array(z.string().min(1)).optional(),
  repositoryUrl: SafeHttpUrlSchema.optional(),
  liveUrl: SafeHttpUrlSchema.optional(),
});

export const TeamCertificationSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  credentialUrl: SafeHttpUrlSchema.optional(),
});

export const TeamExperienceSchema = z.object({
  role: z.string().min(1),
  organization: z.string().min(1),
  period: z.string().min(1).optional(),
  summary: z.string().min(1).optional(),
});

export const TeamSocialLinksSchema = z.object({
  linkedin: SafeHttpUrlSchema.optional(),
  github: SafeHttpUrlSchema.optional(),
  portfolio: SafeHttpUrlSchema.optional(),
  instagram: SafeHttpUrlSchema.optional(),
  x: SafeHttpUrlSchema.optional(),
  medium: SafeHttpUrlSchema.optional(),
  researchgate: SafeHttpUrlSchema.optional(),
  orcid: SafeHttpUrlSchema.optional(),
  email: z.string().email().optional(),
});

export const TeamMemberSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  designation: z.string().min(1),
  department: z.string().min(1),
  tier: z.enum(["core", "team"]),
  bio: z.string().min(1),
  interests: z.array(z.string().min(1)).min(1),
  isPublished: z.boolean().default(true),
  photoUrl: z.string().min(1).optional(),
  academicProgram: z.string().min(1).optional(),
  academicYear: z.string().min(1).optional(),
  about: z.string().min(1).optional(),
  responsibilities: z.array(z.string().min(1)).optional(),
  skills: z.array(z.string().min(1)).optional(),
  projects: z.array(TeamProjectSchema).optional(),
  certifications: z.array(TeamCertificationSchema).optional(),
  achievements: z.array(z.string().min(1)).optional(),
  experience: z.array(TeamExperienceSchema).optional(),
  socialLinks: TeamSocialLinksSchema.optional(),
  linkedinUrl: SafeHttpUrlSchema.optional(),
  githubUrl: SafeHttpUrlSchema.optional(),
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
