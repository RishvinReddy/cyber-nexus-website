import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";
import { getEventBySlug, getEvents } from "@/lib/content";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

export function generateStaticParams() {
  return getEvents().map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  return { title: event.title, description: event.summary };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const isTentative = event.dateStatus === "tentative";
  const hasRichDetails = Boolean(
    event.overview ||
      event.highlights ||
      event.focusAreas ||
      event.schedule ||
      event.detailsPending ||
      event.faqs
  );

  return (
    <>
      <PageHeader
        eyebrow={`01 / ${event.category}`}
        title={event.title}
        description={event.tagline ?? event.summary}
        breadcrumbs={[
          { label: "Events", href: "/events" },
          { label: event.title },
        ]}
      />

      {/* Status & Summary Strip */}
      <section className="border-b border-border-subtle bg-bg-secondary/50 py-10">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {isTentative && <Badge variant="outline">Tentative Dates</Badge>}
            {event.dateStatus === "confirmed" && (
              <Badge variant="default">Confirmed Dates</Badge>
            )}
            <Badge variant="default">{event.mode}</Badge>
            <Badge
              variant={
                event.registrationStatus === "Open" ? "accent" : "outline"
              }
            >
              {event.registrationStatus}
            </Badge>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                {isTentative ? "Proposed Dates" : "Dates"}
              </p>
              <p className="mt-1.5 text-base font-bold text-text-primary">
                {event.dateLabel}
              </p>
              <p className="mt-0.5 font-mono text-xs text-text-secondary">
                {event.timezone ?? "Timezone to be announced"}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Format
              </p>
              <p className="mt-1.5 text-base font-bold text-text-primary">
                {event.mode}
              </p>
              <p className="mt-0.5 font-mono text-xs text-text-secondary">
                {event.venue}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Organised By
              </p>
              <p className="mt-1.5 text-base font-bold text-text-primary">
                {siteConfig.name}
              </p>
              <p className="mt-0.5 font-mono text-xs text-text-secondary">
                {siteConfig.institution}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Registration
              </p>
              <p className="mt-1.5 text-base font-bold text-text-primary">
                {event.registrationStatus}
              </p>
              <p className="mt-0.5 font-mono text-xs text-text-secondary">
                {event.eligibility}
              </p>
            </div>
          </div>

          {event.registrationUrl && event.registrationStatus === "Open" && (
            <div className="mt-6">
              <Button asChild variant="primary">
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      {hasRichDetails ? (
        <>
          {/* 02 / About & Highlights */}
          {(event.overview || event.highlights) && (
            <section className="border-b border-border-subtle py-16 sm:py-20">
              <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                      02 / ABOUT THE EVENT
                    </p>
                    <h2 className="mt-3 text-3xl font-bold text-text-primary">
                      Building practical solutions together.
                    </h2>
                    <div className="mt-5 space-y-4 text-base leading-relaxed text-text-secondary">
                      {(event.overview ?? [event.summary]).map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {event.highlights && event.highlights.length > 0 && (
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8">
                        <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                          What to Expect
                        </p>
                        <ul className="mt-5 space-y-4">
                          {event.highlights.map((item) => (
                            <li
                              key={item.title}
                              className="border-l-2 border-border-emphasis pl-4"
                            >
                              <h3 className="text-sm font-bold text-text-primary">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                                {item.description}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* 03 / Potential Technology Areas */}
          {event.focusAreas && event.focusAreas.length > 0 && (
            <section className="border-b border-border-subtle bg-bg-secondary/40 py-16 sm:py-20">
              <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                  03 / POTENTIAL TECHNOLOGY AREAS
                </p>
                <h2 className="mt-3 text-3xl font-bold text-text-primary">
                  Indicative areas under consideration.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
                  The areas below reflect the broader technical interests of
                  Cyber Nexus and are indicative only—not confirmed hackathon
                  tracks. Final tracks and problem statements will be announced
                  separately.
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {event.focusAreas.map((area, idx) => (
                    <article
                      key={area.title}
                      className="rounded-2xl border border-border-subtle bg-bg-secondary p-6"
                    >
                      <p className="font-mono text-xs text-accent-ink">
                        0{idx + 1}
                      </p>
                      <h3 className="mt-3 text-lg font-bold text-text-primary">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {area.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 04 / Proposed Three-Day Experience & Project Development */}
          {(event.schedule || event.developmentSteps) && (
            <section className="border-b border-border-subtle py-16 sm:py-20">
              <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                  04 / {isTentative ? "PROPOSED THREE-DAY FORMAT" : "SCHEDULE"}
                </p>
                <h2 className="mt-3 text-3xl font-bold text-text-primary">
                  {isTentative
                    ? "Proposed Format"
                    : "Three-Day Event Schedule"}
                </h2>
                {isTentative && (
                  <p className="mt-3 max-w-2xl text-sm text-text-secondary">
                    This is an indicative format. The final schedule, session
                    timings, and activities remain subject to confirmation.
                  </p>
                )}

                {event.schedule && event.schedule.length > 0 && (
                  <div className="mt-8 grid gap-6 lg:grid-cols-3">
                    {event.schedule.map((slot) => (
                      <article
                        key={slot.day}
                        className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-7"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                            {slot.day}
                          </span>
                          {slot.dateLabel && (
                            <span className="font-mono text-xs text-text-secondary">
                              {slot.dateLabel}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-xl font-bold text-text-primary">
                          {slot.title}
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-secondary">
                          {slot.items.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                )}

                {event.developmentSteps && event.developmentSteps.length > 0 && (
                  <div className="mt-10 rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-5">
                        <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                          Project Development
                        </p>
                        <h3 className="mt-2 text-xl font-bold text-text-primary">
                          From idea to demonstrable prototype.
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          Final submission formats, repository requirements, and
                          evaluation criteria will be published in the official
                          rulebook before registration opens.
                        </p>
                      </div>
                      <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                        {event.developmentSteps.map((step, i) => (
                          <li
                            key={step}
                            className="flex items-start gap-3 rounded-xl border border-border-subtle bg-bg-elevated p-3.5 text-sm text-text-primary"
                          >
                            <span className="font-mono text-xs text-accent-ink">
                              0{i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 05 / Important Information & FAQs */}
          {(event.detailsPending || event.faqs) && (
            <section className="border-b border-border-subtle bg-bg-secondary/40 py-16 sm:py-20">
              <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                  05 / EVENT INFORMATION &amp; FAQ
                </p>
                <h2 className="mt-3 text-3xl font-bold text-text-primary">
                  Confirmed details &amp; planning status.
                </h2>

                <div className="mt-8 grid gap-10 lg:grid-cols-12">
                  {event.detailsPending && event.detailsPending.length > 0 && (
                    <div className="lg:col-span-5">
                      <div className="overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary">
                        <div className="border-b border-border-subtle px-6 py-4">
                          <h3 className="text-base font-bold text-text-primary">
                            Important Event Information
                          </h3>
                        </div>
                        <dl className="divide-y divide-border-subtle">
                          {event.detailsPending.map((row) => (
                            <div
                              key={row.item}
                              className="flex items-center justify-between gap-4 px-6 py-3 text-sm"
                            >
                              <dt className="text-text-secondary">{row.item}</dt>
                              <dd className="font-mono text-xs text-text-primary">
                                {row.status}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  )}

                  {event.faqs && event.faqs.length > 0 && (
                    <div className="space-y-4 lg:col-span-7">
                      {event.faqs.map((faq) => (
                        <article
                          key={faq.question}
                          className="rounded-2xl border border-border-subtle bg-bg-secondary p-6"
                        >
                          <h3 className="text-base font-bold text-text-primary">
                            {faq.question}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {faq.answer}
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* 06 / Stay Connected CTA */}
          <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-8 rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                    06 / STAY CONNECTED
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-text-primary sm:text-3xl">
                    Be ready to build.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    Follow Cyber Nexus for official announcements about
                    registration, challenge tracks, event guidelines, and
                    schedule updates. Registration is not yet open.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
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
                  <Button asChild variant="secondary" size="md">
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Woxsen Cyber Nexus on LinkedIn"
                    >
                      <LinkedInIcon size={16} />
                      <span>LinkedIn</span>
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
                  <Button asChild variant="outline" size="md">
                    <Link href="/events">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back to Events
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-7">
                  <h2 className="text-xl font-bold text-text-primary">
                    Event Overview
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-text-secondary">
                    {event.summary}
                  </p>
                  {event.agenda && event.agenda.length > 0 && (
                    <div className="mt-6 border-t border-border-subtle pt-6">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                        {isTentative ? "Proposed Format" : "Agenda"}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-text-primary">
                        {event.agenda.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <aside className="space-y-4 rounded-2xl border border-border-emphasis bg-bg-secondary p-6 lg:col-span-4">
                <div className="space-y-3 text-sm text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Calendar
                      className="h-4 w-4 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <span>
                      {event.dateLabel}
                      {event.timezone
                        ? ` (${event.timezone})`
                        : " · Timezone to be announced"}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <span>
                      {event.mode} · {event.venue}
                    </span>
                  </p>
                </div>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/events">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to Events
                  </Link>
                </Button>
              </aside>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
