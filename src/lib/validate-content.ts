import { z } from "zod";
import {
  AchievementSchema,
  DomainSchema,
  EventSchema,
  ProjectSchema,
  StageSchema,
  TeamMemberSchema,
} from "./schemas/content";
import { siteConfig } from "../content/site";
import { domains } from "../content/domains";
import { stages } from "../content/stages";
import { projects } from "../content/projects";
import { events } from "../content/events";
import { teamMembers } from "../content/team";
import { achievements } from "../content/achievements";

function validateAll() {
  if (!siteConfig.name || !siteConfig.institution) {
    throw new Error("siteConfig is missing required identity fields.");
  }
  z.array(DomainSchema).parse(domains);
  z.array(StageSchema).parse(stages);
  z.array(ProjectSchema).parse(projects);
  z.array(EventSchema).parse(events);
  z.array(TeamMemberSchema).parse(teamMembers);
  const seenSlugs = new Set<string>();
  for (const member of teamMembers) {
    if (seenSlugs.has(member.slug)) {
      throw new Error(`Duplicate team member slug detected: ${member.slug}`);
    }
    seenSlugs.add(member.slug);
  }
  z.array(AchievementSchema).parse(achievements);
  console.log("All Cyber Nexus content files validated successfully.");
}

validateAll();
