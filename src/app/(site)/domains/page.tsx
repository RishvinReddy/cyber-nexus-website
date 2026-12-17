import type { Metadata } from "next";
import Link from "next/link";
import { getDomains } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/interactions/MagneticButton";

export const metadata: Metadata = {
  title: "Technical Domains",
  description:
    "Explore the technical domains of Cyber Nexus at Woxsen University: Cybersecurity, Blockchain, Internet of Things, and Research & Engineering.",
};

type Domain = ReturnType<typeof getDomains>[number];

function DomainArtwork() {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <circle cx="120" cy="120" r="88" stroke="currentColor" strokeOpacity="0.14" />
      <circle
        cx="120"
        cy="120"
        r="66"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeDasharray="3 7"
      />
      <ellipse cx="120" cy="120" rx="33" ry="88" stroke="currentColor" strokeOpacity="0.2" />
      <ellipse cx="120" cy="120" rx="88" ry="33" stroke="currentColor" strokeOpacity="0.2" />
      <path d="M34 120H206M120 34V206" stroke="currentColor" strokeOpacity="0.12" />
      <circle cx="120" cy="120" r="8" fill="currentColor" fillOpacity="0.8" />
      <circle cx="120" cy="32" r="4" fill="currentColor" />
      <circle cx="208" cy="120" r="4" fill="currentColor" />
      <circle cx="68" cy="68" r="3" fill="currentColor" fillOpacity="0.6" />
      <circle cx="173" cy="181" r="3" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

function DomainCard({
  domain,
  index,
}: {
  domain: Domain;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      data-cursor="card"
      className="group relative isolate flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent-ink/50 hover:shadow-[0_20px_70px_rgba(0,0,0,0.25)] sm:p-8"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,color-mix(in_srgb,var(--accent-ink)_10%,transparent),transparent_40%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Technical grid */}
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 -z-10 opacity-35"
      />

      {/* Decorative artwork */}
      <div className="pointer-events-none absolute -right-8 top-16 -z-10 h-56 w-56 text-accent-ink opacity-[0.12] transition-all duration-700 group-hover:rotate-12 group-hover:scale-110 group-hover:opacity-[0.22] sm:h-64 sm:w-64">
        <DomainArtwork />
      </div>

      {/* Top metadata */}
      <div className="flex items-center justify-between gap-4">
        <Badge variant="accent">{domain.code}</Badge>
        <span className="font-mono text-xs tracking-[0.2em] text-text-secondary">
          NX / {number}
        </span>
      </div>

      {/* Main content */}
      <div className="relative mt-12 flex-1 sm:mt-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent-ink">
          Technical Domain
        </p>

        <h2 className="mt-3 max-w-[420px] text-2xl font-semibold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent-ink sm:text-3xl">
          {domain.title}
        </h2>

        <p className="mt-4 max-w-[440px] text-sm leading-7 text-text-secondary">
          {domain.summary}
        </p>
      </div>

      {/* Focus areas */}
      <div className="relative mt-8">
        <div className="mb-4 flex items-center justify-between gap-3 border-t border-border-subtle pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
            Focus Areas
          </p>
          <span className="font-mono text-[10px] text-text-secondary">
            {String(domain.focusAreas.length).padStart(2, "0")} TRACKS
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {domain.focusAreas.map((area) => (
            <li
              key={area}
              className="flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-elevated/50 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-text-primary transition-all duration-300 group-hover:border-accent-ink/25"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-ink"
              />
              {area}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom identity */}
      <div className="mt-7 flex items-center justify-between border-t border-border-subtle pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
          CYBER NEXUS / {domain.slug}
        </span>

        <span
          aria-hidden="true"
          className="text-lg text-text-secondary transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-ink"
        >
          ↗
        </span>
      </div>
    </article>
  );
}

export default function DomainsPage() {
  const domains = getDomains();
  const totalFocusAreas = domains.reduce(
    (total, domain) => total + domain.focusAreas.length,
    0
  );

  return (
    <>
      <PageHeader
        eyebrow="TECHNICAL DOMAINS"
        title="Core areas of study, experimentation, and engineering."
        description="Explore the technologies, disciplines, and research tracks shaping the next generation of engineers."
        breadcrumbs={[{ label: "Domains" }]}
      />

      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        {/* Ambient section lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent-ink/[0.03] blur-[120px]"
        />

        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Section introduction */}
          <div className="mb-12 flex flex-col justify-between gap-8 border-b border-border-subtle pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
                / The Knowledge Framework
              </p>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                Explore the disciplines.
                <span className="block text-text-secondary">
                  Engineer what&apos;s next.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
                From securing digital infrastructure to engineering connected
                systems, our technical domains create opportunities to learn,
                experiment, collaborate, and build.
              </p>
            </div>

            {/* Dynamic statistics */}
            <div className="grid grid-cols-2 gap-6 sm:min-w-[290px] sm:gap-10">
              <div>
                <p className="font-mono text-3xl font-semibold tracking-tight text-text-primary">
                  {String(domains.length).padStart(2, "0")}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                  Technical Domains
                </p>
              </div>

              <div>
                <p className="font-mono text-3xl font-semibold tracking-tight text-text-primary">
                  {String(totalFocusAreas).padStart(2, "0")}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                  Focus Areas
                </p>
              </div>
            </div>
          </div>

          {/* Domain grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {domains.map((domain, index) => (
              <DomainCard key={domain.slug} domain={domain} index={index} />
            ))}
          </div>

          {/* Community CTA */}
          <div className="relative mt-16 overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-accent-ink/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-accent-ink/15"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                  / Get Involved
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                  Knowledge becomes valuable when you build with it.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-text-secondary">
                  Participate in technical workshops, collaborate on engineering
                  projects, and become part of the Cyber Nexus community.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <MagneticButton cursorLabel="EXPLORE">
                  <Button asChild variant="primary">
                    <Link href="/events">Explore Events</Link>
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button asChild variant="secondary">
                    <Link href="/join">Join Cyber Nexus</Link>
                  </Button>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Bottom signature */}
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              CYBER NEXUS · WOXSEN UNIVERSITY
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              DISCOVER · LEARN · BUILD · COMPETE
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
