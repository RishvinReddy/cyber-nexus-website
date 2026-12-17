import { Award, ExternalLink } from "lucide-react";
import type { AchievementItem } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";

export function AchievementCard({
  achievement,
}: {
  achievement: AchievementItem;
}) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Badge variant="accent">{achievement.category}</Badge>
          <span className="font-mono text-xs text-text-secondary">
            {achievement.dateLabel}
          </span>
        </div>

        <div className="mt-4 flex items-start gap-3">
          <Award
            className="mt-1 h-5 w-5 shrink-0 text-accent-ink"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-bold text-text-primary">
              {achievement.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-text-secondary">
              {achievement.organization}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {achievement.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
        <span className="text-text-secondary">
          {achievement.participants.join(", ")}
        </span>
        {achievement.evidenceUrl && (
          <a
            href={achievement.evidenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono uppercase tracking-wider text-accent-ink hover:text-text-primary"
          >
            Evidence
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
