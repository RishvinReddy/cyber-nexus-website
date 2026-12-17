import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex flex-1 items-center justify-center px-6 py-24">
        <div className="mx-auto max-w-lg text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
            ERR 404 // ROUTE NOT FOUND
          </p>
          <h1 className="mt-4 text-4xl font-bold text-text-primary sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-base text-text-secondary">
            The requested route does not exist or has been archived. Return to the
            Cyber Nexus homepage to explore verified club resources.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild variant="primary">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
