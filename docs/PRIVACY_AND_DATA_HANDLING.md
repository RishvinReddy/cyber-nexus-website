# Privacy and Data Handling (Engineering Guide)

This engineering guide explains how data boundaries work across the Cyber Nexus website codebase. The public visitor-facing notice lives at `/privacy` ([src/app/privacy/page.tsx](../src/app/privacy/page.tsx)) and remains the canonical policy for users.

---

## 1. Public Repository Data Boundary

- Everything committed to `src/content/` and `public/` is **publicly readable** once pushed to GitHub and deployed to Vercel.
- Only approved public club information and consented member profiles belong in the repository.

---

## 2. Approved Public Team Information

- Team member records in `src/content/team.ts` may include names, club roles, divisions, biographies, technical interests, and consented photographs/links.
- Corrections, updates, or removal requests for published profiles can be sent to `cybernexus@woxsen.edu.in`.

---

## 3. Browser-Local Learning Academy Data

The Learning Academy (`/learn`) is **account-free** and does not send learning progress, bookmarks, or notes to any backend server. Data is stored in browser `localStorage` under:

- `cyber-nexus:learning-progress:v1:<slug>`
- `cyber-nexus:learning-bookmarks:v1:<slug>`
- `cyber-nexus:learning-notes:v1:<slug>:<lessonSlug>`

Engineering requirements:
- Preserve the account-free, browser-local architecture.
- Handle missing, blocked (`SecurityError`), or malformed `localStorage` gracefully.
- Disclose clearly to users that data stays in that browser, does not sync across devices, and can be erased by clearing site data.

---

## 4. Contact & Membership Enquiry Handling

- The `/join` page includes `MembershipInterestForm.tsx` as a **preview-only** UI when intake is not open—no form submissions are transmitted or stored in a backend database by the current static site.
- Direct email enquiries sent to `cybernexus@woxsen.edu.in` are handled through the club's official mailbox.

---

## 5. External Services, Cookies & Technical Logs

- **External Links:** The site links to external services such as Instagram (`@woxsen_cybernexus`), GitHub, and documentation references. External sites operate under their own privacy policies.
- **Hosting & Technical Logs:** The site is hosted on Vercel. Standard web hosting infrastructure may process technical request metadata (such as IP addresses, user agents, and request timestamps) in server/edge logs; repository maintainers do not claim that zero technical logs or third-party processing exist.
- **Cookies & Client State:** Theme preference (`next-themes`) and Learning Academy state use browser storage (`localStorage` / theme storage). Do not claim that no cookies or client storage are ever used anywhere in the ecosystem.
- **Retention Uncertainty:** Where retention depends on hosting providers or university mail infrastructure, describe those boundaries honestly rather than claiming fixed deletion schedules not enforced by code.

---

## 6. Secret & PII Handling in Git

Contributors must never commit:
- Applicant PII, student IDs, or private contact lists
- `.env*` files containing credentials or tokens (`.gitignore` excludes `.env*` except `!.env.example`)
- API keys, webhook URLs, or private certificates

If sensitive data is ever committed accidentally, rotate affected credentials immediately and coordinate repository history cleanup with the owner.

---

## 7. Related Documents

- Public Privacy Policy: [src/app/privacy/page.tsx](../src/app/privacy/page.tsx) (`/privacy`)
- Vulnerability Disclosure: [SECURITY.md](../SECURITY.md)
- Content Standards: [docs/CONTENT_GUIDELINES.md](./CONTENT_GUIDELINES.md)
