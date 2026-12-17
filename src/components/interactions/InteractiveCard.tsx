"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  /** Enable subtle 3D tilt following pointer position. */
  tilt?: boolean;
  /** Maximum tilt angle in degrees. */
  maxTilt?: number;
  /** Enable subtle radial spotlight inside card bounds. */
  spotlight?: boolean;
  /** Optional contextual cursor label (e.g. "VIEW", "OPEN"). */
  cursorLabel?: string;
}

const TILT_SPRING = {
  stiffness: 260,
  damping: 26,
  mass: 0.5,
};

export function InteractiveCard({
  children,
  className,
  tilt = true,
  maxTilt = 3.5,
  spotlight = true,
  cursorLabel,
}: InteractiveCardProps) {
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotion();
  const enabled = isFinePointer && !prefersReducedMotion;

  const cardRef = React.useRef<HTMLDivElement>(null);
  const spotlightRef = React.useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType === "touch") return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.setProperty("--spotlight-x", `${relX}px`);
      spotlightRef.current.style.setProperty("--spotlight-y", `${relY}px`);
      spotlightRef.current.style.setProperty("--spotlight-opacity", "0.85");
    }

    if (tilt && rect.width > 0 && rect.height > 0) {
      const normX = (relX / rect.width) * 2 - 1;
      const normY = (relY / rect.height) * 2 - 1;
      rawRotateY.set(normX * maxTilt);
      rawRotateX.set(-normY * maxTilt);
    }
  };

  const handlePointerLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.setProperty("--spotlight-opacity", "0");
    }
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      data-cursor="card"
      data-cursor-label={cursorLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enabled && tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
          : undefined
      }
      className={cn("relative overflow-hidden", className)}
    >
      {enabled && spotlight && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="cursor-spotlight-layer pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
      {children}
    </motion.div>
  );
}
