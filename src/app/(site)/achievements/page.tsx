import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { getAchievements } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { AchievementCard } from "@/components/cards/AchievementCard";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Verified awards, CTF placements, and technical milestones of Cyber Nexus.",
};

export default function AchievementsPage() {
  const achievements = getAchievements();

  return (
    <>
      <PageHeader
        eyebrow="ACHIEVEMENTS"
        title="Verified milestones & competition outcomes."
        description="Every recognition listed here is backed by verifiable evidence and approved by club leadership."
        breadcrumbs={[{ label: "Achievements" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {achievements.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {achievements.map((item) => (
                <AchievementCard key={item.id} achievement={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-accent-ink">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                    NO UNVERIFIED CLAIMS
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-text-primary">
                    Achievement ledger awaiting verified entries
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                    Cyber Nexus does not publish placeholder statistics or
                    unverified awards. Confirmed competition placements and
                    institutional milestones will be published here with
                    supporting evidence links.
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
