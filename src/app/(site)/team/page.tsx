import type { Metadata } from "next";
import Image from "next/image";
import { User } from "lucide-react";
import { getTeamMembers } from "@/lib/content";
import type { TeamMember } from "@/lib/schemas/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { InteractiveCard } from "@/components/interactions/InteractiveCard";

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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return (parts[0]?.slice(0, 2) ?? "CN").toUpperCase();
  }
  const first = parts[0]?.[0] ?? "";
  const last = parts[parts.length - 1]?.[0] ?? "";
  return `${first}${last}`.toUpperCase();
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <InteractiveCard
      maxTilt={3}
      className="rounded-2xl border border-border-emphasis bg-bg-secondary p-5 transition-colors hover:border-accent-ink"
    >
      <article className="relative flex h-full flex-col justify-between gap-4">
        <div className="space-y-4">
          {/* Portrait Picture / Placeholder Frame */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated">
            {member.photoUrl ? (
              <Image
                src={member.photoUrl}
                alt={member.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="relative flex h-full w-full flex-col items-center justify-center gap-2.5"
              >
                <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
                <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-border-emphasis bg-bg-secondary text-accent-ink shadow-sm">
                  <User className="h-7 w-7" />
                </span>
                <span className="relative rounded-full border border-border-subtle bg-bg-secondary/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                  {getInitials(member.name)} · Photo Placeholder
                </span>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold leading-snug text-text-primary">
              {member.name}
            </h3>
            <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-accent-ink">
              {member.designation}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-text-secondary">
            {member.bio}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
          {member.interests.map((interest) => (
            <Badge key={interest} variant="default">
              {interest}
            </Badge>
          ))}
        </div>
      </article>
    </InteractiveCard>
  );
}

export default function TeamPage() {
  const members = getTeamMembers();

  const groupedDivisions = TEAM_DIVISIONS.map((division) => ({
    ...division,
    members: members.filter((m) => m.department === division.department),
  })).filter((division) => division.members.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="MEET THE TEAM"
        title="Leadership & division teams."
        description="Cyber Nexus is led by student officers and division leads committed to transparent governance and peer mentorship."
        breadcrumbs={[{ label: "Team" }]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] space-y-14 px-4 sm:px-6 lg:px-8">
          {/* Quick-jump navigation for all teams */}
          <nav
            aria-label="Team divisions quick jump"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-border-emphasis bg-bg-secondary p-2"
          >
            {groupedDivisions.map((division) => (
              <a
                key={division.id}
                href={`#${division.id}`}
                className="rounded-xl px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-text-secondary transition-colors hover:bg-bg-elevated hover:text-accent-ink"
              >
                {division.title} ({division.members.length})
              </a>
            ))}
          </nav>

          {groupedDivisions.map((division) => (
            <section
              key={division.id}
              id={division.id}
              aria-labelledby={`team-heading-${division.id}`}
              className="scroll-mt-24 border-b border-border-subtle pb-14 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h2
                    id={`team-heading-${division.id}`}
                    className="text-2xl font-bold text-text-primary sm:text-3xl"
                  >
                    {division.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                    {division.description}
                  </p>
                </div>
                <Badge variant="accent">
                  {division.members.length}{" "}
                  {division.members.length === 1 ? "Member" : "Members"}
                </Badge>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {division.members.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
