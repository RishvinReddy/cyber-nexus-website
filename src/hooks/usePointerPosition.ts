"use client";

import { useEffect } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";

export interface PointerPosition {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Tracks viewport pointer coordinates using Framer Motion `MotionValue`s
 * so pointer movement never triggers React component re-renders.
 */
export function usePointerPosition(enabled = true): PointerPosition {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [enabled, x, y]);

  return { x, y };
}
