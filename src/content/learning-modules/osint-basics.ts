import type { LearningModulePath } from "@/content/learning-modules/types";

export const osintBasics: LearningModulePath = {
  slug: "osint-basics",
  title: "OSINT Basics",
  level: "beginner",
  category: "Cyber Foundations",
  summary:
    "Conduct responsible open-source investigations using search operators, RDAP, DNS, public web archives, supplied media metadata, correlation, and confidence-rated intelligence reporting.",
  description:
    "A structured, ethical-first introduction to Open-Source Intelligence (OSINT) focused on verifying public information, protecting privacy, and writing defensible intelligence reports.",
  prerequisites: [
    "Basic web and DNS concepts (Network Basics or Web Access recommended)",
    "Familiarity with a browser and terminal utilities (`curl`, `dig`, or `exiftool`)",
    "Commitment to strict legal, ethical, and privacy boundaries",
  ],
  outcomes: [
    "Plan structured OSINT investigations within strict legal and ethical boundaries",
    "Use search operators, RDAP, DNS, and public archives to gather verifiable technical context",
    "Inspect supplied image metadata and verify media context without doxxing or intrusion",
    "Correlate findings, assign confidence levels, and deliver an intelligence report capstone",
  ],
  labSafety:
    "OSINT is strictly limited to publicly available information and authorized investigations. Never engage in doxxing, stalking, deanonymizing private individuals, credential hunting, or bypassing authentication/platform terms.",
  modules: [
    {
      slug: "osint-foundations",
      title: "OSINT Foundations",
      description:
        "Define OSINT, structure an investigation lifecycle, enforce legal/privacy guardrails, and evaluate source reliability.",
      lessonSlugs: [
        "introduction-to-open-source-intelligence",
        "osint-methodology-and-investigation-planning",
        "legal-ethical-and-privacy-boundaries",
        "source-reliability-validation-and-opsec",
      ],
    },
    {
      slug: "search-and-digital-discovery",
      title: "Search & Digital Discovery",
      description:
        "Apply advanced search operators, RDAP/DNS lookups, public web archives, and passive infrastructure intelligence.",
      lessonSlugs: [
        "advanced-search-techniques-and-operators",
        "domain-intelligence-rdap-and-dns",
        "public-web-archives-and-historical-research",
        "publicly-available-infrastructure-intelligence",
      ],
    },
    {
      slug: "digital-footprints-and-media-verification",
      title: "Digital Footprints & Media Verification",
      description:
        "Understand public footprints, evaluate public social context responsibly, inspect supplied EXIF metadata, and verify geolocation.",
      lessonSlugs: [
        "understanding-digital-footprints",
        "social-media-intelligence-and-public-info",
        "image-metadata-and-media-verification",
        "geolocation-techniques-and-contextual-verification",
      ],
    },
    {
      slug: "intelligence-analysis-and-reporting",
      title: "Intelligence Analysis & Reporting",
      description:
        "Correlate entities, build timelines, assign confidence levels, and complete a phishing-infrastructure OSINT capstone.",
      lessonSlugs: [
        "information-correlation-and-relationship-analysis",
        "building-timelines-and-intelligence-workflows",
        "confidence-assessment-attribution-and-reporting",
        "practical-osint-investigation-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "introduction-to-open-source-intelligence",
      title: "Introduction to Open-Source Intelligence",
      summary:
        "Distinguish raw public data from verified intelligence and explore defensive OSINT use cases.",
      minutes: 15,
      objectives: [
        "Define Open-Source Intelligence (OSINT) accurately",
        "Distinguish raw information, verified evidence, and analytical conclusions",
        "Identify legitimate defensive OSINT applications (threat intel, brand protection, incident triage)",
      ],
      sections: [
        {
          heading: "Information vs. intelligence",
          paragraphs: [
            "Open-Source Intelligence (OSINT) is not merely searching the web. Raw public data becomes **intelligence** only after it is collected purposefully, verified against independent sources, analyzed in context, and delivered to answer a specific question.",
            "Security teams use OSINT to investigate phishing domains impersonating their organization, monitor leaked public credentials responsibly, and verify third-party vendor claims.",
          ],
          code: `Raw Data       -> Unverified webpage, post, or DNS record\nVerified Fact  -> Cross-checked observation with timestamp & source\nIntelligence   -> Analytical conclusion answering a defined requirement`,
        },
      ],
      lab: {
        title: "Separate data from intelligence",
        steps: [
          "Review a fictional claim: 'Domain `login-campus-portal.test` was registered yesterday and shares a nameserver with a known phishing kit.'",
          "Separate which part is raw observation vs. verified fact vs. analytical conclusion.",
        ],
        expectedOutcome:
          "You clearly distinguish observable registration/DNS facts from analytical attribution.",
      },
      check: {
        question: "What transforms raw publicly available data into actionable OSINT?",
        options: [
          "Downloading as many files as possible without verification",
          "Collection against a clear objective, source verification, contextual analysis, and structured reporting",
          "Guessing password combinations",
          "Running active port scans against private networks",
        ],
        correctIndex: 1,
        explanation:
          "OSINT requires purposeful collection, corroboration/verification, analysis, and clear reporting.",
      },
    },
    {
      slug: "osint-methodology-and-investigation-planning",
      title: "OSINT Methodology and Investigation Planning",
      summary:
        "Apply the five-stage intelligence cycle so investigations stay focused, documented, and free from rabbit holes.",
      minutes: 16,
      objectives: [
        "Walk through the Intelligence Cycle: Direction, Collection, Processing, Analysis, Dissemination",
        "Write clear scoping questions before starting searches",
        "Avoid confirmation bias during open-source research",
      ],
      sections: [
        {
          heading: "Scope before you search",
          paragraphs: [
            "Without a written scope, open-source research quickly drifts into irrelevant tangents. Define the exact question (e.g., 'Determine whether `verify-campus.test` is affiliated with Woxsen University'), list permitted sources, and log every query and timestamp as you work.",
          ],
          code: `1. Direction     -> Define exact question & legal scope\n2. Collection    -> Gather public records with timestamps\n3. Processing    -> Normalize dates (UTC), deduplicate, archive\n4. Analysis      -> Correlate facts, test alternative hypotheses\n5. Dissemination -> Deliver confidence-rated report`,
        },
      ],
      lab: {
        title: "Draft a 4-line investigation plan",
        steps: [
          "Write an investigation plan for verifying an unfamiliar event sponsor website.",
          "Include Objective, Permitted Sources (official registry, RDAP, public site), and Out-of-Scope boundaries.",
        ],
        expectedOutcome:
          "A concise, scoped plan that prevents scope creep and unauthorized probing.",
      },
      check: {
        question: "Why is defining an explicit investigation scope important before collecting OSINT?",
        options: [
          "It prevents scope creep, keeps collection lawful/ethical, and focuses analysis on the core question",
          "It automatically bypasses CAPTCHAs",
          "It disables DNS caching",
          "It replaces source verification",
        ],
        correctIndex: 0,
        explanation:
          "Clear scoping keeps investigations focused, reproducible, and strictly within authorized boundaries.",
      },
    },
    {
      slug: "legal-ethical-and-privacy-boundaries",
      title: "Legal, Ethical and Privacy Boundaries",
      summary:
        "Understand the boundary between public information and unauthorized investigation, doxxing, or platform abuse.",
      minutes: 17,
      objectives: [
        "Distinguish public organizational infrastructure from private individual data",
        "Explain why doxxing, stalking, and non-consensual deanonymization are unethical and often unlawful",
        "Respect platform Terms of Service and data-minimization principles",
      ],
      sections: [
        {
          heading: "Publicly visible does not mean anything goes",
          paragraphs: [
            "Legitimate cybersecurity OSINT focuses on infrastructure, domains, public advisories, and organizational assets—not harassing or exposing private individuals. Even when data is publicly accessible, collecting only what is strictly necessary (data minimization) protects privacy.",
            "Never access leaked password dumps to test logins, never bypass paywalls or authentication, and never target private individuals without formal legal authority.",
          ],
          note: "If an investigation uncovers sensitive personal data accidentally, stop collecting it and follow responsible disclosure/handling procedures.",
        },
      ],
      lab: {
        title: "Evaluate ethical vs. unethical actions",
        steps: [
          "Review: (A) Checking public RDAP for a suspicious phishing domain, (B) Publishing a student's home address found on an old forum, (C) Testing a leaked password on an admin portal.",
          "Classify each as Authorized Defensive OSINT or Unethical/Unlawful.",
        ],
        expectedOutcome:
          "Only (A) is legitimate defensive OSINT; (B) and (C) violate privacy and authorization boundaries.",
      },
      check: {
        question: "Which activity crosses the ethical and legal boundary of responsible OSINT?",
        options: [
          "Querying public RDAP and DNS records for a suspected phishing domain",
          "Viewing an archived public company announcement",
          "Testing credentials found in a public breach against a live login portal",
          "Checking EXIF metadata on a lab-supplied sample image",
        ],
        correctIndex: 2,
        explanation:
          "Using discovered credentials to log into any system without explicit authorization is unauthorized access, not OSINT.",
      },
    },
    {
      slug: "source-reliability-validation-and-opsec",
      title: "Source Reliability, Validation and Operational Security",
      summary:
        "Rate source credibility, corroborate claims across independent sources, and practice safe analyst OPSEC.",
      minutes: 17,
      objectives: [
        "Apply a source-reliability and information-credibility matrix",
        "Require independent corroboration before treating a claim as verified",
        "Use isolated research environments and avoid tipping off active threat infrastructure",
      ],
      sections: [
        {
          heading: "Trust nothing from a single unverified source",
          paragraphs: [
            "Public information can be outdated, spoofed, or intentionally planted. Evaluate both the **source** (official registry vs. anonymous forum) and the **claim** (corroborated by independent records vs. unverified).",
            "For analyst OPSEC, avoid visiting suspicious phishing URLs directly from your personal logged-in browser; use isolated virtual machines, non-attributable research profiles, or passive lookup tools.",
          ],
        },
      ],
      lab: {
        title: "Apply a 2-source corroboration check",
        steps: [
          "Suppose a social post claims an organization moved its official domain.",
          "List two authoritative independent sources you would check before believing it (e.g., official university directory + TLS certificate/DNS records).",
        ],
        expectedOutcome:
          "You establish an authoritative corroboration path rather than trusting a single post.",
      },
      check: {
        question: "Why should analysts avoid opening suspected phishing links directly inside their primary personal browser?",
        options: [
          "It can expose personal cookies, IP address, or trigger drive-by tracking/payloads",
          "Primary browsers cannot render HTML",
          "It permanently deletes DNS records",
          "It converts HTTPS to FTP",
        ],
        correctIndex: 0,
        explanation:
          "Visiting suspicious URLs from a personal browser leaks your IP/browser fingerprint and risks exposure to malicious payloads.",
      },
    },
    {
      slug: "advanced-search-techniques-and-operators",
      title: "Advanced Search Techniques and Search Operators",
      summary:
        "Use precision search operators (`site:`, `filetype:`, `intitle:`, exact quotes, exclusions) to surface public documents efficiently.",
      minutes: 18,
      objectives: [
        "Combine `site:`, `filetype:`, `intitle:`, and `-` exclusions effectively",
        "Use exact-phrase quoting to reduce false positives",
        "Audit your own organization's public exposure responsibly",
      ],
      sections: [
        {
          heading: "Precision search syntax",
          paragraphs: [
            "Search engines index far more than homepages. Operators narrow results to specific domains, document formats, or page titles—useful for finding public security advisories, official PDFs, or accidentally indexed public staging pages.",
          ],
          code: `site:example.edu filetype:pdf "security policy"\nsite:example.edu intitle:"index of" -blog\n"cyber nexus" woxsen -site:instagram.com`,
        },
      ],
      lab: {
        title: "Construct targeted defensive search queries",
        steps: [
          "Write a search query to find public PDF documents mentioning `cybersecurity` hosted on `.edu` domains.",
          "Write a second query excluding a specific subdomain (`-site:legacy.example.edu`).",
        ],
        expectedOutcome:
          "You construct clean, reproducible search operator strings.",
      },
      check: {
        question: "Which search operator restricts results exclusively to a specific domain or subdomain?",
        options: ["filetype:", "site:", "intitle:", "related:"],
        correctIndex: 1,
        explanation:
          "`site:` limits search engine results to the specified domain or hostname.",
      },
    },
    {
      slug: "domain-intelligence-rdap-and-dns",
      title: "Domain Intelligence, RDAP and DNS Fundamentals",
      summary:
        "Query modern RDAP registration records and DNS history/records to evaluate domain age, registrar, and nameservers.",
      minutes: 19,
      objectives: [
        "Explain how RDAP (Registration Data Access Protocol) replaces legacy plaintext WHOIS",
        "Evaluate newly registered domains, registrar patterns, and nameserver delegations",
        "Correlate RDAP creation dates with `A`, `MX`, `NS`, and `TXT` (SPF/DMARC) records",
      ],
      sections: [
        {
          heading: "RDAP and domain age clues",
          paragraphs: [
            "**RDAP** returns structured JSON registration data over HTTPS, showing domain creation date, last-updated timestamp, registrar, and status flags (such as `clientTransferProhibited`).",
            "A domain impersonating a university that was registered 48 hours ago with no SPF/DMARC TXT records is a classic phishing indicator.",
          ],
          code: `# Query RDAP JSON for a domain (example.org)\ncurl -s https://rdap.org/domain/example.org | head -n 30\n\n# Check authoritative nameservers & TXT records\ndig example.org NS +short\ndig example.org TXT +short`,
        },
      ],
      lab: {
        title: "Inspect RDAP and DNS for a reference domain",
        steps: [
          "Run `curl -s https://rdap.org/domain/example.org` and locate `events` (`registration`, `expiration`).",
          "Run `dig example.org NS +short` to view its delegated nameservers.",
        ],
        expectedOutcome:
          "You extract structured registration timestamps and authoritative nameservers.",
      },
      check: {
        question: "Why is RDAP preferred over legacy WHOIS in modern domain intelligence workflows?",
        options: [
          "RDAP returns standardized, machine-readable JSON over HTTPS with consistent fields",
          "RDAP hides the domain name",
          "RDAP automatically blocks phishing sites",
          "WHOIS only works on IPv6",
        ],
        correctIndex: 0,
        explanation:
          "RDAP modernizes WHOIS with structured JSON, HTTPS transport, and standardized internationalization.",
      },
    },
    {
      slug: "public-web-archives-and-historical-research",
      title: "Public Web Archives and Historical Research",
      summary:
        "Use public web archives to inspect historical page snapshots, compare site changes over time, and verify deleted announcements.",
      minutes: 17,
      objectives: [
        "Explain how web archives capture timestamped historical snapshots",
        "Compare past vs. current page content to spot domain repurposing",
        "Record archive URLs and capture timestamps as reproducible citations",
      ],
      sections: [
        {
          heading: "Tracking changes over time",
          paragraphs: [
            "Domains frequently change hands. An expired domain that once hosted a student blog might later be re-registered for phishing. Public web archives preserve earlier snapshots so analysts can verify when content changed.",
          ],
        },
      ],
      lab: {
        title: "Document an archive verification workflow",
        steps: [
          "Outline how you would verify whether a domain's archived 2023 snapshot matches its current 2026 branding.",
          "List the metadata you must record (archive URL, snapshot UTC timestamp, observed title/content).",
        ],
        expectedOutcome:
          "A reproducible citation format for historical web evidence.",
      },
      check: {
        question: "What can comparing a domain's historical web archive snapshots reveal during an investigation?",
        options: [
          "Whether an established domain was recently repurposed or changed ownership/content",
          "The server's root SSH password",
          "Real-time CPU usage",
          "Private internal LAN IPs",
        ],
        correctIndex: 0,
        explanation:
          "Archive timelines reveal abrupt content changes, rebranding, or expired-domain repurposing.",
      },
    },
    {
      slug: "publicly-available-infrastructure-intelligence",
      title: "Publicly Available Infrastructure Intelligence",
      summary:
        "Understand passive Certificate Transparency (CT) logs, ASN ownership, and public service-index metadata without active scanning.",
      minutes: 19,
      objectives: [
        "Explain how Certificate Transparency (CT) logs expose publicly issued TLS certificates and subdomains",
        "Look up Autonomous System Numbers (ASNs) and IP network blocks",
        "Distinguish passive infrastructure lookups from active port scanning",
      ],
      sections: [
        {
          heading: "Passive visibility via CT logs and ASNs",
          paragraphs: [
            "Whenever a public CA issues a TLS certificate, it is recorded in append-only **Certificate Transparency (CT)** logs. Checking CT logs passively reveals subdomains and issuance dates without sending a single packet to the target server.",
            "Similarly, **ASN** lookups show which cloud provider or ISP owns an IP range.",
          ],
        },
      ],
      lab: {
        title: "Contrast passive vs. active discovery",
        steps: [
          "List two passive infrastructure sources (CT logs, RDAP/ASN registries) and one active technique (port scanning).",
          "Explain why passive OSINT leaves zero footprint on the target host.",
        ],
        expectedOutcome:
          "You clearly separate zero-touch passive lookups from active network probing.",
      },
      check: {
        question: "Why do defenders monitor Certificate Transparency (CT) logs for their organization's domain?",
        options: [
          "To spot unauthorized or newly issued lookalike/subdomain TLS certificates passively",
          "To decrypt user passwords",
          "To disable DNSSEC",
          "To assign DHCP leases",
        ],
        correctIndex: 0,
        explanation:
          "CT logs provide public, real-time visibility into newly issued certificates matching an organization's domains.",
      },
    },
    {
      slug: "understanding-digital-footprints",
      title: "Understanding Digital Footprints",
      summary:
        "Differentiate active vs. passive digital footprints and understand how public artifacts accumulate across platforms.",
      minutes: 16,
      objectives: [
        "Contrast active footprints (intentional posts) with passive footprints (metadata, logs)",
        "Assess organizational exposure from public code repositories, job postings, and docs",
        "Apply footprint awareness to improve defensive privacy hygiene",
      ],
      sections: [
        {
          heading: "Organizational vs. personal footprints",
          paragraphs: [
            "Organizations leave technical footprints in public DNS records, job descriptions naming internal tech stacks, and public Git commits. Reviewing these defensively helps teams spot accidental secret leaks or oversharing before attackers do.",
          ],
        },
      ],
      lab: {
        title: "Perform a defensive footprint checklist",
        steps: [
          "Check a sample public repo checklist: `.env` excluded in `.gitignore`, no hardcoded API keys, no personal student IDs.",
          "Verify how `AGENTS.md` in this repo enforces zero PII/secrets in Git.",
        ],
        expectedOutcome:
          "You connect footprint hygiene directly to repository secret-prevention rules.",
      },
      check: {
        question: "Which example represents an accidental technical footprint exposure in a public repository?",
        options: [
          "Publishing an open-source MIT license file",
          "Committing an `.env` file containing API keys or internal credentials",
          "Writing a README with installation steps",
          "Adding TypeScript type definitions",
        ],
        correctIndex: 1,
        explanation:
          "Committed `.env` files or hardcoded keys expose secrets permanently in Git history unless rotated and purged.",
      },
    },
    {
      slug: "social-media-intelligence-and-public-info",
      title: "Social Media Intelligence and Public Information",
      summary:
        "Evaluate public organizational announcements and impersonation accounts responsibly without scraping or privacy violations.",
      minutes: 16,
      objectives: [
        "Verify official vs. impersonator social accounts using cross-linked domain proofs",
        "Respect platform Terms of Service and avoid automated bulk scraping of private users",
        "Document public posts with exact timestamps and archive references",
      ],
      sections: [
        {
          heading: "Account verification and impersonation triage",
          paragraphs: [
            "Threat actors frequently create lookalike social accounts to distribute phishing links. Verify official accounts by checking whether the organization's verified main website links back to that exact handle, and inspect account creation dates and posting history.",
          ],
        },
      ],
      lab: {
        title: "Verify an official announcement",
        steps: [
          "Outline a 3-point checklist to verify whether a social post announcing a scholarship or CTF prize is authentic.",
          "Confirm cross-linking from the official `.edu` / club domain.",
        ],
        expectedOutcome:
          "A repeatable verification workflow that prevents falling for impersonation.",
      },
      check: {
        question: "What is the most reliable way to verify that a social media handle legitimately belongs to an organization?",
        options: [
          "Checking if the handle uses a cool profile picture",
          "Confirming the organization's official domain website links directly to that exact handle",
          "Counting how many hashtags it uses",
          "Sending it a password",
        ],
        correctIndex: 1,
        explanation:
          "Bidirectional verification from the organization's authoritative website establishes authentic ownership.",
      },
    },
    {
      slug: "image-metadata-and-media-verification",
      title: "Image Metadata and Media Verification",
      summary:
        "Inspect EXIF metadata in supplied images using ExifTool and understand why platforms strip metadata.",
      minutes: 19,
      objectives: [
        "Extract EXIF fields (camera model, software, timestamps, GPS) from a supplied image with `exiftool`",
        "Explain how social platforms strip EXIF data and why missing EXIF is normal",
        "Strip sensitive metadata before publishing club/organizational photos",
      ],
      sections: [
        {
          heading: "Reading and sanitizing EXIF metadata",
          paragraphs: [
            "Digital cameras and phones embed EXIF metadata—sometimes including exact GPS coordinates, device model, and `CreateDate`. In OSINT, supplied original images can confirm when/how a file was produced, while for defensive hygiene, teams strip EXIF before publishing.",
          ],
          code: `# Inspect supplied sample image metadata\nexiftool sample-lab-photo.jpg\n\n# Strip all metadata safely before publishing\nexiftool -all= public-upload.jpg`,
        },
      ],
      lab: {
        title: "Inspect or sanitize sample metadata",
        steps: [
          "Review the `exiftool` commands above (and run `exiftool -ver` if installed locally).",
          "List three fields (`GPS Position`, `Create Date`, `Software`) that help verify or date a supplied image.",
        ],
        expectedOutcome:
          "You know both how to inspect supplied EXIF evidence and how to strip metadata for privacy.",
      },
      check: {
        question: "Why do most major social media platforms strip EXIF metadata from uploaded photos?",
        options: [
          "To protect user privacy by removing embedded GPS coordinates and device identifiers",
          "To convert JPEG files into PDFs",
          "To make images higher resolution",
          "To embed user passwords",
        ],
        correctIndex: 0,
        explanation:
          "Stripping EXIF prevents accidental disclosure of home/work GPS coordinates and camera serial numbers.",
      },
    },
    {
      slug: "geolocation-techniques-and-contextual-verification",
      title: "Geolocation Techniques and Contextual Verification",
      summary:
        "Verify the location and timing of supplied public media using landmarks, signage, shadows, and weather corroboration.",
      minutes: 18,
      objectives: [
        "Use visible architectural landmarks, street signage, and utility styles to verify context",
        "Check shadow direction and seasonal foliage for basic chronological plausibility",
        "Separate visual verification of public scenes from private individual tracking",
      ],
      sections: [
        {
          heading: "Context clues beyond metadata",
          paragraphs: [
            "When verifying whether a viral disaster or campus-event photo is genuine or recycled from years ago, combine visual clues: building facades, language on signs, sun/shadow angles, and historical weather or satellite imagery.",
          ],
        },
      ],
      lab: {
        title: "Verify a fictional campus photo",
        steps: [
          "List four non-metadata clues you would check to verify whether a photo claiming to be 'today at Woxsen' is authentic.",
          "Include landmark match, signage/language, weather, and reverse-image search for earlier appearances.",
        ],
        expectedOutcome:
          "A structured media-verification checklist that catches recycled or misattributed photos.",
      },
      check: {
        question: "How can reverse-image search help verify a breaking-news photo circulating online?",
        options: [
          "It can reveal whether the exact same photo was published years earlier in a completely different context",
          "It edits the image's EXIF timestamp",
          "It recovers deleted server logs",
          "It guarantees the caption is true",
        ],
        correctIndex: 0,
        explanation:
          "Reverse-image search quickly exposes recycled or misattributed media from earlier dates.",
      },
    },
    {
      slug: "information-correlation-and-relationship-analysis",
      title: "Information Correlation and Relationship Analysis",
      summary:
        "Link related technical indicators—domains, IPs, nameservers, and TLS issuers—using structured entity-relationship mapping.",
      minutes: 18,
      objectives: [
        "Pivot safely between domain -> IP -> ASN -> nameserver entities",
        "Distinguish strong infrastructure links (dedicated server) from weak ones (shared CDN/Cloudflare IP)",
        "Avoid false-positive attribution on shared hosting platforms",
      ],
      sections: [
        {
          heading: "Avoiding the shared-infrastructure trap",
          paragraphs: [
            "Two domains resolving to the same Cloudflare or AWS CDN IP does NOT prove the same operator runs both! Always distinguish **shared multi-tenant infrastructure** (CDNs, default registrars) from **unique dedicated artifacts** (custom nameservers, unique analytics IDs, identical bespoke templates).",
          ],
        },
      ],
      lab: {
        title: "Evaluate link strength",
        steps: [
          "Compare: (A) Two domains sharing `104.21.x.x` (Cloudflare CDN) vs. (B) Two domains sharing a custom nameserver `ns1.custom-phish-ops.test` and identical registration timestamp.",
          "State which link provides stronger analytical evidence and why.",
        ],
        expectedOutcome:
          "You avoid false attribution from shared CDNs while prioritizing dedicated infrastructure overlaps.",
      },
      check: {
        question: "Why is resolving to the same CDN IP address (e.g., Cloudflare) weak evidence that two websites share the same owner?",
        options: [
          "CDNs host millions of unrelated websites behind shared anycast IP addresses",
          "CDN IPs change every 10 milliseconds",
          "CDNs only serve IPv6",
          "DNS does not support CDN IPs",
        ],
        correctIndex: 0,
        explanation:
          "Shared CDN/cloud IPs host countless unrelated tenants and cannot establish common ownership alone.",
      },
    },
    {
      slug: "building-timelines-and-intelligence-workflows",
      title: "Building Timelines and Intelligence Workflows",
      summary:
        "Assemble multi-source OSINT findings into standardized UTC timelines with clear source citations.",
      minutes: 18,
      objectives: [
        "Normalize timestamps from RDAP, CT logs, DNS, and archives into UTC",
        "Track source URLs and retrieval timestamps for every timeline entry",
        "Identify timeline gaps or contradictions",
      ],
      sections: [
        {
          heading: "Chronological clarity",
          paragraphs: [
            "When combining RDAP registration (`2026-12-15T09:10:00Z`), TLS certificate issuance (`2026-12-15T09:14:22Z`), and first phishing report (`2026-12-15T11:02:00Z`), UTC normalization immediately reveals how rapidly an infrastructure campaign spun up.",
          ],
        },
      ],
      lab: {
        title: "Normalize a 3-source timeline",
        steps: [
          "Convert three sample timestamps (one in UTC, one in IST `+05:30`, one in EST `-05:00`) into canonical `YYYY-MM-DDTHH:MM:SSZ` format.",
          "Order them chronologically.",
        ],
        expectedOutcome:
          "All events align accurately on a single UTC timeline.",
      },
      check: {
        question: "What is the main benefit of normalizing all OSINT timestamps to UTC?",
        options: [
          "It eliminates timezone confusion when correlating RDAP, DNS, archive, and log events",
          "It makes domains load faster",
          "It strips EXIF metadata",
          "It hides the analyst's IP",
        ],
        correctIndex: 0,
        explanation:
          "UTC provides a single unambiguous clock across global registries, logs, and archives.",
      },
    },
    {
      slug: "confidence-assessment-attribution-and-reporting",
      title: "Confidence Assessment, Source Attribution and Reporting",
      summary:
        "Communicate analytical certainty honestly using High/Moderate/Low confidence levels and transparent source attribution.",
      minutes: 18,
      objectives: [
        "Assign High, Moderate, or Low confidence ratings with explicit justification",
        "Separate observed facts from analytical assessments in writing",
        "Acknowledge intelligence gaps and alternative hypotheses",
      ],
      sections: [
        {
          heading: "Honest confidence calibration",
          paragraphs: [
            "**High confidence:** Multiple independent, authoritative sources corroborate the finding. **Moderate confidence:** Plausible indicators align, but some gaps remain. **Low confidence:** Single uncorroborated source or circumstantial overlap—never overstate certainty.",
          ],
          code: `Assessment: "Domain X is likely part of the same campaign (Moderate Confidence)"\nBasis:      Registered within 10 minutes of Domain Y at same registrar, same custom NS\nGap:        WHOIS/RDAP registrant redacted; hosting behind shared CDN`,
        },
      ],
      lab: {
        title: "Assign a confidence rating",
        steps: [
          "Review the assessment snippet above.",
          "Explain why 'Moderate Confidence' is more accurate than '100% Confirmed' given the shared CDN and redacted registrant.",
        ],
        expectedOutcome:
          "You calibrate confidence honestly based on corroborated facts and remaining gaps.",
      },
      check: {
        question: "When should an analyst assign 'Low Confidence' to an OSINT finding?",
        options: [
          "When multiple authoritative sources independently confirm it",
          "When the finding relies on a single uncorroborated source or weak circumstantial overlap",
          "When the report uses UTC timestamps",
          "Whenever RDAP returns JSON",
        ],
        correctIndex: 1,
        explanation:
          "Uncorroborated or circumstantial indicators warrant Low Confidence until stronger evidence is found.",
      },
    },
    {
      slug: "practical-osint-investigation-capstone",
      title: "Capstone: Phishing Infrastructure OSINT Investigation",
      summary:
        "Correlate supplied RDAP, DNS, web archive, and metadata indicators for a fictional phishing campaign and produce a confidence-rated report.",
      minutes: 25,
      objectives: [
        "Correlate supplied registration, DNS, archive, and image metadata indicators",
        "Separate verified facts from analytical hypotheses",
        "Deliver a structured, confidence-rated intelligence report with remediation recommendations",
      ],
      sections: [
        {
          heading: "Supplied fictional case dataset",
          paragraphs: [
            "A fictional university (`apex-uni.edu.test`) received reports of emails linking to `verify-apex-uni.test`. Supplied lab dataset: (1) **RDAP:** `verify-apex-uni.test` registered `2026-12-16T04:12:00Z` (1 day ago), (2) **DNS:** `A -> 203.0.113.50`, `NS -> ns1.rapid-kit.test`, `TXT -> none`, (3) **Archive:** No historical snapshots prior to `2026-12-16`, (4) **Supplied Screenshot EXIF:** `Software: HeadlessChrome`, `CreateDate: 2026-12-16T05:01:10Z`.",
          ],
          code: `Indicator Summary (Simulated Lab):\n  Domain:   verify-apex-uni.test (Age: 24h)\n  DNS:      203.0.113.50 | NS: ns1.rapid-kit.test | No SPF/DMARC\n  Archive:  Zero history prior to 2026-12-16\n  Related:  apex-portal-login.test also delegates to ns1.rapid-kit.test`,
        },
        {
          heading: "Assessment rubric & expected report",
          paragraphs: [
            "Your report must include: **1) Verified Facts** (24h domain age, `ns1.rapid-kit.test` delegation, zero archive history, shared custom NS with `apex-portal-login.test`), **2) Analytical Assessment & Confidence** (High confidence that `verify-apex-uni.test` is unauthorized lookalike infrastructure; Moderate confidence linking it to `apex-portal-login.test` via shared custom NS), and **3) Defensive Actions** (block domain in DNS/mail gateway, notify community, submit registrar abuse takedown).",
          ],
        },
      ],
      lab: {
        title: "Write the capstone intelligence brief",
        steps: [
          "Organize the supplied indicators into a UTC timeline (`04:12Z` registration -> `05:01Z` screenshot).",
          "Write 3 verified facts, 1 confidence-rated hypothesis, and 2 defensive actions.",
        ],
        expectedOutcome:
          "A concise, reproducible OSINT intelligence report separating facts from hypotheses.",
      },
      check: {
        question: "In this capstone, which combination of supplied indicators provides the strongest evidence that `verify-apex-uni.test` and `apex-portal-login.test` are related?",
        options: [
          "Both domains use HTTPS",
          "Both domains were newly registered and delegate to the same custom nameserver (`ns1.rapid-kit.test`)",
          "Both domains contain the letter 'a'",
          "Both domains have zero archive snapshots from 1995",
        ],
        correctIndex: 1,
        explanation:
          "Sharing a custom nameserver (`ns1.rapid-kit.test`) alongside matching recent registration timing is a strong infrastructure correlation.",
      },
    },
  ],
};
