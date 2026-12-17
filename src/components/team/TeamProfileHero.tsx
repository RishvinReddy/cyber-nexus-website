import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { TeamMember } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";
import { TeamAvatar } from "@/components/team/TeamAvatar";
import { TeamSocialLinks } from "@/components/team/TeamSocialLinks";

export function TeamProfileHero({ member }: { member: TeamMember }) {
  const tierLabel =
    member.tier === "core" ? "Executive Leadership" : "Division Lead";

  return (
    <section className="border-b border-border-subtle bg-bg-secondary/60 py-12 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-text-secondary">
            <li>
              <Link href="/" className="hover:text-accent-ink">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/team" className="hover:text-accent-ink">
                Team
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-text-primary" aria-current="page">
                {member.name}
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <TeamAvatar
              name={member.name}
              designation={member.designation}
              photoUrl={member.photoUrl}
              sizes="(max-width: 1024px) 100vw, 360px"
              priority
              className="mx-auto aspect-[3/4] max-w-[340px] w-full rounded-2xl"
            />
          </div>

          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">{member.department}</Badge>
              <Badge variant="default">{tierLabel}</Badge>
              {member.academicProgram && (
                <Badge variant="outline">
                  {member.academicProgram}
                  {member.academicYear ? ` · ${member.academicYear}` : ""}
                </Badge>
              )}
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
                {member.designation}
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
                {member.name}
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {member.bio}
            </p>

            <div className="flex flex-wrap gap-2">
              {member.interests.map((interest) => (
                <Badge key={interest} variant="default">
                  {interest}
                </Badge>
              ))}
            </div>

            <TeamSocialLinks member={member} />
          </div>
        </div>
      </div>
    </section>
  );
}
