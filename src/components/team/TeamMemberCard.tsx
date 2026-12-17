import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TeamMember } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";
import { InteractiveCard } from "@/components/interactions/InteractiveCard";
import { TeamAvatar } from "@/components/team/TeamAvatar";

export function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <InteractiveCard
      maxTilt={3}
      className="rounded-2xl border border-border-emphasis bg-bg-secondary p-5 transition-colors hover:border-accent-ink"
    >
      <article className="relative flex h-full flex-col justify-between gap-4">
        <div className="space-y-4">
          <TeamAvatar
            name={member.name}
            designation={member.designation}
            photoUrl={member.photoUrl}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="aspect-[4/3] w-full"
          />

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

        <div className="space-y-4 border-t border-border-subtle pt-4">
          <div className="flex flex-wrap gap-1.5">
            {member.interests.map((interest) => (
              <Badge key={interest} variant="default">
                {interest}
              </Badge>
            ))}
          </div>

          <Link
            href={`/team/${member.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <span>View Profile</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </InteractiveCard>
  );
}
