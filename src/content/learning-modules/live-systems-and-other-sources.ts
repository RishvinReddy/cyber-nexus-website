import type { LearningModulePath } from "@/content/learning-modules/types";

export const liveSystemsAndOtherSources: LearningModulePath = {
  slug: "live-systems-and-other-sources",
  title: "Live Systems and Other Sources",
  level: "intermediate",
  category: "Digital Forensics",
  summary:
    "Expand an investigation across memory, Linux systems, network devices, mobile platforms, and cloud sources.",
  description:
    "Modern investigations rarely stop at a single Windows disk. This path covers volatile memory acquisition and Volatility analysis, Linux host forensics, network/proxy logs, mobile backup artifacts, and cloud control-plane audit trails.",
  prerequisites: ["Evidence Handling", "Linux System Basics"],
  outcomes: [
    "Capture and analyze RAM images using Volatility 3 process, network, and injection plugins",
    "Triage Linux auth logs, shell histories, systemd units, and cron jobs",
    "Extract indicators from firewall, DNS, and proxy logs",
    "Scope mobile backup and cloud IAM/audit-log investigations",
  ],
  labSafety:
    "Run all live-triage and log-parsing exercises on synthetic memory/log samples or an owned local VM.",
  modules: [
    {
      slug: "memory-acquisition-and-volatility",
      title: "Memory Acquisition & Volatility 3",
      description:
        "Inspect processes, network sockets, command lines, and injected memory regions in RAM dumps.",
      lessonSlugs: [
        "live-memory-acquisition-concepts",
        "volatility-pslist-pstree-cmdline",
        "volatility-netscan-and-handles",
        "detecting-hollowing-and-malfind",
      ],
    },
    {
      slug: "linux-host-forensics",
      title: "Linux Host Forensics",
      description:
        "Investigate auth logs, login records, shell history, and persistence on Linux hosts.",
      lessonSlugs: [
        "linux-auth-and-utmp-wtmp-logs",
        "bash-history-and-viminfo-artifacts",
        "linux-systemd-cron-and-ssh-keys",
        "proc-deleted-binaries-in-live-triage",
      ],
    },
    {
      slug: "network-and-mobile-sources",
      title: "Network Devices & Mobile Artifacts",
      description:
        "Examine firewall/DNS/proxy logs and understand iOS/Android backup forensics.",
      lessonSlugs: [
        "firewall-and-netflow-triage",
        "dns-and-web-proxy-logs",
        "mobile-acquisition-and-permissions",
        "sqlite-and-plist-in-mobile-backups",
      ],
    },
    {
      slug: "cloud-audit-and-capstone",
      title: "Cloud Audit Trails & Capstone",
      description:
        "Trace API calls, IAM role assumptions, and object-storage access in cloud logs.",
      lessonSlugs: [
        "cloud-control-plane-audit-logs",
        "iam-role-assumption-and-tokens",
        "object-storage-and-vpc-flow-logs",
        "multi-source-live-triage-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "live-memory-acquisition-concepts",
      title: "Acquiring Volatile Memory (RAM)",
      summary:
        "Capture physical memory safely to external storage with minimal memory footprint.",
      minutes: 12,
      objectives: [
        "Explain why RAM captures decrypted secrets, unlinked binaries, and active sockets",
        "Minimize footprint by writing memory dumps to external/network storage rather than the target disk",
      ],
      sections: [
        {
          heading: "Why Memory Matters",
          paragraphs: [
            "Fileless scripts, decrypted TLS session keys, and active process command lines often exist only in RAM. Capture memory with tools like LiME (Linux) or WinPmem (Windows) writing directly to an external or remote target.",
          ],
          code: `# Always write RAM capture outside the suspect OS disk to avoid overwriting unallocated blocks.`,
        },
      ],
      lab: {
        title: "Document a Memory Capture Plan",
        steps: [
          "List three artifacts present in RAM that may not exist on disk.",
          "Explain why storing the dump on the suspect's C:\\ drive harms disk evidence.",
        ],
        expectedOutcome: "Clean memory-capture operational checklist.",
      },
      check: {
        question: "Why should a live RAM dump never be written to the suspect system's own primary disk?",
        options: [
          "RAM dumps are always empty",
          "Writing gigabytes to the suspect disk overwrites unallocated clusters and alters filesystem state",
          "WinPmem forbids local paths",
          "Disks cannot store .raw files",
        ],
        correctIndex: 1,
        explanation:
          "Writing large dumps locally destroys deleted disk artifacts in unallocated space.",
      },
    },
    {
      slug: "volatility-pslist-pstree-cmdline",
      title: "Volatility 3: Process Trees & Command Lines",
      summary:
        "Spot hidden or anomalous processes by comparing pslist, psscan, pstree, and cmdline.",
      minutes: 14,
      objectives: [
        "Distinguish windows.pslist (linked list) from windows.psscan (pool tag scan)",
        "Inspect process arguments with windows.cmdline",
      ],
      sections: [
        {
          heading: "Cross-View Process Detection",
          paragraphs: [
            "pslist walks the OS active process list; psscan scans memory pools for EPROCESS structures—revealing recently exited or unlinked processes. Checking pstree and cmdline exposes unexpected parent-child relationships and encoded arguments.",
          ],
          code: `# vol -f mem.raw windows.pstree\n# vol -f mem.raw windows.cmdline`,
        },
      ],
      lab: {
        title: "Map Volatility 3 Process Plugins",
        steps: [
          "Compare what pslist, psscan, pstree, and cmdline each inspect.",
          "Explain what a process appearing in psscan but not pslist could indicate.",
        ],
        expectedOutcome: "Clear process-triage workflow for Volatility 3.",
      },
      check: {
        question: "Why run both pslist and psscan on a memory image?",
        options: [
          "pslist only shows Linux processes",
          "psscan can find terminated or unlinked EPROCESS structures missing from the active pslist",
          "psscan decrypts files",
          "pslist modifies the image",
        ],
        correctIndex: 1,
        explanation:
          "Comparing active list traversal against pool scanning catches exited or hidden processes.",
      },
    },
    {
      slug: "volatility-netscan-and-handles",
      title: "Volatility 3: Network Sockets & Open Handles",
      summary:
        "Link active or recently closed TCP/UDP endpoints back to owning PIDs.",
      minutes: 13,
      objectives: [
        "Use windows.netscan (or linux.sockstat) to inspect sockets and owning PIDs",
        "Inspect open file/mutex handles with windows.handles",
      ],
      sections: [
        {
          heading: "Connecting Network State to Processes",
          paragraphs: [
            "netscan extracts listening ports, established connections, and closed socket artifacts from memory, pairing each IP:port with its owning PID and process name.",
          ],
          code: `# vol -f mem.raw windows.netscan\n# vol -f mem.raw windows.handles --pid 1234`,
        },
      ],
      lab: {
        title: "Correlate PID Across Plugins",
        steps: [
          "Trace how an analyst pivots from an unfamiliar remote IP in netscan -> PID -> cmdline -> handles.",
          "Identify which handle types (File, Mutant, Key) help confirm malware/tool activity.",
        ],
        expectedOutcome: "PID-pivoting workflow across memory plugins.",
      },
      check: {
        question: "Which Volatility 3 plugin maps network sockets in Windows memory to their owning PIDs?",
        options: ["windows.pslist", "windows.netscan", "windows.malfind", "windows.envars"],
        correctIndex: 1,
        explanation:
          "windows.netscan enumerates TCP/UDP endpoints and associated process IDs.",
      },
    },
    {
      slug: "detecting-hollowing-and-malfind",
      title: "Detecting Injected Memory with malfind",
      summary:
        "Identify executable private memory regions (PAGE_EXECUTE_READWRITE) not backed by a disk DLL.",
      minutes: 14,
      objectives: [
        "Explain why legitimate code pages are usually image-backed rather than private RWX",
        "Use windows.malfind to flag suspicious RWX/injected regions for inspection",
      ],
      sections: [
        {
          heading: "Unbacked Executable Memory",
          paragraphs: [
            "Normal DLLs and EXEs are mapped from disk as image-backed sections. Process injection often allocates private memory with PAGE_EXECUTE_READWRITE (RWX) permissions containing shellcode or an unmapped PE header (MZ).",
          ],
          code: `# vol -f mem.raw windows.malfind`,
        },
      ],
      lab: {
        title: "Triage malfind Output",
        steps: [
          "List two clues inside malfind output (RWX protection + 'MZ' header or disassembly).",
          "Note why JIT engines (browsers, .NET) can also create legitimate RWX pages (false positives).",
        ],
        expectedOutcome: "Nuanced interpretation of malfind findings.",
      },
      check: {
        question: "What memory protection flag is commonly flagged by Volatility's malfind plugin?",
        options: ["PAGE_READONLY", "PAGE_EXECUTE_READWRITE (RWX) on private unbacked memory", "PAGE_NOACCESS", "MEM_FREE"],
        correctIndex: 1,
        explanation:
          "Unbacked private memory marked executable+writable is a classic indicator of code injection (with JITs as known false positives).",
      },
    },
    {
      slug: "linux-auth-and-utmp-wtmp-logs",
      title: "Linux Authentication & Login Records (auth.log, wtmp, btmp)",
      summary:
        "Audit SSH logins, sudo usage, and failed login bursts on Linux systems.",
      minutes: 13,
      objectives: [
        "Inspect /var/log/auth.log or /var/log/secure (and journalctl -u ssh)",
        "Query binary login logs with last (wtmp) and lastb (btmp)",
      ],
      sections: [
        {
          heading: "Text and Binary Login Trails",
          paragraphs: [
            "Linux records SSH logins, public-key fingerprints, and sudo escalations in /var/log/auth.log (Debian/Ubuntu) or /var/log/secure (RHEL), while /var/log/wtmp and /var/log/btmp store binary login/failure records readable via last and lastb.",
          ],
          code: `last -n 10\ngrep -E "Accepted|Failed" /var/log/auth.log 2>/dev/null | tail -n 10 || true`,
        },
      ],
      lab: {
        title: "Inspect Local Login History",
        steps: [
          "Run last -n 5 in your terminal to observe wtmp formatting.",
          "Explain the difference between wtmp (successful logins) and btmp (failed logins).",
        ],
        expectedOutcome: "Familiarity with Linux login audit trails.",
      },
      check: {
        question: "Which binary log file records failed login attempts on Linux (read with lastb)?",
        options: ["/var/log/wtmp", "/var/log/btmp", "/var/log/dmesg", "/var/log/cron"],
        correctIndex: 1,
        explanation:
          "btmp stores bad/failed login attempts; wtmp stores successful logins and reboots.",
      },
    },
    {
      slug: "bash-history-and-viminfo-artifacts",
      title: "Shell History, .viminfo & User Artifacts",
      summary:
        "Understand what ~/.bash_history and ~/.zsh_history reveal—and their limitations.",
      minutes: 12,
      objectives: [
        "Inspect ~/.bash_history, ~/.zsh_history, ~/.viminfo, and ~/.lesshst",
        "Remember that shell history can be truncated, disabled (HISTFILE=/dev/null), or buffered",
      ],
      sections: [
        {
          heading: "Useful Context, Never Complete Proof",
          paragraphs: [
            "Shell histories record interactive commands, and ~/.viminfo or ~/.local/share/nano/ record edited files and search patterns. However, an interactive shell can unset HISTFILE, so absence of a command in history does not prove it wasn't run.",
          ],
          code: `# Check: ~/.bash_history, ~/.zsh_history, ~/.viminfo, ~/.ssh/known_hosts`,
        },
      ],
      lab: {
        title: "Audit User-Profile Artifacts",
        steps: [
          "List four user-home dotfiles useful in Linux triage.",
          "Explain why ~/.ssh/known_hosts reveals outbound SSH destinations.",
        ],
        expectedOutcome: "Complete Linux user-profile artifact list.",
      },
      check: {
        question: "Why can an analyst NOT rely solely on ~/.bash_history to prove a user did not run a command?",
        options: [
          "Bash never writes history",
          "Users can unset HISTFILE, clear history, or run commands non-interactively",
          "History is encrypted with RSA",
          "Only root has .bash_history",
        ],
        correctIndex: 1,
        explanation:
          "Shell history is easily disabled or bypassed, so it must be corroborated with auditd/syslog/process logs.",
      },
    },
    {
      slug: "linux-systemd-cron-and-ssh-keys",
      title: "Linux Persistence: systemd, cron & authorized_keys",
      summary:
        "Audit scheduled tasks, systemd unit files, and SSH authorized keys.",
      minutes: 13,
      objectives: [
        "Check /etc/systemd/system/, ~/.config/systemd/user/, and /etc/cron*",
        "Inspect ~/.ssh/authorized_keys across all user home directories",
      ],
      sections: [
        {
          heading: "Where Persistence Hides on Linux",
          paragraphs: [
            "Check system and user systemd unit directories, /etc/crontab, /var/spool/cron/crontabs/, /etc/ld.so.preload, and every user's ~/.ssh/authorized_keys for unauthorized keys or forced commands.",
          ],
          code: `# Triage: ls -la /etc/systemd/system /etc/cron.d /var/spool/cron`,
        },
      ],
      lab: {
        title: "Inspect Local Cron & Systemd Paths",
        steps: [
          "List the systemd unit and cron directories on a Linux lab VM.",
          "Inspect your own ~/.ssh/authorized_keys (if present) to verify expected public keys.",
        ],
        expectedOutcome: "Verified Linux persistence inspection points.",
      },
      check: {
        question: "Which file grants passwordless SSH login access to a Linux user account?",
        options: ["~/.ssh/known_hosts", "~/.ssh/authorized_keys", "/etc/hosts", "/etc/fstab"],
        correctIndex: 1,
        explanation:
          "authorized_keys lists public keys permitted to authenticate as that user.",
      },
    },
    {
      slug: "proc-deleted-binaries-in-live-triage",
      title: "Inspecting /proc/<pid>/exe for Deleted Binaries",
      summary:
        "Recover or hash a running binary on Linux even after its file on disk was unlinked.",
      minutes: 13,
      objectives: [
        "Recognize '(deleted)' in ls -l /proc/<pid>/exe",
        "Hash or copy /proc/<pid>/exe safely during live Linux response",
      ],
      sections: [
        {
          heading: "Unlinked Doesn't Mean Gone While Running",
          paragraphs: [
            "On Linux, deleting an executable while it is still running removes its directory entry, yet the kernel keeps the inode alive until the process exits. ls -l /proc/<pid>/exe shows '(deleted)' and you can still read/hash the binary directly through /proc/<pid>/exe.",
          ],
          code: `# ls -l /proc/*/exe 2>/dev/null | grep '(deleted)'\n# sha256sum /proc/<pid>/exe`,
        },
      ],
      lab: {
        title: "Inspect /proc/$$/exe on Linux",
        steps: [
          "On a Linux shell, run ls -l /proc/$$/exe and ls -l /proc/$$/fd.",
          "Explain why /proc/<pid>/exe remains readable after rm.",
        ],
        expectedOutcome: "Understanding of kernel inode retention for running processes.",
      },
      check: {
        question: "What does 'ls -l /proc/4120/exe -> /tmp/agent (deleted)' mean on a live Linux host?",
        options: [
          "PID 4120 already exited",
          "The binary was unlinked from /tmp while still executing in memory, and its image is still accessible via /proc/4120/exe",
          "The filesystem is corrupted",
          "PID 4120 is a kernel thread",
        ],
        correctIndex: 1,
        explanation:
          "Linux retains unlinked inodes as long as a process holds an open reference or mapping.",
      },
    },
    {
      slug: "firewall-and-netflow-triage",
      title: "Firewall & NetFlow Telemetry Triage",
      summary:
        "Spot unusual egress connections, port sweeps, and volume spikes without full PCAPs.",
      minutes: 12,
      objectives: [
        "Read 5-tuple NetFlow records (src IP/port, dst IP/port, proto, bytes, packets)",
        "Identify beaconing or high-volume outbound transfers",
      ],
      sections: [
        {
          heading: "Metadata at Scale",
          paragraphs: [
            "Full packet capture is expensive to retain for months. NetFlow and firewall logs record session summaries (5-tuple, duration, byte counts), letting analysts spot unexpected outbound destinations or regular periodic beacons.",
          ],
          code: `# Flow summary: 10.0.1.25:51422 -> 198.51.100.40:443 TCP bytes_out=48200000`,
        },
      ],
      lab: {
        title: "Filter High-Byte Outbound Flows",
        steps: [
          "Write a 5-line Python/awk filter over sample flow rows to sort by bytes_out descending.",
          "Flag asymmetric flows where bytes_out dwarfs bytes_in.",
        ],
        expectedOutcome: "Ranked outbound flow summary.",
      },
      check: {
        question: "What does NetFlow record compared to full PCAP?",
        options: [
          "Decrypted TLS payloads",
          "Connection metadata (5-tuple, timestamps, byte/packet counts) without packet payloads",
          "Windows Registry keys",
          "Disk sectors",
        ],
        correctIndex: 1,
        explanation:
          "NetFlow summarizes network conversations without storing payload bytes.",
      },
    },
    {
      slug: "dns-and-web-proxy-logs",
      title: "DNS & Web Proxy Log Analysis",
      summary:
        "Trace domain lookups, HTTP methods, User-Agents, and status codes in perimeter logs.",
      minutes: 13,
      objectives: [
        "Correlate DNS query logs with subsequent HTTP/TLS proxy connections",
        "Spot unusual User-Agents, direct-to-IP requests, or high NXDOMAIN rates",
      ],
      sections: [
        {
          heading: "Following Name Resolution to Connections",
          paragraphs: [
            "Proxy logs show requested hostnames, URIs, User-Agents, and byte counts. Pairing them with DNS logs reveals whether a client queried a domain normally or connected directly to a raw IP address.",
          ],
          code: `# Look for: rare User-Agent strings, direct-IP HTTP requests, sudden NXDOMAIN spikes`,
        },
      ],
      lab: {
        title: "Correlate DNS and Proxy Timestamps",
        steps: [
          "Match a sample DNS A-record response with a proxy CONNECT log 1 second later.",
          "Identify why missing DNS queries before an external connection suggest hardcoded IPs or DoH.",
        ],
        expectedOutcome: "Combined DNS + proxy correlation logic.",
      },
      check: {
        question: "What might an outbound TLS connection to an IP address with NO preceding DNS query indicate?",
        options: [
          "Normal DHCP renewal",
          "A hardcoded IP address, cached IP, or alternate DNS channel (like DoH)",
          "A broken NIC",
          "NTP sync",
        ],
        correctIndex: 1,
        explanation:
          "Connections without local DNS resolution often use hardcoded IPs or encrypted/external DNS.",
      },
    },
    {
      slug: "mobile-acquisition-and-permissions",
      title: "Mobile Forensics: Acquisition Tiers & Permissions",
      summary:
        "Understand Android/iOS sandbox boundaries, logical backups vs. full-filesystem extractions.",
      minutes: 12,
      objectives: [
        "Compare logical backup, ADB/iTunes backup, and full-filesystem extraction",
        "Explain how per-app sandboxes and file-based encryption (FBE) limit access",
      ],
      sections: [
        {
          heading: "Encryption & Sandboxing on Mobile",
          paragraphs: [
            "Modern iOS and Android devices encrypt user data per-file using hardware-backed keys tied to the user's passcode. Standard logical backups exclude many sensitive app databases unless explicitly permitted.",
          ],
          code: `# Logical backup (user/app-permitted) vs. Full-Filesystem (specialized unlocked extraction)`,
        },
      ],
      lab: {
        title: "Compare Mobile Extraction Tiers",
        steps: [
          "List two differences between a logical mobile backup and a full-filesystem extraction.",
          "Note why passcode/consent state determines what keys are unlocked.",
        ],
        expectedOutcome: "Accurate scope of mobile forensic acquisitions.",
      },
      check: {
        question: "Why do standard mobile logical backups often miss certain app databases?",
        options: [
          "Phones do not use SQLite",
          "App sandboxes and backup-exclusion flags restrict which app data is included in logical backups",
          "Logical backups only capture RAM",
          "Mobile OSes have no filesystems",
        ],
        correctIndex: 1,
        explanation:
          "OS backup manifests allow apps to opt out of standard backups, requiring full-filesystem methods when authorized.",
      },
    },
    {
      slug: "sqlite-and-plist-in-mobile-backups",
      title: "Mobile SQLite Databases & Property Lists (plist)",
      summary:
        "Parse SQLite WAL files and Apple plist metadata found in mobile backups.",
      minutes: 13,
      objectives: [
        "Remember to include .sqlite-wal and .sqlite-shm alongside .sqlite files",
        "Convert Apple Cocoa/CoreData timestamps (seconds since 2001-01-01 UTC)",
      ],
      sections: [
        {
          heading: "Don't Forget WAL Files & Cocoa Epochs",
          paragraphs: [
            "Recent mobile messages or location rows often sit inside the Write-Ahead Log (-wal) before checkpointing into the main .sqlite file. Also watch for Apple Cocoa timestamps, which count seconds from 2001-01-01 UTC (add 978307200 to convert to Unix epoch).",
          ],
          code: `from datetime import datetime, timezone\ncocoa_ts = 758000000\nprint(datetime.fromtimestamp(cocoa_ts + 978307200, tz=timezone.utc))`,
        },
      ],
      lab: {
        title: "Convert an Apple Cocoa Timestamp",
        steps: [
          "Run the Cocoa-to-UTC conversion in Python.",
          "Explain why copying only db.sqlite without db.sqlite-wal can miss recent records.",
        ],
        expectedOutcome: "Accurate Cocoa timestamp conversion and WAL awareness.",
      },
      check: {
        question: "What epoch do Apple Cocoa / CoreData timestamps count seconds from?",
        options: ["1970-01-01", "1601-01-01", "2001-01-01 UTC", "1980-01-01"],
        correctIndex: 2,
        explanation:
          "Apple Cocoa/NSDate timestamps start at January 1, 2001 UTC (Unix + 978,307,200 seconds).",
      },
    },
    {
      slug: "cloud-control-plane-audit-logs",
      title: "Cloud Control-Plane Audit Logs",
      summary:
        "Investigate API calls, resource creation, and authentication in cloud audit trails.",
      minutes: 13,
      objectives: [
        "Read key JSON audit fields: eventTime, eventSource, eventName, sourceIPAddress, userIdentity",
        "Distinguish control-plane logs (API calls) from data-plane logs (object/DB reads)",
      ],
      sections: [
        {
          heading: "Every Cloud Action Is an API Call",
          paragraphs: [
            "In cloud environments (AWS CloudTrail, GCP Audit Logs, Azure Activity Logs), creating a VM, modifying a security group, or listing buckets leaves an immutable JSON audit record.",
          ],
          code: `{"eventTime":"2026-01-10T10:00Z","eventName":"CreateAccessKey","sourceIPAddress":"198.51.100.9"}`,
        },
      ],
      lab: {
        title: "Filter High-Risk Cloud API Events",
        steps: [
          "Parse a 3-event JSONL sample in Python and flag IAM/key-creation events.",
          "Extract userIdentity, eventName, and sourceIPAddress.",
        ],
        expectedOutcome: "Automated cloud audit-log filter.",
      },
      check: {
        question: "Which type of cloud log records API calls like CreateUser or ModifySecurityGroup?",
        options: ["VPC Flow Logs", "Control-plane audit logs (e.g., CloudTrail)", "Browser History", "Prefetch"],
        correctIndex: 1,
        explanation:
          "Control-plane audit logs record management API calls and identity context.",
      },
    },
    {
      slug: "iam-role-assumption-and-tokens",
      title: "Cloud IAM Role Assumption & Temporary Credentials",
      summary:
        "Trace AssumeRole chains and detect impossible-travel or unusual user-agent API usage.",
      minutes: 13,
      objectives: [
        "Track AssumeRole events linking a source identity to a temporary session",
        "Spot anomalous source IPs or CLI/SDK userAgent strings",
      ],
      sections: [
        {
          heading: "Following Identity Chains",
          paragraphs: [
            "Cloud workloads rely on short-lived STS tokens via AssumeRole. Linking the initial AssumeRole call to subsequent API calls made by that session ID reveals who actually triggered downstream actions.",
          ],
          code: `# Pivot on: userIdentity.sessionContext -> assumedRole -> subsequent API calls`,
        },
      ],
      lab: {
        title: "Trace an AssumeRole Session",
        steps: [
          "Link a sample AssumeRole event's response session name to two follow-up API events.",
          "Identify why short-lived STS tokens still require IP/User-Agent monitoring.",
        ],
        expectedOutcome: "End-to-end IAM session tracing.",
      },
      check: {
        question: "Why monitor sourceIPAddress and userAgent on temporary cloud STS credentials?",
        options: [
          "STS tokens never expire",
          "If a temporary token is leaked from an instance or CI runner, it may be used from an unexpected external IP or SDK",
          "Cloud logs lack timestamps",
          "STS tokens only work over FTP",
        ],
        correctIndex: 1,
        explanation:
          "Anomalous source IPs or CLI user agents indicate a workload's temporary credentials are being used outside its environment.",
      },
    },
    {
      slug: "object-storage-and-vpc-flow-logs",
      title: "Object-Storage Access & VPC Flow Logs",
      summary:
        "Combine data-plane bucket access logs with VPC flow metadata to scope data exposure.",
      minutes: 12,
      objectives: [
        "Enable and inspect data-plane object access logs (GetObject, ListObjects)",
        "Cross-check VPC flow logs for accepted/rejected traffic around an incident",
      ],
      sections: [
        {
          heading: "Answering 'What Data Was Touched?'",
          paragraphs: [
            "Control-plane logs often omit individual GetObject reads unless data-plane logging is enabled. Pairing object-access logs with VPC flow logs lets investigators verify whether sensitive objects were actually downloaded.",
          ],
          code: `# Control-plane: PutBucketPolicy | Data-plane: GetObject`,
        },
      ],
      lab: {
        title: "Distinguish Control-Plane vs. Data-Plane Events",
        steps: [
          "Classify PutBucketAcl, GetObject, ListBuckets, and DeleteObject into control-plane vs. data-plane.",
          "Explain why scoping data exposure requires data-plane logs.",
        ],
        expectedOutcome: "Clear cloud logging coverage model.",
      },
      check: {
        question: "Which event belongs to cloud object-storage DATA-PLANE logging?",
        options: ["CreateBucket", "PutBucketPolicy", "GetObject", "AssumeRole"],
        correctIndex: 2,
        explanation:
          "GetObject reads object contents (data plane), whereas bucket/IAM changes are control-plane operations.",
      },
    },
    {
      slug: "multi-source-live-triage-capstone",
      title: "Multi-Source Live Investigation Capstone",
      summary:
        "Pivot from a cloud API alert to a Linux host's /var/log/auth.log and memory netscan.",
      minutes: 16,
      objectives: [
        "Connect cloud audit, network flow, Linux host, and memory indicators",
        "Produce a concise, time-ordered multi-source triage summary",
      ],
      sections: [
        {
          heading: "Pivoting Across Layers",
          paragraphs: [
            "Real incidents cross boundaries: an unusual cloud login spawns a VM or SSH session, which shows up in auth.log, netscan, and VPC flow logs. Pivoting by UTC timestamp, IP, and PID ties the story together.",
          ],
          code: `# Pivot keys: UTC timestamp | IP address | PID | Identity/Session ID`,
        },
      ],
      lab: {
        title: "Correlate a 3-Source Incident Scenario",
        steps: [
          "Link a CloudTrail AssumeRole IP -> Linux auth.log SSH login -> Volatility netscan PID.",
          "Write a 4-bullet UTC summary citing each source explicitly.",
        ],
        expectedOutcome: "Cohesive multi-source triage summary.",
      },
      check: {
        question: "Which four pivot keys best connect cloud, network, host, and memory evidence?",
        options: [
          "Font size, browser theme, CPU fan speed, screen width",
          "UTC timestamp, IP address, identity/user, and process ID (PID)",
          "Only file extensions",
          "Local 12-hour clock without timezone",
        ],
        correctIndex: 1,
        explanation:
          "UTC time, IPs, identities, and PIDs link events reliably across disparate telemetry sources.",
      },
    },
  ],
};
