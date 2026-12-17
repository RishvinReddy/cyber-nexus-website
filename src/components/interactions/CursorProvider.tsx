"use client";

import * as React from "react";
import { useMotionValue, type MotionValue } from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type CursorVariant =
  | "default"
  | "button"
  | "link"
  | "card"
  | "image"
  | "grab"
  | "grabbing"
  | "text";

export interface CursorTargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface CursorContextValue {
  x: MotionValue<number>;
  y: MotionValue<number>;
  enabled: boolean;
  isVisible: boolean;
  isPressed: boolean;
  variant: CursorVariant;
  label: string | undefined;
  targetRect: CursorTargetRect | null;
  setCursorOverride: (variant: CursorVariant | null, label?: string) => void;
}

const CursorContext = React.createContext<CursorContextValue | null>(null);

const VALID_VARIANTS = new Set<CursorVariant>([
  "default",
  "button",
  "link",
  "card",
  "image",
  "grab",
  "grabbing",
  "text",
]);

interface ResolvedCursor {
  variant: CursorVariant;
  label: string | undefined;
  snapElement: HTMLElement | null;
}

function resolveElementCursor(target: EventTarget | null): ResolvedCursor {
  if (!(target instanceof Element)) {
    return { variant: "default", label: undefined, snapElement: null };
  }

  const textControl = target.closest(
    'input, textarea, select, [contenteditable="true"], [data-cursor="text"]'
  );
  if (textControl) {
    return { variant: "text", label: undefined, snapElement: null };
  }

  // Buttons and links snap the corner-bracket box to their bounding box
  const buttonOrMagnetic = target.closest<HTMLElement>(
    'button, [role="button"], [data-cursor="button"]'
  );
  if (buttonOrMagnetic) {
    const label = buttonOrMagnetic.dataset.cursorLabel;
    return { variant: "button", label, snapElement: buttonOrMagnetic };
  }

  const link = target.closest<HTMLElement>('a[href], [data-cursor="link"]');
  if (link) {
    const label = link.dataset.cursorLabel;
    return { variant: "link", label, snapElement: link };
  }

  const explicit = target.closest<HTMLElement>("[data-cursor], [data-cursor-label]");
  if (explicit) {
    const rawVariant = explicit.dataset.cursor as CursorVariant | undefined;
    const label = explicit.dataset.cursorLabel;
    if (rawVariant && VALID_VARIANTS.has(rawVariant)) {
      return { variant: rawVariant, label, snapElement: null };
    }
    if (label) {
      return { variant: "card", label, snapElement: null };
    }
  }

  const image = target.closest("img");
  if (image) {
    return { variant: "image", label: undefined, snapElement: null };
  }

  return { variant: "default", label: undefined, snapElement: null };
}

function readRect(el: HTMLElement | null): CursorTargetRect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotion();
  const enabled = isFinePointer && !prefersReducedMotion;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const [isVisible, setIsVisible] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);
  const [variant, setVariant] = React.useState<CursorVariant>("default");
  const [label, setLabel] = React.useState<string | undefined>(undefined);
  const [targetRect, setTargetRect] = React.useState<CursorTargetRect | null>(
    null
  );

  const overrideRef = React.useRef<{
    variant: CursorVariant | null;
    label: string | undefined;
  }>({ variant: null, label: undefined });

  const lastResolvedRef = React.useRef<ResolvedCursor>({
    variant: "default",
    label: undefined,
    snapElement: null,
  });

  const setCursorOverride = React.useCallback(
    (nextVariant: CursorVariant | null, nextLabel?: string) => {
      overrideRef.current = { variant: nextVariant, label: nextLabel };
      if (nextVariant) {
        setVariant(nextVariant);
        setLabel(nextLabel);
      } else {
        setVariant(lastResolvedRef.current.variant);
        setLabel(lastResolvedRef.current.label);
      }
    },
    []
  );

  React.useEffect(() => {
    const root = document.documentElement;
    if (enabled) {
      root.setAttribute("data-custom-cursor", "active");
    } else {
      root.removeAttribute("data-custom-cursor");
    }

    return () => {
      root.removeAttribute("data-custom-cursor");
    };
  }, [enabled]);

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setIsVisible((prev) => (prev ? prev : true));
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const resolved = resolveElementCursor(event.target);
      const prev = lastResolvedRef.current;

      if (
        resolved.variant === prev.variant &&
        resolved.label === prev.label &&
        resolved.snapElement === prev.snapElement
      ) {
        return;
      }

      lastResolvedRef.current = resolved;
      if (!overrideRef.current.variant) {
        setVariant(resolved.variant);
        setLabel(resolved.label);
        setTargetRect(readRect(resolved.snapElement));
      }
    };

    const handleScrollOrResize = () => {
      const snapEl = lastResolvedRef.current.snapElement;
      if (snapEl) {
        setTargetRect(readRect(snapEl));
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
      setIsPressed(false);
      setTargetRect(null);
      lastResolvedRef.current = {
        variant: "default",
        label: undefined,
        snapElement: null,
      };
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave
      );
    };
  }, [enabled, x, y]);

  const value = React.useMemo<CursorContextValue>(
    () => ({
      x,
      y,
      enabled,
      isVisible: enabled && isVisible,
      isPressed: enabled && isPressed,
      variant: enabled ? variant : "default",
      label: enabled ? label : undefined,
      targetRect: enabled ? targetRect : null,
      setCursorOverride,
    }),
    [
      x,
      y,
      enabled,
      isVisible,
      isPressed,
      variant,
      label,
      targetRect,
      setCursorOverride,
    ]
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursor(): CursorContextValue {
  const ctx = React.useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return ctx;
}
