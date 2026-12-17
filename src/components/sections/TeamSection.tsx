"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTeamMembers } from "@/lib/content";
import { TeamHorizontalCarousel } from "@/components/team/TeamHorizontalCarousel";
import { cn } from "@/lib/utils";

const TEAM_GROUPS = [
  { id: "all", label: "All Teams", department: null },
  {
    id: "executive-leadership",
    label: "Executive Leadership",
    department: "Executive Leadership",
  },
  { id: "operations", label: "Operations", department: "Operations" },
  { id: "technical", label: "Technical", department: "Technical" },
  {
    id: "marketing-digital-media",
    label: "Marketing & Digital Media",
    department: "Marketing & Digital Media",
  },
  { id: "outreach", label: "Outreach", department: "Outreach" },
  {
    id: "training-research",
    label: "Training & Research",
    department: "Training & Research",
  },
] as const;

type TeamGroupId = (typeof TEAM_GROUPS)[number]["id"];

export function TeamSection() {
  const allMembers = getTeamMembers();
  const [activeGroup, setActiveGroup] = React.useState<TeamGroupId>(
    "executive-leadership"
  );

  const selectedConfig =
    TEAM_GROUPS.find((g) => g.id === activeGroup) ?? TEAM_GROUPS[0];
  const visibleMembers = selectedConfig.department
    ? allMembers.filter((m) => m.department === selectedConfig.department)
    : allMembers;

  return (
    <section
      id="team"
      className="border-b border-border-subtle bg-bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Meet the Team
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Leadership and technical contributors guiding Cyber Nexus.
            </p>
          </div>
          <Link
            href="/team"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 hover:text-text-primary"
          >
            View full directory
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {allMembers.length > 0 ? (
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Team divisions"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border-emphasis bg-bg-secondary p-1.5"
            >
              {TEAM_GROUPS.map((group) => {
                const count = group.department
                  ? allMembers.filter((m) => m.department === group.department)
                      .length
                  : allMembers.length;
                if (count === 0) return null;
                const isSelected = activeGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveGroup(group.id)}
                    className={cn(
                      "rounded-xl px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer",
                      isSelected
                        ? "bg-accent-primary text-accent-on-primary font-semibold"
                        : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                    )}
                  >
                    {group.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <TeamHorizontalCarousel
                key={activeGroup}
                members={visibleMembers}
                label={`${selectedConfig.label} team carousel`}
              />
            </div>
          </div>
        ) : (
          <div className="mt-10 border-l-2 border-border-emphasis pl-5 py-1">
            <h3 className="text-lg font-semibold text-text-primary">
              Approved leadership and member profiles pending publication
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
              Member names, designations, photographs, and social links are
              published only after role verification and explicit member
              consent.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
