import type { LearningModulePath } from "@/content/learning-modules/types";

export const crossSourceCases: LearningModulePath = {
  slug: "cross-source-cases",
  title: "Cross-Source Cases",
  level: "advanced",
  category: "Digital Forensics",
  summary:
    "Correlate disk, host, network, and log evidence to develop defensible investigative findings.",
  description:
    "Individual artifacts rarely tell the whole story—and misinterpreting a single timestamp can lead to false conclusions. This advanced path teaches investigative methodology: hypothesis testing, clock-skew normalization, corroborating host and network evidence, and writing clear, defensible reports.",
  prerequisites: ["Host Artifacts", "Live Systems and Other Sources", "Packet Captures"],
  outcomes: [
    "Formulate and test competing hypotheses against multi-source evidence",
    "Normalize clock skew and timezone offsets across heterogeneous logs",
    "Corroborate host execution/persistence with network PCAP/proxy telemetry",
    "Write factual, limitation-aware forensic reports separating observation from inference",
  ],
  labSafety:
    "Conduct all correlation and timeline exercises on synthetic multi-source case bundles inside isolated lab directories.",
  modules: [
    {
      slug: "investigative-methodology-and-time",
      title: "Investigative Methodology & Time Normalization",
      description:
        "Structure hypotheses and resolve timezone/clock-skew discrepancies.",
      lessonSlugs: [
        "scoping-and-competing-hypotheses",
        "clock-skew-and-timezone-normalization",
        "assessing-artifact-reliability",
      ],
    },
    {
      slug: "host-to-network-correlation",
      title: "Host-to-Network Correlation",
      description:
        "Link endpoint artifacts directly to PCAP, DNS, and proxy timelines.",
      lessonSlugs: [
        "correlating-browser-downloads-with-pcap",
        "linking-process-execution-to-outbound-flows",
        "detecting-lateral-movement-across-hosts",
        "email-headers-and-phishing-triage",
      ],
    },
    {
      slug: "anti-forensics-and-gaps",
      title: "Detecting Tampering & Evidence Gaps",
      description:
        "Spot timestomping, log clearing, and missing telemetry without overclaiming.",
      lessonSlugs: [
        "spotting-timestomping-and-log-gaps",
        "handling-missing-or-overwritten-evidence",
        "separating-facts-from-inferences",
      ],
    },
    {
      slug: "defensible-reporting-capstone",
      title: "Defensible Reporting & Case Capstone",
      description:
        "Assemble a complete multi-source timeline, IOC table, and executive brief.",
      lessonSlugs: [
        "writing-reproducible-ioc-tables",
        "executive-vs-technical-findings",
        "cross-source-investigation-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "scoping-and-competing-hypotheses",
      title: "Scoping & Testing Competing Hypotheses",
      summary:
        "Avoid confirmation bias by testing both malicious and benign explanations for every anomaly.",
      minutes: 13,
      objectives: [
        "Frame clear investigative questions before diving into raw logs",
        "Test alternative benign explanations (admin scripts, backups, updates)",
      ],
      sections: [
        {
          heading: "Science Over Storytelling",
          paragraphs: [
            "Confirmation bias makes an analyst cherry-pick logs that fit an initial hunch. Instead, list competing hypotheses (e.g., authorized admin automation vs. unauthorized access) and look for evidence that would falsify each.",
          ],
          code: `# Good question: "Which account and source IP initiated service X at 14:02 UTC?"`,
        },
      ],
      lab: {
        title: "Write Two Competing Hypotheses",
        steps: [
          "Given an alert 'PowerShell ran at 02:15 UTC on host WIN-04', write one benign and one malicious hypothesis.",
          "List two artifacts that would distinguish between them.",
        ],
        expectedOutcome: "Balanced hypothesis-testing plan.",
      },
      check: {
        question: "Why test competing benign hypotheses during an investigation?",
        options: [
          "To slow down response",
          "To avoid confirmation bias and false attribution of legitimate admin or automated activity",
          "Because logs are always wrong",
          "To delete old alerts",
        ],
        correctIndex: 1,
        explanation:
          "Testing benign explanations prevents mistaking scheduled maintenance or admin tools for an incident.",
      },
    },
    {
      slug: "clock-skew-and-timezone-normalization",
      title: "Clock Skew & Timezone Normalization",
      summary:
        "Detect and adjust for unsynchronized host clocks when merging logs from multiple devices.",
      minutes: 14,
      objectives: [
        "Measure clock skew using a shared external anchor (e.g., NTP, TLS handshake, or HTTP Date)",
        "Record raw timestamps alongside normalized UTC timestamps",
      ],
      sections: [
        {
          heading: "Never Overwrite Raw Timestamps",
          paragraphs: [
            "If a firewall clock is 4 minutes ahead of a Windows workstation, raw timestamps make an outbound connection appear to happen *before* the user clicked a link. Measure skew against a trusted reference and add a separate 'UTC Corrected' column without erasing the raw value.",
          ],
          code: `# Keep both: raw_ts="14:04:12 +00:00" | skew="-240s" | corrected_utc="14:00:12Z"`,
        },
      ],
      lab: {
        title: "Compute and Apply a Clock-Skew Offset",
        steps: [
          "Given a host log at 10:05:30Z and a matching NTP/TLS reference at 10:02:00Z, compute the +210s skew.",
          "Adjust three host events to corrected UTC while keeping raw timestamps.",
        ],
        expectedOutcome: "Consistent corrected UTC timeline with preserved raw values.",
      },
      check: {
        question: "When adjusting timestamps for a host's 3-minute clock skew, what should you preserve in your notes?",
        options: [
          "Only the adjusted timestamp",
          "Both the original raw timestamp and the documented skew adjustment",
          "Only the local timezone name",
          "Neither—round to the nearest hour",
        ],
        correctIndex: 1,
        explanation:
          "Preserving raw timestamps plus the documented offset keeps the analysis auditable and reproducible.",
      },
    },
    {
      slug: "assessing-artifact-reliability",
      title: "Assessing Evidentiary Weight & Reliability",
      summary:
        "Rank artifacts by how easily they can be spoofed, overwritten, or misinterpreted.",
      minutes: 12,
      objectives: [
        "Contrast kernel-maintained artifacts with user-modifiable files",
        "Weight corroborated multi-source evidence higher than a single isolated clue",
      ],
      sections: [
        {
          heading: "Not All Artifacts Carry Equal Weight",
          paragraphs: [
            "A user can edit ~/.bash_history or call SetFileTime to alter NTFS $STANDARD_INFORMATION. By contrast, remote firewall logs, NTFS $FILE_NAME kernel timestamps, and cryptographic hashes provide stronger corroboration.",
          ],
          code: `# Higher confidence = multiple independent sources (host + network + identity)`,
        },
      ],
      lab: {
        title: "Rank Four Artifacts by Tamper Resistance",
        steps: [
          "Rank: remote SIEM/firewall log, ~/.bash_history, NTFS $STANDARD_INFORMATION, Amcache SHA-1.",
          "Justify why off-host logs resist local host tampering.",
        ],
        expectedOutcome: "Clear reliability hierarchy for mixed evidence.",
      },
      check: {
        question: "Why are centralized off-host logs (e.g., remote firewall/SIEM) valuable during host compromise investigations?",
        options: [
          "They contain full RAM dumps",
          "Local host tampering or log clearing cannot retroactively erase events already shipped off-host",
          "They never have clock skew",
          "They store Prefetch files",
        ],
        correctIndex: 1,
        explanation:
          "Once forwarded off-host, logs survive local log-clearing on the compromised endpoint.",
      },
    },
    {
      slug: "correlating-browser-downloads-with-pcap",
      title: "Correlating Browser Downloads With PCAP & Proxy Logs",
      summary:
        "Trace a downloaded file from DNS lookup -> HTTP/TLS transfer -> Zone.Identifier -> disk hash.",
      minutes: 14,
      objectives: [
        "Match browser History timestamps and URLs to proxy/PCAP streams",
        "Verify file integrity across network capture and host disk via SHA-256",
      ],
      sections: [
        {
          heading: "End-to-End File Provenance",
          paragraphs: [
            "When a suspicious binary appears on a workstation, correlate browser History, Zone.Identifier ADS, and network proxy/PCAP logs to establish exact origin URL, download time, and bytes transferred.",
          ],
          code: `# DNS query -> Proxy/PCAP stream -> Browser History -> Zone.Identifier -> Disk SHA-256`,
        },
      ],
      lab: {
        title: "Build a 5-Step Download Provenance Chain",
        steps: [
          "Map each of the 5 artifacts above to the specific question it answers (who, when, from where, what bytes).",
          "Explain how SHA-256 links an HTTP-extracted object to a file on disk.",
        ],
        expectedOutcome: "Complete provenance chain from network to disk.",
      },
      check: {
        question: "How do you prove a binary carved from HTTP PCAP traffic is identical to a binary found on a host?",
        options: [
          "Compare filenames only",
          "Compare their SHA-256 cryptographic hashes",
          "Compare file extensions",
          "Compare creation dates only",
        ],
        correctIndex: 1,
        explanation:
          "Matching SHA-256 digests prove bit-for-bit identity between the transferred payload and disk file.",
      },
    },
    {
      slug: "linking-process-execution-to-outbound-flows",
      title: "Linking Process Execution to Outbound Network Flows",
      summary:
        "Pair host process-creation (4688/Sysmon) and netscan data with firewall egress logs.",
      minutes: 14,
      objectives: [
        "Correlate Sysmon Event 1 + Event 3 (or Volatility netscan) with firewall 5-tuples",
        "Confirm which local binary initiated an external connection",
      ],
      sections: [
        {
          heading: "Connecting Endpoint to Perimeter",
          paragraphs: [
            "A firewall log shows 10.0.2.15:54321 -> 203.0.113.10:443, but does not know which program opened the socket. Matching source IP, source port, and UTC timestamp to Sysmon Event 3 or memory netscan identifies the exact executable and PID.",
          ],
          code: `# Firewall 5-tuple + UTC time <-> Sysmon Event 3 (Image, ProcessId, SourcePort)`,
        },
      ],
      lab: {
        title: "Match a Firewall 5-Tuple to Host Telemetry",
        steps: [
          "Match a sample firewall row (src_port=54321, dst=203.0.113.10:443) to a Sysmon Event 3 record.",
          "Pivot from Sysmon Event 3's ProcessGuid back to Event 1 for the command line.",
        ],
        expectedOutcome: "Exact command line linked to external network flow.",
      },
      check: {
        question: "Which Sysmon Event ID logs network connections with process image and source/destination ports?",
        options: ["Event ID 1", "Event ID 3", "Event ID 7", "Event ID 11"],
        correctIndex: 1,
        explanation:
          "Sysmon Event ID 3 records TCP/UDP network connections and the owning process.",
      },
    },
    {
      slug: "detecting-lateral-movement-across-hosts",
      title: "Tracing Lateral Movement Across Hosts",
      summary:
        "Follow Type 3/10 logons, SMB/WinRM/SSH sessions, and remote service creation between hosts.",
      minutes: 15,
      objectives: [
        "Pair outbound connection on Host A with inbound Event 4624 (Type 3/10) on Host B",
        "Correlate remote execution footprints (Event 7045, 4698, or SSH auth.log)",
      ],
      sections: [
        {
          heading: "Source Host + Destination Host = Confirmed Hop",
          paragraphs: [
            "Lateral movement leaves mirrored footprints: Host A shows an outbound SMB (445), WinRM (5985/5986), RDP (3389), or SSH (22) connection, while Host B records an inbound 4624 Type 3/10 (or sshd Accepted) from Host A's IP.",
          ],
          code: `# Host A outbound 445/3389/22 <-> Host B inbound 4624 (Type 3/10) or auth.log`,
        },
      ],
      lab: {
        title: "Map a 2-Host Lateral Hop",
        steps: [
          "Trace a sample hop from Workstation-01 to Server-02 using 4624 Type 3 and Event 7045.",
          "Verify that source IP on Server-02 matches Workstation-01.",
        ],
        expectedOutcome: "Confirmed cross-host lateral movement timeline.",
      },
      check: {
        question: "Which combination of events on a destination Windows server most strongly indicates remote SMB/service execution?",
        options: [
          "4624 Type 2 + Shellbags",
          "4624 Type 3 from another internal host followed shortly by Event 7045 (Service Installed)",
          "Browser History + Zone.Identifier",
          "USBSTOR + TimeZoneInformation",
        ],
        correctIndex: 1,
        explanation:
          "Network logon (Type 3) followed by new service creation (7045) is a classic remote-service execution pattern.",
      },
    },
    {
      slug: "email-headers-and-phishing-triage",
      title: "Email Headers & Authentication Triage",
      summary:
        "Read Received chains bottom-to-top and verify SPF, DKIM, and DMARC results.",
      minutes: 13,
      objectives: [
        "Trace Received headers chronologically from bottom (origin) to top (recipient)",
        "Interpret Authentication-Results (SPF, DKIM, DMARC) vs. spoofed From display names",
      ],
      sections: [
        {
          heading: "Headers Tell the Delivery Path",
          paragraphs: [
            "Mail servers prepend Received headers at the top, so the true delivery path reads from bottom to top. Check Authentication-Results (SPF, DKIM, DMARC) rather than trusting the user-facing From display name.",
          ],
          code: `# Read Received: headers bottom -> top; check Authentication-Results: spf=pass dkim=pass dmarc=pass`,
        },
      ],
      lab: {
        title: "Inspect Sample Email Headers",
        steps: [
          "Order three Received headers from earliest hop to final inbox delivery.",
          "Compare Return-Path, From, and Authentication-Results.",
        ],
        expectedOutcome: "Accurate email header hop and auth analysis.",
      },
      check: {
        question: "In what order should 'Received:' headers in an email be read to trace the earliest origin hop?",
        options: ["Top to bottom", "Bottom to top", "Alphabetically", "Randomly"],
        correctIndex: 1,
        explanation:
          "Each mail relay prepends its Received header at the top, so the earliest hop is at the bottom.",
      },
    },
    {
      slug: "spotting-timestomping-and-log-gaps",
      title: "Spotting Timestomping & Log Tampering",
      summary:
        "Detect manipulated timestamps by comparing $STANDARD_INFORMATION against $FILE_NAME and $UsnJrnl.",
      minutes: 14,
      objectives: [
        "Compare NTFS $STANDARD_INFORMATION vs. $FILE_NAME timestamps",
        "Identify Event 1102 / 104 and sudden silent gaps in continuous logs",
      ],
      sections: [
        {
          heading: "Inconsistencies Reveal Tampering",
          paragraphs: [
            "User-mode timestomping updates $STANDARD_INFORMATION (shown by Explorer/dir) to look old, yet $FILE_NAME (updated by the kernel) and $UsnJrnl retain the real creation time. Likewise, Event 1102 or abrupt logging gaps signal log clearing.",
          ],
          code: `# Red flag: $STANDARD_INFORMATION Created (2020) << $FILE_NAME Created (2026)`,
        },
      ],
      lab: {
        title: "Spot a Timestomped Entry",
        steps: [
          "Compare sample $SI Created=2019-05-01 vs. $FN Created=2026-01-10.",
          "Explain why $SI earlier than $FN (and earlier than OS install date) indicates manipulation.",
        ],
        expectedOutcome: "Clear detection rule for NTFS timestomping.",
      },
      check: {
        question: "Which NTFS attribute pair helps detect user-mode timestomping?",
        options: [
          "Zone.Identifier vs. Prefetch",
          "$STANDARD_INFORMATION vs. $FILE_NAME timestamps",
          "SAM vs. SYSTEM",
          "wtmp vs. btmp",
        ],
        correctIndex: 1,
        explanation:
          "Standard APIs modify $STANDARD_INFORMATION while kernel-managed $FILE_NAME retains the true creation time.",
      },
    },
    {
      slug: "handling-missing-or-overwritten-evidence",
      title: "Handling Evidence Gaps & Log Retention Limits",
      summary:
        "Document what cannot be proven when logs rolled over or telemetry was disabled.",
      minutes: 12,
      objectives: [
        "Check log retention windows (earliest/latest event timestamps) before concluding 'no activity'",
        "State explicit evidence boundaries and limitations in findings",
      ],
      sections: [
        {
          heading: "Absence of Evidence != Evidence of Absence",
          paragraphs: [
            "If Security.evtx only holds the last 48 hours due to a 20 MB size cap, finding no events from last week means the log rolled over—not that nothing happened. Always record the earliest and latest available timestamp for every log source.",
          ],
          code: `# Log coverage: Security.evtx covers 2026-01-08T12:00Z to 2026-01-10T12:00Z (48h)`,
        },
      ],
      lab: {
        title: "Document Log Coverage Windows",
        steps: [
          "Review a simulated case where Security.evtx covers 48 hours while an incident began 5 days ago.",
          "Write a clear limitation statement explaining what can and cannot be concluded.",
        ],
        expectedOutcome: "Honest, limitation-aware forensic statement.",
      },
      check: {
        question: "Before concluding 'zero failed logins occurred last week' from Security.evtx, what must you check first?",
        options: [
          "The monitor resolution",
          "The earliest timestamp in Security.evtx to confirm the log actually covers last week",
          "The user's wallpaper",
          "Whether Python is installed",
        ],
        correctIndex: 1,
        explanation:
          "Circular event logs overwrite older entries; you must verify coverage dates before making negative claims.",
      },
    },
    {
      slug: "separating-facts-from-inferences",
      title: "Separating Observed Facts From Analytical Inferences",
      summary:
        "Write clear forensic prose that distinguishes direct observations from reasoned conclusions.",
      minutes: 12,
      objectives: [
        "Label direct observations (e.g., 'Event 4624 Type 10 recorded from IP X') separately from inferences",
        "Express confidence levels (high/medium/low) grounded in corroborating sources",
      ],
      sections: [
        {
          heading: "Precision Builds Credibility",
          paragraphs: [
            "Instead of writing 'The attacker stole the database', write: 'Observed: account svc_app authenticated via Type 3 from 10.0.4.8 at 03:12Z, followed by 420 MB outbound transfer in firewall logs. Assessment (high confidence): unauthorized bulk data transfer.'",
          ],
          code: `# Structure: [Observed Fact + Source] -> [Corroboration] -> [Assessment + Confidence]`,
        },
      ],
      lab: {
        title: "Rewrite an Overstated Claim",
        steps: [
          "Rewrite 'User Bob definitely hacked the server' into an observed-fact + assessment statement.",
          "Cite two concrete log artifacts and note any remaining alternative explanation.",
        ],
        expectedOutcome: "Professional, defensible investigative phrasing.",
      },
      check: {
        question: "Which phrasing best meets forensic reporting standards?",
        options: [
          "'The hacker obviously used malware.'",
          "'Event 7045 recorded service SvcX with ImagePath C:\\Public\\a.exe at 14:02Z (System.evtx).'",
          "'We think maybe something bad happened last month.'",
          "'All logs were fine.'",
        ],
        correctIndex: 1,
        explanation:
          "Citing the exact artifact, timestamp, and source keeps statements factual and verifiable.",
      },
    },
    {
      slug: "writing-reproducible-ioc-tables",
      title: "Building Reproducible Indicator (IOC) Tables",
      summary:
        "Document SHA-256 hashes, defanged URLs/IPs, and timestamps safely for defenders.",
      minutes: 12,
      objectives: [
        "Defang malicious URLs/IPs (hxxp://, example[.]com) in written reports",
        "Include indicator type, SHA-256/value, first/last seen UTC, and source artifact",
      ],
      sections: [
        {
          heading: "Safe, Actionable Indicators",
          paragraphs: [
            "Defanging URLs (hxxps://malicious[.]example/a) prevents accidental clicks in ticketing systems or emails. Every IOC row should list type, value, UTC first/last seen, and the exact source artifact where it was observed.",
          ],
          code: `def defang(url: str) -> str:\n    return url.replace("http", "hxxp").replace(".", "[.]")`,
        },
      ],
      lab: {
        title: "Format a 3-Row Defanged IOC Table",
        steps: [
          "Defang a sample URL and IPv4 address using Python.",
          "Include SHA-256, first-seen UTC, and source log name for each row.",
        ],
        expectedOutcome: "Clean, safe-to-share IOC table.",
      },
      check: {
        question: "Why are external URLs and domains 'defanged' (e.g., hxxp://bad[.]example) in incident reports?",
        options: [
          "To encrypt them",
          "To prevent chat apps, email clients, or readers from accidentally clicking or resolving live links",
          "To shorten the report",
          "To make regex fail",
        ],
        correctIndex: 1,
        explanation:
          "Defanging disables auto-linking and accidental clicks while keeping the indicator human-readable.",
      },
    },
    {
      slug: "executive-vs-technical-findings",
      title: "Executive Summary vs. Technical Appendix",
      summary:
        "Tailor incident summaries for leadership decisions while keeping technical proof intact.",
      minutes: 12,
      objectives: [
        "Summarize scope, impact, containment status, and root cause concisely for decision-makers",
        "Keep full timelines, hashes, and command outputs in the technical appendix",
      ],
      sections: [
        {
          heading: "Two Audiences, One Truth",
          paragraphs: [
            "Leadership needs impact, affected systems, containment status, and next actions in half a page. Engineers and auditors need exact UTC timelines, hashes, and query commands in the technical appendix.",
          ],
          code: `# Section 1: Executive Summary (Impact, Scope, Actions)\n# Section 2: Technical Timeline, Artifacts & IOCs`,
        },
      ],
      lab: {
        title: "Draft a 4-Sentence Executive Summary",
        steps: [
          "Summarize a simulated phishing -> host execution -> containment case in 4 concise sentences.",
          "Verify it states confirmed facts without technical jargon overload.",
        ],
        expectedOutcome: "Clear executive summary paired with technical appendix.",
      },
      check: {
        question: "What belongs in the Executive Summary rather than the Technical Appendix?",
        options: [
          "Full 500-line hex dumps",
          "Concise scope, business/system impact, root cause, and containment/remediation status",
          "Raw SQLite queries",
          "Individual MFT entry numbers",
        ],
        correctIndex: 1,
        explanation:
          "Executives need impact, scope, and remediation decisions; raw technical artifacts belong in the appendix.",
      },
    },
    {
      slug: "cross-source-investigation-capstone",
      title: "Full Cross-Source Case Capstone",
      summary:
        "Correlate email, proxy/PCAP, Windows EVTX, Prefetch, and clock skew into a defensible final report.",
      minutes: 18,
      objectives: [
        "Normalize timestamps across 4 sources with a documented clock skew",
        "Produce a factual timeline, defanged IOC table, and explicit evidence-gap note",
      ],
      sections: [
        {
          heading: "Putting the Whole Investigation Together",
          paragraphs: [
            "A complete cross-source case report weaves together initial vector (email/browser), network transfer (DNS/proxy/PCAP), host execution (Prefetch/4688), persistence (7045/Registry), and honest gap analysis.",
          ],
          code: `# Deliverables: Normalized UTC Timeline + IOC Table + Fact/Inference Separation + Gap Note`,
        },
      ],
      lab: {
        title: "Assemble a Complete Mini Case Report",
        steps: [
          "Combine 5 synthetic events (Email, DNS/Proxy, Browser Download, Prefetch, Event 7045) with one +60s clock-skew correction.",
          "Write the final UTC timeline, defanged IOC table, and 1-sentence coverage limitation.",
        ],
        expectedOutcome: "Complete, defensible cross-source forensic report.",
      },
      check: {
        question: "What makes a cross-source forensic report truly defensible?",
        options: [
          "Using only one log source",
          "Normalized UTC timestamps, corroborated multi-source evidence, separated facts/inferences, and documented limitations",
          "Omitting raw timestamps",
          "Guessing attacker intent without artifacts",
        ],
        correctIndex: 1,
        explanation:
          "Corroboration, reproducible timestamps, factual precision, and explicit limitations make findings defensible.",
      },
    },
  ],
};
