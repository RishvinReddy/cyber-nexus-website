import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider",
        variant === "default" &&
          "border border-border-emphasis bg-bg-elevated text-text-secondary",
        variant === "accent" &&
          "border border-accent-ink/30 bg-accent-surface text-accent-surface-ink",
        variant === "outline" &&
          "border border-border-emphasis bg-transparent text-text-primary",
        className
      )}
      {...props}
    />
  );
}
