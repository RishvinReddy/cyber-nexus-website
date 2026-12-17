import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";

export function JoinCTASection() {
  return (
    <section
      id="join"
      className="bg-bg-secondary/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl lg:text-5xl">
              Be part of what comes next.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
              Whether you are exploring security fundamentals for the first time
              or building applied tools and competing in CTFs, Cyber Nexus
              offers a structured pathway at {siteConfig.institution}.
            </p>
            <p className="mt-3 font-mono text-xs text-text-secondary">
              {siteConfig.membershipStatusNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
            <Button asChild variant="primary" size="lg">
              <Link href="/join">
                Membership &amp; Process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
