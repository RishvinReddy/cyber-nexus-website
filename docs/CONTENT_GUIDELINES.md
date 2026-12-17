# Content Publishing Guidelines

This document defines editorial, accuracy, and privacy standards for all public content published in the Cyber Nexus website repository (`src/content/`).

---

## 1. General Accuracy Standard

Cyber Nexus publishes only verified, factual information. Contributors and maintainers must **never** fabricate club statistics, member profiles, photographs, event dates, registration openings, project outcomes, or institutional claims.

---

## 2. Club & Institutional Information

- Clearly identify Cyber Nexus as a student-led technical community at **Woxsen University**—not the main Woxsen University institutional website.
- Centralize official contact details and social links in [src/content/site.ts](../src/content/site.ts) (`cybernexus@woxsen.edu.in`, `https://www.instagram.com/woxsen_cybernexus/`).

---

## 3. Team Profiles (`src/content/team.ts`)

- Publish team member names, roles, divisions, biographies, photographs, academic details, projects, and external links **only with appropriate member consent**.
- When a member photograph is not available or not yet approved, use the initials fallback (`TeamAvatar`) rather than substituting stock photos or unrelated images.
- Omit optional sections (LinkedIn/GitHub, projects, certifications, academic details) cleanly when not supplied.

---

## 4. Events & Registration (`src/content/events.ts`, `src/content/registrations.ts`)

- Publish only confirmed dates, locations, formats, and eligibility details.
- Do **not** imply that event or membership registration is open unless an officially approved intake channel is active.
- Keep `/register` accurate when no active CTFs, hackathons, workshops, or bootcamps are scheduled.

---

## 5. Projects (`src/content/projects.ts`)

Clearly label every project's actual lifecycle status:

- **Planned**
- **In progress**
- **Prototype**
- **Completed**
- **Published**

Do not claim production deployment, external users, or adoption metrics without verification.

---

## 6. Achievements (`src/content/achievements.ts`)

- Publish only verified achievements backed by competition records, official announcements, or confirmed evidence.

---

## 7. Learning Academy Content (`src/content/learning-modules/`)

- Ensure technical accuracy, clear learning objectives, practical exercises, and accurate explanations.
- Keep all security, networking, reversing, and forensics labs strictly scoped to local/sandbox environments and defensive or educational concepts.
- Never copy proprietary third-party course text verbatim.

---

## 8. Privacy & Prohibited Repository Content

Never commit any of the following to Git:

- Student IDs
- Private phone numbers
- Private personal email addresses (unless explicitly approved for public leadership contact)
- Membership applications or intake spreadsheets
- Internal review or interview notes
- Passwords, API keys, authentication tokens, or `.env` secrets
- Confidential university records

---

## 9. Content Review & Validation

Before submitting any content change:

1. Verify schema compliance with [src/lib/schemas/content.ts](../src/lib/schemas/content.ts) and [src/lib/validate-content.ts](../src/lib/validate-content.ts).
2. Run:
   ```bash
   npm run content:validate
   ```
3. Confirm `npm run typecheck` and `npm run build` succeed without errors.
