"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, User } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import type { TeamMember } from "@/lib/schemas/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface TeamHorizontalCarouselProps {
  members: TeamMember[];
  label: string;
}

export function TeamHorizontalCarousel({
  members,
  label,
}: TeamHorizontalCarouselProps) {
  const [manualIndex, setManualIndex] = React.useState(0);
  const [flowPos, setFlowPos] = React.useState(0);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [isPaused, setIsPaused] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();

  const count = members.length;
  const shouldFlow =
    !prefersReducedMotion && count >= 3 && !isPaused && hoveredId === null;
  const activeIndex = count >= 3 ? Math.round(flowPos) % count : manualIndex;

  React.useEffect(() => {
    if (!shouldFlow) return;

    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_CARDS_PER_SEC = 0.2;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      setFlowPos((prev) => (prev + dt * SPEED_CARDS_PER_SEC) % count);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldFlow, count]);

  if (members.length === 0) {
    return null;
  }

  function selectIndex(nextIdx: number) {
    const normalized = ((nextIdx % count) + count) % count;
    setManualIndex(normalized);
    setFlowPos(normalized);
  }

  function goPrev() {
    selectIndex((count >= 3 ? Math.round(flowPos) : manualIndex) - 1);
  }

  function goNext() {
    selectIndex((count >= 3 ? Math.round(flowPos) : manualIndex) + 1);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  }

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    const velocityThreshold = 250;
    if (info.offset.x < -45 || info.velocity.x < -velocityThreshold) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > velocityThreshold) {
      goPrev();
    }
  }

  function getRelativeOffset(index: number) {
    const center = count >= 3 ? flowPos : activeIndex;
    let diff = index - center;
    while (diff > count / 2) diff -= count;
    while (diff < -count / 2) diff += count;
    return diff;
  }

  const activeMember = members[activeIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      className="relative rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
    >
      <div className="sr-only" aria-live="polite">
        {activeMember
          ? `Showing ${activeIndex + 1} of ${count}: ${activeMember.name}, ${activeMember.designation}`
          : ""}
      </div>

      {prefersReducedMotion ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, idx) => (
            <CarouselPortraitCard
              key={member.id}
              member={member}
              isActive={idx === activeIndex}
              isPopoutOpen={hoveredId === member.id}
              onHoverStart={() => setHoveredId(member.id)}
              onHoverEnd={() =>
                setHoveredId((prev) => (prev === member.id ? null : prev))
              }
              onSelect={() => selectIndex(idx)}
              reducedMotion
            />
          ))}
        </div>
      ) : (
        <div className="relative overflow-hidden py-10 sm:py-14">
          {/* Subtle rotating circular text backdrop inspired by editorial horizontal carousels */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-20"
          >
            <motion.svg
              viewBox="0 0 360 360"
              className="h-[360px] w-[360px] sm:h-[430px] sm:w-[430px] text-text-secondary"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            >
              <defs>
                <path
                  id="cyber-nexus-carousel-ring"
                  d="M 180, 180 m -148, 0 a 148,148 0 1,1 296,0 a 148,148 0 1,1 -296,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="11.5"
                letterSpacing="4.2"
                className="font-mono uppercase"
              >
                <textPath href="#cyber-nexus-carousel-ring" startOffset="0%">
                  CYBER NEXUS • WOXSEN UNIVERSITY • TEAM DIRECTORY •
                </textPath>
              </text>
            </motion.svg>
          </div>

          <motion.div
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="relative mx-auto flex min-h-[450px] sm:min-h-[490px] max-w-5xl items-center justify-center touch-pan-y"
          >
            {members.map((member, idx) => {
              const offset = getRelativeOffset(idx);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2.4;
              const isActive = absOffset < 0.45;
              const isPopoutOpen = hoveredId === member.id;

              if (!isVisible) return null;

              const scale = Math.max(0.68, 1 - absOffset * 0.16);
              const opacity = Math.max(0, 1 - absOffset * 0.36);

              return (
                <div
                  key={member.id}
                  style={{
                    transform: `translate3d(${offset * 280}px, 0, 0) scale(${scale})`,
                    zIndex: isPopoutOpen ? 30 : Math.round(20 - absOffset * 5),
                    transition: shouldFlow
                      ? "none"
                      : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  onClick={() => selectIndex(idx)}
                  className={cn(
                    "absolute w-[280px] sm:w-[320px] select-none will-change-transform",
                    isActive ? "cursor-default" : "cursor-pointer"
                  )}
                >
                  <CarouselPortraitCard
                    member={member}
                    isActive={isActive}
                    cardOpacity={opacity}
                    isPopoutOpen={isPopoutOpen}
                    onHoverStart={() => setHoveredId(member.id)}
                    onHoverEnd={() =>
                      setHoveredId((prev) => (prev === member.id ? null : prev))
                    }
                    onSelect={() => selectIndex(idx)}
                  />
                </div>
              );
            })}
          </motion.div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous team member"
                className="absolute left-2 sm:left-4 top-1/2 z-30 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-emphasis bg-bg-secondary/90 text-text-primary shadow-lg backdrop-blur-sm transition-colors hover:border-accent-ink hover:bg-bg-elevated cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next team member"
                className="absolute right-2 sm:right-4 top-1/2 z-30 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-emphasis bg-bg-secondary/90 text-text-primary shadow-lg backdrop-blur-sm transition-colors hover:border-accent-ink hover:bg-bg-elevated cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}

      {count > 1 && (
        <div className="mt-2 flex items-center justify-center">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Select team member"
          >
            {members.map((member, idx) => (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${member.name}`}
                onClick={() => selectIndex(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all cursor-pointer",
                  idx === activeIndex
                    ? "w-4 bg-accent-primary"
                    : "w-1.5 bg-border-emphasis hover:bg-text-secondary"
                )}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface CarouselPortraitCardProps {
  member: TeamMember;
  isActive: boolean;
  cardOpacity?: number;
  isPopoutOpen: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
  reducedMotion?: boolean;
}

function CarouselPortraitCard({
  member,
  isActive,
  cardOpacity = 1,
  isPopoutOpen,
  onHoverStart,
  onHoverEnd,
  onSelect,
  reducedMotion = false,
}: CarouselPortraitCardProps) {
  return (
    <article
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          onHoverEnd();
        }
      }}
      className={cn(
        "group relative overflow-visible rounded-2xl border bg-bg-secondary shadow-lg transition-colors",
        isActive ? "border-accent-ink/80" : "border-border-emphasis"
      )}
    >
      {/* Portrait Image Surface */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-bg-elevated">
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: cardOpacity }}
        >
          {member.photoUrl ? (
            <Image
              src={member.photoUrl}
              alt={`${member.name}, ${member.designation}`}
              fill
              sizes="(max-width: 640px) 280px, 320px"
              className={cn(
                "object-cover transition-transform duration-500 ease-out",
                !reducedMotion && "group-hover:scale-105"
              )}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-text-secondary">
              <User className="h-14 w-14 opacity-50" aria-hidden="true" />
            </div>
          )}

          {/* Bottom gradient + concise identity bar */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5 pt-14">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent-primary">
              {member.designation}
            </p>
            <h3 className="mt-0.5 text-xl font-bold text-[#F5F5F5]">
              {member.name}
            </h3>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="text-xs text-[#D4D4D4]">{member.department}</p>
            </div>
          </div>
        </div>

        {/* Direct profile link (top-left, opposite Info button, never covered by bottom popout) */}
        <Link
          href={`/team/${member.slug}`}
          onClick={(e) => e.stopPropagation()}
          aria-label={`View profile for ${member.name}`}
          className="absolute left-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#121212] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F5F5] shadow-sm transition-colors hover:border-accent-primary hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
        >
          <span>View Profile</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>

        {/* Interactive toggle button for touch / keyboard accessibility */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
            if (isPopoutOpen) {
              onHoverEnd();
            } else {
              onHoverStart();
            }
          }}
          aria-expanded={isPopoutOpen}
          aria-label={
            isPopoutOpen
              ? `Close role and bio for ${member.name}`
              : `Info — Inspect role and bio for ${member.name}`
          }
          className="absolute right-3 top-3 rounded-full border border-white/25 bg-[#121212] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F5F5] shadow-sm transition-colors hover:border-accent-primary hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink cursor-pointer"
        >
          {isPopoutOpen ? "Close" : "Info"}
        </button>
      </div>

      {/* Hover / Focus Popout Window */}
      <AnimatePresence>
        {isPopoutOpen && (
          <motion.div
            role="dialog"
            aria-label={`${member.name} — ${member.designation}`}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-3 bottom-3 z-30 rounded-xl border border-accent-ink/70 bg-bg-elevated/95 p-4 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-ink">
                  {member.designation}
                </p>
                <h4 className="mt-0.5 text-base font-bold text-text-primary">
                  {member.name}
                </h4>
                <p className="text-xs text-text-secondary">{member.department}</p>
              </div>
              {(member.linkedinUrl || member.githubUrl) && (
                <div className="flex items-center gap-1.5">
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="inline-flex items-center gap-0.5 rounded-md border border-border-emphasis bg-bg-secondary px-2 py-1 font-mono text-[10px] uppercase text-text-secondary transition-colors hover:border-accent-ink hover:text-text-primary"
                    >
                      IN
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on GitHub`}
                      className="inline-flex items-center gap-0.5 rounded-md border border-border-emphasis bg-bg-secondary px-2 py-1 font-mono text-[10px] uppercase text-text-secondary transition-colors hover:border-accent-ink hover:text-text-primary"
                    >
                      GH
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-text-secondary line-clamp-4">
              {member.bio}
            </p>

            {member.interests.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {member.interests.slice(0, 3).map((interest) => (
                  <Badge key={interest} variant="outline" className="text-[10px]">
                    {interest}
                  </Badge>
                ))}
              </div>
            )}

            <div className="mt-3 border-t border-border-subtle pt-2.5">
              <Link
                href={`/team/${member.slug}`}
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-ink hover:underline"
              >
                <span>View Profile</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
