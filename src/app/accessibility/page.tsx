import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `Accessibility commitment and WCAG 2.1 AA standards for ${siteConfig.name}.`,
};

export default function AccessibilityPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <PageHeader
          eyebrow="GOVERNANCE // ACCESSIBILITY"
          title="Accessibility Statement"
          description={`${siteConfig.name} is committed to meeting WCAG 2.1 Level AA across both dark and light themes.`}
          breadcrumbs={[{ label: "Accessibility Statement" }]}
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[820px] space-y-8 px-4 text-sm leading-relaxed text-text-secondary sm:px-6">
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                1. Standards &amp; Implementation
              </h2>
              <p className="mt-2">
                We build with semantic HTML landmarks, logical heading order,
                visible keyboard focus indicators, skip-to-content navigation,
                and verified colour contrast in both dark and light modes.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary">
                2. Motion &amp; Interactive Controls
              </h2>
              <p className="mt-2">
                All animations and 3D carousel transitions respect the operating
                system{" "}
                <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-xs text-text-primary">
                  prefers-reduced-motion
                </code>{" "}
                setting and provide full keyboard and screen-reader navigation.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary">
                3. Feedback
              </h2>
              <p className="mt-2">
                If you encounter an accessibility barrier on this site, please
                reach out via our Contact page so we can address it promptly.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
