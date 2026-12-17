import type { NarrativeStage } from "@/lib/schemas/content";

export const stages: NarrativeStage[] = [
  {
    id: "discover",
    stepNumber: "01",
    title: "Discover",
    subtitle: "Explore the landscape",
    description:
      "New members start by understanding how modern networks, applications, and connected systems operate—and where security boundaries fail.",
    activities: [
      "Orientation briefings & domain introductions",
      "Threat-model walkthroughs & case studies",
      "Guided foundational reading paths",
    ],
    outcome: "Clear mental models across cybersecurity, blockchain, and IoT.",
  },
  {
    id: "learn",
    stepNumber: "02",
    title: "Learn",
    subtitle: "Hands-on technical sessions",
    description:
      "Move from theory into structured practice through peer-led workshops, guided lab exercises, and reproducible technical demonstrations.",
    activities: [
      "Weekly technical workshops & clinics",
      "Introductory Linux, networking, and web labs",
      "Collaborative problem-solving sessions",
    ],
    outcome: "Practical fluency with core engineering and security tooling.",
  },
  {
    id: "build",
    stepNumber: "03",
    title: "Build",
    subtitle: "Experiment in engineering labs",
    description:
      "Apply what you learn in small project teams—building defensive utilities, IoT prototypes, smart-contract audits, and documented research.",
    activities: [
      "Cross-domain lab prototypes",
      "Open-source repository collaboration",
      "Technical architecture & write-up reviews",
    ],
    outcome: "Portfolio-grade engineering artifacts reviewed by peers.",
  },
  {
    id: "compete",
    stepNumber: "04",
    title: "Compete",
    subtitle: "Test skills under pressure",
    description:
      "Represent Woxsen University in Capture The Flag competitions, hackathons, and national technical challenges as a unified team.",
    activities: [
      "Internal & external CTF competitions",
      "University & national hackathons",
      "Post-event debriefs & write-ups",
    ],
    outcome: "Verified competition experience and community leadership.",
  },
];
