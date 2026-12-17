"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CyberNexusMarkProps {
  className?: string;
  animated?: boolean;
}

export function CyberNexusMark({
  className,
  animated = false,
}: CyberNexusMarkProps) {
  const emblem = (
    <Image
      src="/images/cyber-nexus-emblem.svg"
      alt=""
      width={160}
      height={160}
      unoptimized
      priority
      aria-hidden="true"
      className={cn("h-8 w-8 rounded-full object-contain", className)}
    />
  );

  if (!animated) {
    return emblem;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="inline-flex items-center justify-center"
    >
      {emblem}
    </motion.div>
  );
}
