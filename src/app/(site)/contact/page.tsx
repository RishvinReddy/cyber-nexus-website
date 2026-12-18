import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description: `Official contact channels for ${siteConfig.name} at ${siteConfig.institution}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT"
        title="Reach Cyber Nexus leadership."
        description="For speaker invitations, university collaborations, technical workshops, and general club enquiries."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8">
              <Mail className="h-6 w-6 text-accent-ink" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-text-primary">
                Official Club Mailbox
              </h2>
              <p className="mt-3 text-base text-text-secondary">
                Write to{" "}
                <a
                  href={siteConfig.emailUrl}
                  aria-label="Email Woxsen Cyber Nexus"
                  className="font-mono text-sm text-accent-ink underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>{" "}
                for official club communications, speaker invitations, and
                collaborations.
              </p>
              <div className="mt-5">
                <Button asChild variant="primary">
                  <a href={siteConfig.emailUrl} aria-label="Email Woxsen Cyber Nexus">
                    Email Cyber Nexus
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-8">
              <h2 className="text-xl font-bold text-text-primary">
                Approved Social Channels
              </h2>
              {siteConfig.socialLinks.length > 0 ? (
                <ul className="mt-4 space-y-2.5 text-sm">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow Woxsen Cyber Nexus on ${social.label}`}
                        className="inline-flex items-center gap-2 font-mono text-sm text-accent-ink underline underline-offset-4 transition-opacity hover:opacity-80"
                      >
                        {social.label === "Instagram" && (
                          <InstagramIcon className="h-4 w-4" />
                        )}
                        {social.label === "LinkedIn" && (
                          <LinkedInIcon className="h-4 w-4" />
                        )}
                        <span>
                          {social.label}
                          {social.handle ? ` (${social.handle})` : ""}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  Official LinkedIn, GitHub, and Instagram links will be listed
                  here once account ownership is confirmed.
                </p>
              )}
              <p className="mt-6 text-xs text-text-secondary">
                Interested in joining? Review the{" "}
                <Link
                  href="/join"
                  className="text-accent-ink underline underline-offset-4"
                >
                  Membership Process
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
