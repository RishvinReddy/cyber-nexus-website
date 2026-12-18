import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/interactions/MagneticButton";
import { MembershipInterestForm } from "@/components/join/MembershipInterestForm";

export const metadata: Metadata = {
  title: "Join Cyber Nexus",
  description: `Eligibility, membership selection stages, and privacy notice for joining ${siteConfig.name} at ${siteConfig.institution}.`,
};

const selectionStages = [
  {
    step: "01",
    title: "Review & Understand",
    label: "PREPARATION",
    description:
      "Review the official eligibility criteria, expected weekly commitment, membership expectations, and privacy notice before applying.",
  },
  {
    step: "02",
    title: "Submit Your Application",
    label: "APPLICATION",
    description:
      "Express your interest during an officially announced intake window through the approved university or club application route.",
  },
  {
    step: "03",
    title: "Application Review",
    label: "EVALUATION",
    description:
      "Authorised Cyber Nexus officers review applications. Submission does not guarantee acceptance, and applications are never automatically approved.",
  },
  {
    step: "04",
    title: "Decision & Onboarding",
    label: "MEMBERSHIP",
    description:
      "Selected applicants receive official communication regarding onboarding, available technical domains, and relevant workshop schedules.",
  },
];

const membershipValues = [
  {
    number: "01",
    title: "Technical Exploration",
    description:
      "Explore cybersecurity, blockchain, IoT, programming, and other engineering disciplines through structured learning opportunities.",
    tag: "LEARN",
  },
  {
    number: "02",
    title: "Practical Engineering",
    description:
      "Develop practical understanding through technical workshops, collaborative laboratories, and controlled learning environments.",
    tag: "EXPERIMENT",
  },
  {
    number: "03",
    title: "Collaborative Projects",
    description:
      "Work with students from different technical backgrounds to explore ideas and develop meaningful engineering projects.",
    tag: "COLLABORATE",
  },
  {
    number: "04",
    title: "Responsible Practice",
    description:
      "Build technical ability with an emphasis on ethical conduct, responsible security practices, documentation, and integrity.",
    tag: "CONTRIBUTE",
  },
];

const preparationItems = [
  {
    number: "01",
    title: "Eligibility",
    description:
      "Check the officially published membership eligibility requirements before submitting an application.",
  },
  {
    number: "02",
    title: "Commitment",
    description:
      "Understand the expected weekly time commitment and consider your availability for club activities.",
  },
  {
    number: "03",
    title: "Technical Interest",
    description:
      "Identify the technical domains you are interested in exploring and the skills you would like to develop.",
  },
  {
    number: "04",
    title: "Official Intake",
    description:
      "Confirm that an application window has been announced and use only the approved application channel.",
  },
];

