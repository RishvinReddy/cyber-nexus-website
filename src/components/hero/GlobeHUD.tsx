"use client";

import * as React from "react";

export function GlobeHUD({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-5"
    >
      {/* Top telemetry header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5] sm:text-[11px]">
          CYBER NEXUS · GLOBAL NETWORK
        </span>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#0B0D0C]/85 px-2.5 py-1 backdrop-blur-sm">
          <span
            className={`h-1.5 w-1.5 rounded-full bg-[#B7F000] ${
              reducedMotion ? "" : "animate-pulse"
            }`}
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4FF45]">
            SIGNALS ACTIVE
          </span>
        </div>
      </div>

      {/* Bottom telemetry status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#292929]/80 pt-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
              NETWORK
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]">
              GLOBAL
            </span>
          </div>
          <span className="h-3 w-px bg-[#292929]" />
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
              TRANSMISSION
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B7F000]">
              ACTIVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B3B]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
            SECURITY
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]">
            MONITORED
          </span>
        </div>
      </div>
    </div>
  );
}
