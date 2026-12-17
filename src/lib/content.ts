import { achievements } from "@/content/achievements";
import { domains } from "@/content/domains";
import { events } from "@/content/events";
import { projects } from "@/content/projects";
import { stages } from "@/content/stages";
import { teamMembers } from "@/content/team";

export function getDomains() {
  return domains;
}

export function getStages() {
  return stages;
}

export function getProjects() {
  return projects;
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getEvents() {
  return events;
}

export function getEventBySlug(slug: string) {
  return events.find((event) => event.slug === slug);
}

export function getTeamMembers() {
  return teamMembers;
}

export function getPublishedTeamMembers() {
  return teamMembers.filter((member) => member.isPublished !== false);
}

export function getTeamMemberBySlug(slug: string) {
  return teamMembers.find(
    (member) => member.slug === slug && member.isPublished !== false
  );
}

export function getAchievements() {
  return achievements;
}
