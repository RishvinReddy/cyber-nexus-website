"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Trophy,
  Wrench,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getStages } from "@/lib/content";
import type { NarrativeStage } from "@/lib/schemas/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stageIcons = {
  discover: Compass,
  learn: BookOpen,
  build: Wrench,
  compete: Trophy,
} as const;

const stageMeta: Record<
  NarrativeStage["id"],
  { category: string; href: string; cta: string }
> = {
  discover: {
    category: "Orientation & Foundations",
    href: "/domains",
    cta: "Explore Domains",
  },
  learn: {
    category: "Structured Practice",
    href: "/learn",
    cta: "Explore Learning",
  },
  build: {
    category: "Applied Engineering",
    href: "/projects",
    cta: "Explore Projects",
  },
  compete: {
    category: "Team Representation",
    href: "/events",
    cta: "Explore Events",
  },
};

export function FourStageSection() {
  const stages = getStages();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeStage = stages[activeIndex] ?? stages[0];

  function selectStage(nextIndex: number, moveFocus = false) {
    setActiveIndex(nextIndex);
    if (moveFocus) {
      requestAnimationFrame(() => {
        tabRefs.current[nextIndex]?.focus();
      });
    }
  }

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectStage((index + 1) % stages.length, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectStage((index - 1 + stages.length) % stages.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectStage(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectStage(stages.length - 1, true);
    }
  }

  if (!activeStage) return null;

  const ActiveIcon = stageIcons[activeStage.id];
  const activeMeta = stageMeta[activeStage.id];
  const progressPercent =
    stages.length > 1 ? (activeIndex / (stages.length - 1)) * 100 : 0;

  return (
    <section
      id="journey"
      className="border-b border-border-subtle bg-bg-primary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
              THE CYBER NEXUS JOURNEY / 01—04
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              From curiosity to capability.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              A structured journey through discovery, technical learning,
              engineering practice and competitive challenges.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary"
          >
            {stages.map((stage, index) => {
              const isSelected = index === activeIndex;
              return (
                <React.Fragment key={stage.id}>
                  <span
                    className={cn(
                      "transition-colors",
                      isSelected
                        ? "font-semibold text-accent-ink"
                        : "text-text-secondary"
                    )}
                  >
                    {stage.stepNumber} {stage.title}
                  </span>
                  {index < stages.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-text-secondary" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Navigation Rail (2x2 mobile, 4-col connected rail desktop) */}
        <div className="relative mt-12">
          {/* Desktop connecting progress line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-border-subtle lg:block"
          >
            <div
              className="h-full bg-accent-ink transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Cyber Nexus four-stage journey"
            className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {stages.map((stage, index) => {
              const Icon = stageIcons[stage.id];
              const isSelected = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`stage-tab-${stage.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`stage-panel-${stage.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectStage(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={cn(
                    "group relative flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-200 cursor-pointer sm:p-5",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
                    isSelected
                      ? "border-accent-ink bg-bg-secondary"
                      : "border-border-subtle bg-bg-secondary/50 hover:border-border-emphasis hover:bg-bg-secondary"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isSelected
                          ? "border-accent-ink bg-accent-primary text-accent-on-primary"
                          : "border-border-emphasis bg-bg-elevated text-text-secondary group-hover:text-text-primary"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold tracking-widest",
                        isSelected ? "text-accent-ink" : "text-text-secondary"
                      )}
                    >
                      {stage.stepNumber}
                    </span>
                  </div>

                  <div className="mt-4">
                    <span className="block font-heading text-lg font-bold tracking-tight text-text-primary sm:text-xl">
                      {stage.title}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              id={`stage-panel-${activeStage.id}`}
              role="tabpanel"
              aria-labelledby={`stage-tab-${activeStage.id}`}
              aria-live="polite"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8 lg:p-10"
            >
              {/* Panel Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-emphasis bg-accent-surface text-accent-surface-ink">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
                      STAGE {activeStage.stepNumber} · {activeMeta.category}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                      {activeStage.title}
                    </h3>
                  </div>
                </div>

                <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                  {activeStage.stepNumber} / 0{stages.length}
                </span>
              </div>

              {/* Panel Body: Two-Column Editorial Layout */}
              <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Main Column: Description & Key Activities */}
                <div className="lg:col-span-7">
                  <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                    {activeStage.description}
                  </p>

                  <div className="mt-7">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                      Key Activities
                    </p>
                    <ul className="mt-4 space-y-3">
                      {activeStage.activities.map((activity, idx) => (
                        <li
                          key={activity}
                          className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-elevated/60 px-4 py-3 text-sm leading-relaxed text-text-primary sm:text-base"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-emphasis bg-bg-secondary font-mono text-[11px] font-semibold text-accent-ink">
                            0{idx + 1}
                          </span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Secondary Column: Stage Outcome & Contextual Navigation */}
                <div className="flex flex-col justify-between rounded-xl border border-border-emphasis bg-bg-elevated p-6 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-4">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
                        Stage Outcome
                      </p>
                      <span className="font-mono text-xs text-text-secondary">
                        STAGE {activeStage.stepNumber}
                      </span>
                    </div>

                    <p className="mt-4 font-heading text-lg font-semibold leading-snug text-text-primary sm:text-xl">
                      {activeStage.outcome}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-border-subtle pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                      Continue in this stage
                    </p>
                    <Button
                      asChild
                      variant="primary"
                      size="md"
                      className="mt-3 w-full justify-between"
                    >
                      <Link href={activeMeta.href}>
                        <span>{activeMeta.cta}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
