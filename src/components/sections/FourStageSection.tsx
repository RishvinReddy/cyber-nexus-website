"use client";

import * as React from "react";
import { Compass, BookOpen, Wrench, Trophy, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getStages } from "@/lib/content";
import { cn } from "@/lib/utils";

const stageIcons = {
  discover: Compass,
  learn: BookOpen,
  build: Wrench,
  compete: Trophy,
} as const;

export function FourStageSection() {
  const stages = getStages();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeStage = stages[activeIndex] ?? stages[0];

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % stages.length;
      setActiveIndex(next);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + stages.length) % stages.length;
      setActiveIndex(prev);
    }
  }

  if (!activeStage) return null;
  const ActiveIcon = stageIcons[activeStage.id];

  return (
    <section
      id="journey"
      className="border-b border-border-subtle bg-bg-primary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            Discover → Learn → Build → Compete
          </h2>
          <p className="mt-4 text-base text-text-secondary">
            A structured four-stage progression from foundational exploration to
            collaborative engineering and competitive cybersecurity.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Cyber Nexus four-stage journey"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {stages.map((stage, index) => {
              const Icon = stageIcons[stage.id];
              const isSelected = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  id={`stage-tab-${stage.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`stage-panel-${stage.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={cn(
                    "flex items-start gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer",
                    isSelected
                      ? "border-accent-ink bg-bg-secondary shadow-sm"
                      : "border-border-subtle bg-bg-secondary/40 hover:border-border-emphasis hover:bg-bg-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold",
                      isSelected
                        ? "border-accent-ink bg-accent-primary text-accent-on-primary"
                        : "border-border-emphasis bg-bg-elevated text-text-secondary"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-lg font-semibold text-text-primary">
                        {stage.title}
                      </span>
                      <span className="font-mono text-xs text-accent-ink">
                        {stage.stepNumber}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-text-secondary">
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                id={`stage-panel-${activeStage.id}`}
                role="tabpanel"
                aria-labelledby={`stage-tab-${activeStage.id}`}
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-border-emphasis bg-bg-secondary p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-border-subtle pb-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-surface text-accent-surface-ink">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">
                          STAGE {activeStage.stepNumber}
                        </p>
                        <h3 className="text-2xl font-bold text-text-primary">
                          {activeStage.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-text-secondary">
                    {activeStage.description}
                  </p>

                  <div className="mt-7">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Key Activities
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeStage.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-start gap-2.5 text-sm text-text-primary"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                            aria-hidden="true"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 rounded-xl border border-border-subtle bg-bg-elevated/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent-ink">
                    Stage Outcome
                  </p>
                  <p className="mt-1 text-sm font-medium text-text-primary">
                    {activeStage.outcome}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
