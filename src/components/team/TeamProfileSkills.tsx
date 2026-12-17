import type { TeamMember } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";

export function TeamProfileSkills({ member }: { member: TeamMember }) {
  const hasSkills = Boolean(member.skills && member.skills.length > 0);

  return (
    <section
      aria-labelledby="profile-interests-heading"
      className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
        FOCUS AREAS
      </p>
      <h2
        id="profile-interests-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
      >
        Technical Interests{hasSkills ? " & Skills" : ""}
      </h2>

      <div className="mt-5 space-y-6">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-secondary">
            Interests
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {member.interests.map((interest) => (
              <Badge key={interest} variant="default">
                {interest}
              </Badge>
            ))}
          </div>
        </div>

        {hasSkills && member.skills && (
          <div className="border-t border-border-subtle pt-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-secondary">
              Verified Skills
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <Badge key={skill} variant="accent">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
