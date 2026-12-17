import { ArrowUpRight, Mail } from "lucide-react";
import type { TeamMember } from "@/lib/schemas/content";
import { getSocialEntries } from "@/components/team/teamUtils";

export function TeamSocialLinks({ member }: { member: TeamMember }) {
  const entries = getSocialEntries(member);
  if (entries.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2.5" aria-label="External links">
      {entries.map((entry) => (
        <a
          key={entry.key}
          href={entry.href}
          target={entry.isExternal ? "_blank" : undefined}
          rel={entry.isExternal ? "noopener noreferrer" : undefined}
          aria-label={
            entry.isExternal
              ? `${entry.label} — ${member.name}`
              : `${entry.label} — Contact ${member.name}`
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-emphasis bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-primary transition-colors hover:border-accent-ink hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
        >
          {entry.key === "email" ? (
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{entry.label}</span>
        </a>
      ))}
    </div>
  );
}
