import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { LearnCatalog } from "@/components/learn/LearnCatalog";
import { MagneticButton } from "@/components/interactions/MagneticButton";

export const metadata: Metadata = {
  title: "Learn",
  description: `Explore structured cybersecurity, programming, networking, cryptography, and digital forensics learning paths at ${siteConfig.institution}.`,
};

export default function LearnPage() {
  return (
    <>
      <PageHeader
        eyebrow="CYBER NEXUS / LEARNING ACADEMY"
        title="Build technical capability. One learning path at a time."
        description="A structured learning library covering cybersecurity, programming, operating systems, networking, cryptography, digital forensics, and advanced engineering disciplines."
        breadcrumbs={[{ label: "Learn" }]}
      />

      <LearnCatalog />

      {/* Community CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary px-7 py-12 sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-40 h-[360px] w-[360px] rounded-full border border-accent-ink/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 h-[280px] w-[280px] rounded-full border border-accent-ink/15"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                  / Keep Building
                </p>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                  Knowledge is the beginning. Engineering is the outcome.
                </h2>
                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Connect with Cyber Nexus, participate in technical activities,
                  and collaborate with students who share your interest in
                  technology and engineering.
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
                    <Link href="/events">Explore Events</Link>
                  </Button>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