function MembershipStatusCard() {
  const intakeOpen = siteConfig.membershipIntakeOpen;

  return (
    <aside className="relative isolate flex flex-col overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-7 sm:p-8 lg:p-9">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-accent-ink/[0.055] blur-[85px]"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
          CYBER NEXUS / MEMBERSHIP
        </span>
        <span className="h-2 w-2 rounded-full bg-accent-ink" />
      </div>

      <div className="mt-9">
        <Badge variant={intakeOpen ? "accent" : "outline"}>
          {intakeOpen ? "Intake Window Open" : "Intake Status: Pending Confirmation"}
        </Badge>

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
          {intakeOpen
            ? "Applications are currently being accepted."
            : "Stay informed about the next intake."}
        </h2>

        <p className="mt-4 text-sm leading-7 text-text-secondary">
          {siteConfig.membershipStatusNote}
        </p>
      </div>

      <div className="mt-8 border-y border-border-subtle py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
          APPLICATION GUIDELINES
        </p>

        <div className="mt-5 space-y-4">
          {[
            "Follow official membership announcements.",
            "Apply through the approved intake channel.",
            "Wait for an authorised membership decision.",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-accent-ink/40 text-[9px] text-accent-ink">
                ✓
              </span>
              <p className="text-sm leading-6 text-text-secondary">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 space-y-3">
        <MagneticButton className="w-full" cursorLabel="CONTACT">
          <Button asChild variant="primary" className="w-full">
            <Link href="/contact">
              Contact Club Outreach
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>
          </Button>
        </MagneticButton>
        <Button asChild variant="secondary" className="w-full">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Woxsen Cyber Nexus on Instagram"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Follow @woxsen_cybernexus</span>
          </a>
        </Button>
        <Button asChild variant="secondary" className="w-full">
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Woxsen Cyber Nexus on LinkedIn"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>Follow on LinkedIn</span>
          </a>
        </Button>
        <Button asChild variant="outline" className="w-full">
          <a
            href={siteConfig.emailUrl}
            aria-label="Email Woxsen Cyber Nexus"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.email}</span>
          </a>
        </Button>
        <p className="pt-1 text-center text-xs leading-5 text-text-secondary">
          This website does not automatically accept membership applications.
        </p>
      </div>
    </aside>
  );
}

export default function JoinPage() {
  return (
    <>
      <PageHeader
        eyebrow="MEMBERSHIP / BECOME A MEMBER"
        title="Build skills. Collaborate. Be part of Cyber Nexus."
        description={`Discover membership at ${siteConfig.institution}, understand the selection process, and explore opportunities to participate in a disciplined technical community.`}
        breadcrumbs={[{ label: "Join Cyber Nexus" }]}
      />

      {/* MEMBERSHIP INTRODUCTION */}
      <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-52 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent-ink/[0.025] blur-[130px]"
        />

        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Introduction */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
                / 01 — Become Part of the Community
              </p>

              <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                Curiosity brings us together.
                <span className="mt-2 block text-text-secondary">
                  Engineering takes us further.
                </span>
              </h2>

              <div className="mt-7 max-w-2xl space-y-5">
                <p className="text-base leading-8 text-text-secondary">
                  Cyber Nexus is a technical community at{" "}
                  <span className="text-text-primary">
                    {siteConfig.institution}
                  </span>
                  , bringing together students interested in cybersecurity,
                  blockchain, Internet of Things, software engineering, and
                  emerging technologies.
                </p>

                <p className="text-base leading-8 text-text-secondary">
                  Membership is an opportunity to explore technical disciplines,
                  participate in collaborative learning, develop practical
                  understanding, and contribute to a responsible engineering
                  culture.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="secondary">
                  <Link href="/domains">Explore Technical Domains</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/learn">Explore Learning Paths</Link>
                </Button>
              </div>

              {/* Community identity strip */}
              <div className="mt-12 grid grid-cols-2 gap-5 border-t border-border-subtle pt-7 sm:grid-cols-4">
                {[
                  "CYBERSECURITY",
                  "BLOCKCHAIN",
                  "IoT SYSTEMS",
                  "ENGINEERING",
                ].map((item, index) => (
                  <div key={item}>
                    <span className="font-mono text-[10px] text-accent-ink">
                      0{index + 1}
                    </span>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic membership status */}
            <div className="lg:col-span-5">
              <MembershipStatusCard />
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP VALUES */}
      <section className="border-y border-border-subtle bg-bg-secondary/40 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
                / 02 — The Community
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                More than membership.
                <span className="block text-text-secondary">
                  A culture of building.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
                Explore what participation in a technically driven student
                community can look like.
              </p>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              LEARN / EXPERIMENT / COLLABORATE / CONTRIBUTE
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {membershipValues.map((item) => (
              <article
                key={item.number}
                data-cursor="card"
                className="group relative overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-ink/45 hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)] sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-ink/[0.035] blur-3xl transition-all duration-500 group-hover:bg-accent-ink/[0.09]"
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-sm tracking-wider text-accent-ink">
                    {item.number}
                  </span>
                  <span className="h-px w-12 bg-border-emphasis transition-all duration-300 group-hover:w-20 group-hover:bg-accent-ink/60" />
                </div>

                <p className="relative mt-9 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                  {item.tag}
                </p>

                <h3 className="relative mt-3 text-xl font-semibold tracking-tight text-text-primary transition-colors duration-300 group-hover:text-accent-ink sm:text-2xl">
                  {item.title}
                </h3>

                <p className="relative mt-4 max-w-lg text-sm leading-7 text-text-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTION PROCESS */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
              / 03 — Membership Process
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              A clear and structured selection process.
            </h2>
            <p className="mt-4 text-sm leading-7 text-text-secondary sm:text-base">
              Each application follows an organised process, from understanding
              the requirements to receiving an official membership decision.
            </p>
          </div>

          <div className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {selectionStages.map((stage) => (
              <article
                key={stage.step}
                data-cursor="card"
                className="group relative flex flex-col rounded-2xl border border-border-emphasis bg-bg-secondary p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-ink/45 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-accent-ink">
                    STEP / {stage.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-ink/60 transition-all group-hover:scale-150 group-hover:bg-accent-ink" />
                </div>

                <p className="mt-10 font-mono text-[9px] uppercase tracking-[0.2em] text-text-secondary">
                  {stage.label}
                </p>

                <h3 className="mt-3 min-h-[52px] text-lg font-semibold leading-snug text-text-primary">
                  {stage.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-text-secondary">
                  {stage.description}
                </p>

                <div className="mt-7 border-t border-border-subtle pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    CYBER NEXUS / {stage.step}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE YOU APPLY */}
      <section className="border-y border-border-subtle bg-bg-secondary/40 py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-ink">
                / 04 — Before You Apply
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl">
                Start with the right expectations.
              </h2>
              <p className="mt-5 text-sm leading-7 text-text-secondary sm:text-base">
                A successful membership experience begins with understanding the
                requirements, respecting the process, and being realistic about
                your availability and interests.
              </p>

              <div className="mt-8 rounded-xl border border-border-subtle bg-bg-elevated/60 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.19em] text-accent-ink">
                  IMPORTANT
                </p>
                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  Check the current official eligibility requirements and weekly
                  commitment before applying. The website does not replace
                  official university or club announcements.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-border-subtle rounded-2xl border border-border-emphasis bg-bg-secondary px-6 sm:px-8">
                {preparationItems.map((item) => (
                  <div key={item.number} className="flex gap-5 py-7">
                    <span className="shrink-0 font-mono text-sm text-accent-ink">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP INTEREST FORM */}
      <section className="pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <MembershipInterestForm />
        </div>
      </section>

      {/* PRIVACY & DATA HANDLING */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-2xl border border-border-emphasis bg-bg-secondary p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                / 05 — Privacy & Trust
              </p>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                Your information deserves responsible handling.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary">
                To protect applicant privacy, Cyber Nexus does not store
                personal application records in the public website repository.
                Membership applications are handled through the approved intake
                process.
              </p>
              <p className="mt-4 text-sm leading-7 text-text-secondary">
                Review the{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-accent-ink underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  Cyber Nexus Privacy Policy
                </Link>{" "}
                to understand the website&apos;s privacy and data-handling
                boundaries.
              </p>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-accent-ink/25 bg-accent-surface">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  aria-hidden="true"
                  className="h-12 w-12 text-accent-ink"
                >
                  <path
                    d="M24 5 39 11v11c0 10-6 17-15 21C15 39 9 32 9 22V11L24 5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m17 24 5 5 10-11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary px-7 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[360px] w-[360px] rounded-full border border-accent-ink/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 -z-10 h-[280px] w-[280px] rounded-full border border-accent-ink/15"
            />

            <div className="relative flex flex-col justify-between gap-9 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.23em] text-accent-ink">
                  / 06 — Take The Next Step
                </p>
                <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                  Your technical journey starts with curiosity.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
                  Explore the learning paths, discover technical domains, or
                  connect with the Cyber Nexus team to learn about membership.
                </p>
              </div>

              <div className="relative flex shrink-0 flex-wrap gap-3">
                <MagneticButton cursorLabel="CONTACT">
                  <Button asChild variant="primary">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </MagneticButton>
                <MagneticButton cursorLabel="LEARN">
                  <Button asChild variant="secondary">
                    <Link href="/learn">Explore Learn</Link>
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
