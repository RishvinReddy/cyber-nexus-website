import type { LearningModulePath } from "@/content/learning-modules/types";

export const windowsPrivilegeEscalation: LearningModulePath = {
  slug: "windows-privilege-escalation",
  title: "Windows Privilege Escalation",
  level: "intermediate",
  category: "Operating Systems",
  summary:
    "Inspect Windows service permissions, unquoted paths, token privileges, Registry settings, and scheduled tasks.",
  description:
    "Learn how Windows authorization, token privileges, service binaries, and ACLs work—and how misconfigurations such as writable service executables, unquoted service paths, AlwaysInstallElevated, and over-privileged service tokens weaken host security.",
  prerequisites: [
    "Completion of Windows Host Basics",
    "Familiarity with PowerShell, icacls, and Windows services",
  ],
  outcomes: [
    "Audit Windows token privileges (SeImpersonatePrivilege, SeDebugPrivilege)",
    "Identify unquoted service paths and weak service/binary ACLs",
    "Check AlwaysInstallElevated and AutoLogon Registry misconfigurations",
    "Audit Scheduled Task permissions and harden Windows configurations",
  ],
  labSafety:
    "Perform all audits on your own Windows lab VM. Do not test privilege-escalation techniques on university, corporate, or shared systems.",
  modules: [
    {
      slug: "tokens-and-acls",
      title: "Windows Tokens & Service Permissions",
      description: "Token privileges, service ACLs, and binary permissions.",
      lessonSlugs: [
        "token-privileges-overview",
        "service-binary-and-dacl-permissions",
        "unquoted-service-paths",
      ],
    },
    {
      slug: "registry-and-tasks",
      title: "Registry, Installers & Scheduled Tasks",
      description: "AlwaysInstallElevated, stored credentials, and task ACLs.",
      lessonSlugs: [
        "always-install-elevated-risk",
        "stored-credentials-and-autologon",
        "scheduled-task-binary-auditing",
        "dll-search-order-basics",
      ],
    },
    {
      slug: "uac-and-hardening",
      title: "UAC, Patch Posture & Hardening",
      description: "Understanding UAC boundaries, patch audits, and Windows remediation.",
      lessonSlugs: [
        "uac-integrity-levels",
        "windows-patch-posture",
        "windows-hardening-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "token-privileges-overview",
      title: "Auditing Windows Token Privileges",
      summary:
        "Understand whoami /priv and why SeImpersonatePrivilege or SeDebugPrivilege are high-impact.",
      minutes: 14,
      objectives: [
        "Read whoami /priv output (Enabled vs Disabled state)",
        "Identify high-privilege tokens such as SeImpersonatePrivilege and SeDebugPrivilege",
      ],
      sections: [
        {
          heading: "Privileges Attached to Access Tokens",
          paragraphs: [
            "Every Windows process runs with an access token containing user/group SIDs and specific system privileges. Service accounts (such as IIS or SQL Server) often hold SeImpersonatePrivilege, while standard desktop users should hold only minimal privileges like SeChangeNotifyPrivilege.",
          ],
          code: `whoami /priv`,
        },
      ],
      lab: {
        title: "Inspect Your Lab Token Privileges",
        steps: [
          "Run whoami /priv in a standard (non-elevated) Windows Command Prompt.",
          "Note which privileges are listed and whether any high-impact privileges appear.",
        ],
        expectedOutcome:
          "Standard user shells show minimal privileges rather than SeDebugPrivilege.",
      },
      check: {
        question:
          "Which Windows privilege allows a process to attach to and inspect arbitrary processes, effectively granting system-level access?",
        options: [
          "SeChangeNotifyPrivilege",
          "SeDebugPrivilege",
          "SeShutdownPrivilege",
          "SeTimeZonePrivilege",
        ],
        correctIndex: 1,
        explanation:
          "SeDebugPrivilege permits debugging and opening handles to processes owned by SYSTEM.",
      },
    },
    {
      slug: "service-binary-and-dacl-permissions",
      title: "Service Binary & Service DACL Permissions",
      summary:
        "Verify that SYSTEM services do not point to user-writable executables or allow service reconfiguration.",
      minutes: 15,
      objectives: [
        "Check service binary ACLs with icacls",
        "Understand the difference between writable service binary vs writable service config",
      ],
      sections: [
        {
          heading: "Two Ways a Service Can Be Misconfigured",
          paragraphs: [
            "If a service runs as LocalSystem, both (1) the executable on disk and (2) the service's own DACL (SERVICE_CHANGE_CONFIG) must be restricted to Administrators/SYSTEM. Otherwise a standard user could replace the binary or change binPath.",
          ],
          code: `# Check NTFS permissions on a service executable
icacls "C:\\Program Files\\Example\\service.exe"`,
        },
      ],
      lab: {
        title: "Audit a Service Binary's ACL",
        steps: [
          "Query a service binary path using sc qc wuauserv.",
          "Inspect the executable's ACL with icacls and confirm standard Users only have (RX), not (F) or (M).",
        ],
        expectedOutcome:
          "Confirmed that standard users cannot modify the service executable.",
      },
      check: {
        question:
          "Why is it critical that standard Users only have Read & Execute (RX) rather than Modify (M) on a SYSTEM service binary?",
        options: [
          "Modify prevents the service from starting",
          "Modify (M) or Full (F) would let an unprivileged user overwrite the executable run by SYSTEM",
          "RX encrypts the executable",
          "Modify disables Event Viewer",
        ],
        correctIndex: 1,
        explanation:
          "If a non-admin can overwrite a SYSTEM service binary, their code executes as SYSTEM on service restart.",
      },
    },
    {
      slug: "unquoted-service-paths",
      title: "Unquoted Service Paths",
      summary:
        "Understand why service PathNames containing spaces must be enclosed in quotation marks.",
      minutes: 14,
      objectives: [
        "Explain how Windows CreateProcess parses unquoted paths with spaces",
        "Query for unquoted paths using PowerShell",
      ],
      sections: [
        {
          heading: "Path Parsing Ambiguity",
          paragraphs: [
            "If a service path is C:\\Program Files\\My App\\svc.exe without quotes, Windows checks C:\\Program.exe, then C:\\Program Files\\My.exe, before reaching svc.exe. Wrapping the path in quotes (\"C:\\Program Files\\My App\\svc.exe\") eliminates ambiguity.",
          ],
          code: `Get-CimInstance Win32_Service | Where-Object { $_.PathName -notlike '"*' -and $_.PathName -like '* *' } | Select-Object Name, PathName`,
        },
      ],
      lab: {
        title: "Audit Local Services for Unquoted Paths",
        steps: [
          "Run the PowerShell query above on your Windows lab VM.",
          "Verify whether any non-Windows services lack quotes around paths with spaces.",
        ],
        expectedOutcome:
          "Automated check identifying any unquoted service paths.",
      },
      check: {
        question:
          "When is an unquoted Windows service path actually exploitable?",
        options: [
          "Always, even if the path has no spaces",
          "Only when the path contains spaces AND an unprivileged user can write to one of the parent directories",
          "Only on Linux",
          "Whenever the path starts with C:\\Windows\\System32",
        ],
        correctIndex: 1,
        explanation:
          "Both a space in the unquoted path and write access to an intermediate parent directory are required.",
      },
    },
    {
      slug: "always-install-elevated-risk",
      title: "AlwaysInstallElevated Policy Risk",
      summary:
        "Audit whether MSI installers are configured to always run with SYSTEM privileges.",
      minutes: 12,
      objectives: [
        "Check HKLM and HKCU AlwaysInstallElevated Registry values",
        "Explain why enabling AlwaysInstallElevated grants any user SYSTEM via MSI",
      ],
      sections: [
        {
          heading: "Why AlwaysInstallElevated Should Stay Disabled",
          paragraphs: [
            "If both HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Installer\\AlwaysInstallElevated and the matching HKCU key equal 1, Windows Installer runs any user's .msi package with SYSTEM privileges—allowing trivial privilege escalation.",
          ],
          code: `reg query HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Installer /v AlwaysInstallElevated`,
        },
      ],
      lab: {
        title: "Verify AlwaysInstallElevated Is Disabled",
        steps: [
          "Run reg query on both HKLM and HKCU Installer policy keys in your Windows lab.",
          "Confirm AlwaysInstallElevated is either absent or set to 0.",
        ],
        expectedOutcome: "Confirmed safe AlwaysInstallElevated posture.",
      },
      check: {
        question:
          "What happens when AlwaysInstallElevated is set to 1 in both HKLM and HKCU?",
        options: [
          "Windows Update pauses",
          "Any standard user can run an MSI package with SYSTEM privileges",
          "PowerShell is disabled",
          "Defender scans faster",
        ],
        correctIndex: 1,
        explanation:
          "AlwaysInstallElevated=1 instructs Windows Installer to execute MSI custom actions as SYSTEM for any user.",
      },
    },
    {
      slug: "stored-credentials-and-autologon",
      title: "Stored Credentials & AutoLogon Hygiene",
      summary:
        "Check for legacy plaintext credentials in AutoLogon Registry keys or unattended setup files.",
      minutes: 13,
      objectives: [
        "Understand where legacy unattended install or AutoLogon secrets appear",
        "Use Credential Manager or gMSA instead of plaintext Registry passwords",
      ],
      sections: [
        {
          heading: "Eliminating Plaintext Secrets",
          paragraphs: [
            "Misconfigured imaging workflows sometimes leave Unattend.xml files or Winlogon DefaultPassword values on disk. Hardening checklists remove setup answer files after deployment and avoid AutoLogon for privileged accounts.",
          ],
        },
      ],
      lab: {
        title: "Audit Credential Hygiene Read-Only",
        steps: [
          "Run cmdkey /list on a Windows lab VM to inspect cached Windows Credential Manager entries.",
          "Verify that no deployment answer files (such as C:\\Windows\\Panther\\Unattend.xml) remain on the test image.",
        ],
        expectedOutcome: "Awareness of cached credential locations.",
      },
      check: {
        question:
          "Which Registry key historically stores AutoLogon settings if enabled?",
        options: [
          "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon",
          "HKCU\\Environment",
          "HKLM\\SYSTEM\\MountedDevices",
          "HKCR\\.txt",
        ],
        correctIndex: 0,
        explanation:
          "Winlogon stores AutoAdminLogon and related values when AutoLogon is configured.",
      },
    },
    {
      slug: "scheduled-task-binary-auditing",
      title: "Auditing Scheduled Task Executables",
      summary:
        "Inspect custom Scheduled Tasks running as SYSTEM or Admin to verify binary ACLs.",
      minutes: 13,
      objectives: [
        "Inspect Scheduled Task Actions and Principal UserId",
        "Check NTFS permissions on executables launched by elevated tasks",
      ],
      sections: [
        {
          heading: "Scheduled Tasks as Privilege Boundaries",
          paragraphs: [
            "Just like services, any Scheduled Task configured to run as SYSTEM or an administrator must point to a non-user-writable executable.",
          ],
          code: `(Get-ScheduledTask -TaskName "ExampleTask").Actions`,
        },
      ],
      lab: {
        title: "Inspect a Scheduled Task Action",
        steps: [
          "Pick a non-disabled task from Get-ScheduledTask and inspect its .Actions.Execute path.",
          "Check its ACL with icacls.",
        ],
        expectedOutcome: "Verified task action path and ACL.",
      },
      check: {
        question:
          "What should you inspect after finding a Scheduled Task that runs as NT AUTHORITY\\SYSTEM?",
        options: [
          "The desktop wallpaper",
          "Whether the executable or script in its Action is writable by non-administrators",
          "The monitor refresh rate",
          "The local DNS cache",
        ],
        correctIndex: 1,
        explanation:
          "If a non-admin can modify the script or binary executed by a SYSTEM task, they can elevate privileges.",
      },
    },
    {
      slug: "dll-search-order-basics",
      title: "Windows DLL Search Order Basics",
      summary:
        "Understand how Windows resolves missing DLLs and why writable PATH folders matter.",
      minutes: 13,
      objectives: [
        "Explain Windows SafeDllSearchMode search order",
        "Identify why placing system PATH entries in user-writable folders is risky",
      ],
      sections: [
        {
          heading: "How Windows Loads DLLs",
          paragraphs: [
            "When an executable loads a DLL by name without a full path, Windows searches the application directory, System32, Windows, and then directories in the system PATH. If a SYSTEM service attempts to load an optional missing DLL and a non-admin can write to a directory in PATH, DLL hijacking becomes possible.",
          ],
        },
      ],
      lab: {
        title: "Audit System PATH Permissions",
        steps: [
          "Print $env:PATH -split ';' in PowerShell on a Windows VM.",
          "Verify every system PATH directory is owned by TrustedInstaller or Administrators, not writable by Users.",
        ],
        expectedOutcome: "Confirmed secure permissions across system PATH directories.",
      },
      check: {
        question:
          "What prevents unprivileged users from abusing system PATH directories for DLL hijacking?",
        options: [
          "Using shorter filenames",
          "Ensuring all directories in the system PATH are writable only by Administrators/TrustedInstaller",
          "Disabling Ethernet",
          "Using HTTP instead of HTTPS",
        ],
        correctIndex: 1,
        explanation:
          "Restricting write access on application and PATH directories prevents planting rogue DLLs.",
      },
    },
    {
      slug: "uac-integrity-levels",
      title: "UAC & Integrity Levels",
      summary:
        "Understand why UAC separates Medium and High integrity tokens for split-token admins.",
      minutes: 12,
      objectives: [
        "Distinguish Medium vs High vs System integrity levels",
        "Explain why UAC is a convenience boundary rather than a strict security boundary for local admins",
      ],
      sections: [
        {
          heading: "Split-Token Administrators",
          paragraphs: [
            "When an administrator logs in with UAC enabled, Windows creates two tokens: a filtered Medium-integrity token for everyday apps and a full High-integrity token used only on elevation prompts. Microsoft classifies UAC as a defense-in-depth convenience boundary, not a hard security boundary.",
          ],
        },
      ],
      lab: {
        title: "Compare Standard vs Elevated Shell Tokens",
        steps: [
          "Run whoami /groups | findstr /i level in a standard Windows prompt.",
          "Observe Medium Mandatory Level.",
        ],
        expectedOutcome: "Clear understanding of Windows Mandatory Integrity Control.",
      },
      check: {
        question:
          "Which Mandatory Integrity Level does a standard non-elevated Windows desktop process run at?",
        options: ["Low", "Medium", "High", "System"],
        correctIndex: 1,
        explanation:
          "Standard desktop processes run at Medium integrity; elevated UAC processes run at High integrity.",
      },
    },
    {
      slug: "windows-patch-posture",
      title: "Auditing Windows Patch Posture",
      summary:
        "List installed hotfixes and OS build numbers using Get-HotFix and systeminfo.",
      minutes: 12,
      objectives: [
        "Query installed KB updates with Get-HotFix",
        "Verify OS build and patch currency",
      ],
      sections: [
        {
          heading: "Tracking Installed Security Updates",
          paragraphs: [
            "Checking systeminfo or Get-HotFix shows the OS build number and installed Knowledge Base (KB) security patches so defenders can confirm critical privilege-escalation fixes are applied.",
          ],
          code: `Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10 HotFixID, Description, InstalledOn`,
        },
      ],
      lab: {
        title: "List Recent Hotfixes",
        steps: [
          "Run Get-HotFix | Select-Object -First 5 HotFixID, InstalledOn on a Windows lab VM.",
          "Compare the latest installed KB date and OS build from systeminfo against current vendor security advisories.",
        ],
        expectedOutcome: "Inventory of recent installed KB updates.",
      },
      check: {
        question:
          "Which PowerShell cmdlet lists installed Windows KB security updates?",
        options: ["Get-HotFix", "Get-Apt", "Get-Kernel", "Get-Cve"],
        correctIndex: 0,
        explanation:
          "Get-HotFix retrieves installed Windows updates and their KB identifiers.",
      },
    },
    {
      slug: "windows-hardening-capstone",
      title: "Windows Privilege-Boundary Audit Capstone",
      summary:
        "Combine token, service, Registry, and patch checks into a Windows hardening checklist.",
      minutes: 16,
      objectives: [
        "Audit tokens, unquoted paths, AlwaysInstallElevated, and patch posture",
        "Document clear remediation steps",
      ],
      sections: [
        {
          heading: "Defensive Windows Checklist",
          paragraphs: [
            "Summarize your Windows VM audit across four controls: (1) standard user lacks SeDebugPrivilege/SeImpersonatePrivilege, (2) service paths are quoted and binaries are non-writable by Users, (3) AlwaysInstallElevated is disabled, and (4) recent security KBs are installed.",
          ],
        },
      ],
      lab: {
        title: "Run Complete Read-Only Windows Audit",
        steps: [
          "Execute whoami /priv, the unquoted service path PowerShell check, and Get-HotFix | Select-Object -First 3.",
          "Record whether any remediation is required.",
        ],
        expectedOutcome: "Complete read-only Windows host hardening summary.",
      },
      check: {
        question:
          "Which four areas form a reliable baseline audit for Windows local privilege boundaries?",
        options: [
          "Fonts, wallpapers, cursor speed, and audio volume",
          "Token privileges, service/task ACLs & quoted paths, AlwaysInstallElevated Registry policy, and OS patch currency",
          "Browser bookmarks, cookies, history, and themes",
          "Printer drivers only",
        ],
        correctIndex: 1,
        explanation:
          "Auditing tokens, service/task permissions, installer policies, and OS patches covers the primary Windows escalation surfaces.",
      },
    },
  ],
};
