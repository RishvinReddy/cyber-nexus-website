import type { LearningModulePath } from "@/content/learning-modules/types";

export const securityBasics: LearningModulePath = {
  slug: "security-basics",
  title: "Security Basics",
  level: "beginner",
  category: "Cyber Foundations",
  summary:
    "Build core cybersecurity foundations across the CIA triad, risk and threat modeling, identity and access management, system hardening, cryptography concepts, and defensive incident response.",
  description:
    "A structured, defensive-first introduction to information security principles, identity controls, secure system configuration, and incident response.",
  prerequisites: [
    "Basic computer literacy and comfort using a terminal or system settings",
    "Curiosity about how systems are protected and monitored",
    "All exercises are conducted strictly on authorized or simulated lab configurations",
  ],
  outcomes: [
    "Analyze systems using the CIA triad, trust boundaries, and defense in depth",
    "Apply IAM principles including MFA, RBAC, least privilege, and session security",
    "Distinguish encryption, hashing, and encoding and evaluate hardening baselines",
    "Conduct and document a structured defensive security assessment capstone",
  ],
  labSafety:
    "Every exercise in this path is defensive and strictly scoped to local or fictional lab environments. Never test, scan, or audit systems you do not own or have explicit written authorization to assess.",
  modules: [
    {
      slug: "security-fundamentals",
      title: "Security Fundamentals",
      description:
        "Establish the core vocabulary of information security: CIA triad, risk, trust boundaries, and layered defense.",
      lessonSlugs: [
        "introduction-to-information-security",
        "the-cia-triad",
        "assets-threats-vulnerabilities-and-risk",
        "attack-surfaces-trust-boundaries-and-defense-in-depth",
      ],
    },
    {
      slug: "identity-and-access-management",
      title: "Identity & Access Management",
      description:
        "Understand authentication, authorization, MFA, access control models, and least-privilege design.",
      lessonSlugs: [
        "authentication-authorization-and-accountability",
        "password-security-and-multi-factor-authentication",
        "access-control-models-dac-mac-and-rbac",
        "least-privilege-account-security-and-session-management",
      ],
    },
    {
      slug: "secure-systems-and-data-protection",
      title: "Secure Systems & Data Protection",
      description:
        "Harden configurations, manage vulnerabilities, distinguish crypto primitives, and protect data in transit and at rest.",
      lessonSlugs: [
        "security-hardening-and-secure-configuration",
        "vulnerability-management-and-security-patching",
        "encryption-hashing-and-encoding",
        "data-protection-backups-and-secure-communication",
      ],
    },
    {
      slug: "defensive-security-and-incident-response",
      title: "Defensive Security & Incident Response",
      description:
        "Monitor logs, spot suspicious activity, follow the incident response lifecycle, and complete a security assessment capstone.",
      lessonSlugs: [
        "security-logging-and-monitoring-fundamentals",
        "recognizing-security-events-and-suspicious-activity",
        "incident-response-lifecycle-and-evidence-preservation",
        "practical-security-assessment-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "introduction-to-information-security",
      title: "Introduction to Information Security",
      summary:
        "Understand why information security matters, how technical and human controls work together, and the defensive mindset.",
      minutes: 14,
      objectives: [
        "Define information security across people, processes, and technology",
        "Distinguish preventive, detective, and corrective security controls",
        "Recognize why security is an ongoing engineering practice rather than a one-time product",
      ],
      sections: [
        {
          heading: "Security as risk reduction",
          paragraphs: [
            "Information security protects systems and data from unauthorized access, alteration, or disruption. No real-world system is 100% invulnerable; instead, engineers design layered controls that reduce risk to an acceptable level while keeping systems usable.",
            "Controls fall into three main operational categories: **preventive** (firewalls, MFA), **detective** (audit logs, SIEM alerts), and **corrective** (patching, restoring backups).",
          ],
          code: `Preventive -> Stop unauthorized action (MFA, least privilege)\nDetective  -> Spot & alert on activity (auth logs, file integrity)\nCorrective -> Recover & remediate    (backups, patch deployment)`,
        },
      ],
      lab: {
        title: "Classify security controls in a campus portal",
        steps: [
          "List three controls used by a university student portal (e.g., MFA login, failed-login alerting, nightly encrypted backups).",
          "Classify each control as Preventive, Detective, or Corrective.",
        ],
        expectedOutcome:
          "Each control is accurately mapped to its defensive role.",
      },
      check: {
        question: "Which security control category focuses on identifying suspicious activity after or as it occurs?",
        options: ["Preventive", "Detective", "Corrective", "Deterrent"],
        correctIndex: 1,
        explanation:
          "Detective controls (such as security logs and intrusion alerts) identify and surface events for investigation.",
      },
    },
    {
      slug: "the-cia-triad",
      title: "The CIA Triad: Confidentiality, Integrity and Availability",
      summary:
        "Apply the three foundational pillars of security—Confidentiality, Integrity, and Availability—to real systems.",
      minutes: 16,
      objectives: [
        "Define Confidentiality, Integrity, and Availability clearly",
        "Match real security failures to the CIA pillar(s) impacted",
        "Understand trade-offs between strict confidentiality and availability",
      ],
      sections: [
        {
          heading: "Three pillars of protection",
          paragraphs: [
            "**Confidentiality** ensures only authorized parties can read sensitive data (using encryption and access controls). **Integrity** ensures data and software have not been tampered with (using hashes, signatures, and strict permissions). **Availability** ensures authorized users can reliably access systems when needed (using redundancy, backups, and DDoS mitigation).",
          ],
          code: `Confidentiality -> Encryption, ACLs, RBAC (prevent unauthorized reading)\nIntegrity       -> SHA-256 hashes, digital signatures (detect tampering)\nAvailability    -> Redundancy, backups, rate limiting (maintain uptime)`,
        },
      ],
      lab: {
        title: "Map three scenarios to CIA pillars",
        steps: [
          "Evaluate: (1) A leaked database backup, (2) An altered grade record, (3) A flooded web server.",
          "Identify the primary CIA pillar violated in each scenario and one technical control that mitigates it.",
        ],
        expectedOutcome:
          "Scenario 1 maps to Confidentiality, 2 to Integrity, and 3 to Availability.",
      },
      check: {
        question: "Verifying a downloaded software installer against a published SHA-256 checksum primarily protects which CIA pillar?",
        options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation only"],
        correctIndex: 1,
        explanation:
          "A cryptographic checksum verifies that the file has not been corrupted or modified since publication (Integrity).",
      },
    },
    {
      slug: "assets-threats-vulnerabilities-and-risk",
      title: "Assets, Threats, Vulnerabilities and Risk",
      summary:
        "Learn how security teams evaluate risk by connecting valuable assets, threat actors, and system weaknesses.",
      minutes: 17,
      objectives: [
        "Distinguish assets, threats, vulnerabilities, and risk",
        "Estimate qualitative risk using Likelihood × Impact",
        "Compare risk mitigation, acceptance, transfer, and avoidance",
      ],
      sections: [
        {
          heading: "The risk equation",
          paragraphs: [
            "An **asset** is anything of value (student records, signing keys, uptime). A **vulnerability** is a weakness (an unpatched service or weak password). A **threat** is a potential cause of harm (an attacker, misconfiguration, or hardware failure). **Risk** arises when a threat can exploit a vulnerability to impact an asset.",
          ],
          code: `Asset:         Internal API database\nVulnerability: Outdated dependency with known flaw\nThreat:        Automated internet scanner\nRisk:          High likelihood × High impact -> Prioritize patching`,
        },
      ],
      lab: {
        title: "Draft a mini risk register",
        steps: [
          "Pick one fictional club web app asset (e.g., member application form).",
          "Write down 1 vulnerability, 1 threat, a Likelihood/Impact rating (Low/Medium/High), and 1 mitigation.",
        ],
        expectedOutcome:
          "You produce a structured risk entry linking asset, weakness, threat, and control.",
      },
      check: {
        question: "In security risk terminology, what is a 'vulnerability'?",
        options: [
          "Any valuable database or server",
          "A weakness in design, implementation, or configuration that a threat could exploit",
          "The person or event trying to cause harm",
          "A backup copy of critical files",
        ],
        correctIndex: 1,
        explanation:
          "A vulnerability is a flaw or weakness that can be exploited by a threat to compromise an asset.",
      },
    },
    {
      slug: "attack-surfaces-trust-boundaries-and-defense-in-depth",
      title: "Attack Surfaces, Trust Boundaries and Defense in Depth",
      summary:
        "Minimize exposed entry points, enforce validation at trust boundaries, and layer independent defenses.",
      minutes: 17,
      objectives: [
        "Identify a system's attack surface across network, application, and human layers",
        "Locate trust boundaries where untrusted input enters a trusted zone",
        "Apply defense in depth so no single control failure compromises the system",
      ],
      sections: [
        {
          heading: "Trust boundaries and layered defense",
          paragraphs: [
            "A **trust boundary** separates components with different privilege or trust levels—such as between a public browser and a backend API. Input crossing a trust boundary must always be validated and authorized.",
            "**Defense in depth** pairs multiple independent controls (e.g., firewall + TLS + MFA + least-privilege OS account + audit logging) so a single bypass does not yield full compromise.",
          ],
        },
      ],
      lab: {
        title: "Map a trust boundary",
        steps: [
          "Sketch or list the path from a user's browser -> reverse proxy -> API server -> database.",
          "Mark at least two trust boundaries and state what validation or authentication happens at each.",
        ],
        expectedOutcome:
          "You clearly identify where untrusted external requests are authenticated and validated.",
      },
      check: {
        question: "Why do security architects design systems with Defense in Depth?",
        options: [
          "To eliminate the need for software updates",
          "So that if one security control fails or is bypassed, independent layers still slow or stop an intrusion",
          "To store passwords in plaintext faster",
          "To expose more open ports for monitoring",
        ],
        correctIndex: 1,
        explanation:
          "Defense in depth layers independent controls so no single point of failure exposes the entire system.",
      },
    },
    {
      slug: "authentication-authorization-and-accountability",
      title: "Authentication, Authorization and Accountability",
      summary:
        "Separate proving who you are (AuthN), checking what you can do (AuthZ), and recording actions (Accountability).",
      minutes: 16,
      objectives: [
        "Distinguish Authentication (AuthN) from Authorization (AuthZ)",
        "Explain why shared accounts undermine Accountability",
        "Trace an AuthN -> AuthZ -> Audit flow in an application",
      ],
      sections: [
        {
          heading: "Three pillars of identity",
          paragraphs: [
            "**Authentication** verifies identity ('Who are you?'). **Authorization** enforces permissions ('What are you allowed to access?'). **Accountability** records attributable actions in audit logs ('Who did what, and when?').",
            "A system that authenticates a user (`HTTP 200` on login) but forgets to check authorization on `/admin` has a broken access control flaw.",
          ],
          code: `1. AuthN: Verify credentials / MFA -> User = alice\n2. AuthZ: Check role(alice) == "member" -> Deny /admin (403 Forbidden)\n3. Audit: Log "alice denied /admin at 2026-12-17T10:14:00Z"`,
        },
      ],
      lab: {
        title: "Audit a sample access-control flow",
        steps: [
          "Review a scenario where user `alice` (role: `student`) requests `DELETE /api/users/12`.",
          "State what HTTP status should be returned (`401` if unauthenticated, `403` if authenticated but unauthorized) and what should be logged.",
        ],
        expectedOutcome:
          "You distinguish `401 Unauthorized` (AuthN) from `403 Forbidden` (AuthZ).",
      },
      check: {
        question: "Why should administrators avoid sharing a single `admin` login across multiple team members?",
        options: [
          "It breaks accountability because audit logs cannot attribute actions to a specific individual",
          "Linux does not support passwords longer than 8 characters",
          "Shared accounts disable HTTPS",
          "It doubles disk usage",
        ],
        correctIndex: 0,
        explanation:
          "Individual accounts preserve accountability so every administrative change maps to a specific person.",
      },
    },
    {
      slug: "password-security-and-multi-factor-authentication",
      title: "Password Security and Multi-Factor Authentication",
      summary:
        "Evaluate password hashing practices (salted Argon2/bcrypt) and understand how MFA stops credential stuffing.",
      minutes: 18,
      objectives: [
        "Explain why passwords must be hashed with a unique per-user salt and slow KDF",
        "Compare the three authentication factors (knowledge, possession, inherence)",
        "Rank MFA methods by phishing resistance (FIDO2/WebAuthn vs. TOTP vs. SMS)",
      ],
      sections: [
        {
          heading: "Safe password storage and MFA",
          paragraphs: [
            "Applications should never store plaintext or fast-hashed (`MD5`/`SHA-1`) passwords. Instead, use a slow, memory-hard password hashing algorithm such as **Argon2id** or **bcrypt** with a unique random **salt** per user.",
            "Adding **Multi-Factor Authentication (MFA)**—especially cryptographic passkeys/FIDO2 security keys or authenticator apps (TOTP)—prevents stolen passwords alone from compromising accounts.",
          ],
          code: `Bad:  md5("password123")              -> Cracked in microseconds\nGood: argon2id(password, random_salt) -> Slow, salted, memory-hard`,
        },
      ],
      lab: {
        title: "Evaluate password-storage designs",
        steps: [
          "Compare three hypothetical database rows: plaintext, unsalted SHA-256, and salted Argon2id.",
          "Write one sentence explaining why unsalted SHA-256 fails against rainbow tables and identical passwords.",
        ],
        expectedOutcome:
          "You explain how unique salts defeat precomputed tables and identical-hash detection.",
      },
      check: {
        question: "Why is a unique random salt added to each user's password before hashing?",
        options: [
          "To make the password shorter",
          "To ensure identical passwords produce different hashes and defeat precomputed rainbow tables",
          "To allow the server to decrypt the password later",
          "To bypass MFA prompts",
        ],
        correctIndex: 1,
        explanation:
          "Salts guarantee unique hashes per user even when two users choose the same password, neutralizing rainbow tables.",
      },
    },
    {
      slug: "access-control-models-dac-mac-and-rbac",
      title: "Access Control Models: DAC, MAC and RBAC",
      summary:
        "Compare Discretionary (DAC), Mandatory (MAC), and Role-Based Access Control (RBAC) in operating systems and apps.",
      minutes: 17,
      objectives: [
        "Explain DAC (owner-controlled permissions such as Linux chmod/chown)",
        "Explain MAC (central policy labels such as SELinux/AppArmor)",
        "Design clean RBAC roles for an organization",
      ],
      sections: [
        {
          heading: "Choosing the right access model",
          paragraphs: [
            "In **DAC** (Discretionary Access Control), resource owners decide who can access their files (classic POSIX `rwx` permissions). In **MAC** (Mandatory Access Control), the OS enforces central security labels that even file owners cannot override.",
            "In **RBAC** (Role-Based Access Control), permissions attach to roles (`Viewer`, `Editor`, `Admin`) rather than individual users, making onboarding and auditing scalable.",
          ],
        },
      ],
      lab: {
        title: "Design an RBAC matrix",
        steps: [
          "Define three roles for Cyber Nexus (`Member`, `EventLead`, `Admin`).",
          "Assign `read`, `create_event`, and `manage_users` permissions without granting `Admin` privileges to `EventLead`.",
        ],
        expectedOutcome:
          "A clean role-to-permission table with strict separation of duties.",
      },
      check: {
        question: "Which access control model assigns permissions to job functions (such as 'Auditor' or 'Editor') rather than directly to individual users?",
        options: ["DAC", "MAC", "RBAC", "ACL-free mode"],
        correctIndex: 2,
        explanation:
          "Role-Based Access Control (RBAC) groups permissions into roles and assigns users to those roles.",
      },
    },
    {
      slug: "least-privilege-account-security-and-session-management",
      title: "Least Privilege, Account Security and Session Management",
      summary:
        "Apply least privilege to users and services, and protect web sessions with HttpOnly, Secure, SameSite cookies and timeouts.",
      minutes: 18,
      objectives: [
        "Apply the Principle of Least Privilege to user accounts and service processes",
        "Identify excessive permissions in a sample Linux/app configuration",
        "Explain secure session cookie flags (`HttpOnly`, `Secure`, `SameSite`)",
      ],
      sections: [
        {
          heading: "Least privilege and safe sessions",
          paragraphs: [
            "Every user and background service should hold only the minimum permissions needed for its task. Running a web server as `root` turns any application bug into full system compromise.",
            "For web sessions, store unpredictable random session tokens in cookies marked `HttpOnly` (blocks JavaScript theft via XSS), `Secure` (HTTPS only), and `SameSite=Lax` or `Strict` (mitigates CSRF).",
          ],
          code: `Set-Cookie: sid=<random-256bit>; HttpOnly; Secure; SameSite=Lax; Path=/`,
        },
      ],
      lab: {
        title: "Spot excessive permissions in a lab config",
        steps: [
          "Review a sample config: `chmod 777 /var/app/config.env` and `ServiceUser=root`.",
          "Propose least-privilege replacements (`chmod 600` owned by dedicated non-root `appuser`).",
        ],
        expectedOutcome:
          "World-writable permissions and root execution are replaced with scoped least privilege.",
      },
      check: {
        question: "What does the `HttpOnly` flag on a session cookie protect against?",
        options: [
          "Sending the cookie over unencrypted HTTP",
          "Client-side JavaScript reading the session cookie via `document.cookie` during an XSS attack",
          "Server-side log rotation",
          "DNS cache poisoning",
        ],
        correctIndex: 1,
        explanation:
          "`HttpOnly` prevents browser JavaScript from accessing the cookie, reducing session hijacking risk if XSS occurs.",
      },
    },
    {
      slug: "security-hardening-and-secure-configuration",
      title: "Security Hardening and Secure Configuration",
      summary:
        "Reduce attack surface by disabling unused services, enforcing SSH keys, enabling host firewalls, and removing defaults.",
      minutes: 18,
      objectives: [
        "Follow a baseline hardening checklist for servers and applications",
        "Identify insecure defaults (default credentials, open debug endpoints, unnecessary ports)",
        "Verify listening services and firewall rules safely",
      ],
      sections: [
        {
          heading: "Hardening by removing unnecessary exposure",
          paragraphs: [
            "Default installations often prioritize convenience over security. Hardening means removing unused packages, disabling password-only SSH login in favor of keys, binding internal databases to `127.0.0.1`, and enabling a host firewall (`ufw` / `nftables`) with default-deny inbound rules.",
          ],
          code: `# Example SSH hardening (/etc/ssh/sshd_config)\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes`,
        },
      ],
      lab: {
        title: "Review a server hardening checklist",
        steps: [
          "Inspect a fictional host running SSH (password login enabled), PostgreSQL on `0.0.0.0:5432`, and an unauthenticated `/debug` endpoint.",
          "Write three specific hardening changes to lock down the host.",
        ],
        expectedOutcome:
          "SSH requires keys, PostgreSQL binds to localhost/VPN, and `/debug` is disabled in production.",
      },
      check: {
        question: "Why should a database used only by a local web server on the same host bind to `127.0.0.1` instead of `0.0.0.0`?",
        options: [
          "It makes SQL queries faster by 10x",
          "It prevents external network hosts from directly reaching the database port",
          "It enables automatic backups",
          "It bypasses authentication",
        ],
        correctIndex: 1,
        explanation:
          "Binding to `127.0.0.1` restricts connections to the local machine, shrinking the network attack surface.",
      },
    },
    {
      slug: "vulnerability-management-and-security-patching",
      title: "Vulnerability Management and Security Patching",
      summary:
        "Track CVEs, interpret CVSS severity in context, and prioritize patching based on exposure and asset criticality.",
      minutes: 17,
      objectives: [
        "Explain what a CVE identifier and CVSS score represent",
        "Prioritize remediation using exploitability, internet exposure, and business impact",
        "Understand compensating controls when an immediate patch is unavailable",
      ],
      sections: [
        {
          heading: "Beyond raw CVSS numbers",
          paragraphs: [
            "A **CVE** (Common Vulnerabilities and Exposures) uniquely identifies a disclosed flaw. While **CVSS** scores severity from `0.0` to `10.0`, defenders prioritize using real context: is the service internet-facing, is an exploit actively used, and what data does it touch?",
            "When a vendor patch requires downtime or testing, apply a **compensating control** (such as restricting network access or disabling the vulnerable feature) until patching completes.",
          ],
        },
      ],
      lab: {
        title: "Triage two sample vulnerabilities",
        steps: [
          "Compare: (A) CVSS 8.8 flaw in an internet-facing web framework vs. (B) CVSS 9.0 flaw requiring local physical access to an isolated lab machine.",
          "Decide which should be patched first and justify your reasoning.",
        ],
        expectedOutcome:
          "Vulnerability A is prioritized due to internet exposure and remote reachability.",
      },
      check: {
        question: "What is a 'compensating control' in vulnerability management?",
        options: [
          "Deleting all system logs",
          "An alternative safeguard (such as network isolation or WAF rules) that reduces risk until a permanent patch is applied",
          "Ignoring low-severity CVEs permanently",
          "Sharing admin credentials",
        ],
        correctIndex: 1,
        explanation:
          "Compensating controls mitigate exposure when an immediate patch cannot be deployed.",
      },
    },
    {
      slug: "encryption-hashing-and-encoding",
      title: "Encryption, Hashing and Encoding",
      summary:
        "Clear up the most common beginner confusion by separating confidentiality (encryption), integrity (hashing), and formatting (encoding).",
      minutes: 19,
      objectives: [
        "Distinguish encoding (Base64/hex), hashing (SHA-256), and encryption (AES/RSA)",
        "Contrast symmetric encryption with asymmetric public/private key cryptography",
        "Explain why Base64 provides zero security",
      ],
      sections: [
        {
          heading: "Three distinct primitives",
          paragraphs: [
            "**Encoding** (like Base64 or Hex) transforms data format for safe transport without any secret key—anyone can reverse it. **Hashing** (like SHA-256) produces a fixed-length one-way fingerprint to verify integrity. **Encryption** (like AES-GCM or RSA) uses a key to protect confidentiality so only authorized key holders can decrypt.",
          ],
          code: `Encoding:   "hello" -> "aGVsbG8="        (Reversible, NO secret key, NOT security)\nHashing:    "hello" -> "2cf24dba5fb..." (One-way fingerprint, Integrity)\nEncryption: "hello" + Key -> Ciphertext (Confidentiality, requires Key to decrypt)`,
        },
      ],
      lab: {
        title: "Test encoding vs. hashing locally",
        steps: [
          "Run `printf 'cyber-nexus' | base64` and `printf 'cyber-nexus' | shasum -a 256`.",
          "Decode the Base64 string back with `base64 -d` and note why SHA-256 cannot be reversed.",
        ],
        expectedOutcome:
          "You observe reversible Base64 encoding vs. one-way SHA-256 hashing.",
      },
      check: {
        question: "Why must Base64 never be used to protect sensitive secrets or passwords?",
        options: [
          "Base64 only works on numbers",
          "Base64 is a public, keyless encoding format that anyone can decode immediately",
          "Base64 deletes half the input bytes",
          "Base64 requires a hardware TPM",
        ],
        correctIndex: 1,
        explanation:
          "Base64 is an encoding scheme with no secret key; it provides zero confidentiality.",
      },
    },
    {
      slug: "data-protection-backups-and-secure-communication",
      title: "Data Protection, Backups and Secure Communication",
      summary:
        "Protect data in transit with TLS, protect data at rest with disk/database encryption, and design resilient 3-2-1 backups.",
      minutes: 16,
      objectives: [
        "Distinguish data at rest, data in transit, and data in use",
        "Apply the 3-2-1 backup strategy (including offline/immutable copies)",
        "Verify why backup restoration drills matter",
      ],
      sections: [
        {
          heading: "Resilience against loss and ransomware",
          paragraphs: [
            "Protect **data in transit** using TLS 1.2/1.3 (HTTPS, SSH). Protect **data at rest** using full-disk encryption (LUKS, FileVault, BitLocker) and encrypted backups.",
            "The **3-2-1 backup rule** keeps 3 copies of data, on 2 different media types, with 1 copy offsite or immutable/offline so ransomware cannot wipe both production and backups.",
          ],
        },
      ],
      lab: {
        title: "Design a 3-2-1 backup plan",
        steps: [
          "Outline a 3-2-1 backup plan for a student club's static website and project documentation.",
          "Include how often restoration is tested.",
        ],
        expectedOutcome:
          "A practical backup plan with offsite/immutable protection and periodic restore verification.",
      },
      check: {
        question: "In the 3-2-1 backup strategy, why should at least one backup copy be offsite and offline or immutable?",
        options: [
          "To make local SSDs run hotter",
          "So a local hardware failure, fire, or ransomware encryption cannot destroy all backup copies",
          "To disable TLS certificates",
          "To avoid using SHA-256 hashes",
        ],
        correctIndex: 1,
        explanation:
          "An offsite, offline/immutable copy ensures recovery remains possible even if local systems are physically damaged or encrypted.",
      },
    },
    {
      slug: "security-logging-and-monitoring-fundamentals",
      title: "Security Logging and Monitoring Fundamentals",
      summary:
        "Understand what events to log, how centralized logging prevents tampering, and why synchronized UTC clocks matter.",
      minutes: 17,
      objectives: [
        "Identify essential security events to log (logins, privilege changes, config updates)",
        "Explain why sensitive secrets (passwords, tokens) must never be logged",
        "Describe why NTP clock synchronization and centralized log forwarding are critical",
      ],
      sections: [
        {
          heading: "Logging what matters safely",
          paragraphs: [
            "Effective logs capture **who**, **what**, **when (UTC)**, **where (source IP/host)**, and **outcome (success/failure)** for authentication, privilege escalation (`sudo`), and administrative changes.",
            "Never log plaintext passwords, API keys, or session cookies—and forward logs to a central collector so local tampering cannot erase evidence.",
          ],
        },
      ],
      lab: {
        title: "Audit a sample log format",
        steps: [
          "Inspect the log line: `2026-12-17T08:12:04Z auth WARN user=admin src=203.0.113.45 outcome=failed_mfa`.",
          "Confirm it includes UTC timestamp, actor, source, and outcome without leaking any secret.",
        ],
        expectedOutcome:
          "You verify all five forensic fields are present and no credentials are exposed.",
      },
      check: {
        question: "Which item must NEVER be written into application or security logs?",
        options: [
          "UTC timestamps",
          "Plaintext passwords, session tokens, or private API keys",
          "Failed login source IP addresses",
          "HTTP status codes",
        ],
        correctIndex: 1,
        explanation:
          "Logging secrets exposes credentials to anyone with log-read access and violates security best practices.",
      },
    },
    {
      slug: "recognizing-security-events-and-suspicious-activity",
      title: "Recognizing Security Events and Suspicious Activity",
      summary:
        "Distinguish benign operational noise from indicators of brute-force attempts, privilege changes, and phishing.",
      minutes: 18,
      objectives: [
        "Spot brute-force and credential-stuffing patterns in sanitized auth logs",
        "Recognize phishing indicators (spoofed domains, urgency, unexpected MFA prompts)",
        "Correlate multiple weak signals into a high-confidence alert",
      ],
      sections: [
        {
          heading: "Reading authentication anomalies",
          paragraphs: [
            "A single mistyped password is normal noise. Fifty failed SSH or portal logins from an unfamiliar IP within 60 seconds—followed by a successful login or new `sudo` group addition—is a high-priority security event.",
          ],
          code: `09:01:02Z auth FAIL user=r.sharma src=198.51.100.77\n09:01:04Z auth FAIL user=r.sharma src=198.51.100.77\n...\n09:01:48Z auth PASS user=r.sharma src=198.51.100.77 (No MFA!)`,
        },
      ],
      lab: {
        title: "Triage a sanitized auth log snippet",
        steps: [
          "Review the 3-line pattern above.",
          "Identify the two strongest indicators of compromise and the immediate containment step (revoke session, reset password, enable MFA).",
        ],
        expectedOutcome:
          "You identify rapid repeated failures followed by single-factor success and recommend immediate session revocation.",
      },
      check: {
        question: "Which log sequence most strongly warrants immediate account investigation?",
        options: [
          "One user logging in with MFA at 9:00 AM from campus",
          "Dozens of rapid failed logins followed by a successful login from an unusual IP without MFA",
          "A scheduled nightly backup completing at 2:00 AM",
          "A 404 error for favicon.ico",
        ],
        correctIndex: 1,
        explanation:
          "Repeated rapid failures followed by a single-factor success from an unusual IP strongly indicates credential compromise.",
      },
    },
    {
      slug: "incident-response-lifecycle-and-evidence-preservation",
      title: "Incident Response Lifecycle and Evidence Preservation",
      summary:
        "Follow the structured incident response phases—Preparation, Detection, Containment, Eradication, Recovery, and Lessons Learned.",
      minutes: 18,
      objectives: [
        "Walk through the six NIST-aligned Incident Response lifecycle phases",
        "Explain why containment and evidence preservation come before wiping a host",
        "Document timelines and post-incident improvements clearly",
      ],
      sections: [
        {
          heading: "Respond calmly and preserve evidence",
          paragraphs: [
            "Panicking and immediately rebooting or wiping a compromised machine destroys volatile memory and crucial logs. Instead, follow the lifecycle: **Prepare** -> **Detect & Analyze** -> **Contain** (isolate network / revoke tokens) -> **Eradicate** (remove root cause) -> **Recover** (restore clean backups) -> **Post-Incident Review**.",
          ],
        },
      ],
      lab: {
        title: "Draft an incident response checklist",
        steps: [
          "Write a 5-step checklist for responding to a suspected compromised student club email/admin account.",
          "Ensure evidence preservation (exporting audit logs) occurs before resetting configurations.",
        ],
        expectedOutcome:
          "A clear, ordered response checklist prioritizing containment and log preservation.",
      },
      check: {
        question: "Why should responders isolate a compromised host and preserve logs before wiping or rebuilding it?",
        options: [
          "To allow the attacker more time",
          "To preserve forensic evidence needed to determine root cause and scope before eradication",
          "Because wiping deletes the BIOS",
          "To disable DNS",
        ],
        correctIndex: 1,
        explanation:
          "Preserving logs and state before rebuilding lets you confirm how entry occurred and whether other systems were affected.",
      },
    },
    {
      slug: "practical-security-assessment-capstone",
      title: "Capstone: Practical Security Assessment",
      summary:
        "Conduct a complete defensive security assessment for a fictional campus organization, review sanitized logs, and produce a risk-prioritized report.",
      minutes: 25,
      objectives: [
        "Inventory key information assets, threats, and vulnerabilities for a fictional org",
        "Evaluate risk (Likelihood × Impact) and map concrete defensive controls",
        "Interpret sanitized authentication logs and produce a concise assessment report",
      ],
      sections: [
        {
          heading: "Fictional organization brief: Apex Campus Labs",
          paragraphs: [
            "Apex Campus Labs runs an internal project portal (`portal.apexlabs.edu.test`) backed by a PostgreSQL database and a Linux app server. Recent review uncovered: (1) Admin portal accounts do not enforce MFA, (2) Database port `5432` is bound to `0.0.0.0` instead of `127.0.0.1`, (3) Backups are stored only on the same server disk, and (4) Sanitized auth logs show 45 failed logins to `admin@apexlabs.test` from `203.0.113.88` followed by one `PASS` at `03:14:22Z`.",
          ],
          code: `Findings Summary:\n  [F-01] No MFA on admin accounts + 45 fails -> PASS at 03:14:22Z\n  [F-02] PostgreSQL bound to 0.0.0.0:5432 (unnecessary exposure)\n  [F-03] Single-disk backups on same host (no 3-2-1 resilience)`,
        },
        {
          heading: "Assessment rubric & expected report",
          paragraphs: [
            "Your 1-page assessment report should include: **1) Assets & CIA Impact** (Portal uptime, member PII, admin integrity), **2) Prioritized Risks** (Critical: active admin credential anomaly + missing MFA; High: exposed DB port & single-host backups), **3) Immediate Containment & Remediation** (revoke admin sessions, export logs, enforce FIDO2/TOTP MFA, bind DB to `127.0.0.1`, implement offsite immutable backups).",
          ],
        },
      ],
      lab: {
        title: "Complete the security assessment report",
        steps: [
          "Score F-01, F-02, and F-03 by Likelihood and Impact.",
          "Write one preventive, one detective, and one corrective control for Apex Campus Labs based on the rubric above.",
        ],
        expectedOutcome:
          "You produce an actionable, risk-prioritized security assessment covering IAM, hardening, backups, and incident response.",
      },
      check: {
        question: "In the Apex Campus Labs capstone, which action should happen FIRST upon seeing 45 failed admin logins followed by a 03:14 UTC success?",
        options: [
          "Delete the auth log file to save disk space",
          "Preserve the audit logs, revoke active admin sessions/reset credentials, and enable MFA",
          "Open port 5432 to the public Internet for debugging",
          "Wait 30 days for the next scheduled patch window",
        ],
        correctIndex: 1,
        explanation:
          "Immediate containment (revoking sessions/resetting credentials and preserving logs) stops unauthorized access while keeping forensic evidence intact.",
      },
    },
  ],
};
