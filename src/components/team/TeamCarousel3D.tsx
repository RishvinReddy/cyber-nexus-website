"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import type { TeamMember } from "@/lib/schemas/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface TeamCarousel3DProps {
  members: TeamMember[];
  label: string;
}

export function TeamCarousel3D({ members, label }: TeamCarousel3DProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReducedMotion = useReducedMotion();

  if (members.length === 0) {
    return null;
  }

  const count = members.length;

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % count);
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

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -50) {
      goNext();
    } else if (info.offset.x > 50) {
      goPrev();
    }
  }

  function getRelativeOffset(index: number) {
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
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
      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink rounded-2xl"
    >
      <div className="sr-only" aria-live="polite">
        {activeMember
          ? `Showing ${activeIndex + 1} of ${count}: ${activeMember.name}, ${activeMember.designation}`
          : ""}
      </div>

      {prefersReducedMotion ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, idx) => (
            <TeamProfileCard
              key={member.id}
              member={member}
              isActive={idx === activeIndex}
              onSelect={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      ) : (
        <div className="relative overflow-hidden py-6">
          <motion.div
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            style={{ perspective: 1200 }}
            className="relative mx-auto flex min-h-[420px] max-w-4xl items-center justify-center"
          >
            {members.map((member, idx) => {
              const offset = getRelativeOffset(idx);
              const isVisible = Math.abs(offset) <= 2;
              const isActive = offset === 0;

              if (!isVisible) return null;

              return (
                <motion.div
                  key={member.id}
                  initial={false}
                  animate={{
                    x: offset * 240,
                    scale: isActive ? 1 : Math.abs(offset) === 1 ? 0.86 : 0.72,
                    rotateY: offset * -14,
                    opacity: isActive ? 1 : Math.abs(offset) === 1 ? 0.7 : 0.35,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "absolute w-full max-w-[340px] cursor-pointer select-none",
                    isActive && "cursor-default"
                  )}
                >
                  <TeamProfileCard
                    member={member}
                    isActive={isActive}
                    onSelect={() => setActiveIndex(idx)}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      )}

      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous team member"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-emphasis bg-bg-secondary text-text-primary hover:border-accent-ink hover:bg-bg-elevated cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select team member">
            {members.map((member, idx) => (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${member.name}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-2.5 rounded-full transition-all cursor-pointer",
                  idx === activeIndex
                    ? "w-7 bg-accent-primary"
                    : "w-2.5 bg-border-emphasis hover:bg-text-secondary"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next team member"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-emphasis bg-bg-secondary text-text-primary hover:border-accent-ink hover:bg-bg-elevated cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function TeamProfileCard({
  member,
  isActive,
  onSelect,
}: {
  member: TeamMember;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col justify-between rounded-2xl border bg-bg-secondary p-6 shadow-md transition-colors",
        isActive ? "border-accent-ink" : "border-border-emphasis"
      )}
    >
      <div>
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border-emphasis bg-bg-elevated">
            {member.photoUrl ? (
              <Image
                src={member.photoUrl}
                alt={`${member.name}, ${member.designation}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-text-secondary">
                <User className="h-7 w-7" aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-text-primary">
              <button
                type="button"
                onClick={onSelect}
                className="text-left hover:text-accent-ink cursor-pointer"
              >
                {member.name}
              </button>
            </h3>
            <p className="font-mono text-xs text-accent-ink">
              {member.designation}
            </p>
            <p className="text-xs text-text-secondary">{member.department}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-text-secondary">
          {member.bio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {member.interests.map((interest) => (
            <Badge key={interest} variant="default" className="text-[10px]">
              {interest}
            </Badge>
          ))}
        </div>
      </div>

      {(member.linkedinUrl || member.githubUrl) && (
        <div className="mt-5 flex items-center gap-3 border-t border-border-subtle pt-4">
          {member.linkedinUrl && (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="text-text-secondary hover:text-accent-ink"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          )}
          {member.githubUrl && (
            <a
              href={member.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on GitHub`}
              className="text-text-secondary hover:text-accent-ink"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
