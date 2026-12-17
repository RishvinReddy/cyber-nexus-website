import type { LearningModulePath } from "@/content/learning-modules/types";

export const windowsHostBasics: LearningModulePath = {
  slug: "windows-host-basics",
  title: "Windows Host Basics",
  level: "beginner",
  category: "Operating Systems",
  summary:
    "Navigate PowerShell, Windows Registry, services, scheduled tasks, and event logs.",
  description:
    "Understand the core administrative and security-inspection surfaces of Windows hosts. Learn PowerShell object pipelines, NTFS permissions, Registry hives, Windows services, Scheduled Tasks, and Windows Event Logs.",
  prerequisites: [
    "Basic computer literacy",
    "Access to a Windows VM or familiarity with CLI concepts",
  ],
  outcomes: [
    "Use PowerShell cmdlets and pipelines to inspect system state",
    "Understand Windows user accounts, groups, and NTFS ACLs",
    "Navigate Registry hives, Windows services, and Scheduled Tasks",
    "Read key Windows Event Log channels (Security, System, Application)",
  ],
  labSafety:
    "Perform inspection commands in read-only mode on your own Windows lab VM. Do not edit HKLM Registry keys or system services without snapshots.",
  modules: [
    {
      slug: "powershell-and-accounts",
      title: "PowerShell & Windows Accounts",
      description: "Object-based CLI, local users, groups, and NTFS permissions.",
      lessonSlugs: [
        "powershell-object-pipeline",
        "windows-users-and-groups",
        "ntfs-permissions-and-icacls",
      ],
    },
    {
      slug: "registry-services-and-tasks",
      title: "Registry, Services & Scheduled Tasks",
      description: "Inspecting Windows configuration stores and background execution.",
      lessonSlugs: [
        "windows-registry-hives",
        "windows-services-and-sc",
        "scheduled-tasks-and-startup",
      ],
    },
    {
      slug: "event-logs-and-network",
      title: "Event Logs & Network Inspection",
      description: "Reading Event Viewer / Get-WinEvent and mapping sockets.",
      lessonSlugs: [
        "windows-event-logs-basics",
        "windows-network-and-process-audit",
      ],
    },
  ],
  lessons: [
    {
      slug: "powershell-object-pipeline",
      title: "The PowerShell Object Pipeline",
      summary:
        "Use PowerShell Verb-Noun cmdlets to inspect structured system objects.",
      minutes: 14,
      objectives: [
        "Understand PowerShell Verb-Noun naming (Get-Process, Get-Service)",
        "Filter and select object properties cleanly",
      ],
      sections: [
        {
          heading: "Objects Instead of Raw Text",
          paragraphs: [
            "Unlike traditional Unix shells that pass plain text lines between commands, PowerShell passes structured .NET objects. Instead of parsing columns with awk, you filter directly on named properties using Where-Object and Select-Object.",
          ],
          code: `# List top 5 processes by CPU time
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU`,
        },
      ],
      lab: {
        title: "Practice PowerShell Object Filtering",
        steps: [
          "In a Windows PowerShell prompt (or PowerShell Core), run Get-Process | Select-Object -First 5 Name, Id.",
          "Pipe Get-Service | Where-Object Status -eq 'Running' | Select-Object -First 5 Name, DisplayName.",
        ],
        expectedOutcome:
          "Clean formatted tables of running processes and services.",
      },
      check: {
        question:
          "What is the primary difference between PowerShell pipelines and classic Unix text pipelines?",
        options: [
          "PowerShell has no pipes",
          "PowerShell passes structured .NET objects rather than plain text streams",
          "PowerShell only runs on Linux",
          "PowerShell cannot filter output",
        ],
        correctIndex: 1,
        explanation:
          "PowerShell cmdlets emit and consume .NET objects, enabling property-based filtering without fragile text parsing.",
      },
    },
    {
      slug: "windows-users-and-groups",
      title: "Windows Local Users, Groups, and SIDs",
      summary:
        "Inspect local accounts, Administrators group membership, and Security Identifiers (SIDs).",
      minutes: 13,
      objectives: [
        "List local users and Administrators group members",
        "Understand what a Security Identifier (SID) and UAC integrity level represent",
      ],
      sections: [
        {
          heading: "Identities and Privileges on Windows",
          paragraphs: [
            "Windows identifies principals using unique Security Identifiers (SIDs). Even an administrator account runs standard applications at Medium integrity unless elevated via User Account Control (UAC) to High integrity.",
          ],
          code: `whoami /all
Get-LocalUser
Get-LocalGroupMember -Group "Administrators"`,
        },
      ],
      lab: {
        title: "Inspect Current User Privileges",
        steps: [
          "On a Windows VM, run whoami /priv and whoami /groups.",
          "Observe whether the current shell runs at Medium or High Mandatory Level.",
        ],
        expectedOutcome:
          "Clear visibility into group memberships, privileges, and integrity level.",
      },
      check: {
        question:
          "Which command displays the current user's SID, group memberships, and assigned privileges on Windows?",
        options: ["ipconfig /all", "whoami /all", "dir /a", "netstat -ano"],
        correctIndex: 1,
        explanation:
          "whoami /all outputs the user SID, group SIDs, integrity level, and token privileges.",
      },
    },
    {
      slug: "ntfs-permissions-and-icacls",
      title: "NTFS Permissions and icacls",
      summary:
        "Read Access Control Lists (ACLs) on Windows files and folders using icacls.",
      minutes: 14,
      objectives: [
        "Read icacls permission flags (F, M, RX, W)",
        "Identify inherited vs explicit permissions",
      ],
      sections: [
        {
          heading: "Understanding Windows ACLs",
          paragraphs: [
            "Windows NTFS uses Discretionary Access Control Lists (DACLs) made of Access Control Entries (ACEs). In icacls output, (F) means Full control, (M) Modify, (RX) Read & Execute, and (I) indicates an inherited permission.",
          ],
          code: `icacls C:\\Users\\Public`,
        },
      ],
      lab: {
        title: "Inspect ACLs on a Local Test Folder",
        steps: [
          "Create a temporary directory in your Windows lab and run icacls on it.",
          "Identify which principals hold (F) vs (RX) permissions.",
        ],
        expectedOutcome: "Ability to read icacls output accurately.",
      },
      check: {
        question:
          "In icacls output, what does the permission flag (F) signify?",
        options: [
          "File hidden",
          "Full control",
          "Failed check",
          "Read-only",
        ],
        correctIndex: 1,
        explanation:
          "(F) stands for Full control, granting read, write, execute, delete, and permission-change rights.",
      },
    },
    {
      slug: "windows-registry-hives",
      title: "Windows Registry Hives & Keys",
      summary:
        "Understand HKLM, HKCU, and common configuration/startup Registry paths.",
      minutes: 14,
      objectives: [
        "Explain the purpose of HKLM and HKCU hives",
        "Query Registry keys read-only from PowerShell or reg query",
      ],
      sections: [
        {
          heading: "Hierarchical Configuration Database",
          paragraphs: [
            "The Windows Registry stores OS, service, and user configuration. HKEY_LOCAL_MACHINE (HKLM) applies system-wide; HKEY_CURRENT_USER (HKCU) applies to the signed-in user.",
            "Standard Run keys (such as HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run) define programs launched at sign-in.",
          ],
          code: `Get-ItemProperty -Path "HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"`,
        },
      ],
      lab: {
        title: "Query a Startup Run Key Read-Only",
        steps: [
          "On a Windows VM, run reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run.",
          "List the configured startup values without modifying any entry.",
        ],
        expectedOutcome:
          "Safe read-only inspection of user startup entries in the Registry.",
      },
      check: {
        question:
          "Which Registry root hive stores configuration specific to the currently signed-in user?",
        options: ["HKLM", "HKCU", "HKCR", "HKCC"],
        correctIndex: 1,
        explanation:
          "HKEY_CURRENT_USER (HKCU) holds per-user settings, whereas HKEY_LOCAL_MACHINE (HKLM) holds machine-wide configuration.",
      },
    },
    {
      slug: "windows-services-and-sc",
      title: "Windows Services & Service Binaries",
      summary:
        "Inspect background Windows services, startup types, and ImagePath binaries.",
      minutes: 14,
      objectives: [
        "Query service status and binary paths with sc.exe or Get-CimInstance",
        "Recognize service accounts (LocalSystem, LocalService, NetworkService)",
      ],
      sections: [
        {
          heading: "Background Daemons on Windows",
          paragraphs: [
            "Windows services run in the background, often as LocalSystem (NT AUTHORITY\\SYSTEM). Inspecting Win32_Service reveals each service's Name, State, StartMode, StartName, and PathName.",
          ],
          code: `Get-CimInstance Win32_Service | Select-Object -First 10 Name, State, StartMode, StartName, PathName`,
        },
      ],
      lab: {
        title: "Inspect a Standard Windows Service",
        steps: [
          "Run sc qc wuauserv (or Get-Service wuauserv) on a Windows lab VM.",
          "Note its BINARY_PATH_NAME and SERVICE_START_NAME.",
        ],
        expectedOutcome:
          "Clear reading of service configuration and execution account.",
      },
      check: {
        question:
          "Which built-in Windows service account holds the highest local system privileges?",
        options: [
          "Guest",
          "NT AUTHORITY\\SYSTEM (LocalSystem)",
          "IIS_IUSRS",
          "Remote Desktop Users",
        ],
        correctIndex: 1,
        explanation:
          "NT AUTHORITY\\SYSTEM (LocalSystem) has full unrestricted access to local Windows resources.",
      },
    },
    {
      slug: "scheduled-tasks-and-startup",
      title: "Scheduled Tasks & Startup Locations",
      summary:
        "Audit Windows Scheduled Tasks using schtasks and Get-ScheduledTask.",
      minutes: 13,
      objectives: [
        "List non-Microsoft or custom scheduled tasks",
        "Inspect task actions and run-as principals",
      ],
      sections: [
        {
          heading: "Task Scheduler Auditing",
          paragraphs: [
            "Scheduled Tasks automate maintenance and updates—and are also a primary area reviewed during host audits. Reviewing TaskPath, Actions, and Principal shows what runs, when, and with whose privileges.",
          ],
          code: `Get-ScheduledTask | Where-Object {$_.State -ne 'Disabled'} | Select-Object -First 10 TaskName, TaskPath, State`,
        },
      ],
      lab: {
        title: "List Active Scheduled Tasks",
        steps: [
          "On a Windows VM, run schtasks /query /fo TABLE | more.",
          "Identify at least two tasks and verify their Next Run Time and Status.",
        ],
        expectedOutcome: "Familiarity with reading Scheduled Task listings.",
      },
      check: {
        question:
          "Which PowerShell cmdlet lists Windows Scheduled Tasks?",
        options: [
          "Get-ScheduledTask",
          "Get-CronTab",
          "Get-TaskList",
          "Get-RegistryTask",
        ],
        correctIndex: 0,
        explanation:
          "Get-ScheduledTask queries the Windows Task Scheduler for registered tasks.",
      },
    },
    {
      slug: "windows-event-logs-basics",
      title: "Windows Event Logs Fundamentals",
      summary:
        "Query Security, System, and Application logs with Get-WinEvent.",
      minutes: 14,
      objectives: [
        "Distinguish Security, System, and Application log channels",
        "Recognize key Security Event IDs (4624, 4625, 4688)",
      ],
      sections: [
        {
          heading: "Key Security Event IDs",
          paragraphs: [
            "Windows Event Logs record structured XML events. Common Security channel Event IDs include 4624 (successful logon), 4625 (failed logon), and 4688 (process creation, when enabled).",
          ],
          code: `Get-WinEvent -LogName System -MaxEvents 10 | Select-Object TimeCreated, Id, LevelDisplayName, Message`,
        },
      ],
      lab: {
        title: "Query Recent System Events",
        steps: [
          "Run Get-WinEvent -LogName System -MaxEvents 5 on a Windows lab VM.",
          "Note the Event ID, ProviderName, and TimeCreated fields.",
        ],
        expectedOutcome:
          "Ability to extract recent structured events from PowerShell.",
      },
      check: {
        question:
          "In the Windows Security Event Log, what do Event IDs 4624 and 4625 represent?",
        options: [
          "USB insertion and removal",
          "Successful account logon (4624) and failed account logon (4625)",
          "Windows Update reboot and shutdown",
          "Firewall rule deletion",
        ],
        correctIndex: 1,
        explanation:
          "4624 records a successful logon session, while 4625 records a failed logon attempt.",
      },
    },
    {
      slug: "windows-network-and-process-audit",
      title: "Windows Network & Process Correlation",
      summary:
        "Map listening TCP/UDP ports to owning PIDs using Get-NetTCPConnection and netstat.",
      minutes: 14,
      objectives: [
        "Correlate OwningProcess PIDs in Get-NetTCPConnection to Get-Process",
        "Identify netstat -ano output columns",
      ],
      sections: [
        {
          heading: "Correlating Sockets to Processes",
          paragraphs: [
            "Both netstat -ano and PowerShell's Get-NetTCPConnection expose the OwningProcess PID for every listening and established socket, letting you trace connections back to executables.",
          ],
          code: `Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess`,
        },
      ],
      lab: {
        title: "Audit Listening TCP Ports on Windows",
        steps: [
          "Run Get-NetTCPConnection -State Listen | Select-Object -First 10 LocalAddress, LocalPort, OwningProcess.",
          "Look up one OwningProcess PID with Get-Process -Id <PID>.",
        ],
        expectedOutcome:
          "Confirmed mapping between a listening port and its Windows executable.",
      },
      check: {
        question:
          "Which netstat flags display numeric addresses/ports along with the owning PID on Windows?",
        options: ["-r", "-ano", "-s", "-e"],
        correctIndex: 1,
        explanation:
          "-a shows all connections/listeners, -n displays numeric addresses/ports, and -o includes the owning PID.",
      },
    },
  ],
};
