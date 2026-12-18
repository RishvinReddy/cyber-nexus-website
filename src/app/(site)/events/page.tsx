import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import { getEvents } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { EventCard } from "@/components/cards/EventCard";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming and past workshops, technical sessions, and CTF activities hosted by Cyber Nexus.",
};

export default function EventsPage() {
  const events = getEvents();
  const upcoming = events.filter((e) => e.timeframe === "upcoming");
  const past = events.filter((e) => e.timeframe === "past");

  return (
    <>
      <PageHeader
        eyebrow="EVENTS & ACTIVITIES"
        title="Workshops, briefings, and competitions."
        description="Upcoming and past Cyber Nexus activities, including tentative announcements and confirmed event schedules, venues, eligibility requirements, and registration statuses."
        breadcrumbs={[{ label: "Events" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {events.length > 0 ? (
            <div className="space-y-14">
              {upcoming.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">
                    Upcoming Events
                  </h2>
                  <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {upcoming.map((event) => (
                      <EventCard key={event.slug} event={event} />
                    ))}
                  </div>
                </div>
              )}

              {past.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">
                    Past Events
                  </h2>
                  <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {past.map((event) => (
                      <EventCard key={event.slug} event={event} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-accent-ink">
                  <CalendarClock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                    NO CONFIRMED EVENTS PUBLISHED
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-text-primary">
                    Event calendar is updated when details are confirmed
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                    We publish events only once date, timezone, venue/online
                    mode, and registration links are officially confirmed.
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
