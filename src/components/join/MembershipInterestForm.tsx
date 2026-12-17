"use client";

import * as React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";

const INTEREST_DOMAINS = [
  "Cybersecurity & Ethical Hacking",
  "Digital Forensics & Incident Response",
  "Blockchain",
  "Internet of Things",
  "Full-Stack Development",
  "Networking & Cloud",
  "Research & Innovation",
] as const;

const STUDY_YEARS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Postgraduate",
] as const;

export function MembershipInterestForm() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [studentId, setStudentId] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [year, setYear] = React.useState("");
  const [selectedInterests, setSelectedInterests] = React.useState<string[]>(
    []
  );
  const [motivation, setMotivation] = React.useState("");
  const [experience, setExperience] = React.useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  function toggleInterest(domain: string) {
    setSelectedInterests((prev) =>
      prev.includes(domain)
        ? prev.filter((item) => item !== domain)
        : [...prev, domain]
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !studentId.trim() ||
      !department.trim() ||
      !year ||
      selectedInterests.length === 0 ||
      !motivation.trim() ||
      !acceptedPrivacy
    ) {
      setStatusMessage(
        "Please complete all required fields, select at least one technical interest, and confirm the Privacy Policy notice."
      );
      return;
    }

    setStatusMessage(
      `Preview verified — no data was transmitted or stored. When official intake opens, applications are accepted through the approved channel, or you can email ${siteConfig.email} for membership enquiries.`
    );
  }

  return (
    <div className="rounded-2xl border border-border-emphasis bg-bg-secondary p-7 sm:p-10 lg:p-12">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-ink">
            CYBER NEXUS / MEMBERSHIP
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Express Your Interest
          </h2>
          <p className="mt-2 text-sm leading-7 text-text-secondary sm:text-base">
            Tell us a little about yourself and your interest in joining the
            Cyber Nexus community.
          </p>
        </div>
        <span className="rounded-full border border-border-emphasis bg-bg-elevated px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
          Preview Only · No Data Stored
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8" noValidate>
        {/* Personal information */}
        <fieldset className="space-y-5">
          <legend className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
            Personal information
          </legend>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="join-full-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
              >
                Full name
              </label>
              <input
                id="join-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-2 h-11 w-full rounded-xl border border-border-emphasis bg-bg-elevated px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
              />
            </div>

            <div>
              <label
                htmlFor="join-university-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
              >
                University email
              </label>
              <input
                id="join-university-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@woxsen.edu.in"
                className="mt-2 h-11 w-full rounded-xl border border-border-emphasis bg-bg-elevated px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
              />
            </div>

            <div>
              <label
                htmlFor="join-student-id"
                className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
              >
                Student ID
              </label>
              <input
                id="join-student-id"
                type="text"
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="e.g. 24WU..."
                className="mt-2 h-11 w-full rounded-xl border border-border-emphasis bg-bg-elevated px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
              />
            </div>

            <div>
              <label
                htmlFor="join-department"
                className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
              >
                Course / Department
              </label>
              <input
                id="join-department"
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. B.Tech CSE"
                className="mt-2 h-11 w-full rounded-xl border border-border-emphasis bg-bg-elevated px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <label
                htmlFor="join-year"
                className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
              >
                Year of study
              </label>
              <select
                id="join-year"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-border-emphasis bg-bg-elevated px-4 text-sm text-text-primary outline-none transition-colors focus:border-accent-ink"
              >
                <option value="">Select year</option>
                {STUDY_YEARS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        {/* Technical interests */}
        <fieldset className="space-y-4 border-t border-border-subtle pt-7">
          <legend className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
            Technical interests
          </legend>
          <p className="text-sm text-text-secondary">
            Select the domains you are interested in.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {INTEREST_DOMAINS.map((domain) => {
              const checked = selectedInterests.includes(domain);
              return (
                <label
                  key={domain}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                    checked
                      ? "border-accent-ink/60 bg-accent-surface text-text-primary"
                      : "border-border-subtle bg-bg-elevated/50 text-text-secondary hover:border-border-emphasis"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInterest(domain)}
                    className="h-4 w-4 shrink-0 accent-accent-primary"
                  />
                  <span>{domain}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Motivation & experience */}
        <div className="space-y-5 border-t border-border-subtle pt-7">
          <div>
            <label
              htmlFor="join-motivation"
              className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
            >
              Why do you want to join Cyber Nexus?
            </label>
            <textarea
              id="join-motivation"
              rows={4}
              required
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              placeholder="Share what you hope to learn, build, or contribute..."
              className="mt-2 w-full rounded-xl border border-border-emphasis bg-bg-elevated p-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
            />
          </div>

          <div>
            <label
              htmlFor="join-experience"
              className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
            >
              Relevant experience (optional)
            </label>
            <textarea
              id="join-experience"
              rows={3}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="CTFs, projects, coursework, or tools you have explored (if any)..."
              className="mt-2 w-full rounded-xl border border-border-emphasis bg-bg-elevated p-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-accent-ink"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-sm text-text-secondary">
            <input
              type="checkbox"
              checked={acceptedPrivacy}
              onChange={(e) => setAcceptedPrivacy(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-accent-primary"
            />
            <span>
              I have read and understood the{" "}
              <Link
                href="/privacy"
                className="font-medium text-accent-ink underline underline-offset-4 hover:opacity-80"
              >
                Cyber Nexus Privacy Policy
              </Link>
              .
            </span>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
          <Button type="submit" variant="primary" size="lg">
            Submit Interest
          </Button>
          <p className="font-mono text-xs text-text-secondary">
            Preview only — no information is collected or submitted.
          </p>
        </div>

        {statusMessage && (
          <div
            role="status"
            className="rounded-xl border border-accent-ink/35 bg-accent-surface p-4 text-sm leading-relaxed text-accent-surface-ink"
          >
            {statusMessage}
          </div>
        )}
      </form>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-6 text-sm text-text-secondary">
        <Mail className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
        <span>
          Have questions about membership? Contact the Cyber Nexus team at{" "}
          <a
            href={siteConfig.emailUrl}
            aria-label="Email Woxsen Cyber Nexus"
            className="font-mono text-xs font-medium text-accent-ink underline underline-offset-4 hover:opacity-80"
          >
            {siteConfig.email}
          </a>
          .
        </span>
      </div>
    </div>
  );
}
