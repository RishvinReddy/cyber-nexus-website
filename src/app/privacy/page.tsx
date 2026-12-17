import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy and data handling notice for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <PageHeader
          eyebrow="GOVERNANCE // PRIVACY"
          title="Privacy Policy"
          description={`How ${siteConfig.name} at ${siteConfig.institution} handles public website information and personal data boundaries.`}
          breadcrumbs={[{ label: "Privacy Policy" }]}
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[820px] space-y-8 px-4 text-sm leading-relaxed text-text-secondary sm:px-6">
            <div>
              <h2 className="text-xl font-bold text-text-primary">
                1. Public Information Boundary
              </h2>
              <p className="mt-2">
                This website publishes only approved, public club information
                (domains, confirmed events, verified projects, and consented
                team profiles). Applicant submissions, student IDs, private
                phone numbers, and internal review notes are never stored in the
                public website repository.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary">
                2. Data Minimization &amp; Intake Forms
              </h2>
              <p className="mt-2">
                When membership or contact intake forms are enabled, only the
                minimum information required to review an application or
                respond to an enquiry will be collected, alongside a clear
                notice at the point of collection.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-primary">
                3. Member Consent &amp; Corrections
              </h2>
              <p className="mt-2">
                Team profiles and contributor credits are published with member
                consent. Members may request updates or removal of their
                public profile details through club leadership.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
