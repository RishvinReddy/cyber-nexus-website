"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/components/interactions/CursorProvider";

const SIZE_SPRING = {
  stiffness: 650,
  damping: 38,
  mass: 0.25,
};

const DEFAULT_BOX_SIZE = 30;
const CARD_BOX_SIZE = 40;
const SNAP_PADDING_X = 14;
const SNAP_PADDING_Y = 10;

export function CustomCursor() {
  const { x, y, enabled, isVisible, isPressed, variant, label, targetRect } =
    useCursor();

  const rawBoxW = useMotionValue(DEFAULT_BOX_SIZE);
  const rawBoxH = useMotionValue(DEFAULT_BOX_SIZE);
  const boxW = useSpring(rawBoxW, SIZE_SPRING);
  const boxH = useSpring(rawBoxH, SIZE_SPRING);

  const snapX = useMotionValue(-100);
  const snapY = useMotionValue(-100);

  React.useEffect(() => {
    if (!enabled) return;

    if (targetRect) {
      snapX.set(targetRect.left + targetRect.width / 2);
      snapY.set(targetRect.top + targetRect.height / 2);
      rawBoxW.set(targetRect.width + SNAP_PADDING_X);
      rawBoxH.set(targetRect.height + SNAP_PADDING_Y);
    } else {
      const baseSize =
        variant === "card" || variant === "image"
          ? CARD_BOX_SIZE
          : DEFAULT_BOX_SIZE;
      rawBoxW.set(isPressed ? baseSize * 0.85 : baseSize);
      rawBoxH.set(isPressed ? baseSize * 0.85 : baseSize);
    }
  }, [
    enabled,
    targetRect,
    variant,
    isPressed,
    snapX,
    snapY,
    rawBoxW,
    rawBoxH,
  ]);

  if (!enabled) {
    return null;
  }

  const hidden = !isVisible || variant === "text";
  const isSnapped = Boolean(targetRect);
  const showLabel = Boolean(label) && !isSnapped && !hidden;

  return (
    <div
      data-testid="custom-cursor"
      data-cursor-state={variant}
      data-cursor-snapped={String(isSnapped)}
      data-cursor-visible={String(!hidden)}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Soft radial red glow attached directly to pointer */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 h-14 w-14 rounded-full"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(255, 46, 46, 0.48) 0%, rgba(255, 46, 46, 0.18) 38%, transparent 72%)",
        }}
        animate={{
          opacity: hidden ? 0 : isSnapped ? 0.95 : 0.85,
          scale: isPressed ? 0.85 : 1,
        }}
        transition={{ duration: 0.12, ease: "easeOut" }}
      />

      {/* Corner-bracketed outer box: attached 1:1 to pointer, snaps to hovered buttons/links */}
      <motion.div
        data-testid="custom-cursor-ring"
        className="pointer-events-none fixed left-0 top-0"
        style={{
          x: isSnapped ? snapX : x,
          y: isSnapped ? snapY : y,
          width: boxW,
          height: boxH,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: hidden ? 0 : 1,
          scale: hidden ? 0.6 : isPressed && isSnapped ? 0.97 : 1,
        }}
        transition={{ duration: 0.14, ease: "easeOut" }}
      >
        <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-[2.5px] border-t-[2.5px] border-text-primary" />
        <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-[2.5px] border-t-[2.5px] border-text-primary" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-[2.5px] border-l-[2.5px] border-text-primary" />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-[2.5px] border-r-[2.5px] border-text-primary" />
      </motion.div>

      {/* Contextual label pill for non-snapped elements (e.g. cards/images) */}
      {showLabel && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 flex items-center justify-center rounded-md bg-accent-primary px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-on-primary shadow-sm"
          style={{
            x,
            y,
            translateX: "-50%",
            translateY: "calc(-50% - 26px)",
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.12 }}
        >
          {label}
        </motion.div>
      )}

      {/* Precise glowing red inner dot */}
      <motion.div
        data-testid="custom-cursor-dot"
        className="pointer-events-none fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#FF2E2E]"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 14px 4px rgba(255, 46, 46, 0.55)",
        }}
        animate={{
          opacity: hidden ? 0 : 1,
          scale: isPressed ? 0.72 : 1,
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
