"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { PageTransitionManager } from "@/components/transitions/PageTransitionManager";
import { CursorProvider } from "@/components/interactions/CursorProvider";
import { CustomCursor } from "@/components/interactions/CustomCursor";
import { CursorTrail } from "@/components/interactions/CursorTrail";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <CursorProvider>
          <PageTransitionManager>{children}</PageTransitionManager>
          <CursorTrail />
          <CustomCursor />
        </CursorProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
