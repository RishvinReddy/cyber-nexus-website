import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { getEvents, getPublishedTeamMembers } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domainUrl ?? "https://example.invalid";

  const staticRoutes = [
    "",
    "/about",
    "/domains",
    "/events",
    "/register",
    "/team",
    "/achievements",
    "/join",
    "/contact",
    "/privacy",
    "/accessibility",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.7,
  }));

  const eventRoutes = getEvents().map((event) => ({
    url: `${baseUrl}/events/${event.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const teamRoutes = getPublishedTeamMembers().map((member) => ({
    url: `${baseUrl}/team/${member.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...eventRoutes, ...teamRoutes];
}
