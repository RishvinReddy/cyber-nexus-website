export const siteConfig = {
  name: "Cyber Nexus",
  institution: "Woxsen University",
  tagline: "Engineering the Digital Frontier.",
  description:
    "A student-led technical community at Woxsen University focused on cybersecurity, blockchain, IoT, and engineering innovation.",
  motto: "Discover · Learn · Build · Compete",
  domainUrl: undefined as string | undefined,
  contactEmail: undefined as string | undefined,
  membershipIntakeOpen: false,
  membershipStatusNote:
    "Membership intake windows and application links are published here once confirmed by club leadership.",
  socialLinks: [] as Array<{ label: string; href: string }>,
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Domains", href: "/domains" },
    { label: "Learn", href: "/learn" },
    { label: "Events", href: "/events" },
    { label: "Team", href: "/team" },
  ],
  footerQuickLinks: [
    { label: "About", href: "/about" },
    { label: "Technical Domains", href: "/domains" },
    { label: "Learn", href: "/learn" },
    { label: "Events & Activities", href: "/events" },
    { label: "Meet the Team", href: "/team" },
    { label: "Achievements", href: "/achievements" },
    { label: "Join Cyber Nexus", href: "/join" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
