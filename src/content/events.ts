import type { EventItem } from "@/lib/schemas/content";

/**
 * Cyber Nexus upcoming and past events.
 * Events may be published with tentative dates (`dateStatus: "tentative"`)
 * provided unconfirmed details are explicitly identified as proposed or to be announced.
 */
export const events: EventItem[] = [
  {
    slug: "cyber-nexus-virtual-hackathon-2027",
    title: "Cyber Nexus Virtual Hackathon 2027",
    tagline: "Three days. One build experience. Endless possibilities.",
    category: "Virtual Hackathon",
    timeframe: "upcoming",
    dateLabel: "5–7 March 2027",
    dateStatus: "tentative",
    mode: "Online",
    venue: "Online platform to be announced",
    eligibility: "Eligibility and team guidelines to be announced",
    registrationStatus: "Coming Soon",
    summary:
      "Cyber Nexus is planning a three-day virtual hackathon that brings together technology enthusiasts, problem-solvers, and builders to turn ideas into practical solutions.",
    overview: [
      "The Cyber Nexus Virtual Hackathon 2027 is a proposed three-day technology-building event designed to bring together creative thinkers, developers, and technology enthusiasts.",
      "The event aims to create an environment where participants can move beyond theoretical learning and work on practical technology-driven solutions. Through collaboration, experimentation, and problem-solving, participants will have an opportunity to explore ideas, develop prototypes, and demonstrate their technical capabilities.",
      "Whether the challenge involves securing digital systems, connecting intelligent devices, exploring decentralized technologies, or developing useful software, the focus is on building solutions that address meaningful problems.",
      "The event is currently being planned for 5–7 March 2027. Final dates, participation guidelines, and event arrangements will be communicated through official Cyber Nexus channels.",
    ],
    highlights: [
      {
        title: "Problem-solving",
        description:
          "Explore practical challenges and develop technology-driven approaches.",
      },
      {
        title: "Hands-on development",
        description:
          "Translate concepts into functional prototypes and working solutions.",
      },
      {
        title: "Team collaboration",
        description:
          "Work together, exchange ideas, and approach problems from different perspectives.",
      },
      {
        title: "Technical exploration",
        description:
          "Apply software engineering and emerging technologies to practical challenges.",
      },
      {
        title: "Project demonstrations",
        description:
          "Present and explain the solutions developed during the event.",
      },
    ],
    focusAreas: [
      {
        title: "Cybersecurity",
        description:
          "Application security, digital privacy, security automation, threat detection, and defensive security solutions.",
      },
      {
        title: "Blockchain",
        description:
          "Decentralized applications, smart contracts, digital identity, transparency, and distributed systems.",
      },
      {
        title: "Internet of Things (IoT)",
        description:
          "Connected devices, intelligent monitoring, sensor-based systems, and IoT security.",
      },
      {
        title: "Software Engineering",
        description:
          "Web applications, developer tools, automation, scalable systems, and practical software solutions.",
      },
    ],
    schedule: [
      {
        day: "Day 01",
        title: "Discover & Design",
        dateLabel: "5 March 2027",
        items: [
          "Proposed opening and orientation.",
          "Introduction to the hackathon format and guidelines.",
          "Challenge and problem-statement briefing.",
          "Team alignment and solution planning.",
          "Initial architecture and development planning.",
        ],
      },
      {
        day: "Day 02",
        title: "Build & Innovate",
        dateLabel: "6 March 2027",
        items: [
          "Focused development and implementation.",
          "Prototype development and testing.",
          "Technical collaboration and progress reviews.",
          "Refinement of solutions and preparation for submission.",
        ],
      },
      {
        day: "Day 03",
        title: "Demonstrate & Present",
        dateLabel: "7 March 2027",
        items: [
          "Final development and submission preparation.",
          "Project demonstrations and presentations.",
          "Evaluation process, subject to the final event rules.",
          "Closing session and event announcements.",
        ],
      },
    ],
    developmentSteps: [
      "Identifying a clearly defined problem.",
      "Researching and designing an appropriate solution.",
      "Implementing a functional prototype.",
      "Testing and refining the implementation.",
      "Explaining technical decisions and demonstrating the result.",
    ],
    detailsPending: [
      { item: "Proposed dates", status: "5–7 March 2027" },
      { item: "Event format", status: "Virtual" },
      { item: "Hosting platform", status: "To be announced" },
      { item: "Challenge tracks", status: "To be announced" },
      { item: "Problem statements", status: "To be announced" },
      { item: "Registration", status: "Not yet open" },
      { item: "Team-size rules", status: "To be announced" },
      { item: "Eligibility", status: "To be announced" },
      { item: "Mentors and judges", status: "To be announced" },
      { item: "Prizes and recognition", status: "To be announced" },
      { item: "Detailed schedule", status: "To be announced" },
    ],
    faqs: [
      {
        question: "Is the event confirmed?",
        answer:
          "The Virtual Hackathon is currently in the planning stage. The proposed dates are 5–7 March 2027 and remain tentative.",
      },
      {
        question: "Is registration open?",
        answer:
          "No. Registration is not currently open. Official registration information will be published once finalized.",
      },
      {
        question: "Will the hackathon be conducted online?",
        answer:
          "The proposed format is virtual. The hosting platform and participation instructions will be announced later.",
      },
      {
        question: "What technologies can participants use?",
        answer:
          "The final tracks and rules will determine the permitted technologies, tools, and resources. The technical areas currently being considered include cybersecurity, blockchain, IoT, and software engineering.",
      },
      {
        question: "Can participants work in teams?",
        answer:
          "Team formation and team-size guidelines have not yet been finalized.",
      },
      {
        question: "Where will announcements be published?",
        answer:
          "Official updates will be shared through the Cyber Nexus website and official communication channels.",
      },
    ],
  },
];
