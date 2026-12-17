import type { LearningModulePath } from "@/content/learning-modules/types";

export const linuxPrivilegeEscalation: LearningModulePath = {
  slug: "linux-privilege-escalation",
  title: "Linux Privilege Escalation",
  level: "intermediate",
  category: "Operating Systems",
  summary:
    "Identify misconfigured permissions, sudo rules, SUID binaries, capabilities, and cron paths on Linux hosts.",
  description:
    "Understand how privilege boundaries work on Linux and why common misconfigurations weaken them. Learn to audit sudoers rules, SUID/SGID binaries, POSIX capabilities, writable service files, cron jobs, PATH hijacking, and container/group memberships in authorized lab environments so you can both identify and harden these weaknesses.",
  prerequisites: [
    "Completion of Linux System Basics and Inspect a Linux Host",
    "Understanding of Linux UIDs, GIDs, and file permissions",
  ],
  outcomes: [
    "Explain privilege boundaries (EUID, RUID, capabilities, sudo)",
    "Audit sudo -l entries and understand GTFOBins-style shell escapes",
    "Identify risky SUID/SGID binaries and POSIX file capabilities",
    "Detect writable cron scripts, systemd unit files, and PATH/library-loading flaws",
  ],
  labSafety:
    "Use these auditing techniques exclusively on your own Linux VMs or authorized training labs. Never attempt privilege escalation on shared university or production systems.",
  modules: [
    {
      slug: "linux-privilege-model",
      title: "Linux Privilege Model & Enumeration",
      description: "UIDs, EUIDs, group memberships, and systematic enumeration.",
      lessonSlugs: [
        "real-vs-effective-uid",
        "privileged-group-memberships",
        "sensitive-readable-files",
        "automated-vs-manual-enumeration",
      ],
    },
    {
      slug: "sudo-suid-and-capabilities",
      title: "Sudo, SUID & POSIX Capabilities",
      description: "Auditing elevated execution mechanisms and hardening them.",
      lessonSlugs: [
        "auditing-sudo-rules",
        "sudo-env-and-nopasswd-risks",
        "suid-and-sgid-binaries",
        "posix-file-capabilities",
      ],
    },
    {
      slug: "scheduled-services-and-paths",
      title: "Cron, Services & Path Misconfigurations",
      description: "Writable scripts, unit files, wildcards, and library loading.",
      lessonSlugs: [
        "writable-cron-scripts",
        "wildcard-injection-in-scripts",
        "systemd-unit-permissions",
        "path-hijacking-in-elevated-scripts",
      ],
    },
    {
      slug: "kernel-nfs-and-hardening",
      title: "Shared Libraries, Mounts & Hardening",
      description: "Shared library risks, NFS options, kernel hygiene, and remediation.",
      lessonSlugs: [
        "shared-library-ld-preload-and-rpath",
        "nfs-no-root-squash-risk",
        "kernel-and-patch-hygiene",
        "linux-privesc-hardening-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "real-vs-effective-uid",
      title: "Real vs Effective UID and SUID",
      summary:
        "Understand how the Linux kernel tracks Real UID, Effective UID, and Saved Set-UID.",
      minutes: 14,
      objectives: [
        "Distinguish RUID from EUID",
        "Explain how setuid binaries temporarily elevate EUID",
      ],
      sections: [
        {
          heading: "How the Kernel Checks Permissions",
          paragraphs: [
            "Every Linux process carries a Real UID (who started it) and an Effective UID (whose permissions the kernel checks for file and syscall access). Standard tools like passwd use the SUID bit so an unprivileged user's process temporarily runs with EUID 0 (root) only to update /etc/shadow safely.",
          ],
        },
      ],
      lab: {
        title: "Inspect /usr/bin/passwd Permissions",
        steps: [
          "Run ls -l /usr/bin/passwd to observe the 's' bit (-rwsr-xr-x).",
          "Check /proc/self/status | grep Uid to see RUID, EUID, SUID, and FSUID.",
        ],
        expectedOutcome:
          "Clear observation of the SUID bit and process UID fields.",
      },
      check: {
        question:
          "Which UID does the Linux kernel primarily evaluate when checking file access permissions for a running process?",
        options: ["Real UID", "Effective UID (EUID)", "Login UID", "Parent PID"],
        correctIndex: 1,
        explanation:
          "The kernel uses the Effective UID (EUID) and Effective GID for permission checks.",
      },
    },
    {
      slug: "privileged-group-memberships",
      title: "Privileged Group Memberships",
      summary:
        "Recognize why groups like sudo, docker, lxd, adm, and disk grant elevated access.",
      minutes: 13,
      objectives: [
        "Audit group memberships with id and groups",
        "Explain why membership in docker or disk equates to root-level access",
      ],
      sections: [
        {
          heading: "Groups That Bypass Standard Boundaries",
          paragraphs: [
            "Being in the docker group lets a user mount the host root filesystem inside a container. Being in disk grants raw block-device read/write access. Defenders restrict these groups strictly to trusted administrators.",
          ],
          code: `id
getent group sudo docker adm`,
        },
      ],
      lab: {
        title: "Audit Local Group Memberships",
        steps: [
          "Run id on your local lab machine or container.",
          "Inspect /etc/group for privileged groups like sudo, wheel, docker, or adm.",
        ],
        expectedOutcome:
          "Inventory of which local users belong to sensitive groups.",
      },
      check: {
        question:
          "Why is granting an unprivileged user membership in the docker group considered equivalent to root access?",
        options: [
          "Docker runs a web server on port 80",
          "A docker-group user can mount the host filesystem (/) into a privileged container",
          "Docker disables SSH",
          "It exposes /etc/passwd",
        ],
        correctIndex: 1,
        explanation:
          "The Docker daemon runs as root and allows docker-group users to bind-mount host directories into containers.",
      },
    },
    {
      slug: "sensitive-readable-files",
      title: "Auditing Sensitive Readable Files",
      summary:
        "Check for misconfigured permissions on backups, .env files, SSH keys, and /etc/shadow.",
      minutes: 13,
      objectives: [
        "Verify /etc/shadow is never world-readable",
        "Locate accidental plaintext credentials in config or backup files",
      ],
      sections: [
        {
          heading: "Least-Privilege File Permissions",
          paragraphs: [
            "Application configs (.env), database backups, and private SSH keys (~/.ssh/id_ed25519) must be readable only by their owner (0600). Overly permissive 0644 backups often expose secrets.",
          ],
          code: `ls -l /etc/shadow /etc/passwd`,
        },
      ],
      lab: {
        title: "Verify Sensitive File Permissions",
        steps: [
          "Run ls -l /etc/shadow /etc/passwd and confirm /etc/shadow denies world read.",
          "Check ~/.ssh permissions if present and verify private keys are 0600.",
        ],
        expectedOutcome: "Confirmed least-privilege permissions on sensitive files.",
      },
      check: {
        question:
          "What octal permission mode should private SSH keys (~/.ssh/id_ed25519) use?",
        options: ["0777", "0644", "0600", "0444"],
        correctIndex: 2,
        explanation:
          "0600 ensures only the owning user can read or write the private key.",
      },
    },
    {
      slug: "automated-vs-manual-enumeration",
      title: "Manual vs Automated Host Enumeration",
      summary:
        "Understand when to run targeted manual checks vs enumeration scripts in labs.",
      minutes: 12,
      objectives: [
        "Compare targeted manual checks with broad enumeration scripts",
        "Avoid running unreviewed scripts from untrusted sources",
      ],
      sections: [
        {
          heading: "Read Before You Run",
          paragraphs: [
            "Automated enumeration scripts (such as LinPEAS) aggregate hundreds of checks quickly, but can be noisy and overwhelming. Running manual checks first—id, sudo -l, ss -tulnp, find SUID—builds real understanding.",
          ],
        },
      ],
      lab: {
        title: "Create a Minimal Manual Audit Script",
        steps: [
          "Write a 5-line read-only bash script running uname -a, id, and ls -l /etc/shadow.",
          "Inspect and run it in your local lab directory.",
        ],
        expectedOutcome: "Understanding of how enumeration tools work under the hood.",
      },
      check: {
        question:
          "Why is manual enumeration recommended alongside or before automated enumeration scripts?",
        options: [
          "Manual commands are faster than C",
          "Manual checks produce focused, understandable output without drowning important clues in noise",
          "Scripts cannot read /etc/passwd",
          "Manual commands bypass sudo",
        ],
        correctIndex: 1,
        explanation:
          "Targeted manual checks help you understand what each finding means instead of missing key clues in thousands of lines.",
      },
    },
    {
      slug: "auditing-sudo-rules",
      title: "Auditing sudo -l Rules",
      summary:
        "Read sudoers rules and understand why allowing interactive utilities as root is risky.",
      minutes: 15,
      objectives: [
        "Interpret sudo -l output (host, run-as user, NOPASSWD, command)",
        "Explain why utilities like vim, less, find, or python3 should not have unrestricted sudo",
      ],
      sections: [
        {
          heading: "The Danger of General-Purpose Binaries in sudoers",
          paragraphs: [
            "Granting a user sudo access to an editor (vim), pager (less), or interpreter (python3) allows spawning a subshell as the target user—effectively granting full root shell access. Always restrict sudo rules to minimal, non-interactive commands with fixed arguments.",
          ],
          code: `# Inspect allowed sudo commands for current user
sudo -l`,
        },
      ],
      lab: {
        title: "Inspect Your Local sudo Configuration",
        steps: [
          "Run sudo -l (if configured on your VM) or review a sample sudoers line: alice ALL=(root) NOPASSWD: /usr/bin/systemctl status nginx",
          "Identify why specifying exact subcommands and arguments is safer than allowing /usr/bin/vim.",
        ],
        expectedOutcome: "Ability to spot risky vs tightly scoped sudoers rules.",
      },
      check: {
        question:
          "Why is 'alice ALL=(root) NOPASSWD: /usr/bin/less /var/log/syslog' safer than 'alice ALL=(root) NOPASSWD: /usr/bin/less'?",
        options: [
          "less cannot read syslog",
          "Wait—less still allows '!sh' subshells even with a file argument; interactive pagers/editors should not be granted sudo at all",
          "Specifying a file disables NOPASSWD",
          "syslog is encrypted",
        ],
        correctIndex: 1,
        explanation:
          "Interactive pagers and editors like less and vim allow shell escapes (!sh); use read-only group permissions (e.g., adm) or sudoedit safely instead.",
      },
    },
    {
      slug: "sudo-env-and-nopasswd-risks",
      title: "Sudo Environment & NOPASSWD Risks",
      summary:
        "Understand env_reset, secure_path, and why preserving LD_PRELOAD or PYTHONPATH is dangerous.",
      minutes: 14,
      objectives: [
        "Explain what env_reset and secure_path protect against",
        "Identify why env_keep+=LD_PRELOAD is a critical misconfiguration",
      ],
      sections: [
        {
          heading: "Environment Variable Hardening in sudo",
          paragraphs: [
            "By default, modern sudo enables env_reset and secure_path so callers cannot inject LD_PRELOAD or PATH into elevated processes. Explicitly adding env_keep+=LD_PRELOAD or env_keep+=PYTHONPATH re-introduces code-injection risk.",
          ],
        },
      ],
      lab: {
        title: "Verify Default sudo Security Options",
        steps: [
          "On a Linux lab VM, inspect sudo -V | grep -E 'env_reset|secure_path' (if permitted) or review /etc/sudoers defaults.",
          "Note why secure_path overrides the user's PATH.",
        ],
        expectedOutcome:
          "Clear understanding of env_reset and secure_path protections.",
      },
      check: {
        question:
          "What does the sudoers directive 'Defaults secure_path=...' prevent?",
        options: [
          "SSH brute forcing",
          "An unprivileged user manipulating PATH so sudo executes a rogue binary instead of a system binary",
          "Password expiration",
          "DNS spoofing",
        ],
        correctIndex: 1,
        explanation:
          "secure_path forces sudo to search only trusted system directories rather than the caller's PATH.",
      },
    },
    {
      slug: "suid-and-sgid-binaries",
      title: "Auditing SUID and SGID Binaries",
      summary:
        "Find SUID/SGID executables on a host and distinguish standard OS binaries from custom anomalies.",
      minutes: 15,
      objectives: [
        "Locate SUID binaries cleanly with find / -perm -4000",
        "Compare discovered SUID binaries against standard OS defaults",
      ],
      sections: [
        {
          heading: "Finding Unexpected SUID Executables",
          paragraphs: [
            "Standard Linux installs have a small set of SUID binaries (passwd, su, sudo, mount). Custom compiled binaries or interpreters with SUID set are high-priority audit findings.",
          ],
          code: `# Find SUID files without permission-denied noise
find / -perm -4000 -type f 2>/dev/null`,
        },
      ],
      lab: {
        title: "Inventory SUID Binaries on Your Lab Host",
        steps: [
          "Run find /usr/bin -perm -4000 -type f 2>/dev/null.",
          "Review each returned binary and verify why it legitimately needs SUID (e.g., passwd, sudo).",
        ],
        expectedOutcome:
          "Baseline list of legitimate SUID binaries in /usr/bin.",
      },
      check: {
        question:
          "Which find permission mask searches for files with the SUID bit set?",
        options: ["-perm -0777", "-perm -4000", "-perm -0600", "-perm -1000"],
        correctIndex: 1,
        explanation:
          "4000 is the octal mask for the Set-User-ID (SUID) bit (2000 is SGID, 1000 is sticky bit).",
      },
    },
    {
      slug: "posix-file-capabilities",
      title: "Linux POSIX Capabilities (getcap)",
      summary:
        "Audit fine-grained kernel capabilities assigned to binaries with getcap.",
      minutes: 14,
      objectives: [
        "List file capabilities with getcap -r /",
        "Explain why cap_setuid or cap_dac_override on general binaries is dangerous",
      ],
      sections: [
        {
          heading: "Granular Root Privileges",
          paragraphs: [
            "Linux capabilities split root power into discrete units—for instance, cap_net_raw lets ping open raw sockets without full root. However, granting cap_setuid+ep to an interpreter like python3 lets it switch its own UID to 0.",
          ],
          code: `getcap -r / 2>/dev/null`,
        },
      ],
      lab: {
        title: "Check File Capabilities on Your Linux Host",
        steps: [
          "Run getcap -r /usr/bin 2>/dev/null on a Linux VM.",
          "Observe any binaries using cap_net_raw or cap_net_bind_service.",
        ],
        expectedOutcome: "Inventory of binaries carrying POSIX capabilities.",
      },
      check: {
        question:
          "Which capability allows a binary to arbitrarily change its process UID (including to UID 0)?",
        options: [
          "cap_net_bind_service",
          "cap_setuid",
          "cap_sys_time",
          "cap_audit_read",
        ],
        correctIndex: 1,
        explanation:
          "cap_setuid permits arbitrary UID changes, effectively allowing elevation to root if abused.",
      },
    },
    {
      slug: "writable-cron-scripts",
      title: "Auditing Writable Cron Scripts",
      summary:
        "Verify permissions on root-scheduled scripts and parent directories.",
      minutes: 13,
      objectives: [
        "Check both script permissions and parent directory write permissions",
        "Harden cron jobs to root-owned 0750/0700 files",
      ],
      sections: [
        {
          heading: "Ownership & Directory Permissions",
          paragraphs: [
            "Even if a cron script itself is 0755 owned by root, if its parent directory is writable by an unprivileged user, that user could rename and replace the script.",
          ],
        },
      ],
      lab: {
        title: "Verify Cron Script Directory Permissions",
        steps: [
          "Run ls -ld /etc/cron.d /etc/cron.daily and confirm both are owned by root with no group/world write bits.",
          "Inspect sample entries in /etc/cron.d to verify referenced scripts use root-owned parent directories.",
        ],
        expectedOutcome: "Confirmed secure directory permissions on cron folders.",
      },
      check: {
        question:
          "What must be secured for a root cron job besides the script file's own permissions?",
        options: [
          "The user's browser cache",
          "Write permissions on the parent directories containing the script",
          "The monitor resolution",
          "The terminal color scheme",
        ],
        correctIndex: 1,
        explanation:
          "A writable parent directory allows replacing or renaming files inside it regardless of the file's own permissions.",
      },
    },
    {
      slug: "wildcard-injection-in-scripts",
      title: "Wildcard Expansion Pitfalls in Shell Scripts",
      summary:
        "Understand how unquoted '*' globs in elevated scripts can be misinterpreted as flags.",
      minutes: 14,
      objectives: [
        "Explain how bash expands '*' into filenames before passing arguments to commands",
        "Use '--' or './*' to prevent filename-as-option confusion",
      ],
      sections: [
        {
          heading: "Filenames Starting With '-'",
          paragraphs: [
            "If a root script runs tar cf /backup/out.tar * inside a user-writable directory, the shell expands '*' alphabetically. A filename beginning with '--' can be parsed by tar or rsync as a command-line option.",
            "Defensive scripts always pass '--' (end of options) or prefix globs with './*'.",
          ],
          code: `# Safe globbing pattern
tar cf /backup/out.tar -- ./*`,
        },
      ],
      lab: {
        title: "Test Safe End-of-Options Handling",
        steps: [
          "In a scratch directory, create a file named -n and run ls -- * vs ls * to observe how '--' prevents option parsing.",
          "Remove the test file using rm -- -n.",
        ],
        expectedOutcome:
          "Clear demonstration of '--' preventing filenames from being treated as flags.",
      },
      check: {
        question:
          "How should shell scripts safely pass wildcard-expanded filenames to tools like tar, rm, or chmod?",
        options: [
          "Use unquoted *",
          "Use '--' before './*' so filenames starting with '-' are never parsed as options",
          "Run everything with eval",
          "Disable bash completely",
        ],
        correctIndex: 1,
        explanation:
          "'--' marks the end of command flags, and './*' prefixes each filename with './'.",
      },
    },
    {
      slug: "systemd-unit-permissions",
      title: "Systemd Unit File & Binary Permissions",
      summary:
        "Ensure .service unit files and ExecStart targets cannot be modified by unprivileged users.",
      minutes: 13,
      objectives: [
        "Check permissions on /etc/systemd/system/*.service",
        "Verify ExecStart binaries are root-owned and non-writable",
      ],
      sections: [
        {
          heading: "Securing Service Definitions",
          paragraphs: [
            "A custom systemd unit running as root must have root-only write permissions (0644) on both the .service file and the executable referenced in ExecStart.",
          ],
        },
      ],
      lab: {
        title: "Audit Local Systemd Unit Permissions",
        steps: [
          "Run ls -la /etc/systemd/system/ on a Linux VM.",
          "Confirm no custom unit files are group- or world-writable.",
        ],
        expectedOutcome: "Verified unit file permissions.",
      },
      check: {
        question:
          "Why must both a root systemd .service file and its ExecStart binary be protected from non-root writes?",
        options: [
          "systemd refuses to start on Fridays otherwise",
          "Modifying either lets an attacker run arbitrary code as root when the service restarts",
          "It improves SSD lifespan",
          "It reduces TCP latency",
        ],
        correctIndex: 1,
        explanation:
          "Writable unit files or ExecStart binaries allow modifying what runs under the service's elevated account.",
      },
    },
    {
      slug: "path-hijacking-in-elevated-scripts",
      title: "PATH Hijacking in Elevated Scripts",
      summary:
        "Prevent relative command execution in SUID binaries and root scripts by using absolute paths.",
      minutes: 13,
      objectives: [
        "Explain how relative commands inside SUID/sudo scripts inherit caller PATH",
        "Fix scripts by using absolute paths (/usr/bin/date) and resetting PATH",
      ],
      sections: [
        {
          heading: "Always Use Absolute Paths in Privileged Code",
          paragraphs: [
            "If a privileged script calls service or tar without an absolute path, and the caller's PATH is preserved, placing a custom binary earlier in PATH hijacks execution. Hardened scripts set PATH=/usr/sbin:/usr/bin:/sbin:/bin explicitly and use full paths.",
          ],
        },
      ],
      lab: {
        title: "Review a Script for Relative Calls",
        steps: [
          "Inspect any local admin script and check whether commands like awk, sed, or tar use absolute paths or set PATH explicitly.",
          "Document one remediation edit that sets PATH=/usr/sbin:/usr/bin:/sbin:/bin at the top of the script.",
        ],
        expectedOutcome: "Habit of explicit PATH and absolute command paths.",
      },
      check: {
        question:
          "What is the cleanest defensive fix for PATH hijacking in an administrative script?",
        options: [
          "Adding '.' to PATH",
          "Setting a strict system PATH at the top of the script and using absolute binary paths",
          "Setting chmod 777 on /usr/bin",
          "Removing shebang lines",
        ],
        correctIndex: 1,
        explanation:
          "Resetting PATH to trusted system directories and using absolute paths prevents caller PATH manipulation.",
      },
    },
    {
      slug: "shared-library-ld-preload-and-rpath",
      title: "Shared Libraries: LD_PRELOAD & RPATH",
      summary:
        "Understand how the dynamic linker resolves .so files and why RPATH/RUNPATH matters.",
      minutes: 14,
      objectives: [
        "Inspect dynamic library dependencies with ldd",
        "Explain why writable RPATH directories on SUID binaries are dangerous",
      ],
      sections: [
        {
          heading: "Dynamic Linker Trust Boundaries",
          paragraphs: [
            "The dynamic linker ignores LD_PRELOAD and LD_LIBRARY_PATH for SUID binaries as a built-in safeguard. However, if a custom SUID binary is compiled with a writable RPATH or missing shared library in a writable folder, that path becomes a risk.",
          ],
          code: `ldd /bin/ls`,
        },
      ],
      lab: {
        title: "Inspect Shared Libraries with ldd",
        steps: [
          "Run ldd $(which ls) on a Linux host to view resolved shared object (.so) paths.",
          "Confirm all linked libraries reside in root-owned system directories like /lib or /usr/lib.",
        ],
        expectedOutcome: "Clear understanding of dynamic library resolution.",
      },
      check: {
        question:
          "Why does the Linux dynamic linker ignore LD_PRELOAD when executing an SUID binary?",
        options: [
          "SUID binaries have no memory",
          "To prevent unprivileged callers from injecting arbitrary shared libraries into a root-privileged process",
          "LD_PRELOAD only works on Python",
          "Shared libraries cannot be written in C",
        ],
        correctIndex: 1,
        explanation:
          "Ignoring LD_PRELOAD/LD_LIBRARY_PATH across privilege boundaries prevents trivial library injection.",
      },
    },
    {
      slug: "nfs-no-root-squash-risk",
      title: "NFS Exports and root_squash",
      summary:
        "Understand why NFS exports should enforce root_squash rather than no_root_squash.",
      minutes: 12,
      objectives: [
        "Inspect /etc/exports on an NFS server",
        "Explain what root_squash prevents",
      ],
      sections: [
        {
          heading: "Securing Network File Shares",
          paragraphs: [
            "By default, NFS enables root_squash, mapping remote UID 0 to an unprivileged anonymous user (nobody). Configuring no_root_squash trusts remote client root accounts, allowing a client who controls their own machine to write SUID binaries onto the shared export.",
          ],
        },
      ],
      lab: {
        title: "Review NFS Export Options",
        steps: [
          "Inspect /etc/exports if present on a Linux lab VM, or review the difference between root_squash and no_root_squash in man 5 exports.",
          "Verify that any sample export definition enforces root_squash unless an explicit isolated exception exists.",
        ],
        expectedOutcome: "Knowledge of safe NFS export defaults.",
      },
      check: {
        question: "What does the NFS option root_squash do?",
        options: [
          "Compresses files on disk",
          "Maps requests from a remote UID 0 (root) client to an unprivileged anonymous user on the NFS server",
          "Deletes /root",
          "Encrypts NFS traffic with TLS",
        ],
        correctIndex: 1,
        explanation:
          "root_squash prevents remote clients claiming UID 0 from exercising root privileges on the NFS server.",
      },
    },
    {
      slug: "kernel-and-patch-hygiene",
      title: "Kernel Versions & Patch Hygiene",
      summary:
        "Assess OS patch posture safely without running destructive kernel exploits.",
      minutes: 12,
      objectives: [
        "Check installed kernel version and distribution security advisories",
        "Explain why unverified public kernel exploits risk crashing production hosts",
      ],
      sections: [
        {
          heading: "Patching Over Exploiting",
          paragraphs: [
            "Kernel privilege-escalation vulnerabilities (like Dirty COW or Dirty Pipe) occur when kernel memory or pipe flags are mishandled. In defensive audits, verify the kernel version against vendor security advisories and schedule tested OS updates—never run random compiled exploits on live systems.",
          ],
        },
      ],
      lab: {
        title: "Check Local Kernel Release",
        steps: [
          "Run uname -r and check your distribution's package update status (e.g., apt list --upgradable).",
          "Cross-reference the running kernel version against your OS vendor's latest security advisory feed.",
        ],
        expectedOutcome: "Awareness of OS kernel version and patch status.",
      },
      check: {
        question:
          "What is the safest way to address a known kernel privilege-escalation vulnerability on an owned system?",
        options: [
          "Run unverified C exploits from random repositories",
          "Verify the kernel version against vendor advisories and apply tested OS security updates",
          "Disable /proc",
          "Delete /boot",
        ],
        correctIndex: 1,
        explanation:
          "Applying vendor-tested kernel security updates remediates the vulnerability without risking system stability.",
      },
    },
    {
      slug: "linux-privesc-hardening-capstone",
      title: "Linux Hardening & Audit Capstone",
      summary:
        "Audit a checklist of Linux privilege boundaries and document concrete hardening steps.",
      minutes: 16,
      objectives: [
        "Combine sudo, SUID, capabilities, cron, and file-permission checks",
        "Write clear remediation recommendations for each finding",
      ],
      sections: [
        {
          heading: "Think Like a Defender",
          paragraphs: [
            "Every privilege-escalation vector has a straightforward defensive fix: scope sudo rules tightly, remove unnecessary SUID bits and capabilities, keep cron/systemd scripts root-owned and 0750, and patch the kernel regularly.",
          ],
        },
      ],
      lab: {
        title: "Complete a Local Hardening Review",
        steps: [
          "Run id, find /usr/bin -perm -4000 2>/dev/null, and ls -ld /etc/cron.d.",
          "Document your baseline and list two hardening principles you verified.",
        ],
        expectedOutcome: "A complete local Linux privilege-boundary audit summary.",
      },
      check: {
        question:
          "Which combination of practices best reduces Linux local privilege-escalation risk?",
        options: [
          "Granting NOPASSWD ALL in sudoers and using chmod 777",
          "Least-privilege sudoers, minimal SUID/capabilities, strict script/unit permissions, and timely OS patching",
          "Adding '.' to root's PATH",
          "Enabling NFS no_root_squash",
        ],
        correctIndex: 1,
        explanation:
          "Defense in depth across sudo, SUID, capabilities, file permissions, and patching closes common escalation paths.",
      },
    },
  ],
};
