import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { siteConfig } from "@/content/site";
import { authoredLearningPaths } from "@/content/learning-modules";
import { learningCategories } from "@/content/learning-paths";
import {
  getEvents,
  getProjects,
  getPublishedTeamMembers,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Sitemap",
  description: `Complete directory of pages, team profiles, and Learning Academy paths on ${siteConfig.name} at ${siteConfig.institution}.`,
};

const corePages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Technical Domains", href: "/domains" },
  { label: "Learning Academy", href: "/learn" },
  { label: "Events & Activities", href: "/events" },
  { label: "Registration", href: "/register" },
  { label: "Projects", href: "/projects" },
  { label: "Meet the Team", href: "/team" },
  { label: "Achievements", href: "/achievements" },
  { label: "Join Cyber Nexus", href: "/join" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Accessibility Statement", href: "/accessibility" },
];

export default function SitemapPage() {
  const members = getPublishedTeamMembers();
  const events = getEvents();
  const projects = getProjects();

  return (
    <>
      <PageHeader
        eyebrow="SITE DIRECTORY"
        title="Sitemap"
        description="Structured navigation index of all public pages, Learning Academy paths, and team profiles."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-secondary p-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                Search Engine Index
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                Machine-readable XML sitemap covering all static routes, team
                profiles, and Learning Academy lessons.
              </p>
            </div>
            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-2 rounded-lg border border-border-emphasis bg-bg-elevated px-4 py-2 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              View sitemap.xml
            </a>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
              <h2 className="text-xl font-bold text-text-primary">
                Core Pages ({corePages.length})
              </h2>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {corePages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="font-mono text-xs text-text-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-accent-ink"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
              <h2 className="text-xl font-bold text-text-primary">
                Team Profiles ({members.length})
              </h2>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {members.map((member) => (
                  <li key={member.slug}>
                    <Link
                      href={`/team/${member.slug}`}
                      className="font-mono text-xs text-text-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-accent-ink"
                    >
                      {member.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {(events.length > 0 || projects.length > 0) && (
            <div className="grid gap-10 md:grid-cols-2">
              {events.length > 0 && (
                <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-text-primary">
                    Events ({events.length})
                  </h2>
                  <ul className="mt-5 space-y-2.5">
                    {events.map((event) => (
                      <li key={event.slug}>
                        <Link
                          href={`/events/${event.slug}`}
                          className="font-mono text-xs text-text-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-accent-ink"
                        >
                          {event.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {projects.length > 0 && (
                <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-text-primary">
                    Projects ({projects.length})
                  </h2>
                  <ul className="mt-5 space-y-2.5">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="font-mono text-xs text-text-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-accent-ink"
                        >
                          {project.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
            <h2 className="text-xl font-bold text-text-primary">
              Learning Academy ({authoredLearningPaths.length} Paths)
            </h2>
            <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {learningCategories.map((cat, idx) => {
                const catPaths = cat.paths.filter((p) =>
                  authoredLearningPaths.some((ap) => ap.slug === p.slug)
                );
                if (catPaths.length === 0) return null;
                return (
                  <div key={cat.slug}>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                      {String(idx + 1).padStart(2, "0")} / {cat.title}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {catPaths.map((path) => (
                        <li key={path.slug}>
                          <Link
                            href={`/learn/${path.slug}`}
                            className="font-mono text-xs text-text-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-accent-ink"
                          >
                            {path.title} ({path.lessons})
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
