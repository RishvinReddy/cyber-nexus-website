import type { LearningModulePath } from "@/content/learning-modules/types";

export const inspectALinuxHost: LearningModulePath = {
  slug: "inspect-a-linux-host",
  title: "Inspect a Linux Host",
  level: "beginner",
  category: "Operating Systems",
  summary:
    "Audit running processes, scheduled tasks, network connections, and system configuration on Linux.",
  description:
    "Build a structured Linux host-inspection workflow. Learn to inventory OS and kernel details, active users, running processes, systemd units, cron jobs, listening sockets, and authentication logs in authorized local environments.",
  prerequisites: [
    "Completion of Linux System Basics",
    "Familiarity with terminal navigation and permissions",
  ],
  outcomes: [
    "Gather OS, kernel, uptime, and hardware context accurately",
    "Audit logged-in users, sudo privileges, and authentication history",
    "Inspect running processes, systemd services, and cron schedules",
    "Correlate listening ports with owning processes and inspect system logs",
  ],
  labSafety:
    "Perform host-inspection commands on your own Linux VM or authorized lab container. Do not modify system binaries or /etc/sudoers without backups.",
  modules: [
    {
      slug: "host-and-user-context",
      title: "Host Identity & User Context",
      description: "Collecting system baseline, active sessions, and privilege context.",
      lessonSlugs: [
        "os-and-kernel-baseline",
        "users-sessions-and-sudo",
        "environment-and-path-inspection",
      ],
    },
    {
      slug: "processes-and-persistence",
      title: "Processes, Services & Scheduled Tasks",
      description: "Examining live processes, systemd units, and cron/timer schedules.",
      lessonSlugs: [
        "process-tree-and-binaries",
        "systemd-units-and-timers",
        "cron-jobs-and-startup-scripts",
      ],
    },
    {
      slug: "network-and-logs",
      title: "Network State & Log Inspection",
      description: "Mapping sockets to PIDs, reviewing auth logs, and summarizing findings.",
      lessonSlugs: [
        "sockets-and-process-mapping",
        "auth-and-journal-logs",
        "linux-host-triage-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "os-and-kernel-baseline",
      title: "OS, Kernel, and Hardware Baseline",
      summary:
        "Collect distribution version, kernel release, architecture, and uptime.",
      minutes: 12,
      objectives: [
        "Read /etc/os-release and uname -a",
        "Check uptime and mounted filesystems",
      ],
      sections: [
        {
          heading: "Establishing Host Context",
          paragraphs: [
            "Every host inspection begins by recording what system you are examining: distribution, kernel version, CPU architecture, and how long it has been running.",
          ],
          code: `uname -a
cat /etc/os-release
uptime
df -hT`,
        },
      ],
      lab: {
        title: "Record Your Local Host Baseline",
        steps: [
          "Run uname -a and uptime in your terminal.",
          "Inspect df -h to see mounted filesystems and available disk space.",
        ],
        expectedOutcome:
          "Accurate baseline of OS, kernel, uptime, and disk mounts.",
      },
      check: {
        question:
          "Which file on modern Linux distributions provides structured distribution name and version fields?",
        options: [
          "/etc/shadow",
          "/etc/os-release",
          "/var/log/wtmp",
          "/proc/mounts",
        ],
        correctIndex: 1,
        explanation:
          "/etc/os-release is the standard systemd/LSB metadata file describing the Linux distribution.",
      },
    },
    {
      slug: "users-sessions-and-sudo",
      title: "Users, Active Sessions, and Sudo Rights",
      summary:
        "Inspect current privileges, logged-in sessions, and local account login shells.",
      minutes: 14,
      objectives: [
        "Check current identity and groups with id and whoami",
        "Review login-capable accounts in /etc/passwd and active sessions with w",
      ],
      sections: [
        {
          heading: "Account & Session Visibility",
          paragraphs: [
            "Checking id, w, and last reveals who is currently logged in and which accounts have interactive shells (such as /bin/bash) versus non-login service shells (/usr/sbin/nologin).",
          ],
          code: `id
w
grep -v 'nologin\\|false' /etc/passwd`,
        },
      ],
      lab: {
        title: "Inspect Account Shells Safely",
        steps: [
          "Run id and who in your terminal.",
          "Inspect /etc/passwd with head -n 10 /etc/passwd to observe UID, GID, home directory, and shell fields.",
        ],
        expectedOutcome:
          "Clear reading of user IDs, group memberships, and login shells.",
      },
      check: {
        question:
          "What does /usr/sbin/nologin in the seventh field of /etc/passwd indicate?",
        options: [
          "The account has root privileges",
          "The service account is prevented from obtaining an interactive login shell",
          "The user's password is empty",
          "The account is logged in remotely",
        ],
        correctIndex: 1,
        explanation:
          "Service accounts use /usr/sbin/nologin or /bin/false so they cannot be used for interactive shell logins.",
      },
    },
    {
      slug: "environment-and-path-inspection",
      title: "Environment Variables and PATH Order",
      summary:
        "Inspect shell environment variables and understand why PATH ordering matters.",
      minutes: 12,
      objectives: [
        "Inspect PATH and environment variables with env",
        "Explain why writable or relative entries like '.' in PATH are risky",
      ],
      sections: [
        {
          heading: "How the Shell Resolves Commands",
          paragraphs: [
            "When you type ls without a full path, the shell searches directories listed in PATH from left to right. A current-directory entry (.) or world-writable folder early in PATH can cause unintended binaries to execute.",
          ],
          code: `echo "$PATH"
which python3`,
        },
      ],
      lab: {
        title: "Audit Your Shell PATH",
        steps: [
          "Run echo \"$PATH\" | tr ':' '\\n' to print each directory on its own line.",
          "Verify there is no bare '.' entry in your PATH.",
        ],
        expectedOutcome:
          "Clean list of absolute system directories in PATH.",
      },
      check: {
        question:
          "Why is including '.' (the current working directory) at the start of PATH considered insecure?",
        options: [
          "It slows down disk I/O",
          "Typing a common command inside an untrusted directory could execute a local file of the same name instead of the system binary",
          "It deletes hidden dotfiles",
          "It disables sudo",
        ],
        correctIndex: 1,
        explanation:
          "Left-to-right PATH resolution would run a maliciously named file in the current directory before /usr/bin.",
      },
    },
    {
      slug: "process-tree-and-binaries",
      title: "Process Trees & Executable Paths",
      summary:
        "Inspect parent-child process relationships and verify running binary paths.",
      minutes: 14,
      objectives: [
        "View the process hierarchy with ps auxf or pstree",
        "Inspect a process executable symlink in /proc/<pid>/exe",
      ],
      sections: [
        {
          heading: "Tracing What Is Actually Running",
          paragraphs: [
            "Process names in ps can be misleading. On Linux, /proc/<pid>/exe points directly to the executable on disk, and /proc/<pid>/cmdline shows the exact arguments.",
          ],
          code: `ps aux --sort=-%cpu | head -n 15
ls -l /proc/$$/exe`,
        },
      ],
      lab: {
        title: "Inspect Your Current Shell Process",
        steps: [
          "Run ps -p $$ -o pid,ppid,user,comm,args to inspect your current shell.",
          "Note its parent PID (PPID) and trace it with ps -p <PPID> -o comm=.",
        ],
        expectedOutcome:
          "You trace your shell process back to its terminal emulator or SSH daemon.",
      },
      check: {
        question:
          "In Linux /proc/<pid>/, which entry is a symbolic link to the actual binary file being executed?",
        options: ["cmdline", "exe", "stat", "environ"],
        correctIndex: 1,
        explanation:
          "/proc/<pid>/exe is a kernel-maintained symlink to the executable binary on disk.",
      },
    },
    {
      slug: "systemd-units-and-timers",
      title: "Systemd Units, Services, and Timers",
      summary:
        "List active services, inspect unit files, and check systemd timers.",
      minutes: 14,
      objectives: [
        "List running services and timers with systemctl",
        "Inspect a unit file's ExecStart and User directives",
      ],
      sections: [
        {
          heading: "Inspecting Managed Services",
          paragraphs: [
            "systemd manages background daemons (.service) and scheduled jobs (.timer). Reviewing systemctl list-units --type=service and systemctl cat <unit> shows what runs at boot and under which user account.",
          ],
          code: `systemctl list-units --type=service --state=running
systemctl list-timers --all`,
        },
      ],
      lab: {
        title: "Inspect a Systemd Service Definition",
        steps: [
          "On a Linux system (or container with systemd), run systemctl list-timers --all.",
          "Pick one service (such as ssh or cron) and inspect its definition with systemctl cat <service>.",
        ],
        expectedOutcome:
          "Ability to read ExecStart, User, and WantedBy directives in unit files.",
      },
      check: {
        question:
          "Which command prints the full merged unit file configuration for a systemd service?",
        options: [
          "systemctl cat <service>",
          "systemctl ping <service>",
          "ls /proc/systemd",
          "ps -ef systemd",
        ],
        correctIndex: 0,
        explanation:
          "systemctl cat displays the primary unit file and any drop-in overrides.",
      },
    },
    {
      slug: "cron-jobs-and-startup-scripts",
      title: "Cron Jobs and Scheduled Tasks",
      summary:
        "Audit user crontabs and system-wide cron directories for scheduled commands.",
      minutes: 13,
      objectives: [
        "Inspect user and system cron locations (/etc/crontab, /etc/cron.d/)",
        "Verify file permissions on scripts invoked by cron",
      ],
      sections: [
        {
          heading: "Where Scheduled Jobs Live",
          paragraphs: [
            "Cron jobs live in /etc/crontab, /etc/cron.d/, /etc/cron.daily/, and per-user crontabs (crontab -l). Always check both the schedule entry and the permissions of the script it invokes.",
          ],
          code: `crontab -l
ls -la /etc/cron.d/ /etc/cron.daily/`,
        },
      ],
      lab: {
        title: "Audit Local Cron Directories",
        steps: [
          "Run ls -la /etc/cron.d/ /etc/cron.daily/ (or check crontab -l).",
          "Check that listed scripts are owned by root and not writable by unprivileged users.",
        ],
        expectedOutcome:
          "Verified ownership and permissions of scheduled scripts.",
      },
      check: {
        question:
          "Why should a script executed by root's crontab never be writable by unprivileged users?",
        options: [
          "Cron only runs Python scripts",
          "Any unprivileged user could modify the script and execute commands as root on the next run",
          "Writable scripts consume extra RAM",
          "Cron ignores files without 777 permissions",
        ],
        correctIndex: 1,
        explanation:
          "A root-executed script that is writable by other users allows arbitrary command execution as root.",
      },
    },
    {
      slug: "sockets-and-process-mapping",
      title: "Mapping Network Sockets to Processes",
      summary:
        "Correlate open TCP/UDP sockets to their owning PIDs and binaries.",
      minutes: 13,
      objectives: [
        "Correlate listening ports to process IDs with ss or lsof",
        "Distinguish established outbound connections from listeners",
      ],
      sections: [
        {
          heading: "Connecting Ports to Programs",
          paragraphs: [
            "Knowing port 8080 is open is only half the picture; mapping it to a PID and binary reveals whether it belongs to a known web server or an unexpected script.",
          ],
          code: `# Linux: show listening sockets with process info
ss -tulnp

# Show established TCP connections
ss -tup`,
        },
      ],
      lab: {
        title: "Map a Temporary Listener to Its PID",
        steps: [
          "Start python3 -m http.server 8095 --bind 127.0.0.1 &",
          "Run ss -tulnp | grep 8095 (Linux) or lsof -i :8095 (macOS) to see the python3 PID.",
          "Stop the server with kill %1.",
        ],
        expectedOutcome: "Confirmed 1:1 link between port 8095 and the python3 PID.",
      },
      check: {
        question:
          "Which ss flag displays the process name and PID owning each socket?",
        options: ["-a", "-p", "-n", "-t"],
        correctIndex: 1,
        explanation:
          "In ss, -p requests process information (PID and program name) for each socket.",
      },
    },
    {
      slug: "auth-and-journal-logs",
      title: "Authentication & Systemd Journal Logs",
      summary:
        "Inspect /var/log/auth.log, /var/log/secure, and journalctl for login and sudo activity.",
      minutes: 14,
      objectives: [
        "Query recent service and authentication events with journalctl",
        "Recognize normal vs failed SSH/sudo log entries",
      ],
      sections: [
        {
          heading: "Reading System Evidence",
          paragraphs: [
            "Authentication events (SSH logins, sudo usage, failed passwords) are recorded in /var/log/auth.log (Debian/Ubuntu), /var/log/secure (RHEL/Fedora), and the systemd journal.",
          ],
          code: `# Recent SSH unit logs via journalctl
journalctl -u ssh -n 30 --no-pager

# Recent logins
last -n 10`,
        },
      ],
      lab: {
        title: "Review Recent Login History",
        steps: [
          "Run last -n 5 in your terminal to inspect recent local login records.",
          "Note timestamps, TTY/PTS devices, and source hosts.",
        ],
        expectedOutcome:
          "Familiarity with reading login timestamps and terminal devices.",
      },
      check: {
        question:
          "Which command queries logs for a specific systemd unit such as ssh?",
        options: [
          "journalctl -u ssh",
          "uname -u ssh",
          "grep -u ssh /etc/passwd",
          "ss -u ssh",
        ],
        correctIndex: 0,
        explanation:
          "journalctl -u <unit> filters the systemd journal for entries belonging to that service unit.",
      },
    },
    {
      slug: "linux-host-triage-capstone",
      title: "Linux Host Inspection Capstone",
      summary:
        "Execute a structured local host-inspection checklist and summarize findings.",
      minutes: 16,
      objectives: [
        "Run a complete OS, user, process, cron, and socket baseline",
        "Organize findings into a clear engineering summary",
      ],
      sections: [
        {
          heading: "Putting It All Together",
          paragraphs: [
            "Combine uname -a, id, ps, crontab -l, and socket listings into a concise local host baseline report. Always distinguish confirmed observations from assumptions.",
          ],
        },
      ],
      lab: {
        title: "Generate a Local Host Baseline Report",
        steps: [
          "Run uname -a, id, and ss -tuln (or lsof -iTCP -sTCP:LISTEN) and save the output to ~/ctf-practice/host-baseline.txt.",
          "Review the file and summarize OS, current user, and listening services.",
        ],
        expectedOutcome:
          "A reproducible local host baseline report.",
      },
      check: {
        question:
          "Why is an ordered host-inspection checklist superior to running random commands?",
        options: [
          "It bypasses file permissions",
          "It ensures host identity, accounts, processes, persistence, and network listeners are all systematically verified",
          "It disables kernel logging",
          "It installs updates automatically",
        ],
        correctIndex: 1,
        explanation:
          "A structured checklist prevents overlooking persistence mechanisms or unexpected network listeners.",
      },
    },
  ],
};
