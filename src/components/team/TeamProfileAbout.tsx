import type { TeamMember } from "@/lib/schemas/content";

export function TeamProfileAbout({ member }: { member: TeamMember }) {
  const narrative = member.about ?? member.bio;

  return (
    <section
      aria-labelledby="profile-about-heading"
      className="rounded-2xl border border-border-emphasis bg-bg-secondary p-6 sm:p-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-ink">
        OVERVIEW
      </p>
      <h2
        id="profile-about-heading"
        className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
      >
        About
      </h2>
      <p className="mt-4 text-base leading-relaxed text-text-secondary">
        {narrative}
      </p>
    </section>
  );
}
