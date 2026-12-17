import type { Metadata } from "next";
import { User } from "lucide-react";
import { getPublishedTeamMembers } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Leadership and division teams of Cyber Nexus at Woxsen University.",
};

interface TeamDivisionConfig {
  id: string;
  department: string;
  title: string;
  description: string;
}

const TEAM_DIVISIONS: readonly TeamDivisionConfig[] = [
  {
    id: "executive-leadership",
    department: "Executive Leadership",
    title: "Executive Leadership",
    description:
      "Student officers overseeing club governance, administration, and financial stewardship.",
  },
  {
    id: "operations",
    department: "Operations",
    title: "Operational Leads",
    description:
      "Coordinating event logistics, session delivery, and on-campus execution.",
  },
  {
    id: "technical",
    department: "Technical",
    title: "Technical Leads",
    description:
      "Guiding engineering builds, security labs, and technical mentorship.",
  },
  {
    id: "marketing-digital-media",
    department: "Marketing & Digital Media",
    title: "Marketing & Digital Media",
    description:
      "Managing visual communications, event campaigns, and digital storytelling.",
  },
  {
    id: "outreach",
    department: "Outreach",
    title: "Outreach Leads",
    description:
      "Building campus collaborations, speaker engagement, and community partnerships.",
  },
  {
    id: "training-research",
    department: "Training & Research",
    title: "Training & Research",
    description:
      "Developing learning tracks, peer-led workshops, and applied security research.",
  },
];

export default function TeamPage() {
  const members = getPublishedTeamMembers();

  return (
    <>
      <PageHeader
        eyebrow="TEAM"
        title="People behind Cyber Nexus."
        description="Student officers and division leads guiding operations, technical programs, outreach, and research."
        breadcrumbs={[{ label: "Team" }]}
      />

      {/* Quick Division Navigation */}
      {members.length > 0 && (
        <section className="border-b border-border-subtle bg-bg-secondary/40 py-5">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Team divisions"
              className="flex flex-wrap items-center gap-2"
            >
              {TEAM_DIVISIONS.map((division) => {
                const count = members.filter(
                  (m) => m.department === division.department
                ).length;
                if (count === 0) return null;
                return (
                  <a
                    key={division.id}
                    href={`#${division.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border-emphasis bg-bg-secondary px-3.5 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-accent-ink hover:text-text-primary"
                  >
                    <span>{division.title}</span>
                    <span className="text-accent-ink">({count})</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] space-y-16 px-4 sm:px-6 lg:px-8">
          {members.length > 0 ? (
            TEAM_DIVISIONS.map((division) => {
              const divisionMembers = members.filter(
                (m) => m.department === division.department
              );
              if (divisionMembers.length === 0) return null;

              return (
                <section
                  key={division.id}
                  id={division.id}
                  aria-labelledby={`${division.id}-heading`}
                  className="scroll-mt-24 space-y-6"
                >
                  <div className="flex flex-col gap-2 border-b border-border-subtle pb-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-ink">
                        DIVISION
                      </p>
                      <h2
                        id={`${division.id}-heading`}
                        className="mt-1 text-2xl font-bold text-text-primary sm:text-3xl"
                      >
                        {division.title}
                      </h2>
                      <p className="mt-1 max-w-2xl text-sm text-text-secondary">
                        {division.description}
                      </p>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      {divisionMembers.length}{" "}
                      {divisionMembers.length === 1 ? "Member" : "Members"}
                    </span>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {divisionMembers.map((member) => (
                      <TeamMemberCard key={member.id} member={member} />
                    ))}
                  </div>
                </section>
              );
            })
          ) : (
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-accent-ink">
                  <User className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                    TEAM ROSTER PENDING
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-text-primary">
                    Consented leadership and team profiles are being finalized
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                    Team member profiles are published only after individual
                    role confirmation and explicit consent.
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
