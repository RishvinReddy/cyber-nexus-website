import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getEvents } from "@/lib/content";
import { activeRegistrations } from "@/content/registrations";
import { EventCard } from "@/components/cards/EventCard";

export function EventsSection() {
  const events = getEvents();
  const hasActiveRegistrations = activeRegistrations.length > 0;

  if (events.length === 0 && !hasActiveRegistrations) {
    return null;
  }

  const upcoming = events.filter((e) => e.timeframe === "upcoming");
  const past = events.filter((e) => e.timeframe === "past");

  return (
    <section
      id="events"
      className="border-b border-border-subtle bg-bg-primary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Events &amp; Activities
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Workshops, technical briefings, and competitions.
            </p>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 hover:text-text-primary"
          >
            Full event schedule
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {events.length > 0 ? (
          <div className="mt-12 space-y-12">
            {upcoming.length > 0 && (
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                  Upcoming Events
                </h3>
                <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {upcoming.slice(0, 3).map((event) => (
                    <EventCard key={event.slug} event={event} />
                  ))}
                </div>
              </div>
            )}

            {past.length > 0 && (
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                  Past Activities
                </h3>
                <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {past.slice(0, 3).map((event) => (
                    <EventCard key={event.slug} event={event} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeRegistrations.slice(0, 3).map((reg) => (
              <article
                key={reg.id}
                className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-6"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-ink">
                    {reg.mode} · {reg.scheduleLabel}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-text-primary">
                    {reg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {reg.summary}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline underline-offset-4 hover:text-text-primary"
                  >
                    View registration
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
