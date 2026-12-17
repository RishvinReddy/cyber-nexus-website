import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/schemas/content";
import { isSafeHttpUrl } from "@/components/team/teamUtils";

export function TeamProfileCredentials({ member }: { member: TeamMember }) {
  const hasCerts = Boolean(member.certifications?.length);
  const hasAchievements = Boolean(member.achievements?.length);
  const hasExperience = Boolean(member.experience?.length);

  if (!hasCerts && !hasAchievements && !hasExperience) {
    return null;
  }

  return (
    <div className="space-y-6">
      {hasExperience && member.experience && (
        <section
          aria-labelledby="profile-experience-heading"
          className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
            BACKGROUND
          </p>
          <h2
            id="profile-experience-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
          >
            Experience
          </h2>
          <div className="mt-5 space-y-4">
            {member.experience.map((exp) => (
              <div
                key={`${exp.role}-${exp.organization}`}
                className="border-l-2 border-accent-ink/40 pl-4"
              >
                <p className="text-base font-bold text-text-primary">
                  {exp.role}
                </p>
                <p className="font-mono text-xs text-text-secondary">
                  {exp.organization}
                  {exp.period ? ` · ${exp.period}` : ""}
                </p>
                {exp.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {exp.summary}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {hasCerts && member.certifications && (
        <section
          aria-labelledby="profile-certifications-heading"
          className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
            CREDENTIALS
          </p>
          <h2
            id="profile-certifications-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
          >
            Certifications
          </h2>
          <ul className="mt-5 space-y-3">
            {member.certifications.map((cert) => (
              <li
                key={`${cert.name}-${cert.issuer}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-elevated/60 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-bold text-text-primary">
                    {cert.name}
                  </p>
                  <p className="font-mono text-xs text-text-secondary">
                    {cert.issuer}
                  </p>
                </div>
                {isSafeHttpUrl(cert.credentialUrl) && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent-ink hover:underline"
                  >
                    Verify
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasAchievements && member.achievements && (
        <section
          aria-labelledby="profile-achievements-heading"
          className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
            RECOGNITION
          </p>
          <h2
            id="profile-achievements-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
          >
            Achievements
          </h2>
          <ul className="mt-4 space-y-2.5">
            {member.achievements.map((achievement) => (
              <li
                key={achievement}
                className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
              >
                <span className="mt-1 text-accent-ink" aria-hidden="true">
                  —
                </span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
