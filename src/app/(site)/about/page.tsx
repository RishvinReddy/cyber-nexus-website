import type { Metadata } from "next";
import Link from "next/link";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { Mail } from "lucide-react";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { CyberNexusMark } from "@/components/layout/CyberNexusMark";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/interactions/MagneticButton";

export const metadata: Metadata = {
  title: "About",
  description: `Discover the mission, vision, principles, and operating philosophy of ${siteConfig.name} at ${siteConfig.institution}.`,
};

const principles = [
  {
    number: "01",
    title: "Clarity Over Decoration",
    label: "ENGINEERING WITH PURPOSE",
    description:
      "We prioritize structured engineering, factual documentation, and accessible learning over hype. Every initiative should have a clear technical purpose.",
  },
  {
    number: "02",
    title: "Trust By Design",
    label: "INTEGRITY & ACCOUNTABILITY",
    description:
      "Only verified achievements, confirmed dates, consented member profiles, and approved links are published. Credibility is built through responsible communication.",
  },
  {
    number: "03",
    title: "Responsible Security",
    label: "ETHICAL PRACTICE",
    description:
      "All practical exercises, labs, and CTF training follow authorized, ethical, and defensive-first boundaries. Technical ability must come with responsibility.",
  },
  {
    number: "04",
    title: "Open Collaboration",
    label: "BUILDING TOGETHER",
    description:
      "Students across disciplines work together on peer-reviewed prototypes, workshops, and research notes. Knowledge grows through meaningful collaboration.",
  },
];

const learningStages = [
  {
    number: "01",
    title: "Explore",
    description:
      "Build strong foundations through technical briefings, research, and exposure to emerging engineering disciplines.",
    tag: "DISCOVER THE FUNDAMENTALS",
  },
  {
    number: "02",
    title: "Experiment",
    description:
      "Translate concepts into practice through collaborative laboratories, technical workshops, and authorized CTF exercises.",
    tag: "LEARN BY DOING",
  },
  {
    number: "03",
    title: "Demonstrate",
    description:
      "Turn practical knowledge into documented projects, research notes, prototypes, and verifiable technical work.",
    tag: "ENGINEER WITH EVIDENCE",
  },
];

function IdentityArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      {/* Outer orbital rings */}
      <div className="absolute h-[320px] w-[320px] rounded-full border border-accent-ink/15" />
      <div className="absolute h-[265px] w-[265px] rounded-full border border-accent-ink/20" />
      <div className="absolute h-[215px] w-[215px] rounded-full border border-dashed border-accent-ink/25" />

      {/* Orbital markers */}
      <div className="absolute h-[320px] w-[320px] animate-[spin_35s_linear_infinite] rounded-full motion-reduce:animate-none">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-ink shadow-[0_0_15px_var(--accent-ink)]" />
        <span className="absolute bottom-10 right-5 h-1.5 w-1.5 rounded-full bg-accent-ink/70" />
      </div>

      {/* Center identity */}
      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-accent-ink/30 bg-accent-surface shadow-[0_0_80px_color-mix(in_srgb,var(--accent-ink)_10%,transparent)]">
        <div className="absolute inset-2 rounded-full border border-accent-ink/15" />
        <CyberNexusMark className="relative h-36 w-36" />
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT CYBER NEXUS"
        title="Building a disciplined technical community at Woxsen University."
        description={siteConfig.description}
        breadcrumbs={[{ label: "About" }]}
      />

      {/* MISSION & PURPOSE */}
      <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent-ink/[0.035] blur-[130px]"
        />

        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Text */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
                / 01 — Our Foundation
              </p>

              <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                More than learning technology.
                <span className="mt-2 block text-text-secondary">
                  Engineering with purpose.
                </span>
              </h2>

              <div className="mt-8 max-w-2xl space-y-5">
                <p className="text-base leading-8 text-text-secondary">
                  Cyber Nexus exists to cultivate practical cybersecurity and
                  systems-engineering capability among students at{" "}
                  <span className="text-text-primary">
                    {siteConfig.institution}
                  </span>
                  . Rather than treating security as an isolated topic, we
                  connect networking, software engineering, cryptography,
                  blockchain, and embedded IoT into a cohesive learning path.
                </p>

                <p className="text-base leading-8 text-text-secondary">
                  Through structured workshops, collaborative labs, and CTF
                  competitions, members progress from foundational exploration
                  to producing verifiable technical work.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton cursorLabel="EXPLORE">
                  <Button asChild variant="primary">
                    <Link href="/domains">Explore Our Domains</Link>
                  </Button>
                </MagneticButton>

                <Link
                  href="/join"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-accent-ink"
                >
                  Become a Member
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Woxsen Cyber Nexus on Instagram"
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent-ink"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>@woxsen_cybernexus</span>
                </a>

                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Woxsen Cyber Nexus on LinkedIn"
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent-ink"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={siteConfig.emailUrl}
                  aria-label="Email Woxsen Cyber Nexus"
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent-ink"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>
            </div>

            {/* Identity visual */}
            <div className="lg:col-span-5">
              <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary">
                <div
                  aria-hidden="true"
                  className="editorial-grid absolute inset-0 opacity-40"
                />

                <div className="relative flex items-center justify-between border-b border-border-subtle px-6 py-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                    CYBER NEXUS / IDENTITY
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent-ink" />
                </div>

                <div className="relative flex flex-1 items-center justify-center">
                  <IdentityArtwork />
                </div>

                <div className="relative border-t border-border-subtle px-6 py-5">
                  <p className="text-center font-mono text-[10px] uppercase tracking-[0.27em] text-text-secondary">
                    {siteConfig.motto}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPERATING PRINCIPLES */}
      <section className="border-y border-border-subtle bg-bg-secondary/40 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
                / 02 — Our Philosophy
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                Principles that define our work.
              </h2>
              <p className="mt-4 text-sm leading-7 text-text-secondary sm:text-base">
                The standards behind how we learn, collaborate, experiment, and
                represent our technical community.
              </p>
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              04 CORE PRINCIPLES
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {principles.map((principle) => (
              <article
                key={principle.number}
                data-cursor="card"
                className="group relative overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-ink/45 hover:shadow-[0_18px_50px_rgba(0,0,0,0.2)] sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-ink/[0.035] blur-3xl transition-opacity duration-300 group-hover:bg-accent-ink/[0.09]"
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-sm tracking-wider text-accent-ink">
                    {principle.number}
                  </span>
                  <span className="h-px w-12 bg-border-emphasis transition-all duration-300 group-hover:w-20 group-hover:bg-accent-ink/60" />
                </div>

                <p className="relative mt-9 font-mono text-[10px] uppercase tracking-[0.19em] text-text-secondary">
                  {principle.label}
                </p>

                <h3 className="relative mt-3 text-xl font-semibold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent-ink sm:text-2xl">
                  {principle.title}
                </h3>

                <p className="relative mt-4 max-w-lg text-sm leading-7 text-text-secondary">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING PHILOSOPHY */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
              / 03 — How We Operate
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              From curiosity to technical capability.
            </h2>
            <p className="mt-4 text-sm leading-7 text-text-secondary sm:text-base">
              A structured approach that connects foundational knowledge,
              hands-on experimentation, and meaningful technical outcomes.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {learningStages.map((stage, index) => (
              <article
                key={stage.number}
                data-cursor="card"
                className="relative rounded-2xl border border-border-emphasis bg-bg-secondary p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-ink/40 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-accent-ink">
                    {stage.number}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-text-secondary">
                    {index === 0 ? "START" : index === 1 ? "APPLY" : "RESULT"}
                  </span>
                </div>

                <h3 className="mt-12 text-2xl font-semibold text-text-primary">
                  {stage.title}
                </h3>

                <p className="mt-4 min-h-[105px] text-sm leading-7 text-text-secondary">
                  {stage.description}
                </p>

                <div className="mt-7 border-t border-border-subtle pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-ink">
                    {stage.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary px-7 py-12 sm:px-12 sm:py-16">
            {/* Background accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-40 h-[360px] w-[360px] rounded-full border border-accent-ink/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 h-[280px] w-[280px] rounded-full border border-accent-ink/15"
            />

            <div className="relative flex flex-col justify-between gap-9 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.23em] text-accent-ink">
                  / 04 — Join The Community
                </p>
                <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                  The future is built by those who experiment.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
                  Explore technical disciplines, collaborate with fellow
                  students, and turn your curiosity into practical engineering
                  experience.
                </p>
              </div>

              <div className="relative flex shrink-0 flex-wrap gap-3">
                <MagneticButton cursorLabel="JOIN">
                  <Button asChild variant="primary">
                    <Link href="/join">Join Cyber Nexus</Link>
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button asChild variant="secondary">
                    <Link href="/domains">Explore Domains</Link>
                  </Button>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Footer signature */}
          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              {siteConfig.name} · {siteConfig.institution}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              {siteConfig.motto}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
