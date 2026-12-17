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
      <div
        aria-hidden="true"
        className="h-[280px] w-full sm:h-[370px] md:h-[430px] lg:h-[510px] xl:h-[550px]"
      />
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
      <div className="relative mx-auto max-w-[1240px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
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

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:mt-6 sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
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
                  <Link href="/learn">Explore Learning</Link>
                </Button>
              </MagneticButton>
            </div>
          </motion.div>

          <div className="lg:col-span-5 lg:-mr-10 xl:-mr-16">
            <CyberGlobe />
          </div>
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <a
            href="#about"
            aria-label="scroll down to Mission & Identity"
            className="group inline-flex flex-col items-center text-text-secondary transition-transform duration-200 hover:translate-y-1 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
          >
            <span className="mb-1.5 font-heading text-base italic tracking-wide leading-none">
              scroll down
            </span>
            <svg
              className="h-12 w-7 animate-bounce motion-reduce:animate-none"
              viewBox="0 0 40 80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 4 C19.8 28, 20.3 52, 20 73"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M9 60 C13 65, 17 70, 20 74 C23 70, 27 65, 31 60"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
