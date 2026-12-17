import type { TeamMember } from "@/lib/schemas/content";

export function TeamProfileResponsibilities({ member }: { member: TeamMember }) {
  if (!member.responsibilities || member.responsibilities.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="profile-responsibilities-heading"
      className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
        ROLE AT CYBER NEXUS
      </p>
      <h2
        id="profile-responsibilities-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
      >
        Responsibilities
      </h2>
      <ul className="mt-4 space-y-2.5">
        {member.responsibilities.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
          >
            <span className="mt-1 text-accent-ink" aria-hidden="true">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
