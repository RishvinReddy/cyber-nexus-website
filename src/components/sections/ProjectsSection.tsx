import { getProjects } from "@/lib/content";
import { ProjectCard } from "@/components/cards/ProjectCard";

export function ProjectsSection() {
  const projects = getProjects();

  return (
    <section
      id="projects"
      className="border-b border-border-subtle bg-bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Labs &amp; Projects
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Technical work and applied prototypes built by the community.
            </p>
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border-l-2 border-border-emphasis pl-5 py-1">
            <h3 className="text-lg font-semibold text-text-primary">
              Project showcases are published after contributor review
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
              Cyber Nexus publishes only verified lab prototypes, completed
              tools, and approved repository links with full contributor
              attribution.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
