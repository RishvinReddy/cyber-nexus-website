import type { TeamMember } from "@/lib/schemas/content";

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return (parts[0]?.slice(0, 2) ?? "CN").toUpperCase();
  }
  const first = parts[0]?.[0] ?? "";
  const last = parts[parts.length - 1]?.[0] ?? "";
  return `${first}${last}`.toUpperCase();
}

export function isSafeHttpUrl(url?: string): url is string {
  if (!url) return false;
  return url.startsWith("https://") || url.startsWith("http://");
}

export interface ResolvedSocialLink {
  key: string;
  label: string;
  href: string;
  isExternal: boolean;
}

export function getSocialEntries(member: TeamMember): ResolvedSocialLink[] {
  const links: ResolvedSocialLink[] = [];
  const social = member.socialLinks;

  const linkedin = social?.linkedin ?? member.linkedinUrl;
  const github = social?.github ?? member.githubUrl;

  if (isSafeHttpUrl(linkedin)) {
    links.push({ key: "linkedin", label: "LinkedIn", href: linkedin, isExternal: true });
  }
  if (isSafeHttpUrl(github)) {
    links.push({ key: "github", label: "GitHub", href: github, isExternal: true });
  }
  if (isSafeHttpUrl(social?.portfolio)) {
    links.push({ key: "portfolio", label: "Portfolio", href: social.portfolio, isExternal: true });
  }
  if (isSafeHttpUrl(social?.instagram)) {
    links.push({ key: "instagram", label: "Instagram", href: social.instagram, isExternal: true });
  }
  if (isSafeHttpUrl(social?.x)) {
    links.push({ key: "x", label: "X", href: social.x, isExternal: true });
  }
  if (isSafeHttpUrl(social?.medium)) {
    links.push({ key: "medium", label: "Medium", href: social.medium, isExternal: true });
  }
  if (isSafeHttpUrl(social?.researchgate)) {
    links.push({ key: "researchgate", label: "ResearchGate", href: social.researchgate, isExternal: true });
  }
  if (isSafeHttpUrl(social?.orcid)) {
    links.push({ key: "orcid", label: "ORCID", href: social.orcid, isExternal: true });
  }
  if (social?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(social.email)) {
    links.push({
      key: "email",
      label: "Email",
      href: `mailto:${social.email}`,
      isExternal: false,
    });
  }

  return links;
}
