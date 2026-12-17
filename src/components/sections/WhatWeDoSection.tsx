const activityFormats = [
  {
    title: "Workshops & Technical Sessions",
    description:
      "Structured, hands-on sessions covering Linux, networking, web security, and defensive tooling.",
  },
  {
    title: "CTF Competitions",
    description:
      "Collaborative Capture The Flag practice and inter-collegiate competition participation.",
  },
  {
    title: "Security Awareness",
    description:
      "Campus briefings on practical digital hygiene, threat awareness, and responsible security.",
  },
  {
    title: "Applied Research",
    description:
      "Student-led investigations into vulnerabilities, protocols, and emerging technologies.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Team-built engineering prototypes, tools, and open-source club repositories.",
  },
  {
    title: "Community Events",
    description:
      "Guest talks, peer reviews, and cross-disciplinary technical meetups at Woxsen University.",
  },
];

export function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      className="border-b border-border-subtle bg-bg-primary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            How Cyber Nexus operates on campus.
          </h2>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {activityFormats.map((item) => (
            <div
              key={item.title}
              className="border-t border-border-subtle pt-5"
            >
              <h3 className="text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
