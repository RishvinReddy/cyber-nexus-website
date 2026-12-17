# Security Policy

## Scope

This policy covers security vulnerabilities affecting the **Cyber Nexus Website** software maintained in this repository:

- The Cyber Nexus public website (`https://cybernexuswoxsen.vercel.app`)
- Repository source code (`src/`)
- Learning Academy implementation and browser-local storage handling
- Website routing, rendering, and security headers (`next.config.ts`)

### Out of Scope

Permission is **not** granted to test or target:

- Woxsen University networks, portals, or campus IT infrastructure
- Other students' devices or personal accounts
- Third-party websites or external services linked from the website
- Hosting provider (Vercel) or GitHub platform infrastructure

---

## Reporting a Vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

1. **Preferred Channel:** Use **GitHub Private Vulnerability Reporting** on this repository (`Security` -> `Advisories` -> `Report a vulnerability`), if enabled.
2. **Fallback Channel:** If private GitHub reporting is unavailable, email:
   - **To:** `cybernexus@woxsen.edu.in`
   - **Suggested Subject:** `Confidential Security Report — Cyber Nexus Website`

*(Note: `cybernexus@woxsen.edu.in` is the official Cyber Nexus community mailbox, not a dedicated 24/7 security operations center.)*

---

## What to Include

To help maintainers reproduce and assess the report efficiently, please include:

- A concise description of the vulnerability
- Affected URL, route, or source component
- Step-by-step reproduction instructions
- Expected vs. actual behaviour
- Potential security impact
- Minimal proof-of-concept request or payload
- Browser and environment details
- Your contact details for follow-up

Please redact any unrelated personal data, tokens, credentials, or sensitive information before sending.

---

## Responsible Disclosure Expectations

When researching or reporting an issue, we ask that you:

- Avoid accessing, modifying, or exfiltrating data you do not own
- Avoid destructive testing, automated high-volume scanning, or denial-of-service activity
- Avoid social engineering, phishing, or physical security testing
- Avoid persistence, pivoting, or lateral movement
- Stop testing as soon as the issue has been demonstrated sufficiently
- Avoid public disclosure until maintainers have had a reasonable opportunity to investigate and resolve the issue

*Note: This policy does not grant legal safe harbour or immunity from university, institutional, or applicable legal processes.*

---

## Response Expectations

- Reports are reviewed by Cyber Nexus maintainers as resources permit; acknowledgement and status updates will be provided through the reporting channel used.
- Cyber Nexus does not currently operate or advertise a paid bug bounty programme.
