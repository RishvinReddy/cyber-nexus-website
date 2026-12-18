export type RegistrationCategoryId =
  | "ctf-competitions"
  | "hackathons"
  | "workshops"
  | "bootcamps"
  | "seminars-events"
  | "other-activities";

export type RegistrationCategoryStatus = "Not Scheduled" | "Open" | "Upcoming";

export interface RegistrationCategory {
  id: RegistrationCategoryId;
  code: string;
  title: string;
  description: string;
  status: RegistrationCategoryStatus;
}

export interface RegistrationOpportunity {
  id: string;
  categoryId: RegistrationCategoryId;
  title: string;
  summary: string;
  scheduleLabel: string;
  mode: string;
  registrationUrl: string;
}

/**
 * Permanent registration categories supported by Cyber Nexus.
 * Individual opportunities live separately in `activeRegistrations`.
 */
export const registrationCategories: readonly RegistrationCategory[] = [
  {
    id: "ctf-competitions",
    code: "REG / 01",
    title: "CTF Competitions",
    description:
      "Capture The Flag competitions, cybersecurity challenges, and technical problem-solving events.",
    status: "Not Scheduled",
  },
  {
    id: "hackathons",
    code: "REG / 02",
    title: "Hackathons",
    description:
      "Cyber Nexus Virtual Hackathon 2027 is tentatively planned for 5–7 March 2027, with registration details to be announced soon.",
    status: "Upcoming",
  },
  {
    id: "workshops",
    code: "REG / 03",
    title: "Workshops",
    description:
      "Practical technical sessions, demonstrations, and hands-on learning activities.",
    status: "Not Scheduled",
  },
  {
    id: "bootcamps",
    code: "REG / 04",
    title: "Bootcamps",
    description:
      "Structured technical training and skill-development programmes.",
    status: "Not Scheduled",
  },
  {
    id: "seminars-events",
    code: "REG / 05",
    title: "Seminars & Events",
    description:
      "Technical talks, guest sessions, panel discussions, and community events.",
    status: "Not Scheduled",
  },
  {
    id: "other-activities",
    code: "REG / 06",
    title: "Other Activities",
    description:
      "Special initiatives, collaborative activities, and additional community programmes.",
    status: "Not Scheduled",
  },
] as const;

/**
 * Active or upcoming registration opportunities.
 * Empty when no official activities are scheduled.
 */
export const activeRegistrations: readonly RegistrationOpportunity[] = [];
