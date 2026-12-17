import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={`${project.domain} · ${project.status}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-7">
                <h2 className="text-xl font-bold text-text-primary">
                  Problem Statement
                </h2>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-7">
                <h2 className="text-xl font-bold text-text-primary">
                  Technical Approach
                </h2>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  {project.approach}
                </p>
              </div>
            </div>

            <aside className="space-y-5 rounded-2xl border border-border-emphasis bg-bg-secondary p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                  Technologies
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {project.contributors.length > 0 && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    Contributors
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-text-primary">
                    {project.contributors.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                {project.repoUrl && (
                  <Button asChild variant="primary" className="w-full">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitBranch className="h-4 w-4" aria-hidden="true" />
                      View Repository
                    </a>
                  </Button>
                )}
                {project.demoUrl && (
                  <Button asChild variant="secondary" className="w-full">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live Demo
                    </a>
                  </Button>
                )}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/projects">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to Projects
                  </Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
