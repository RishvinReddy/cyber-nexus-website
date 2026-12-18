import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAchievements } from "@/lib/content";
import { AchievementCard } from "@/components/cards/AchievementCard";

export function AchievementsSection() {
  const achievements = getAchievements();

  if (achievements.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      className="border-b border-border-subtle bg-bg-primary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Achievements
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Verified outcomes and competition milestones.
            </p>
          </div>
          <Link
            href="/achievements"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 hover:text-text-primary"
          >
            All achievements
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {achievements.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.slice(0, 3).map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border-l-2 border-border-emphasis pl-5 py-1">
            <h3 className="text-lg font-semibold text-text-primary">
              Verified awards and milestones will appear here
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
              Every competition result, grant, or recognition listed by Cyber
              Nexus requires verifiable evidence and leadership confirmation
              before publication.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
