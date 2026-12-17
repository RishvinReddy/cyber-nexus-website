const ROUTE_LABELS: Record<string, string> = {
  "/": "Cyber Nexus",
  "/about": "About",
  "/domains": "Technical Domains",
  "/team": "Team",
  "/events": "Events",
  "/projects": "Projects",
  "/achievements": "Achievements",
  "/join": "Join Us",
  "/contact": "Contact",
  "/privacy": "Privacy Policy",
  "/accessibility": "Accessibility",
};

export function getRouteLabel(pathname: string): string {
  const normalized =
    pathname !== "/" && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  if (ROUTE_LABELS[normalized]) {
    return ROUTE_LABELS[normalized];
  }
  if (normalized.startsWith("/events/")) return "Event Details";
  if (normalized.startsWith("/projects/")) return "Project Case Study";
  return "Cyber Nexus";
}
