"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  /** Pull strength relative to pointer distance from center (0–1). */
  strength?: number;
  /** Maximum pixel displacement along either axis. */
  maxOffset?: number;
  /** Optional contextual cursor label (e.g. "EXPLORE", "OPEN"). */
  cursorLabel?: string;
}

const MAGNETIC_SPRING = {
  stiffness: 320,
  damping: 22,
  mass: 0.45,
};

export function MagneticButton({
  children,
  className,
  strength = 0.24,
  maxOffset = 8,
  cursorLabel,
}: MagneticButtonProps) {
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotion();
  const enabled = isFinePointer && !prefersReducedMotion;

  const ref = React.useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType === "touch") return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      data-cursor="button"
      data-cursor-label={cursorLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={enabled ? { x, y } : undefined}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}
