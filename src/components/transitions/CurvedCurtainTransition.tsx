"use client";

import { motion } from "framer-motion";
import { SharedTransitionOverlay } from "@/components/transitions/SharedTransitionOverlay";

const ARCHAIN_EASE = [0.76, 0, 0.24, 1] as const;

export function CurvedCurtainTransition({
  label,
  isMobile,
}: {
  label: string;
  isMobile: boolean;
}) {
  const duration = isMobile ? 0.85 : 1.25;
  const delay = isMobile ? 0.18 : 0.3;

  const initialPath =
    "M 0 0 L 1440 0 L 1440 860 Q 720 1080 0 860 Z";
  const settledPath =
    "M 0 0 L 1440 0 L 1440 0 Q 720 0 0 0 Z";

  return (
    <SharedTransitionOverlay kind="archain-curtain">
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{
          duration,
          delay,
          ease: ARCHAIN_EASE,
        }}
        className="relative flex h-[120vh] w-full items-center justify-center"
      >
        <svg
          viewBox="0 0 1440 1000"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <motion.path
            initial={{ d: initialPath }}
            animate={{ d: settledPath }}
            transition={{
              duration,
              delay,
              ease: ARCHAIN_EASE,
            }}
            className="fill-bg-secondary"
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: [0, 1, 0], y: [12, 0, -18] }}
          transition={{
            duration: duration * 0.85,
            times: [0, 0.35, 1],
            ease: ARCHAIN_EASE,
          }}
          className="relative z-10 -mt-[16vh] flex items-center gap-3 px-6 text-center"
        >
          <span
            className="h-2.5 w-2.5 rounded-full bg-accent-primary"
            aria-hidden="true"
          />
          <span className="font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {label}
          </span>
        </motion.div>
      </motion.div>
    </SharedTransitionOverlay>
  );
}
