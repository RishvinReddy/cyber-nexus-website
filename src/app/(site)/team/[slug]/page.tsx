import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import {
  getPublishedTeamMembers,
  getTeamMemberBySlug,
} from "@/lib/content";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { TeamProfileHero } from "@/components/team/TeamProfileHero";
import { TeamProfileAbout } from "@/components/team/TeamProfileAbout";
import { TeamProfileResponsibilities } from "@/components/team/TeamProfileResponsibilities";
import { TeamProfileSkills } from "@/components/team/TeamProfileSkills";
import { TeamProfileProjects } from "@/components/team/TeamProfileProjects";
import { TeamProfileCredentials } from "@/components/team/TeamProfileCredentials";

export function generateStaticParams() {
  return getPublishedTeamMembers().map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    return {
      title: "Team Member Not Found",
    };
  }

  const title = `${member.name} — ${member.designation}`;
  const description = `${member.name} serves as ${member.designation} (${member.department}) at ${siteConfig.name}, ${siteConfig.institution}. ${member.bio}`;
  const canonicalPath = `/team/${member.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: canonicalPath,
      type: "profile",
      ...(member.photoUrl ? { images: [{ url: member.photoUrl, alt: member.name }] } : {}),
    },
  };
}

export default async function TeamMemberProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  return (
    <>
      <TeamProfileHero member={member} />

      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <TeamProfileAbout member={member} />
              <TeamProfileResponsibilities member={member} />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <TeamProfileSkills member={member} />
            </div>
          </div>

          <TeamProfileProjects member={member} />
          <TeamProfileCredentials member={member} />

          <div className="pt-4">
            <Button asChild variant="secondary" size="md">
              <Link href="/team">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Team Directory
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
