export const siteConfig = {
  name: "Cyber Nexus",
  institution: "Woxsen University",
  tagline: "Engineering the Digital Frontier.",
  description:
    "A student-led technical community at Woxsen University exploring cybersecurity, blockchain, IoT and software engineering through hands-on learning, research and collaboration.",
  motto: "Discover · Learn · Build · Compete",
  domainUrl: undefined as string | undefined,
  contactEmail: "cybernexus@woxsen.edu.in",
  email: "cybernexus@woxsen.edu.in",
  emailUrl: "mailto:cybernexus@woxsen.edu.in",
  membershipIntakeOpen: false,
  membershipStatusNote:
    "Membership intake windows and application links are published here once confirmed by club leadership.",
  instagramUrl: "https://www.instagram.com/woxsen_cybernexus/",
  linkedinUrl: "https://www.linkedin.com/company/cybernexuswoxsen/",
  socialLinks: [
    {
      label: "Instagram",
      handle: "@woxsen_cybernexus",
      href: "https://www.instagram.com/woxsen_cybernexus/",
    },
    {
      label: "LinkedIn",
      handle: "Cyber Nexus",
      href: "https://www.linkedin.com/company/cybernexuswoxsen/",
    },
  ] as Array<{ label: string; handle?: string; href: string }>,
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Domains", href: "/domains" },
    { label: "Learn", href: "/learn" },
    { label: "Events", href: "/events" },
    { label: "Registration", href: "/register" },
    { label: "Team", href: "/team" },
  ],
  footerQuickLinks: [
    { label: "About", href: "/about" },
    { label: "Technical Domains", href: "/domains" },
    { label: "Learn", href: "/learn" },
    { label: "Events & Activities", href: "/events" },
    { label: "Registration", href: "/register" },
    { label: "Meet the Team", href: "/team" },
    { label: "Achievements", href: "/achievements" },
    { label: "Join Cyber Nexus", href: "/join" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
