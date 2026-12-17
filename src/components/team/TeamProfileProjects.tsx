import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";
import { isSafeHttpUrl } from "@/components/team/teamUtils";

export function TeamProfileProjects({ member }: { member: TeamMember }) {
  if (!member.projects || member.projects.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="profile-projects-heading"
      className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
        CONTRIBUTIONS
      </p>
      <h2
        id="profile-projects-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
      >
        Projects
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {member.projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-elevated/60 p-5"
          >
            <div>
              <h3 className="text-lg font-bold text-text-primary">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {project.description}
              </p>
              {project.contribution && (
                <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                  <span className="font-mono uppercase tracking-wider text-text-primary">
                    Contribution:{" "}
                  </span>
                  {project.contribution}
                </p>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {(isSafeHttpUrl(project.repositoryUrl) ||
              isSafeHttpUrl(project.liveUrl)) && (
              <div className="mt-5 flex flex-wrap gap-3 border-t border-border-subtle pt-4">
                {isSafeHttpUrl(project.repositoryUrl) && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent-ink hover:underline"
                  >
                    Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(project.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-text-primary hover:text-accent-ink hover:underline"
                  >
                    Live Project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
