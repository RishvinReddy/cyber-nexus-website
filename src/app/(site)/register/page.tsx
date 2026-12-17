import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  CalendarOff,
  Code2,
  Flag,
  Layers,
  Mail,
  Mic,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import {
  activeRegistrations,
  registrationCategories,
  type RegistrationCategoryId,
} from "@/content/registrations";

export const metadata: Metadata = {
  title: "Registration & Participation",
  description: `Explore registration opportunities for ${siteConfig.name} competitions, technical events, workshops, bootcamps, seminars, and community initiatives at ${siteConfig.institution}.`,
};

const categoryIcons: Record<RegistrationCategoryId, LucideIcon> = {
  "ctf-competitions": Flag,
  hackathons: Code2,
  workshops: Wrench,
  bootcamps: Award,
  "seminars-events": Mic,
  "other-activities": Layers,
};

export default function RegisterPage() {
  const hasActiveRegistrations = activeRegistrations.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="CYBER NEXUS / REGISTRATION"
        title="Registration & Participation"
        description="Explore registration opportunities for Cyber Nexus competitions, technical events, workshops, and community initiatives."
        breadcrumbs={[{ label: "Registration" }]}
      />

      {/* Status Banner */}
      <section aria-label="Registration status" className="border-b border-border-subtle bg-bg-primary py-8">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <span
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-text-secondary"
                aria-hidden="true"
              >
                <CalendarOff className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-text-secondary/60"
                    aria-hidden="true"
                  />
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-primary">
                    {hasActiveRegistrations
                      ? "Active Registrations Open"
                      : "No Active Registrations"}
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {hasActiveRegistrations
                    ? "Official registration opportunities are listed below."
                    : "There are currently no upcoming activities open for registration."}
                </p>
              </div>
            </div>

            <Badge variant="default" className="self-start sm:self-center">
              {hasActiveRegistrations
                ? `${activeRegistrations.length} Active`
                : "Inactive"}
            </Badge>
          </div>
        </div>
      </section>

      {/* Active Registrations (rendered only when scheduled) */}
      {hasActiveRegistrations && (
        <section aria-labelledby="active-registrations-heading" className="py-14 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
              OPEN OPPORTUNITIES
            </p>
            <h2
              id="active-registrations-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              Scheduled Activities
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeRegistrations.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="accent">Open</Badge>
                      <span className="font-mono text-xs text-text-secondary">
                        {item.mode}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.summary}
                    </p>
                    <p className="mt-4 font-mono text-xs text-text-secondary">
                      {item.scheduleLabel}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Button asChild variant="primary" size="sm" className="w-full">
                      <a
                        href={item.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Register
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Registration Categories */}
      <section aria-labelledby="categories-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
              ACTIVITY CATEGORIES
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
            >
              Future Registration Tracks
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              This hub organizes upcoming Cyber Nexus participation tracks. Each
              category remains inactive until an official schedule and
              registration route are announced.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {registrationCategories.map((category) => {
              const Icon = categoryIcons[category.id];
              return (
                <article
                  key={category.id}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-secondary/70 p-6 transition-colors duration-200 hover:border-border-emphasis sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-text-secondary"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <Badge variant="default">{category.status}</Badge>
                    </div>

                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/75">
                      {category.code}
                    </p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-text-primary">
                      {category.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <p className="font-mono text-xs text-text-secondary/80">
                      Status: {category.status}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Availability Empty State */}
      {!hasActiveRegistrations && (
        <section
          aria-labelledby="availability-heading"
          className="border-y border-border-subtle bg-bg-secondary/40 py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
                CURRENT AVAILABILITY
              </p>
              <h2
                id="availability-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
              >
                Nothing Scheduled Right Now
              </h2>
              <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-text-secondary">
                <p>
                  Cyber Nexus is not currently hosting or conducting any CTF
                  competitions, hackathons, workshops, bootcamps, seminars, or
                  other registration-based activities.
                </p>
                <p>
                  When new opportunities are announced, their details and
                  registration information will be published on this page.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="secondary" size="md">
                  <Link href="/learn">Explore Learning Academy</Link>
                </Button>
                <Button asChild variant="outline" size="md">
                  <Link href="/events">View Events Archive</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stay Connected */}
      <section aria-labelledby="stay-connected-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
                ANNOUNCEMENTS &amp; UPDATES
              </p>
              <h2
                id="stay-connected-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
              >
                Stay Connected
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                Follow Cyber Nexus for announcements about upcoming activities
                and registration opportunities.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
              <Button asChild variant="primary" size="md">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Woxsen Cyber Nexus on Instagram"
                >
                  <InstagramIcon size={16} />
                  <span>@woxsen_cybernexus</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="md">
                <a
                  href={siteConfig.emailUrl}
                  aria-label={`Email Cyber Nexus at ${siteConfig.email}`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
