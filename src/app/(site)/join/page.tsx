import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Join Cyber Nexus",
  description: `Eligibility, membership selection stages, and privacy notice for joining ${siteConfig.name} at ${siteConfig.institution}.`,
};

const selectionStages = [
  {
    step: "01",
    title: "Read Criteria & Privacy Notice",
    description:
      "Review eligibility, expected weekly commitment, and how applicant information is handled.",
  },
  {
    step: "02",
    title: "Submit Interest / Application",
    description:
      "Apply during an officially announced intake window using the approved university or club intake route.",
  },
  {
    step: "03",
    title: "Authorised Club Review",
    description:
      "Applications are reviewed by authorised Cyber Nexus officers—never auto-accepted.",
  },
  {
    step: "04",
    title: "Decision & Onboarding",
    description:
      "Selected applicants receive official onboarding details, domain tracks, and workshop schedules.",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        eyebrow="MEMBERSHIP"
        title="Join Cyber Nexus at Woxsen University."
        description="Learn how membership works, what we expect from contributors, and how applications are reviewed."
        breadcrumbs={[{ label: "Join Cyber Nexus" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <h2 className="text-2xl font-bold text-text-primary">
                Selection &amp; Onboarding Process
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {selectionStages.map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-xl border border-border-emphasis bg-bg-secondary p-6"
                  >
                    <p className="font-mono text-xs text-accent-ink">
                      STEP {stage.step}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-text-primary">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-2xl border border-border-emphasis bg-bg-secondary p-7 lg:col-span-5">
              <Badge variant={siteConfig.membershipIntakeOpen ? "accent" : "outline"}>
                {siteConfig.membershipIntakeOpen
                  ? "Intake Window Open"
                  : "Intake Status: Pending Confirmation"}
              </Badge>

              <h2 className="mt-4 text-xl font-bold text-text-primary">
                Application Intake Notice
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {siteConfig.membershipStatusNote}
              </p>

              <div className="mt-6 rounded-xl border border-border-subtle bg-bg-elevated/60 p-4 text-xs leading-relaxed text-text-secondary">
                <p className="font-mono uppercase tracking-wider text-text-primary">
                  Privacy &amp; Data Boundary
                </p>
                <p className="mt-1.5">
                  To protect applicant privacy, Cyber Nexus does not store
                  personal application records in the public website
                  repository. See our{" "}
                  <Link
                    href="/privacy"
                    className="text-accent-ink underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>{" "}
                  for details.
                </p>
              </div>

              <div className="mt-6">
                <Button asChild variant="secondary" className="w-full">
                  <Link href="/contact">Contact Club Outreach</Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
