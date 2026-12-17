"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CyberNexusMark } from "@/components/layout/CyberNexusMark";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const COMPACT_ENTER_PX = 84;
const COMPACT_EXIT_PX = 36;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isCompact, setIsCompact] = React.useState(false);
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsCompact((prev) => {
      if (!prev && latest > COMPACT_ENTER_PX) return true;
      if (prev && latest < COMPACT_EXIT_PX) return false;
      return prev;
    });
  });

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    if (mobileOpen) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [mobileOpen]);

  const dockTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <header className="sticky top-0 z-50 w-full pointer-events-none">
      <a
        href="#main-content"
        className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-on-primary"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex w-full flex-col items-center px-3 pt-3 sm:px-6 sm:pt-4">
        <motion.div
          data-testid="nav-dock"
          data-dock-state={isCompact ? "compact" : "expanded"}
          initial={false}
          animate={{
            maxWidth: isCompact ? 1020 : 1232,
            borderRadius: 9999,
          }}
          transition={dockTransition}
          className={cn(
            "pointer-events-auto w-full border border-border-subtle backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
            isCompact
              ? "bg-bg-secondary/92 shadow-lg"
              : "bg-bg-secondary/80 shadow-md"
          )}
        >
          <div
            className={cn(
              "mx-auto flex items-center justify-between transition-[height,padding] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr]",
              isCompact
                ? "h-14 px-4 sm:px-6"
                : "h-16 px-5 sm:h-[72px] sm:px-7"
            )}
          >
            {/* LEFT: Brand Identity */}
            <Link
              href="/"
              className={cn(
                "flex items-center justify-self-start rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink transition-[gap] duration-300",
                isCompact ? "gap-2.5" : "gap-3 sm:gap-4"
              )}
            >
              <CyberNexusMark
                className={cn(
                  "shrink-0 transition-[width,height] duration-300",
                  isCompact ? "h-8 w-8" : "h-9 w-9 lg:h-11 lg:w-11"
                )}
              />
              <div className="flex flex-col">
                <span
                  className={cn(
                    "font-heading font-bold tracking-tight text-text-primary leading-none transition-[font-size] duration-300",
                    isCompact
                      ? "text-base lg:text-lg"
                      : "text-base lg:text-xl"
                  )}
                >
                  {siteConfig.name}
                </span>
                <span
                  className={cn(
                    "font-mono uppercase tracking-[0.16em] text-text-secondary leading-none transition-[font-size,margin] duration-300",
                    isCompact
                      ? "mt-1 text-[10px]"
                      : "mt-1 text-[10px] lg:text-[11px]"
                  )}
                >
                  {siteConfig.institution}
                </span>
              </div>
            </Link>

            {/* CENTER: Primary Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className={cn(
                "hidden items-center justify-self-center transition-[gap] duration-300 lg:flex",
                isCompact ? "gap-0.5 xl:gap-1" : "gap-1 xl:gap-2.5"
              )}
            >
              {siteConfig.navLinks.map((link) => {
                const active =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-full font-mono font-medium transition-all duration-200",
                      isCompact
                        ? "px-3 py-1.5 text-xs"
                        : "px-3.5 py-1.5 text-xs lg:px-4 lg:text-[13px]",
                      active
                        ? "bg-bg-elevated text-accent-ink"
                        : "text-text-secondary hover:bg-bg-elevated/70 hover:text-text-primary"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT: Theme Switcher & Join CTA */}
            <div
              className={cn(
                "hidden items-center justify-self-end transition-[gap] duration-300 lg:flex",
                isCompact ? "gap-2 xl:gap-2.5" : "gap-2 xl:gap-3.5"
              )}
            >
              <ThemeToggle
                className={cn(
                  "rounded-full transition-[width,height] duration-300",
                  isCompact ? "h-9 w-9" : "h-10 w-10"
                )}
              />
              <Button
                asChild
                variant="primary"
                size={isCompact ? "sm" : "md"}
                className="rounded-full"
              >
                <Link href="/join">Join Us</Link>
              </Button>
            </div>

            {/* MOBILE CONTROLS */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle className="h-9 w-9 rounded-full" />
              <Button asChild variant="primary" size="sm" className="rounded-full">
                <Link href="/join">Join</Link>
              </Button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-emphasis bg-bg-secondary text-text-primary hover:bg-bg-elevated cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="pointer-events-auto mt-2 w-full rounded-2xl border border-border-subtle bg-bg-secondary/95 px-4 py-4 shadow-xl backdrop-blur-md lg:hidden"
          >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {siteConfig.navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                        active
                          ? "bg-bg-elevated text-accent-ink"
                          : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/achievements"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                >
                  Achievements
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                >
                  Contact
                </Link>
                <div className="pt-3">
                  <Button asChild variant="primary" className="w-full rounded-full">
                    <Link href="/join" onClick={() => setMobileOpen(false)}>
                      Join Cyber Nexus
                    </Link>
                  </Button>
                </div>
              </nav>
            </div>
          )}
      </div>
    </header>
  );
}
