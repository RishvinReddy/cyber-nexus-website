"use client";

import * as React from "react";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface CursorSpotlightProps {
  className?: string;
}

/**
 * Renders a subtle, theme-aware radial spotlight overlay that follows pointer
 * coordinates inside its nearest positioned parent element without React re-renders.
 */
export function CursorSpotlight({ className }: CursorSpotlightProps) {
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotion();
  const enabled = isFinePointer && !prefersReducedMotion;
  const layerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!enabled) return;
    const layer = layerRef.current;
    const parent = layer?.parentElement;
    if (!layer || !parent) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = parent.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;
      layer.style.setProperty("--spotlight-x", `${relX}px`);
      layer.style.setProperty("--spotlight-y", `${relY}px`);
      layer.style.setProperty("--spotlight-opacity", "1");
    };

    const handlePointerLeave = () => {
      layer.style.setProperty("--spotlight-opacity", "0");
    };

    parent.addEventListener("pointermove", handlePointerMove, { passive: true });
    parent.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={cn(
        "cursor-spotlight-layer pointer-events-none absolute inset-0",
        className
      )}
    />
  );
}
