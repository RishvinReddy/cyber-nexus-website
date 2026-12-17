"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { CursorSpotlight } from "@/components/interactions/CursorSpotlight";
import { MagneticButton } from "@/components/interactions/MagneticButton";

const CyberGlobe = dynamic(
  () => import("@/components/hero/CyberGlobe").then((mod) => mod.CyberGlobe),
  {
    ssr: false,
    loading: () => (
      <div className="h-[340px] w-full sm:h-[420px] md:h-[480px] lg:h-[560px] xl:h-[600px]" />
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
      <div
        className="editorial-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <CursorSpotlight />
      <div className="relative mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-22">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
              {siteConfig.institution} · Student Technical Community
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] xl:text-[4rem]">
              {siteConfig.tagline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton cursorLabel="EXPLORE">
                <Button asChild variant="primary" size="lg">
                  <Link href="/about">
                    Explore Cyber Nexus
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/join">Join the Community</Link>
                </Button>
              </MagneticButton>
            </div>
          </motion.div>

          <div className="lg:col-span-5 lg:-mr-10 xl:-mr-16">
            <CyberGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
