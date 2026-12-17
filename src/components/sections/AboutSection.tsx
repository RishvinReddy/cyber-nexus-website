import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-border-subtle bg-bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              An institutional community for security engineering and applied
              research.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Built at {siteConfig.institution} to bridge classroom theory and
              hands-on systems security.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-ink underline decoration-border-emphasis underline-offset-4 hover:text-text-primary"
            >
              Read our mission &amp; principles
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="border-l-2 border-accent-ink pl-5">
              <h3 className="text-base font-semibold text-text-primary">
                Why We Exist
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Cyber Nexus gives students a structured environment to examine
                how modern networks, applications, and connected devices are
                secured, tested, and defended.
              </p>
            </div>

            <div className="border-l-2 border-border-emphasis pl-5">
              <h3 className="text-base font-semibold text-text-primary">
                What Members Learn
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Members build practical fluency in networking, Linux,
                application security, cryptography, and IoT, progressing into
                peer-reviewed labs and Capture The Flag challenges.
              </p>
            </div>

            <div className="border-l-2 border-border-emphasis pl-5">
              <h3 className="text-base font-semibold text-text-primary">
                Institutional Standard
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                We operate with responsible-disclosure ethics, verifiable
                technical output, and transparent governance, publishing only
                approved projects, confirmed events, and verified milestones.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
