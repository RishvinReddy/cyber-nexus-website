"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("Application error boundary:", error);
    }
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-bg-primary px-6 py-24 text-text-primary"
    >
      <div className="mx-auto max-w-lg rounded-2xl border border-border-emphasis bg-bg-secondary p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
          SYSTEM NOTICE
        </p>
        <h1 className="mt-3 text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-sm text-text-secondary">
          An unexpected error occurred while rendering this page. Please try
          again or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" variant="primary" onClick={() => reset()}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </Button>
          <Button asChild variant="secondary">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
