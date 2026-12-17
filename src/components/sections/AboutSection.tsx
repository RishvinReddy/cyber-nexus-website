import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

const IDENTITY_ROWS = [
  {
    number: "01",
    label: "PURPOSE",
    title: "Why We Exist",
    description:
      "To create an environment where students can understand, question and experiment with modern digital systems.",
    isPrimary: true,
  },
  {
    number: "02",
    label: "DEVELOPMENT",
    title: "What Members Explore",
    description:
      "Networking, Linux, application security, cryptography, connected systems and distributed technologies.",
    isPrimary: false,
  },
  {
    number: "03",
    label: "PRINCIPLES",
    title: "How We Work",
    description:
      "Through responsible experimentation, ethical security practices, technical documentation and meaningful collaboration.",
    isPrimary: false,
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary/40 py-16 sm:py-24"
    >
      <div
        className="editorial-grid pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent-ink/[0.03] blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left column: Identity & Mission CTA */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
              01 / About Cyber Nexus
            </p>
            <h2
              id="about-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl sm:leading-[1.12]"
            >
              A student community built to understand, secure and advance
              technology.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-text-secondary">
              Based at {siteConfig.institution}, Cyber Nexus brings students
              together to explore cybersecurity, blockchain, IoT and software
              engineering through technical learning, experimentation and
              responsible collaboration.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
            >
              <span>Explore Our Mission &amp; Principles</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Right column: Three numbered editorial principle rows */}
          <div className="divide-y divide-border-subtle lg:col-span-7">
            {IDENTITY_ROWS.map((row) => (
              <div
                key={row.number}
                className="group py-6 first:pt-0 last:pb-0 sm:py-7"
              >
                <div
                  className={`border-l-2 pl-5 transition-colors duration-200 sm:pl-6 ${
                    row.isPrimary
                      ? "border-accent-ink"
                      : "border-border-emphasis group-hover:border-accent-ink/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tracking-wider ${
                        row.isPrimary ? "text-accent-ink" : "text-text-secondary"
                      }`}
                    >
                      {row.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-4 bg-border-emphasis"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary">
                      {row.label}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold tracking-tight text-text-primary">
                    {row.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                    {row.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
