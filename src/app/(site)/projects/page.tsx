import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";
import { getProjects } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectCard } from "@/components/cards/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Labs, technical prototypes, and security engineering projects built by Cyber Nexus.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <>
      <PageHeader
        eyebrow="LABS & PROJECTS"
        title="Applied engineering and security prototypes."
        description="Selected technical projects with documented problem statements, technologies, contributors, and approved repository links."
        breadcrumbs={[{ label: "Projects" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-accent-ink">
                  <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                    PUBLICATION PENDING
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-text-primary">
                    No approved projects published yet
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                    Projects are added here once contributor attribution,
                    project status, and external repository/demo links are
                    approved for public release.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
