"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { getRouteLabel } from "@/components/transitions/registry";
import { CurvedCurtainTransition } from "@/components/transitions/CurvedCurtainTransition";

const emptySubscribe = () => () => {};
const DESKTOP_DURATION_MS = 1550;
const MOBILE_DURATION_MS = 1030;

export function PageTransitionManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [lastPath, setLastPath] = React.useState(pathname);
  const [cycleId, setCycleId] = React.useState(1);
  const [isSettled, setIsSettled] = React.useState(false);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setCycleId((prev) => prev + 1);
    setIsSettled(false);
  }

  const shouldAnimate = mounted && !prefersReducedMotion;
  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 767px)").matches;

  React.useEffect(() => {
    if (!shouldAnimate) return;
    const duration = isMobile ? MOBILE_DURATION_MS : DESKTOP_DURATION_MS;
    const timer = window.setTimeout(() => {
      setIsSettled(true);
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [shouldAnimate, isMobile, cycleId]);

  const activeKind = shouldAnimate && !isSettled ? "archain-curtain" : "none";
  const routeLabel = getRouteLabel(pathname);

  return (
    <div
      data-testid="page-transition-manager"
      data-active-transition={activeKind}
      data-route={pathname}
    >
      {activeKind === "archain-curtain" && (
        <CurvedCurtainTransition
          key={cycleId}
          label={routeLabel}
          isMobile={isMobile}
        />
      )}
      {children}
    </div>
  );
}
