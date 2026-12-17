import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy, transparency, information handling, and data protection notice for ${siteConfig.name} at ${siteConfig.institution}.`,
};

type PolicySection = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  content: ReactNode;
};

const contents = [
  { id: "overview", title: "About this policy" },
  { id: "public-information", title: "Public information" },
  { id: "information-collected", title: "Information provided to us" },
  { id: "purpose", title: "Purpose and minimization" },
  { id: "member-consent", title: "Member profiles and consent" },
  { id: "learning-data", title: "Learning platform data" },
  { id: "storage", title: "Storage and access" },
  { id: "third-parties", title: "External services and links" },
  { id: "cookies", title: "Cookies and technical data" },
  { id: "retention", title: "Retention and deletion" },
  { id: "security", title: "Security and responsibility" },
  { id: "your-requests", title: "Privacy requests" },
  { id: "updates", title: "Policy updates" },
];

const sections: PolicySection[] = [
  {
    id: "overview",
    number: "01",
    eyebrow: "INTRODUCTION",
    title: "About this policy",
    content: (
      <>
        <p>
          This Privacy Policy explains the information-handling boundaries for
          the public website of{" "}
          <strong className="text-text-primary">{siteConfig.name}</strong>,
          associated with{" "}
          <strong className="text-text-primary">
            {siteConfig.institution}
          </strong>
          .
        </p>
        <p>
          Its purpose is to explain what information may appear on the website,
          how information submitted through approved contact or membership
          channels is intended to be handled, and what privacy considerations
          apply to the learning experience.
        </p>
        <p>
          This notice should be read alongside any separate privacy notice
          displayed by an external application or platform used for membership
          intake or communication.
        </p>
      </>
    ),
  },
  {
    id: "public-information",
    number: "02",
    eyebrow: "PUBLICATION BOUNDARY",
    title: "Public information",
    content: (
      <>
        <p>
          The public website is intended to publish approved club information.
          This may include:
        </p>
        <ul>
          <li>Technical domains and educational resources.</li>
          <li>Confirmed club events and public announcements.</li>
          <li>Verified projects and approved achievements.</li>
          <li>Team profiles and contributor credits published with consent.</li>
          <li>Public club contact and outreach information.</li>
        </ul>
        <p>
          Information should be reviewed before publication. Private student
          identifiers, personal phone numbers, private application submissions,
          and internal membership review notes must not be placed in the public
          website repository.
        </p>
      </>
    ),
  },
  {
    id: "information-collected",
    number: "03",
    eyebrow: "INFORMATION PROVIDED",
    title: "Information you provide to us",
    content: (
      <>
        <p>
          When contact or membership intake channels are enabled, you may choose
          to provide information necessary to submit an enquiry, express
          membership interest, or participate in an approved club process.
        </p>
        <p>
          The information requested should be limited to what is reasonably
          necessary for the stated purpose. The relevant collection channel
          should explain what is being requested and why before you submit it.
        </p>
        <p>
          The specific fields, storage location, service provider, and retention
          arrangements depend on the actual intake channel being used. Review
          its own privacy notice where one is provided.
        </p>
      </>
    ),
  },
  {
    id: "purpose",
    number: "04",
    eyebrow: "DATA MINIMIZATION",
    title: "Purpose and minimization",
    content: (
      <>
        <p>
          Information provided through approved channels should only be used for
          the purpose communicated when it is collected.
        </p>
        <ul>
          <li>Responding to enquiries and requests for information.</li>
          <li>
            Reviewing membership applications through an approved process.
          </li>
          <li>
            Communicating relevant onboarding information to selected applicants.
          </li>
          <li>
            Managing consent-based public team profiles and contributor credits.
          </li>
        </ul>
        <p>
          Information should not be requested or retained simply because it
          might be useful in the future. Additional purposes should be
          communicated before the relevant information is used for them.
        </p>
      </>
    ),
  },
  {
    id: "member-consent",
    number: "05",
    eyebrow: "IDENTITY & CONSENT",
    title: "Member profiles and contributor credits",
    content: (
      <>
        <p>
          Member names, photographs, biographies, project credits, and other
          identifiable profile information should only be published after the
          appropriate member consent has been obtained.
        </p>
        <p>
          Members may contact club leadership to request correction or removal
          of their public profile information.
        </p>
        <p>
          A request to update a public website profile is separate from a
          request to modify records maintained by a university or another service
          provider.
        </p>
      </>
    ),
  },
  {
    id: "learning-data",
    number: "06",
    eyebrow: "CYBER NEXUS LEARN",
    title: "Learning progress, bookmarks and personal notes",
    content: (
      <>
        <p>
          The Cyber Nexus Learn experience currently uses browser local storage
          to remember certain learning-related preferences and activity on the
          device and browser you use.
        </p>
        <p>This includes:</p>
        <ul>
          <li>Completed lesson indicators and learning progress.</li>
          <li>Bookmarked learning lessons.</li>
          <li>Personal notes associated with lessons.</li>
        </ul>
        <div className="my-5 rounded-xl border border-border-subtle bg-bg-elevated/60 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-primary">
            Browser-local storage
          </p>
          <p className="mt-2 text-sm leading-7">
            This information is currently stored in the browser rather than
            synchronized through an authenticated Cyber Nexus learning account.
          </p>
        </div>
        <p>
          Consequently, learning progress may not appear when switching browsers
          or devices. Clearing the relevant browser site data may remove saved
          progress, bookmarks, and notes.
        </p>
        <p>
          Avoid entering passwords, sensitive personal information, or
          confidential material into personal lesson notes.
        </p>
      </>
    ),
  },
  {
    id: "storage",
    number: "07",
    eyebrow: "INFORMATION BOUNDARIES",
    title: "Storage and access",
    content: (
      <>
        <p>
          The public website repository is intended for website source code and
          approved public content, not private membership or applicant records.
        </p>
        <p>
          This is an important distinction: keeping private application
          information out of a public repository does not mean that an external
          intake service, university system, email provider, or other approved
          platform never processes that information.
        </p>
        <p>
          Access to private records should be restricted to authorised people
          who need the information for the relevant club or administrative
          purpose.
        </p>
        <p>
          The exact storage locations, access arrangements, and service
          providers should be confirmed for each active information-collection
          channel.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    number: "08",
    eyebrow: "EXTERNAL PLATFORMS",
    title: "External services and links",
    content: (
      <>
        <p>
          The website may direct visitors to external university resources,
          registration channels, communication services, and other third-party
          websites.
        </p>
        <p>
          When you follow an external link, the destination platform operates
          under its own terms and privacy practices. Review its privacy notice
          before submitting personal information.
        </p>
        <p>
          Any third-party embedded services, analytics providers, or external
          form platforms used by the deployed website should be identified
          according to their actual configuration and role.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    number: "09",
    eyebrow: "TECHNICAL INFORMATION",
    title: "Cookies and technical data",
    content: (
      <>
        <p>
          Browser local storage, as described in the learning section above, is
          different from browser cookies.
        </p>
        <p>
          Website hosting, content delivery, security services, cookies, and
          analytics may involve technical information being processed as part of
          operating an online service. The exact information, technologies,
          providers, and retention periods depend on the deployed configuration.
        </p>
        <p>
          This policy does not make a blanket claim that the website uses no
          cookies, analytics, or technical logs. Any such services should be
          identified after reviewing the actual production configuration.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    number: "10",
    eyebrow: "STORAGE LIMITATION",
    title: "Retention and deletion",
    content: (
      <>
        <p>
          The website does not publish a fixed retention schedule for membership
          enquiries or application information in this notice.
        </p>
        <p>
          Retention and deletion arrangements may differ depending on the system
          through which the information was submitted, the purpose for which it
          was collected, and applicable university or organisational
          requirements.
        </p>
        <p>
          Visitors who wish to request removal or correction of public profile
          information or ask about information they submitted may contact the
          club through the official contact channel.
        </p>
      </>
    ),
  },
  {
    id: "security",
    number: "11",
    eyebrow: "RESPONSIBLE HANDLING",
    title: "Security and responsibility",
    content: (
      <>
        <p>
          Cyber Nexus treats responsible information handling as part of
          maintaining a trustworthy technical community.
        </p>
        <p>
          Private records should not be published in source repositories,
          exposed through public pages, or included in public technical
          demonstrations.
        </p>
        <p>
          Administrative access, information sharing, and any collection of
          personal information should be limited to the approved purpose and
          appropriate authorised participants.
        </p>
        <p>
          Specific technical safeguards and security controls must be assessed
          against the systems actually used rather than assumed from this policy
          statement.
        </p>
      </>
    ),
  },
  {
    id: "your-requests",
    number: "12",
    eyebrow: "CONTACT & CORRECTIONS",
    title: "Privacy questions and requests",
    content: (
      <>
        <p>
          You may contact Cyber Nexus to raise a privacy concern, ask about
          information submitted through an approved club channel, or request
          correction or removal of consent-based public profile information.
        </p>
        <p>
          Requests concerning information held by the university or an external
          intake provider may need to be addressed through that
          organisation&apos;s designated privacy or administrative contact.
        </p>
        <p>
          Please avoid sending passwords, identity documents, or other sensitive
          information in an ordinary contact enquiry unless an approved and
          appropriate channel specifically requires it.
        </p>
        <div className="mt-5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-medium text-accent-ink underline underline-offset-4 transition-opacity hover:opacity-75"
          >
            Contact Cyber Nexus
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </>
    ),
  },
  {
    id: "updates",
    number: "13",
    eyebrow: "POLICY GOVERNANCE",
    title: "Policy updates",
    content: (
      <>
        <p>
          This policy may be revised when the website, its information-handling
          practices, or the services used to operate it change.
        </p>
        <p>
          The current version will be made available through the public Cyber
          Nexus website. Visitors should review this page periodically for
          relevant updates.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main id="main-content" className="flex-1">
        <PageHeader
          eyebrow="GOVERNANCE / PRIVACY & TRUST"
          title="Privacy is part of how we build."
          description={`Understand how ${siteConfig.name} at ${siteConfig.institution} approaches public information, membership enquiries, consent, and learning-related data.`}
          breadcrumbs={[{ label: "Privacy Policy" }]}
        />

        {/* INTRODUCTION */}
        <section className="relative isolate overflow-hidden border-b border-border-subtle py-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-36 -z-10 h-80 w-80 rounded-full bg-accent-ink/[0.035] blur-[100px]"
          />

          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                  / DATA GOVERNANCE
                </p>

                <h2 className="mt-5 max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
                  Transparency begins with knowing what happens to your
                  information.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
                  We distinguish publicly published club information from
                  private enquiries, member information, and browser-local
                  learning activity. This notice explains those boundaries and
                  where further information may be needed.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                {[
                  {
                    title: "PUBLIC",
                    description: "Approved website information",
                  },
                  {
                    title: "PRIVATE",
                    description: "Application and enquiry boundaries",
                  },
                  {
                    title: "CONSENT",
                    description: "Member publication permissions",
                  },
                  {
                    title: "LOCAL",
                    description: "Browser-based learning data",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border-emphasis bg-bg-secondary p-4"
                  >
                    <p className="font-mono text-[10px] font-semibold tracking-[0.17em] text-accent-ink">
                      {item.title}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* POLICY CONTENT */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            {/* SIDEBAR */}
            <aside className="lg:col-span-3">
              <div className="top-28 rounded-2xl border border-border-emphasis bg-bg-secondary p-5 lg:sticky">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                  POLICY CONTENTS
                </p>

                <nav
                  aria-label="Privacy policy contents"
                  className="mt-5 space-y-1"
                >
                  {contents.map((item, index) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group flex items-start gap-3 rounded-lg px-2.5 py-2.5 text-xs leading-5 text-text-secondary transition-colors hover:bg-bg-elevated hover:text-text-primary"
                    >
                      <span className="shrink-0 font-mono text-[9px] text-accent-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{item.title}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-6 border-t border-border-subtle pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
                    NEED ASSISTANCE?
                  </p>

                  <Link
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-accent-ink hover:underline"
                  >
                    Contact the club
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </aside>

            {/* MAIN POLICY */}
            <div className="space-y-5 lg:col-span-9">
              {sections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`heading-${section.id}`}
                  className="scroll-mt-28 rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8 lg:p-9"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-ink">
                      {section.eyebrow}
                    </p>

                    <span className="font-mono text-xs text-text-secondary">
                      {section.number} / 13
                    </span>
                  </div>

                  <h2
                    id={`heading-${section.id}`}
                    className="mt-4 text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
                  >
                    {section.title}
                  </h2>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-text-secondary [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[11px] [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-accent-ink [&_strong]:font-semibold [&_strong]:text-text-primary [&_ul]:space-y-2 [&_ul]:pl-1">
                    {section.content}
                  </div>
                </article>
              ))}

              {/* FINAL CONTACT PANEL */}
              <div className="relative isolate overflow-hidden rounded-2xl border border-border-emphasis bg-bg-secondary p-7 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-24 -z-10 h-56 w-56 rounded-full border border-accent-ink/15"
                />

                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
                  / PRIVACY &amp; ACCOUNTABILITY
                </p>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-text-primary">
                  Have a privacy question?
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-text-secondary">
                  Contact Cyber Nexus through the official communication channel
                  for questions about public profiles, information handling, or
                  club-related enquiries.
                </p>

                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-accent-on-primary transition-opacity hover:opacity-90"
                  >
                    Contact Cyber Nexus
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
