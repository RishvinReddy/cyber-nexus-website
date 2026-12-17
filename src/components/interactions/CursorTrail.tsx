"use client";

import * as React from "react";
import { motion, useSpring, type MotionValue } from "framer-motion";
import { useCursor } from "@/components/interactions/CursorProvider";

interface TrailNodeConfig {
  stiffness: number;
  damping: number;
  sizeClass: string;
  opacity: number;
}

const TRAIL_NODES: readonly TrailNodeConfig[] = [
  { stiffness: 340, damping: 30, sizeClass: "h-1.5 w-1.5", opacity: 0.34 },
  { stiffness: 270, damping: 28, sizeClass: "h-1.5 w-1.5", opacity: 0.24 },
  { stiffness: 210, damping: 26, sizeClass: "h-1 w-1", opacity: 0.16 },
  { stiffness: 165, damping: 24, sizeClass: "h-1 w-1", opacity: 0.1 },
];

function TrailDot({
  x,
  y,
  config,
  visible,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  config: TrailNodeConfig;
  visible: boolean;
}) {
  const springX = useSpring(x, {
    stiffness: config.stiffness,
    damping: config.damping,
    mass: 0.5,
  });
  const springY = useSpring(y, {
    stiffness: config.stiffness,
    damping: config.damping,
    mass: 0.5,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 rounded-full bg-[#FF2E2E] ${config.sizeClass}`}
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{ opacity: visible ? config.opacity : 0 }}
      transition={{ duration: 0.18 }}
    />
  );
}

/**
 * Subtle fading pointer trail using staggered Framer Motion springs.
 * Disabled automatically on touch devices and `prefers-reduced-motion`.
 */
export function CursorTrail() {
  const { x, y, enabled, isVisible, variant } = useCursor();

  if (!enabled) {
    return null;
  }

  const visible = isVisible && variant !== "text";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden"
    >
      {TRAIL_NODES.map((node, index) => (
        <TrailDot key={index} x={x} y={y} config={node} visible={visible} />
      ))}
    </div>
  );
}
