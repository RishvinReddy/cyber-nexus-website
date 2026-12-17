import Link from "next/link";
import { ArrowUpRight, Shield, Blocks, Cpu, FlaskConical } from "lucide-react";
import { getDomains } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { InteractiveCard } from "@/components/interactions/InteractiveCard";

const domainIcons = {
  cybersecurity: Shield,
  blockchain: Blocks,
  "internet-of-things": Cpu,
  "research-and-engineering": FlaskConical,
} as const;

export function DomainsSection() {
  const domains = getDomains();

  return (
    <section
      id="domains"
      className="border-b border-border-subtle bg-bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Technical Domains
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Focused tracks across security engineering and emerging systems.
            </p>
          </div>
          <Link
            href="/domains"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 hover:text-text-primary"
          >
            Explore all domains
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {domains.map((domain) => {
            const Icon =
              domainIcons[domain.slug as keyof typeof domainIcons] ?? Shield;
            return (
              <InteractiveCard
                key={domain.slug}
                maxTilt={3}
                className="group rounded-2xl border border-border-emphasis bg-bg-secondary p-7 transition-colors hover:border-accent-ink"
              >
                <article className="relative flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-emphasis bg-bg-elevated text-accent-ink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant="default">{domain.code}</Badge>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold text-text-primary">
                      {domain.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
                    {domain.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-border-subtle bg-bg-elevated/70 px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </article>
              </InteractiveCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
