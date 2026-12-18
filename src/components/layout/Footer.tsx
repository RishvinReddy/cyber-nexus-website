import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { siteConfig } from "@/content/site";
import { CyberNexusMark } from "@/components/layout/CyberNexusMark";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <CyberNexusMark className="h-8 w-8" />
              <div>
                <p className="font-heading text-lg font-bold text-text-primary leading-none">
                  {siteConfig.name}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                  {siteConfig.institution}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-accent-ink">
              {siteConfig.motto}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {siteConfig.footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary transition-colors hover:text-accent-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
              Governance &amp; Contact
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-text-secondary">
              <p>
                <a
                  href={siteConfig.emailUrl}
                  aria-label={`${siteConfig.email} — Email Woxsen Cyber Nexus`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-primary underline decoration-border-emphasis underline-offset-4 transition-colors hover:text-accent-ink"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </p>
              {siteConfig.socialLinks.length > 0 ? (
                <ul className="flex flex-wrap gap-3 pt-1">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.handle ?? social.label} — Follow Woxsen Cyber Nexus on ${social.label}`}
                        className="inline-flex items-center gap-2 font-mono text-xs text-text-primary underline decoration-border-emphasis underline-offset-4 transition-colors hover:text-accent-ink"
                      >
                        {social.label === "Instagram" && (
                          <InstagramIcon size={16} />
                        )}
                        {social.label === "LinkedIn" && (
                          <LinkedInIcon size={16} />
                        )}
                        <span>{social.handle ?? social.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-xs text-text-secondary">
                  Official social channels will appear once verified.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ·{" "}
            {siteConfig.institution}. All public content verified by club
            leadership.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/sitemap" className="hover:text-accent-ink">
              Sitemap
            </Link>
            <Link href="/privacy" className="hover:text-accent-ink">
              Privacy Policy
            </Link>
            <Link href="/accessibility" className="hover:text-accent-ink">
              Accessibility Statement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
