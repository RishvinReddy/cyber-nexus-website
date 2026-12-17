import type { LearningModulePath } from "@/content/learning-modules/types";

export const hostArtifacts: LearningModulePath = {
  slug: "host-artifacts",
  title: "Host Artifacts",
  level: "intermediate",
  category: "Digital Forensics",
  summary:
    "Examine Windows event records, registry artifacts, timestamps, and user activity during investigations.",
  description:
    "Operating systems leave rich behavioral footprints across event logs, Registry hives, execution caches, shell histories, and browser databases. This path teaches investigators how to interpret Windows and host-level artifacts accurately without overstating conclusions.",
  prerequisites: ["Evidence Handling", "Windows Host Basics"],
  outcomes: [
    "Correlate key Windows Event IDs across Security, System, and PowerShell logs",
    "Interpret Registry hives (SAM, SYSTEM, SOFTWARE, NTUSER.DAT) for execution and persistence",
    "Analyze Prefetch, Amcache, Shimcache, LNK, and Jump List execution evidence",
    "Build a unified host timeline from browser, filesystem, and log artifacts",
  ],
  labSafety:
    "Analyze exported sample event logs, Registry hives, and SQLite browser artifacts exclusively inside isolated lab folders.",
  modules: [
    {
      slug: "windows-event-log-analysis",
      title: "Windows Event Log (.evtx) Analysis",
      description:
        "Correlate authentication, process creation, and service installation events.",
      lessonSlugs: [
        "evtx-channels-and-structure",
        "logon-events-4624-4625-and-types",
        "process-creation-4688-and-sysmon",
        "service-and-task-events",
        "powershell-scriptblock-logging",
      ],
    },
    {
      slug: "windows-registry-forensics",
      title: "Windows Registry Forensics",
      description:
        "Inspect system configuration, USB history, Run keys, and user activity in offline hives.",
      lessonSlugs: [
        "registry-hive-files-and-lastwrite",
        "system-timezone-and-network-hives",
        "usb-device-history-usbstor",
        "userassist-and-recentdocs",
        "persistence-keys-and-services",
      ],
    },
    {
      slug: "execution-and-file-access-artifacts",
      title: "Execution & File-Access Artifacts",
      description:
        "Prove program execution and file access via Prefetch, Shimcache, LNK, and Shellbags.",
      lessonSlugs: [
        "prefetch-and-execution-counts",
        "shimcache-and-amcache",
        "lnk-files-and-jump-lists",
        "shellbags-and-folder-traversal",
      ],
    },
    {
      slug: "browsers-timelines-and-capstone",
      title: "Browser Artifacts, Timelines & Capstone",
      description:
        "Inspect SQLite browser artifacts and construct a super-timeline.",
      lessonSlugs: [
        "browser-sqlite-history-and-downloads",
        "super-timelines-and-plaso-concepts",
        "host-artifacts-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "evtx-channels-and-structure",
      title: "Windows Event Log Channels & Structure",
      summary:
        "Navigate Security, System, Application, and Operational .evtx logs stored in System32\\winevt\\Logs.",
      minutes: 12,
      objectives: [
        "Locate .evtx files and understand XML/record structure",
        "Check for Event ID 1102 / 104 indicating log clearing",
      ],
      sections: [
        {
          heading: "Where Windows Logs Live",
          paragraphs: [
            "Modern Windows stores binary XML event logs in C:\\Windows\\System32\\winevt\\Logs\\. Key channels include Security.evtx, System.evtx, Microsoft-Windows-PowerShell/Operational.evtx, and TaskScheduler/Operational.evtx.",
            "Always check for Event ID 1102 (Security log cleared) or 104 (System log cleared) early in triage.",
          ],
          code: `# Check PowerShell/Event Viewer or python-evtx on exported .evtx files`,
        },
      ],
      lab: {
        title: "Inventory Core EVTX Channels",
        steps: [
          "List the four primary .evtx channels for auth, services, PowerShell, and scheduled tasks.",
          "Note Event IDs 1102 and 104 as log-tampering indicators.",
        ],
        expectedOutcome: "Clear map of key Windows Event Log channels.",
      },
      check: {
        question: "Which Security Event ID indicates the Windows Security audit log was cleared?",
        options: ["4624", "1102", "7045", "4688"],
        correctIndex: 1,
        explanation:
          "Event ID 1102 records that the Security audit log was cleared (104 for System/other logs).",
      },
    },
    {
      slug: "logon-events-4624-4625-and-types",
      title: "Logon Events (4624, 4625) & Logon Types",
      summary:
        "Distinguish interactive console logins (Type 2), network logins (Type 3), and RDP (Type 10).",
      minutes: 14,
      objectives: [
        "Interpret Event ID 4624 (success) and 4625 (failed logon)",
        "Distinguish Logon Types 2, 3, 7, and 10",
      ],
      sections: [
        {
          heading: "Context Is in the Logon Type",
          paragraphs: [
            "Seeing Event 4624 alone only tells you an account logged on. Logon Type 2 means physical keyboard/console; Type 3 means network (SMB/WinRM); Type 7 means screen unlock; Type 10 means RemoteInteractive (RDP).",
          ],
          code: `# 4624 Type 3 + Source IP -> SMB/network access\n# 4624 Type 10 + Source IP -> RDP session`,
        },
      ],
      lab: {
        title: "Classify Sample Logon Events",
        steps: [
          "Map Logon Types 2, 3, 7, and 10 to their real-world access methods.",
          "Explain why a burst of 4625 events followed by one 4624 Type 10 warrants review.",
        ],
        expectedOutcome: "Accurate interpretation of 4624/4625 logon types.",
      },
      check: {
        question: "Which Windows Logon Type corresponds to a Remote Desktop (RDP) session?",
        options: ["Type 2", "Type 3", "Type 7", "Type 10"],
        correctIndex: 3,
        explanation:
          "Logon Type 10 (RemoteInteractive) indicates RDP/Terminal Services logons.",
      },
    },
    {
      slug: "process-creation-4688-and-sysmon",
      title: "Process Creation: Event 4688 & Sysmon Event 1",
      summary:
        "Trace parent-child process trees and command-line arguments.",
      minutes: 14,
      objectives: [
        "Inspect NewProcessName, ParentProcessName, and CommandLine in 4688 / Sysmon 1",
        "Spot anomalous parent-child pairs (e.g., winword.exe spawning powershell.exe)",
      ],
      sections: [
        {
          heading: "Parent-Child Lineage",
          paragraphs: [
            "Process Creation logs (Security 4688 when command-line auditing is enabled, or Sysmon Event 1) show what ran, its exact command line, and which parent process launched it.",
          ],
          code: `# Suspicious lineage example: WINWORD.EXE -> cmd.exe -> powershell.exe`,
        },
      ],
      lab: {
        title: "Analyze a Sample Process Tree",
        steps: [
          "Trace a 3-level process chain from explorer.exe vs. an office/PDF reader.",
          "Note why Sysmon Event 1 adds file hashes (SHA256) alongside command lines.",
        ],
        expectedOutcome: "Clear process-lineage triage criteria.",
      },
      check: {
        question: "Which Sysmon Event ID records new process creation with hashes and parent process details?",
        options: ["Event ID 1", "Event ID 3", "Event ID 11", "Event ID 22"],
        correctIndex: 0,
        explanation:
          "Sysmon Event ID 1 logs process creation (3 is network connection, 11 is file create, 22 is DNS query).",
      },
    },
    {
      slug: "service-and-task-events",
      title: "Service Installation (7045) & Scheduled Tasks (4698)",
      summary:
        "Detect persistence created via Windows services or Task Scheduler.",
      minutes: 13,
      objectives: [
        "Inspect System Event ID 7045 (A service was installed) and 4697",
        "Inspect Security Event ID 4698 (A scheduled task was created)",
      ],
      sections: [
        {
          heading: "Persistence Footprints in Logs",
          paragraphs: [
            "Installing a new Windows service writes Event ID 7045 in System.evtx with the ServiceName, ImagePath, and AccountName. Creating a scheduled task writes Security Event 4698 with the task XML definition.",
          ],
          code: `# System.evtx -> 7045 (New service)\n# Security.evtx -> 4698 (Scheduled task created)`,
        },
      ],
      lab: {
        title: "Review a Sample 7045 Service Record",
        steps: [
          "Inspect the key fields of Event 7045: ServiceName, ImagePath, ServiceType, StartType.",
          "Flag why an ImagePath pointing to C:\\Users\\Public\\ or cmd.exe /c is anomalous.",
        ],
        expectedOutcome: "Ability to spot suspicious service and task registrations.",
      },
      check: {
        question: "Which System Event ID indicates a new Windows service was installed?",
        options: ["4624", "7045", "1102", "4104"],
        correctIndex: 1,
        explanation:
          "Event ID 7045 in System.evtx records new service installations.",
      },
    },
    {
      slug: "powershell-scriptblock-logging",
      title: "PowerShell Script Block Logging (Event 4104)",
      summary:
        "Inspect decoded script blocks captured at execution time even when -EncodedCommand is used.",
      minutes: 13,
      objectives: [
        "Locate Event ID 4104 in Microsoft-Windows-PowerShell/Operational",
        "Explain why 4104 captures the de-obfuscated script block before execution",
      ],
      sections: [
        {
          heading: "Seeing Inside Obfuscated Scripts",
          paragraphs: [
            "Even if a command line launches powershell -EncodedCommand <base64>, Script Block Logging (Event ID 4104) records the actual PowerShell code blocks parsed by the engine.",
          ],
          code: `# Channel: Microsoft-Windows-PowerShell/Operational.evtx -> Event ID 4104`,
        },
      ],
      lab: {
        title: "Decode a Sample -EncodedCommand Locally",
        steps: [
          "Encode 'Write-Output CyberNexus' to UTF-16LE Base64 in Python.",
          "Decode it back with base64.b64decode(...).decode('utf-16le') as an analyst would.",
        ],
        expectedOutcome: "Clean UTF-16LE Base64 decoding for PowerShell command lines.",
      },
      check: {
        question: "Which text encoding does PowerShell -EncodedCommand expect inside Base64?",
        options: ["ASCII", "UTF-8", "UTF-16LE", "Latin-1"],
        correctIndex: 2,
        explanation:
          "PowerShell -EncodedCommand decodes Base64 as UTF-16LE (little-endian Unicode).",
      },
    },
    {
      slug: "registry-hive-files-and-lastwrite",
      title: "Registry Hive Files & Key LastWrite Timestamps",
      summary:
        "Map Windows Registry hives to their backing files on disk and read LastWrite timestamps.",
      minutes: 13,
      objectives: [
        "Map HKLM\\SYSTEM, SOFTWARE, SAM, SECURITY, and HKCU (NTUSER.DAT) to disk paths",
        "Explain that every Registry key (though not individual values) stores a LastWrite timestamp",
      ],
      sections: [
        {
          heading: "Offline Hive Locations",
          paragraphs: [
            "System hives (SAM, SECURITY, SOFTWARE, SYSTEM) live in C:\\Windows\\System32\\config\\. Each user's HKCU hive lives in C:\\Users\\<user>\\NTUSER.DAT (plus UsrClass.dat for Shellbags).",
          ],
          code: `# Offline hives: C:\\Windows\\System32\\config\\{SAM,SYSTEM,SOFTWARE,SECURITY}`,
        },
      ],
      lab: {
        title: "Map Hives to Disk Paths",
        steps: [
          "List the on-disk path for SAM, SYSTEM, SOFTWARE, and a user's NTUSER.DAT.",
          "Note that LastWrite timestamps apply to Registry keys, not individual values.",
        ],
        expectedOutcome: "Accurate map of offline Registry hive files.",
      },
      check: {
        question: "Where is a user's HKCU Registry hive stored on disk?",
        options: [
          "C:\\Windows\\System32\\config\\HKCU",
          "C:\\Users\\<username>\\NTUSER.DAT",
          "C:\\ProgramData\\user.reg",
          "C:\\Windows\\win.ini",
        ],
        correctIndex: 1,
        explanation:
          "Each user profile stores its HKCU hive in NTUSER.DAT inside their profile directory.",
      },
    },
    {
      slug: "system-timezone-and-network-hives",
      title: "System Identity, Timezone & Network Profiles",
      summary:
        "Determine hostname, OS timezone offset, and past Wi-Fi/network connections from SYSTEM & SOFTWARE.",
      minutes: 13,
      objectives: [
        "Read ActiveTimeBias and TimeZoneKeyName from SYSTEM\\CurrentControlSet\\Control\\TimeZoneInformation",
        "Inspect SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\NetworkList\\Profiles",
      ],
      sections: [
        {
          heading: "Establish Context Before Timeline Correlation",
          paragraphs: [
            "Before comparing local-time artifacts against UTC logs, check the host's configured timezone in SYSTEM\\ControlSet001\\Control\\TimeZoneInformation. Also check NetworkList\\Profiles in SOFTWARE for historical SSIDs and FirstConnect/LastConnect timestamps.",
          ],
          code: `# SYSTEM\\Select\\Current -> identifies active ControlSet001/002`,
        },
      ],
      lab: {
        title: "Trace ControlSet Selection",
        steps: [
          "Explain why offline SYSTEM hives have ControlSet001/002 instead of CurrentControlSet.",
          "Show how SYSTEM\\Select\\Current tells you which ControlSet was active.",
        ],
        expectedOutcome: "Accurate offline ControlSet resolution.",
      },
      check: {
        question: "In an offline SYSTEM Registry hive, how do you know whether ControlSet001 or ControlSet002 was active?",
        options: [
          "Always pick ControlSet002",
          "Check the value of SYSTEM\\Select\\Current",
          "Check NTUSER.DAT",
          "Look at Prefetch",
        ],
        correctIndex: 1,
        explanation:
          "CurrentControlSet is a live symlink; offline, SYSTEM\\Select\\Current holds the active ControlSet number.",
      },
    },
    {
      slug: "usb-device-history-usbstor",
      title: "USB Storage History (USBSTOR & MountPoints2)",
      summary:
        "Track removable drives connected to a host using vendor, serial number, and drive letters.",
      minutes: 14,
      objectives: [
        "Inspect SYSTEM\\ControlSet001\\Enum\\USBSTOR for vendor, product, and serial",
        "Correlate MountedDevices and NTUSER.DAT\\MountPoints2 to see which user accessed a volume",
      ],
      sections: [
        {
          heading: "Correlating Physical Devices to Users",
          paragraphs: [
            "USBSTOR records every USB mass-storage device's friendly name and serial number. Correlating the serial/GUID with SYSTEM\\MountedDevices and NTUSER.DAT\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\MountPoints2 links a physical thumb drive to a specific user account.",
          ],
          code: `# USBSTOR -> device serial | MountedDevices -> drive letter | MountPoints2 -> user`,
        },
      ],
      lab: {
        title: "Correlate USB Artifacts Across Three Keys",
        steps: [
          "Trace the 3-step chain: USBSTOR (device) -> MountedDevices (volume GUID) -> MountPoints2 (user).",
          "Note what a '&' in the second character of a USB serial implies (OS-generated, not hardware serial).",
        ],
        expectedOutcome: "Complete USB correlation workflow.",
      },
      check: {
        question: "Which Registry key links a mounted volume GUID to a specific user's profile?",
        options: [
          "SAM\\Domains",
          "NTUSER.DAT\\...\\Explorer\\MountPoints2",
          "SYSTEM\\Select",
          "SOFTWARE\\Classes",
        ],
        correctIndex: 1,
        explanation:
          "MountPoints2 inside NTUSER.DAT records volume GUIDs accessed by that specific user.",
      },
    },
    {
      slug: "userassist-and-recentdocs",
      title: "UserAssist & RecentDocs Activity",
      summary:
        "Decode ROT13-obfuscated GUI execution counts and recently opened documents in NTUSER.DAT.",
      minutes: 13,
      objectives: [
        "Explain UserAssist tracking of GUI-launched programs (ROT13-encoded names, run count, last run)",
        "Inspect RecentDocs MRU lists for recently opened filenames",
      ],
      sections: [
        {
          heading: "User-Initiated Activity",
          paragraphs: [
            "UserAssist (in NTUSER.DAT) tracks GUI applications launched via Explorer, storing run counts and last-run timestamps with ROT13-encoded key names. RecentDocs tracks files opened via Windows Explorer or standard Open/Save dialogs.",
          ],
          code: `import codecs\nprint(codecs.decode("P:\\\\Hfref\\\\nyvpr\\\\gbbyf.rkr", "rot_13"))`,
        },
      ],
      lab: {
        title: "Decode a Sample UserAssist Entry",
        steps: [
          "Decode 'P:\\\\Hfref\\\\nyvpr\\\\gbbyf.rkr' using Python codecs.decode(..., 'rot_13').",
          "Note that UserAssist tracks GUI launches, not necessarily background CLI commands.",
        ],
        expectedOutcome: "Decoded UserAssist path and scope understanding.",
      },
      check: {
        question: "What simple encoding does Windows UserAssist apply to stored executable path names?",
        options: ["AES-128", "ROT13", "Base64", "Hex"],
        correctIndex: 1,
        explanation:
          "UserAssist encodes value names with ROT13.",
      },
    },
    {
      slug: "persistence-keys-and-services",
      title: "Registry Persistence Locations",
      summary:
        "Audit Run/RunOnce keys, Services, Winlogon, and Image File Execution Options.",
      minutes: 13,
      objectives: [
        "Check HKLM/HKCU Run and RunOnce keys",
        "Inspect Services\\<name>\\ImagePath and Winlogon Shell/Userinit values",
      ],
      sections: [
        {
          heading: "Common Autostart Locations",
          paragraphs: [
            "Investigators routinely inspect SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run (both HKLM and NTUSER.DAT), SYSTEM\\ControlSet001\\Services, and Winlogon\\Userinit/Shell for unauthorized persistence.",
          ],
          code: `# Check: Run, RunOnce, Services\\*\\ImagePath, Winlogon\\Userinit`,
        },
      ],
      lab: {
        title: "Build a Registry Persistence Triage List",
        steps: [
          "List four Registry paths checked during persistence triage.",
          "Explain how comparing Key LastWrite timestamps helps pinpoint when persistence was added.",
        ],
        expectedOutcome: "Structured Registry persistence checklist.",
      },
      check: {
        question: "Which Registry value under Services\\<ServiceName> specifies the binary executed when the service starts?",
        options: ["DisplayName", "ImagePath", "Description", "StartType"],
        correctIndex: 1,
        explanation: "ImagePath defines the executable path and arguments for the service.",
      },
    },
    {
      slug: "prefetch-and-execution-counts",
      title: "Prefetch (.pf) Execution Evidence",
      summary:
        "Prove program execution, run counts, and referenced files using C:\\Windows\\Prefetch.",
      minutes: 14,
      objectives: [
        "Read Prefetch filename structure (<EXE>-<HASH>.pf)",
        "Extract run count, up to 8 last-run timestamps, and loaded DLL/file references",
      ],
      sections: [
        {
          heading: "Strong Proof of Execution",
          paragraphs: [
            "On Windows workstations where Prefetch is enabled, running an executable creates a .pf file in C:\\Windows\\Prefetch\\. It records the executable name, run count, up to eight recent execution timestamps, and files/directories touched during startup.",
          ],
          code: `# Example: PYTHON.EXE-3A1B2C4D.pf -> run count + last 8 timestamps + file refs`,
        },
      ],
      lab: {
        title: "Interpret a Prefetch Record",
        steps: [
          "List the three key data points stored inside a .pf file.",
          "Explain why a missing .pf file does NOT prove an executable never ran (e.g., disabled on Server editions).",
        ],
        expectedOutcome: "Balanced interpretation of Prefetch presence and absence.",
      },
      check: {
        question: "What does a .pf file in C:\\Windows\\Prefetch\\ provide strong evidence of?",
        options: [
          "The file was deleted without running",
          "The executable ran on the host, along with run count and recent execution timestamps",
          "The user's plaintext password",
          "DNS query responses",
        ],
        correctIndex: 1,
        explanation:
          "Prefetch files are generated when executables launch and store run counts and timestamps.",
      },
    },
    {
      slug: "shimcache-and-amcache",
      title: "Shimcache (AppCompatCache) & Amcache",
      summary:
        "Distinguish binary presence/compatibility caching from confirmed execution.",
      minutes: 13,
      objectives: [
        "Locate Shimcache in SYSTEM\\ControlSet001\\Control\\Session Manager\\AppCompatCache",
        "Locate Amcache.hve and note SHA-1 hash storage for indexed executables",
      ],
      sections: [
        {
          heading: "Careful Attribution: Presence vs. Execution",
          paragraphs: [
            "Shimcache tracks executable paths and $STANDARD_INFORMATION modified times (note: entries can be populated by folder browsing or OS compatibility checks, not solely execution, and flush on shutdown).",
            "Amcache.hve stores executable paths alongside SHA-1 hashes, helping identify renamed binaries.",
          ],
          code: `# Amcache.hve -> path + SHA-1 | Shimcache -> path + file modified time`,
        },
      ],
      lab: {
        title: "Contrast Prefetch, Shimcache, and Amcache",
        steps: [
          "Create a 3-row table comparing what each artifact proves (execution vs. presence/hash).",
          "Explain why Amcache's SHA-1 hash is valuable even if a binary was deleted.",
        ],
        expectedOutcome: "Accurate evidentiary weight assigned to each cache.",
      },
      check: {
        question: "Which artifact stores SHA-1 hashes of indexed Windows executables?",
        options: ["Prefetch", "Amcache.hve", "MountPoints2", "UserAssist"],
        correctIndex: 1,
        explanation:
          "Amcache.hve records executable metadata including SHA-1 hashes.",
      },
    },
    {
      slug: "lnk-files-and-jump-lists",
      title: "LNK Shortcut Files & Jump Lists",
      summary:
        "Recover original file paths, volume serial numbers, and MAC addresses from .lnk artifacts.",
      minutes: 13,
      objectives: [
        "Locate user Recent .lnk files and AutomaticDestinations Jump Lists",
        "Extract target path, target MACB timestamps, and volume serial from .lnk metadata",
      ],
      sections: [
        {
          heading: "Evidence of Files That No Longer Exist",
          paragraphs: [
            "When a user opens a file—even on a removed USB drive or deleted network share—Windows creates an .lnk shortcut in %APPDATA%\\Microsoft\\Windows\\Recent\\. That .lnk embeds the target's path, size, timestamps, and volume serial number.",
          ],
          code: `# %APPDATA%\\Microsoft\\Windows\\Recent\\*.lnk\n# %APPDATA%\\Microsoft\\Windows\\Recent\\AutomaticDestinations\\`,
        },
      ],
      lab: {
        title: "List Metadata Inside an .lnk File",
        steps: [
          "List four fields embedded in a Windows .lnk shortcut.",
          "Explain how .lnk files prove a file existed on a removable drive even after unplugging it.",
        ],
        expectedOutcome: "Clear understanding of .lnk and Jump List forensic value.",
      },
      check: {
        question: "Why are .lnk files in a user's Recent folder valuable if the target file was on a USB drive?",
        options: [
          "They store the entire file contents",
          "They preserve the target path, size, timestamps, and volume serial number even after the USB is removed",
          "They contain the BIOS password",
          "They log TLS keys",
        ],
        correctIndex: 1,
        explanation:
          "Shortcut files retain rich target metadata after the original volume is disconnected.",
      },
    },
    {
      slug: "shellbags-and-folder-traversal",
      title: "Shellbags & Folder Access History",
      summary:
        "Track folders browsed in Windows Explorer—even deleted or removable directories—via UsrClass.dat.",
      minutes: 12,
      objectives: [
        "Locate Shellbags in UsrClass.dat (BagMRU / Bags)",
        "Use Shellbags to show a user navigated into a specific directory",
      ],
      sections: [
        {
          heading: "Remembering Explorer Views",
          paragraphs: [
            "Windows saves folder view preferences (icon size, sort order) in UsrClass.dat\\Local Settings\\Software\\Microsoft\\Windows\\Shell\\BagMRU. This leaves a hierarchical record of directories a user opened in Explorer, even after the folder is deleted.",
          ],
          code: `# UsrClass.dat -> BagMRU / Bags (Explorer folder traversal)`,
        },
      ],
      lab: {
        title: "Distinguish Shellbags From RecentDocs",
        steps: [
          "Contrast what Shellbags prove (folder browsing) vs. RecentDocs (file opening).",
          "Identify which hive stores Shellbags (UsrClass.dat).",
        ],
        expectedOutcome: "Accurate interpretation of Shellbag records.",
      },
      check: {
        question: "What user activity do Windows Shellbags primarily evidence?",
        options: [
          "PowerShell commands",
          "Directories navigated/viewed by the user in Windows Explorer",
          "TCP port scans",
          "Windows updates",
        ],
        correctIndex: 1,
        explanation:
          "Shellbags store Explorer folder-view state for directories the user browsed.",
      },
    },
    {
      slug: "browser-sqlite-history-and-downloads",
      title: "Browser SQLite Artifacts (History & Downloads)",
      summary:
        "Query Chromium History SQLite tables safely to reconstruct visits and downloads.",
      minutes: 14,
      objectives: [
        "Convert WebKit/Chromium microsecond timestamps (since 1601-01-01) to UTC",
        "Query urls, visits, and downloads tables in a copied History SQLite DB",
      ],
      sections: [
        {
          heading: "WebKit Epoch Conversion",
          paragraphs: [
            "Chromium-based browsers store History in SQLite using WebKit timestamps: microseconds since 1601-01-01 UTC. Subtracting 11644473600 seconds after dividing by 1,000,000 converts them cleanly to Unix epoch.",
          ],
          code: `from datetime import datetime, timezone\n\nwebkit_ts = 13380000000000000\nunix_ts = (webkit_ts / 1_000_000) - 11644473600\nprint(datetime.fromtimestamp(unix_ts, tz=timezone.utc))`,
        },
      ],
      lab: {
        title: "Convert WebKit Timestamps in Python",
        steps: [
          "Run the WebKit-to-UTC conversion snippet in Python.",
          "Remember to copy the SQLite History + WAL files before querying if a browser is open.",
        ],
        expectedOutcome: "Accurate UTC timestamps from Chromium SQLite.",
      },
      check: {
        question: "What epoch do Chromium/WebKit SQLite timestamps count microseconds from?",
        options: ["1970-01-01", "1601-01-01 UTC", "2000-01-01", "1900-01-01"],
        correctIndex: 1,
        explanation:
          "WebKit/Windows FILETIME timestamps count from January 1, 1601 UTC.",
      },
    },
    {
      slug: "super-timelines-and-plaso-concepts",
      title: "Super-Timelines & Pivot Analysis",
      summary:
        "Merge filesystem, Registry, EVTX, and browser timestamps into one chronological view.",
      minutes: 13,
      objectives: [
        "Understand how tools like Plaso (log2timeline) normalize heterogeneous timestamps to UTC",
        "Pivot around a suspicious timestamp window rather than reading millions of rows blindly",
      ],
      sections: [
        {
          heading: "Time-Window Pivoting",
          paragraphs: [
            "A full host super-timeline can contain millions of rows. Analysts anchor on a known pivot event (such as a malicious download or Event 4624/7045) and inspect +/- 5 minutes around it to reconstruct the exact sequence of actions.",
          ],
          code: `# Normalize all sources to UTC -> Anchor on pivot event -> Inspect +/- window`,
        },
      ],
      lab: {
        title: "Sort Mixed Timestamps to UTC",
        steps: [
          "Write a small Python script normalizing one ISO-8601 +05:30 timestamp and one WebKit timestamp to UTC.",
          "Sort them chronologically to simulate timeline merging.",
        ],
        expectedOutcome: "Clean UTC-normalized mini timeline.",
      },
      check: {
        question: "Why must all artifacts be normalized to UTC before building a super-timeline?",
        options: [
          "UTC uses fewer bytes",
          "Different logs and artifacts store local time, UTC, or custom epochs; normalizing prevents ordering errors",
          "Plaso only runs in London",
          "SQLite rejects local time",
        ],
        correctIndex: 1,
        explanation:
          "Mixing timezones without normalization scrambles chronological event order.",
      },
    },
    {
      slug: "host-artifacts-capstone",
      title: "Host Artifact Correlation Capstone",
      summary:
        "Correlate browser download, LNK, Prefetch, and Event 4688/7045 clues into a cohesive finding.",
      minutes: 16,
      objectives: [
        "Link download -> execution -> persistence across independent host artifacts",
        "State conclusions conservatively based strictly on observed evidence",
      ],
      sections: [
        {
          heading: "Corroboration Over Single Artifacts",
          paragraphs: [
            "Strong host investigations corroborate across artifacts: browser downloads (SQLite + Zone.Identifier) -> execution (Prefetch + Event 4688) -> persistence (Event 7045 + Registry Run/Services).",
          ],
          code: `# Corroboration chain: Download (SQLite/ADS) -> Run (Prefetch/4688) -> Persist (7045/Registry)`,
        },
      ],
      lab: {
        title: "Reconstruct a 4-Step Host Sequence",
        steps: [
          "Order four sample artifact timestamps (Browser download, Prefetch .pf, Event 7045, Event 4624 Type 10) into a UTC timeline.",
          "Write a 3-sentence factual summary stating only what each artifact proves.",
        ],
        expectedOutcome: "Defensible, corroborated host investigation summary.",
      },
      check: {
        question: "Which artifact pair best corroborates that a downloaded program was actually executed?",
        options: [
          "Browser History + Prefetch (.pf) / Process Creation (4688)",
          "Shellbags + Wallpaper image",
          "TimeZoneInformation + SAM",
          "Event 1102 + MountPoints2",
        ],
        correctIndex: 0,
        explanation:
          "Browser History/ADS shows origin; Prefetch and Event 4688 corroborate execution.",
      },
    },
  ],
};
