import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { authoredLearningPaths } from "@/content/learning-modules";
import {
  getEvents,
  getProjects,
  getPublishedTeamMembers,
} from "@/lib/content";

function getBaseUrl(): string {
  return (
    siteConfig.domainUrl ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://cybernexuswoxsen.vercel.app")
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const staticRoutes = [
    { path: "", freq: "weekly" as const, priority: 1.0 },
    { path: "/about", freq: "monthly" as const, priority: 0.8 },
    { path: "/domains", freq: "monthly" as const, priority: 0.8 },
    { path: "/learn", freq: "weekly" as const, priority: 0.9 },
    { path: "/events", freq: "weekly" as const, priority: 0.7 },
    { path: "/register", freq: "weekly" as const, priority: 0.7 },
    { path: "/projects", freq: "monthly" as const, priority: 0.7 },
    { path: "/team", freq: "weekly" as const, priority: 0.8 },
    { path: "/achievements", freq: "monthly" as const, priority: 0.6 },
    { path: "/join", freq: "monthly" as const, priority: 0.7 },
    { path: "/contact", freq: "monthly" as const, priority: 0.7 },
    { path: "/privacy", freq: "yearly" as const, priority: 0.5 },
    { path: "/accessibility", freq: "yearly" as const, priority: 0.5 },
    { path: "/sitemap", freq: "weekly" as const, priority: 0.4 },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.freq,
    priority: route.priority,
  }));

  const eventRoutes = getEvents().map((event) => ({
    url: `${baseUrl}/events/${event.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const projectRoutes = getProjects().map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const teamRoutes = getPublishedTeamMembers().map((member) => ({
    url: `${baseUrl}/team/${member.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const learningPathRoutes = authoredLearningPaths.map((path) => ({
    url: `${baseUrl}/learn/${path.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const learningLessonRoutes = authoredLearningPaths.flatMap((path) =>
    path.lessons.map((lesson) => ({
      url: `${baseUrl}/learn/${path.slug}/${lesson.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [
    ...staticRoutes,
    ...eventRoutes,
    ...projectRoutes,
    ...teamRoutes,
    ...learningPathRoutes,
    ...learningLessonRoutes,
  ];
}
