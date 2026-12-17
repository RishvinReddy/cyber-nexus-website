"use client";

import * as React from "react";

interface SharedTransitionOverlayProps {
  kind: string;
  children: React.ReactNode;
}

export function SharedTransitionOverlay({
  kind,
  children,
}: SharedTransitionOverlayProps) {
  return (
    <div
      data-testid="page-transition-overlay"
      data-transition-kind={kind}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {children}
    </div>
  );
}
