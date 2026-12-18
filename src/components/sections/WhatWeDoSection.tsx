import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Flag,
  Microscope,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ActivityFormat {
  index: string;
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const activityFormats: readonly ActivityFormat[] = [
  {
    index: "01",
    category: "LEARN",
    title: "Workshops & Technical Sessions",
    description:
      "Hands-on technical learning across Linux, networking, web security and defensive tooling.",
    icon: BookOpen,
  },
  {
    index: "02",
    category: "COMPETE",
    title: "CTF Competitions",
    description:
      "Collaborative security challenges, practical problem-solving and inter-collegiate competition participation.",
    icon: Flag,
  },
  {
    index: "03",
    category: "AWARENESS",
    title: "Security Awareness",
    description:
      "Campus-focused learning around digital hygiene, threat awareness and responsible security practices.",
    icon: ShieldCheck,
  },
  {
    index: "04",
    category: "RESEARCH",
    title: "Applied Research",
    description:
      "Exploration of vulnerabilities, protocols, security questions and emerging technologies.",
    icon: Microscope,
  },
  {
    index: "05",
    category: "ENGINEER",
    title: "Collaborative Projects",
    description:
      "Team-based engineering prototypes, practical tools and open-source development.",
    icon: Code2,
  },
  {
    index: "06",
    category: "CONNECT",
    title: "Community Events",
    description:
      "Technical discussions, knowledge exchange, guest sessions and cross-disciplinary collaboration.",
    icon: Users,
  },
];

const exploreLinks = [
  { label: "Learning Academy", href: "/learn" },
  { label: "Projects & Engineering", href: "/projects" },
  { label: "Events & Activities", href: "/events" },
] as const;

export function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      className="border-b border-border-subtle bg-bg-primary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
            HOW WE WORK / 06 ACTIVITY FORMATS
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            Where technical curiosity becomes collective practice.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Six formats shape how members explore technology, develop skills
            and contribute to the campus community.
          </p>
        </div>

        {/* 3x2 Activity Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {activityFormats.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-secondary/60 p-6 transition-colors duration-200 hover:border-border-emphasis hover:bg-bg-secondary sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                      <span className="font-semibold text-accent-ink">
                        {item.index}
                      </span>{" "}
                      / {item.category}
                    </p>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-text-secondary transition-colors duration-200 group-hover:border-accent-ink/50 group-hover:text-accent-ink"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                    Format {item.index}
                  </span>
                  <span
                    className="h-1.5 w-6 rounded-full bg-border-emphasis transition-colors duration-200 group-hover:bg-accent-ink"
                    aria-hidden="true"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting Navigation Strip */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-secondary/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
            EXPLORE CYBER NEXUS
          </p>

          <nav
            aria-label="Explore Cyber Nexus activity destinations"
            className="flex flex-wrap items-center gap-3 sm:gap-6"
          >
            {exploreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-md font-mono text-xs uppercase tracking-[0.12em] text-text-primary transition-colors hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-accent-ink"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
