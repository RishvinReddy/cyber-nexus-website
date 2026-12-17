import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, ExternalLink, MapPin } from "lucide-react";
import { getEventBySlug, getEvents } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

  return (
    <>
      <PageHeader
        eyebrow={event.category}
        title={event.title}
        description={event.summary}
        breadcrumbs={[
          { label: "Events", href: "/events" },
          { label: event.title },
        ]}
      />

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
                      Agenda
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
              <Badge variant="accent">{event.registrationStatus}</Badge>
              <div className="space-y-3 pt-2 text-sm text-text-secondary">
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                  <span>
                    {event.dateLabel} ({event.timezone})
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                  <span>
                    {event.mode} · {event.venue}
                  </span>
                </p>
                <p>Eligibility: {event.eligibility}</p>
              </div>

              {event.registrationUrl && event.registrationStatus === "Open" && (
                <Button asChild variant="primary" className="w-full">
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}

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
    </>
  );
}
