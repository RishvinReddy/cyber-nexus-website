import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import type { EventItem } from "@/lib/schemas/content";
import { Badge } from "@/components/ui/badge";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-6 transition-colors hover:border-accent-ink">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">{event.category}</Badge>
            {event.dateStatus === "tentative" && (
              <Badge variant="outline">Tentative Dates</Badge>
            )}
          </div>
          <Badge
            variant={event.registrationStatus === "Open" ? "accent" : "outline"}
          >
            {event.registrationStatus}
          </Badge>
        </div>

        <h3 className="mt-4 text-xl font-bold text-text-primary">
          <Link
            href={`/events/${event.slug}`}
            className="hover:text-accent-ink"
          >
            {event.title}
          </Link>
        </h3>

        <div className="mt-3 space-y-1.5 font-mono text-xs text-text-secondary">
          <p className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
            <span>
              {event.dateLabel}
              {event.timezone ? ` (${event.timezone})` : ""}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
            <span>
              {event.mode} · {event.venue}
            </span>
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {event.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
        <span className="font-mono text-[11px] text-text-secondary">
          {event.eligibility}
        </span>
        <Link
          href={`/events/${event.slug}`}
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-accent-ink hover:text-text-primary"
        >
          Details
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
