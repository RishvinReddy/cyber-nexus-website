export type LearningLevel = "beginner" | "intermediate" | "advanced";

export type LessonSection = {
  heading: string;
  paragraphs: string[];
  code?: string;
  note?: string;
};

export type LessonCheck = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type PracticalLab = {
  title: string;
  steps: string[];
  expectedOutcome: string;
};

export type LearningLesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  objectives: string[];
  sections: LessonSection[];
  lab: PracticalLab;
  check: LessonCheck;
};

export type LearningModule = {
  slug: string;
  title: string;
  description: string;
  lessonSlugs: string[];
};

export type LearningModulePath = {
  slug: string;
  title: string;
  level: LearningLevel;
  category: string;
  summary: string;
  description: string;
  prerequisites: string[];
  outcomes: string[];
  labSafety: string;
  modules: LearningModule[];
  lessons: LearningLesson[];
};

export const linuxSystemBasics: LearningModulePath = {
  "slug": "linux-system-basics",
  "title": "Linux System Basics",
  "level": "beginner",
  "category": "Operating Systems",
  "summary": "Build practical Linux foundations through the terminal, filesystem, permissions, processes, services, logs, networking, and shell scripting.",
  "description": "A beginner-friendly, hands-on path for understanding and administering a Linux system you own or are authorized to use.",
  "prerequisites": [
    "Basic computer literacy",
    "Access to a Linux environment, virtual machine, or suitable WSL installation",
    "A standard user account; administrative access is only needed for optional inspection"
  ],
  "outcomes": [
    "Navigate the Linux command line and filesystem confidently.",
    "Inspect files, users, groups, permissions, processes, and services.",
    "Read basic logs and collect host and network information.",
    "Write a small, safe Bash script for a repeatable task."
  ],
  "labSafety": "Use a personal Linux installation or an authorized lab machine. Follow commands exactly as written, verify your current directory before file operations, and do not run unfamiliar commands with elevated privileges. The labs in this path are designed to use read-only inspection or a dedicated practice directory.",
  "modules": [
    {
      "slug": "linux-foundations",
      "title": "Linux and Shell Foundations",
      "description": "Understand Linux as an operating system, identify its core components, and become comfortable working in a command-line environment.",
      "lessonSlugs": [
        "what-is-linux",
        "terminal-and-shell",
        "linux-filesystem"
      ]
    },
    {
      "slug": "files-and-permissions",
      "title": "Files, Directories and Permissions",
      "description": "Navigate the filesystem, inspect and manage files, search content, and understand Linux identity and access controls.",
      "lessonSlugs": [
        "navigate-the-filesystem",
        "manage-files-safely",
        "search-files-and-text",
        "users-and-groups",
        "file-permissions"
      ]
    },
    {
      "slug": "processes-and-services",
      "title": "Processes, Services and Packages",
      "description": "Inspect running programs, understand service management, install trusted software, and investigate system logs.",
      "lessonSlugs": [
        "processes-and-signals",
        "systemd-services",
        "package-management",
        "logs-and-troubleshooting"
      ]
    },
    {
      "slug": "system-awareness",
      "title": "System Awareness and Automation",
      "description": "Collect basic host and network information, then automate repeatable administrative tasks with safe shell scripts.",
      "lessonSlugs": [
        "system-and-network-information",
        "bash-scripting-basics"
      ]
    }
  ],
  "lessons": [
    {
      "slug": "what-is-linux",
      "title": "What Is Linux?",
      "summary": "Understand the Linux kernel, distributions, and the components that make a Linux system usable.",
      "minutes": 12,
      "objectives": [
        "Distinguish the Linux kernel from a complete Linux distribution.",
        "Identify common distribution families and their package managers.",
        "Choose a safe local environment for learning Linux."
      ],
      "sections": [
        {
          "heading": "Linux is more than a command line",
          "paragraphs": [
            "Linux is an open-source, Unix-like operating-system kernel. The kernel manages hardware resources and provides core services such as process scheduling, memory management, device access, and networking.",
            "A usable Linux system combines the kernel with system libraries, command-line utilities, services, a package manager, and often a graphical desktop. A collection of these components, assembled and maintained as a product, is called a distribution (or distro)."
          ]
        },
        {
          "heading": "Understand the main components",
          "paragraphs": [
            "The kernel is the privileged core. User-space programs run above it. The shell interprets commands, system services provide background functionality, and package-management tools install and update software.",
            "The filesystem presents files, directories, devices, and many system interfaces through a common directory tree. This is one reason Linux administration often involves inspecting paths under /etc, /var, /home, and /proc."
          ],
          "code": "uname -s\ncat /etc/os-release",
          "note": "These commands only report the kernel name and distribution details; they do not change system state."
        },
        {
          "heading": "Choose a learning environment",
          "paragraphs": [
            "Use a Linux virtual machine, a spare test machine, or Windows Subsystem for Linux if it is available and appropriate for your setup. A virtual machine snapshot provides a practical recovery point before experiments.",
            "For this path, use a standard non-root account. Use sudo only when a lesson explicitly requires administrative privileges, and read a command before running it."
          ]
        }
      ],
      "lab": {
        "title": "Identify your Linux environment",
        "steps": [
          "Open a terminal in a Linux environment you own or are authorized to use.",
          "Run uname -s to identify the kernel family.",
          "Run cat /etc/os-release to identify the distribution and version.",
          "Record the distribution name, version, and kernel family in your learning notes."
        ],
        "expectedOutcome": "You can explain which distribution you are using and distinguish its release information from the kernel name."
      },
      "check": {
        "question": "Which component is the core of the Linux operating system?",
        "options": [
          "The desktop environment",
          "The Linux kernel",
          "The package manager",
          "The terminal emulator"
        ],
        "correctIndex": 1,
        "explanation": "The Linux kernel manages core system resources and hardware interactions. A distribution packages the kernel with user-space tools and other software."
      }
    },
    {
      "slug": "terminal-and-shell",
      "title": "Terminal and Shell",
      "summary": "Learn how the terminal, shell, command syntax, and command help fit together.",
      "minutes": 15,
      "objectives": [
        "Explain the difference between a terminal emulator and a shell.",
        "Recognize commands, options, arguments, and paths.",
        "Find built-in help and manual documentation."
      ],
      "sections": [
        {
          "heading": "Terminal versus shell",
          "paragraphs": [
            "A terminal emulator is the application window that displays text input and output. A shell is the program running inside it that reads commands and launches other programs.",
            "Bash, Zsh, and Fish are examples of shells. The same terminal application can often run different shells. Your prompt is the text that indicates the shell is ready for input."
          ]
        },
        {
          "heading": "Read a command",
          "paragraphs": [
            "A typical command has a program name followed by options and arguments. Options change behaviour; arguments provide values such as file names or directories. Quoting matters when a path contains spaces or shell metacharacters.",
            "Start with commands that inspect state. Avoid copying commands from untrusted sources, especially commands that use sudo, delete files, download scripts, or pipe downloaded content directly into a shell."
          ],
          "code": "pwd\nls -lah\nls --help\nman ls",
          "note": "Press q to exit most manual-page viewers. Not every utility supports the same help options."
        },
        {
          "heading": "Use documentation before guessing",
          "paragraphs": [
            "Use command help for a quick list of options and manual pages for fuller explanations. Some commands also provide an info page or documentation under /usr/share/doc.",
            "When a command behaves unexpectedly, check its manual page, the command's version, and the exact path or arguments supplied before changing system configuration."
          ]
        }
      ],
      "lab": {
        "title": "Explore shell help",
        "steps": [
          "Run pwd and note the directory printed.",
          "Run ls --help and locate the option for showing hidden files.",
          "Open man ls, find the description of the -a option, and exit with q.",
          "Run ls -la and identify one entry beginning with a dot."
        ],
        "expectedOutcome": "You can navigate a terminal, identify command components, and use documentation to understand an option."
      },
      "check": {
        "question": "What is the shell's primary role?",
        "options": [
          "Physically display pixels",
          "Interpret commands and launch programs",
          "Manage the monitor's refresh rate",
          "Replace the Linux kernel"
        ],
        "correctIndex": 1,
        "explanation": "The shell reads command input, interprets shell syntax, and starts programs. The terminal emulator provides the text interface."
      }
    },
    {
      "slug": "linux-filesystem",
      "title": "The Linux Filesystem",
      "summary": "Learn the purpose of common top-level directories and how Linux represents system resources.",
      "minutes": 18,
      "objectives": [
        "Explain the role of the root directory.",
        "Recognize commonly used system directories.",
        "Distinguish user data, configuration, logs, and temporary files."
      ],
      "sections": [
        {
          "heading": "One directory tree",
          "paragraphs": [
            "Linux organizes files beneath a single root directory, written as /. Storage devices and partitions are mounted at locations inside this tree. A path beginning with / is an absolute path.",
            "The filesystem hierarchy standard documents common directory conventions. Individual distributions may differ in details, but the major locations are familiar across many Linux systems."
          ]
        },
        {
          "heading": "Important locations",
          "paragraphs": [
            "/home usually contains regular users' personal files. /etc contains system-wide configuration. /var stores variable data such as logs, caches, and application state. /tmp is intended for temporary files.",
            "/usr contains much of the installed user-space software and shared resources. /bin and /sbin may be standalone directories or links into /usr, depending on the distribution. /dev exposes device files, while /proc and /sys expose kernel and device information.",
            "/boot contains files needed to start the system. Do not edit or remove files in system directories unless you understand the change and have a recovery plan."
          ],
          "code": "ls /\nprintf '\\nConfiguration: '\nls /etc | head -n 5\nprintf '\\nLogs: '\nls /var/log | head -n 5",
          "note": "The commands list directory entries. Access to some files may be restricted by permissions."
        },
        {
          "heading": "Files are interfaces too",
          "paragraphs": [
            "Linux exposes many resources through file-like interfaces. For example, process information is visible under /proc. These interfaces make system inspection consistent, but not every entry behaves like an ordinary stored file.",
            "Treat system directories as important infrastructure. Prefer read-only inspection while learning, and keep experiments inside a dedicated directory in your home folder."
          ]
        }
      ],
      "lab": {
        "title": "Map common directories",
        "steps": [
          "Run ls / to inspect the top-level directory names.",
          "Use ls -ld /home /etc /var /tmp /usr /proc /dev to inspect the directories themselves.",
          "Write one sentence describing the purpose of /etc, /var, and /home.",
          "Identify which directory you should use for your own practice files."
        ],
        "expectedOutcome": "You can identify common Linux directory locations and choose a safe location for personal exercises."
      },
      "check": {
        "question": "Which directory conventionally stores system-wide configuration files?",
        "options": [
          "/home",
          "/etc",
          "/tmp",
          "/proc"
        ],
        "correctIndex": 1,
        "explanation": "/etc is the standard location for system-wide configuration files. /home contains users' personal directories, /tmp is temporary storage, and /proc exposes process and kernel information."
      }
    },
    {
      "slug": "navigate-the-filesystem",
      "title": "Navigate the Filesystem",
      "summary": "Move through directories confidently using absolute paths, relative paths, and directory listings.",
      "minutes": 15,
      "objectives": [
        "Use pwd, cd, and ls to navigate directories.",
        "Explain absolute and relative paths.",
        "Understand the meaning of ., .., and ~."
      ],
      "sections": [
        {
          "heading": "Know where you are",
          "paragraphs": [
            "pwd prints the current working directory. ls lists directory contents. cd changes the working directory. These commands form the foundation of command-line navigation.",
            "An absolute path starts at /, such as /home/student/Documents. A relative path is interpreted from the current working directory, such as Documents or ../Downloads."
          ],
          "code": "pwd\nls -lah\ncd /etc\npwd\ncd ~\npwd"
        },
        {
          "heading": "Special path shortcuts",
          "paragraphs": [
            "A single dot (.) refers to the current directory. Two dots (..) refer to its parent. The tilde (~) commonly expands to the current user's home directory.",
            "A leading slash makes a path absolute. Without it, the shell resolves the path from your current location. Quoting or escaping spaces prevents the shell from treating part of a path as a separate argument."
          ],
          "code": "cd ..\ncd ./Documents\ncd \"$HOME\"\ncd \"/path/with spaces\"",
          "note": "The example paths are illustrative. Use directories that actually exist on your system."
        },
        {
          "heading": "Inspect before changing location",
          "paragraphs": [
            "Use ls -la to include hidden entries and long-format details. The first character in a long listing indicates the file type; the next characters show permission bits.",
            "If cd fails, check spelling, capitalization, and permissions. Linux paths are generally case-sensitive, so Documents and documents may be different names."
          ]
        }
      ],
      "lab": {
        "title": "Create a navigation routine",
        "steps": [
          "Run pwd to record your starting location.",
          "Run cd ~, then create a practice directory with mkdir -p ~/linux-learning/navigation.",
          "Navigate into it using both an absolute path and a relative path.",
          "Use cd .. and pwd to confirm that you moved to the parent directory."
        ],
        "expectedOutcome": "You can move to a known directory using absolute and relative paths without losing track of your location."
      },
      "check": {
        "question": "What does the path component .. represent?",
        "options": [
          "The root directory",
          "The current directory",
          "The parent directory",
          "The user's home directory"
        ],
        "correctIndex": 2,
        "explanation": "The two-dot path component refers to the parent of the current directory. A single dot refers to the current directory."
      }
    },
    {
      "slug": "manage-files-safely",
      "title": "Manage Files Safely",
      "summary": "Create, copy, move, inspect, and remove files while understanding the impact of each operation.",
      "minutes": 20,
      "objectives": [
        "Create directories and empty files.",
        "Inspect text files and basic file metadata.",
        "Copy, move, and remove practice files safely."
      ],
      "sections": [
        {
          "heading": "Create and inspect",
          "paragraphs": [
            "mkdir creates directories and touch creates an empty file when the target does not exist. cat prints a file's contents; less is more suitable for reading longer files interactively. head and tail show the beginning and end of a file.",
            "file identifies a file using its content and format signatures rather than relying only on its extension. stat reports metadata such as size, ownership, and timestamps."
          ],
          "code": "mkdir -p ~/linux-learning/files\ncd ~/linux-learning/files\ntouch notes.txt\nprintf 'Linux practice\\n' > notes.txt\ncat notes.txt\nfile notes.txt\nstat notes.txt",
          "note": "The > operator replaces the destination file's contents. Use it only with a file you intend to overwrite."
        },
        {
          "heading": "Copy and move",
          "paragraphs": [
            "cp copies files and directories. Use -r when copying directories. mv renames a file or moves it to another directory. Check the source and destination carefully before running either command.",
            "Use ls to verify the result. For important data, make a backup before performing bulk file operations."
          ],
          "code": "cp notes.txt notes-copy.txt\nmv notes-copy.txt archive.txt\nls -l"
        },
        {
          "heading": "Remove with care",
          "paragraphs": [
            "rm removes directory entries. Unlike a graphical file manager, it may not place removed files in a recycle bin. Recursive removal can affect many files, so never experiment with it using broad paths or elevated privileges.",
            "For this course, remove only a specifically named file created inside your practice directory. Never copy a destructive command from an unknown source."
          ],
          "code": "rm archive.txt\nls -l",
          "note": "The sample command removes only the archive.txt file created in this lesson's practice folder. Confirm your current directory with pwd first."
        }
      ],
      "lab": {
        "title": "Build a safe file workspace",
        "steps": [
          "Create ~/linux-learning/files and move into it.",
          "Create a file named notes.txt containing a short sentence using printf.",
          "Copy it to backup.txt and verify both files with ls -l.",
          "Rename backup.txt to archived-notes.txt and inspect it with file.",
          "After confirming the current directory, remove only archived-notes.txt."
        ],
        "expectedOutcome": "You can perform basic file operations and verify the target before using a command that changes or removes data."
      },
      "check": {
        "question": "Which command is designed to identify a file's type from its contents?",
        "options": [
          "pwd",
          "file",
          "cd",
          "whoami"
        ],
        "correctIndex": 1,
        "explanation": "The file command examines the file content and reports the type it detects. A filename extension alone is not reliable evidence of file format."
      }
    },
    {
      "slug": "search-files-and-text",
      "title": "Search Files and Text",
      "summary": "Find files by location and metadata, and search text safely with common command-line tools.",
      "minutes": 20,
      "objectives": [
        "Search file contents with grep.",
        "Find files by name and type with find.",
        "Use pipelines and quoting to combine read-only commands."
      ],
      "sections": [
        {
          "heading": "Search within text",
          "paragraphs": [
            "grep searches input for lines matching a pattern. It supports fixed strings and regular expressions. The -i option ignores letter case, while -n prints matching line numbers.",
            "Start with a narrow directory and a specific file pattern. Searching all of a system from / can be slow and may produce permission errors."
          ],
          "code": "grep -n \"error\" ~/linux-learning/example.log\ngrep -i \"warning\" ~/linux-learning/example.log",
          "note": "The example log file is illustrative. Create a practice text file or use a log you are authorized to inspect."
        },
        {
          "heading": "Find files by attributes",
          "paragraphs": [
            "find walks a directory tree and applies tests such as name, type, size, and modification time. Its search root matters: begin in your practice directory rather than the entire filesystem.",
            "Use -type f for regular files and -type d for directories. Quote wildcard patterns so the shell does not expand them before find receives them."
          ],
          "code": "find ~/linux-learning -type f -name \"*.txt\"\nfind ~/linux-learning -type d"
        },
        {
          "heading": "Combine commands with pipelines",
          "paragraphs": [
            "A pipe (|) sends the standard output of one command to the standard input of another. It is useful for composing inspection commands without writing intermediate files.",
            "For example, sort orders lines and uniq -c counts adjacent duplicate lines. Inspect every part of a pipeline before running it, especially when commands after the pipe can modify files."
          ],
          "code": "printf 'apple\\npear\\napple\\n' | sort | uniq -c"
        }
      ],
      "lab": {
        "title": "Search a small practice dataset",
        "steps": [
          "Create ~/linux-learning/search and add a text file containing the words info, warning, and error on separate lines.",
          "Use grep -n to find the line containing warning.",
          "Use grep -i to find ERROR without depending on letter case.",
          "Use find to locate all .txt files under ~/linux-learning.",
          "Use sort and uniq -c on a small sample created with printf."
        ],
        "expectedOutcome": "You can select a narrow search root and use grep and find to locate useful information without scanning unrelated system files."
      },
      "check": {
        "question": "Which find expression selects regular files?",
        "options": [
          "-type d",
          "-type f",
          "-name /",
          "-print0 only"
        ],
        "correctIndex": 1,
        "explanation": "find -type f selects regular files. The -type d test selects directories."
      }
    },
    {
      "slug": "users-and-groups",
      "title": "Users and Groups",
      "summary": "Understand Linux identities, group membership, administrative privileges, and least privilege.",
      "minutes": 18,
      "objectives": [
        "Identify the current user and group memberships.",
        "Explain user IDs and group IDs.",
        "Describe the purpose and risks of sudo."
      ],
      "sections": [
        {
          "heading": "Identity is part of access control",
          "paragraphs": [
            "Linux associates processes with user and group identities. The kernel uses these identities when checking whether a process may access a file or perform a privileged operation.",
            "User IDs (UIDs) identify accounts and group IDs (GIDs) identify groups. A user can belong to multiple groups, and group membership can grant access to shared resources."
          ],
          "code": "whoami\nid\ngroups"
        },
        {
          "heading": "Inspect account information",
          "paragraphs": [
            "The getent utility queries system databases through the configured Name Service Switch. It can show account and group records without requiring you to inspect or edit protected credential files.",
            "The /etc/passwd file contains account metadata, not users' password hashes on a typical modern distribution. Password hashes are held separately in protected storage. Do not attempt to read, change, or distribute credential databases during this introductory course."
          ],
          "code": "getent passwd \"$USER\"\ngetent group",
          "note": "Account and group output may contain usernames and local configuration details. Avoid sharing it publicly without reviewing it."
        },
        {
          "heading": "Use administrative access deliberately",
          "paragraphs": [
            "sudo allows an authorized user to run a command with elevated privileges according to local policy. It is not a general-purpose prefix to add whenever a command fails.",
            "Follow least privilege: use a regular account for routine work, understand the exact command before authorizing it, and prefer read-only checks when learning."
          ],
          "code": "sudo -l",
          "note": "sudo -l lists the commands your account may run through sudo. The result depends on local policy."
        }
      ],
      "lab": {
        "title": "Inspect your current identity",
        "steps": [
          "Run whoami to identify the current account name.",
          "Run id to record your UID, primary GID, and supplementary groups.",
          "Run groups and compare the output with id.",
          "Run getent passwd \"$USER\" to inspect the account record.",
          "Explain why you should not use sudo for commands that do not need elevated privileges."
        ],
        "expectedOutcome": "You can identify your account and explain why privileges should be limited to the task that needs them."
      },
      "check": {
        "question": "What is the main security principle behind using a regular account for routine work?",
        "options": [
          "Maximum privilege",
          "Least privilege",
          "Shared credentials",
          "Permanent root access"
        ],
        "correctIndex": 1,
        "explanation": "Least privilege means granting only the access necessary for a task and limiting how long elevated privileges are used."
      }
    },
    {
      "slug": "file-permissions",
      "title": "File Permissions",
      "summary": "Read Linux permission strings and apply safe permission changes in a practice directory.",
      "minutes": 20,
      "objectives": [
        "Interpret read, write, and execute permissions.",
        "Explain owner, group, and other permission classes.",
        "Use chmod and umask safely in a test directory."
      ],
      "sections": [
        {
          "heading": "Read a permission string",
          "paragraphs": [
            "A long listing begins with a file-type character followed by nine permission characters. These are grouped into owner, group, and other classes. Each class can receive read (r), write (w), and execute (x) permissions.",
            "For a regular file, read permits viewing contents, write permits modifying contents, and execute permits running it as a program. For a directory, read permits listing entries, write permits creating or removing entries, and execute permits traversing/searching the directory."
          ],
          "code": "ls -l ~/linux-learning"
        },
        {
          "heading": "Change permissions",
          "paragraphs": [
            "chmod changes permission bits. Symbolic notation expresses changes such as u+x (add execute for the owner). Numeric notation combines read=4, write=2, and execute=1 for each class.",
            "The mode 640 means owner read/write, group read, and no permissions for others. Use permission changes only on files you own in your practice directory."
          ],
          "code": "touch ~/linux-learning/permissions-demo.txt\nchmod 640 ~/linux-learning/permissions-demo.txt\nls -l ~/linux-learning/permissions-demo.txt\nchmod u+x ~/linux-learning/permissions-demo.txt",
          "note": "The last command adds execute permission for the owner. It is only a demonstration; text files do not normally need execute permission."
        },
        {
          "heading": "Ownership and default permissions",
          "paragraphs": [
            "chown changes file ownership and usually requires administrative privileges. Do not use it in this introductory lab. umask controls which permission bits are removed from newly created files and directories.",
            "Avoid broad recursive permission changes such as chmod -R on system paths. They can break services or expose sensitive data."
          ],
          "code": "umask\numask -S"
        }
      ],
      "lab": {
        "title": "Practice permission inspection",
        "steps": [
          "Create ~/linux-learning/permissions-demo.txt.",
          "Run ls -l and record the initial permission string.",
          "Apply chmod 640 to the file and verify the result.",
          "Use chmod u+x, inspect the result again, then restore the file to chmod 640.",
          "Explain the difference between file read permission and directory execute permission."
        ],
        "expectedOutcome": "You can interpret a permission string and make a narrowly scoped permission change to a file you own."
      },
      "check": {
        "question": "What permissions does numeric mode 640 represent?",
        "options": [
          "Owner rwx, group r, others none",
          "Owner rw, group r, others none",
          "Owner r, group rw, others none",
          "Owner rw, group rw, others r"
        ],
        "correctIndex": 1,
        "explanation": "6 is read (4) plus write (2), 4 is read only, and 0 grants no permissions. So 640 means owner rw-, group r--, others ---."
      }
    },
    {
      "slug": "processes-and-signals",
      "title": "Processes and Signals",
      "summary": "Inspect running processes, understand process identifiers, and learn safe signal handling.",
      "minutes": 20,
      "objectives": [
        "Explain what a process and PID represent.",
        "Inspect processes using ps and top.",
        "Distinguish graceful termination from forceful termination."
      ],
      "sections": [
        {
          "heading": "Programs become processes",
          "paragraphs": [
            "A process is a running instance of a program. The kernel assigns it a process ID (PID), tracks its resources, and schedules its execution. A process may create child processes.",
            "Process inspection helps administrators understand resource use and troubleshoot applications. Begin by identifying the process name, owner, PID, and command line before considering any action."
          ],
          "code": "ps -ef | head -n 15\ntop",
          "note": "Press q to exit top. Process command lines can contain sensitive arguments; review output before sharing it."
        },
        {
          "heading": "Signals request process behaviour",
          "paragraphs": [
            "Signals are notifications sent to processes. SIGTERM (15) requests that a process terminate and gives it an opportunity to clean up. SIGKILL (9) forces termination and cannot be caught or handled by the target process.",
            "Use a signal only when you own the process or are authorized to administer it. Start with the application's own shutdown procedure or a graceful termination request. Forceful termination is a last resort."
          ],
          "code": "sleep 300 &\nPID=$!\nprintf 'Started demo process: %s\\n' \"$PID\"\nkill -TERM \"$PID\"\nwait \"$PID\" 2>/dev/null || true",
          "note": "This example starts and terminates only a sleep process created by your current shell."
        },
        {
          "heading": "Resource inspection",
          "paragraphs": [
            "top provides a live view of processes and resource use. ps provides a snapshot. pgrep can search for process names, but a match is not proof that a process is safe to stop.",
            "Before terminating anything, confirm its identity, owner, parent process, and role. Avoid using broad process-kill patterns on shared or production systems."
          ],
          "code": "ps -p $$ -o pid,ppid,user,stat,comm\npgrep -a sleep"
        }
      ],
      "lab": {
        "title": "Observe a process you started",
        "steps": [
          "Start a harmless demo process with sleep 300 &.",
          "Record the PID printed by the shell's $! variable.",
          "Use ps -p PID -o pid,ppid,user,stat,comm, replacing PID with your value.",
          "Stop only that demo process with kill -TERM PID.",
          "Verify that it has exited using ps -p PID."
        ],
        "expectedOutcome": "You can inspect a process you created and stop it gracefully without affecting unrelated processes."
      },
      "check": {
        "question": "Which signal requests termination while allowing a process to handle cleanup?",
        "options": [
          "SIGKILL",
          "SIGTERM",
          "SIGSTOP",
          "SIGCONT"
        ],
        "correctIndex": 1,
        "explanation": "SIGTERM requests termination and can be handled by the process. SIGKILL forces termination and does not allow cleanup handlers to run."
      }
    },
    {
      "slug": "systemd-services",
      "title": "Systemd Services",
      "summary": "Understand background services and inspect their state and logs with systemctl and journalctl.",
      "minutes": 18,
      "objectives": [
        "Explain the role of a service manager.",
        "Inspect service status without changing it.",
        "Read service logs using journalctl."
      ],
      "sections": [
        {
          "heading": "What is a service?",
          "paragraphs": [
            "A service is a background program that provides a system or application function. Examples include time synchronization, networking, logging, and web application services.",
            "Many Linux distributions use systemd as an init system and service manager. A unit describes a managed resource; a service unit commonly represents a background service."
          ]
        },
        {
          "heading": "Inspect status first",
          "paragraphs": [
            "systemctl status shows whether a service is loaded and active, along with recent log lines and process details. list-units can show currently loaded units.",
            "During this introductory path, use read-only inspection commands. Starting, stopping, enabling, or disabling system services can change the behaviour of your machine."
          ],
          "code": "systemctl status\nsystemctl list-units --type=service --state=running",
          "note": "Some systems may not use systemd, and access to certain service details may require administrative privileges."
        },
        {
          "heading": "Read service logs",
          "paragraphs": [
            "journalctl queries the systemd journal. You can filter by unit, boot, or time. Logs may contain usernames, IP addresses, file paths, or other sensitive operational information.",
            "When troubleshooting, note the time of the event and correlate messages from the relevant service rather than assuming that the last log line identifies the root cause."
          ],
          "code": "journalctl -b -n 30 --no-pager\njournalctl -u ssh --since today --no-pager",
          "note": "The service name may differ by distribution; some systems use sshd instead of ssh. The second command may not be available to your account."
        }
      ],
      "lab": {
        "title": "Inspect a service without changing it",
        "steps": [
          "Run systemctl status and identify the overall system state.",
          "List running services with systemctl list-units --type=service --state=running.",
          "Choose a service you recognize and inspect it with systemctl status SERVICE.",
          "Read the most recent journal entries with journalctl -b -n 30 --no-pager.",
          "Write down one service name and explain its purpose using trusted documentation."
        ],
        "expectedOutcome": "You can inspect service state and read recent journal entries without starting, stopping, or modifying a service."
      },
      "check": {
        "question": "Which command reads entries from the systemd journal?",
        "options": [
          "chmod",
          "journalctl",
          "usermod",
          "mkfs"
        ],
        "correctIndex": 1,
        "explanation": "journalctl queries the systemd journal. systemctl is used to inspect and manage systemd units."
      }
    },
    {
      "slug": "package-management",
      "title": "Package Management",
      "summary": "Learn how distributions install, update, and remove software through trusted package repositories.",
      "minutes": 20,
      "objectives": [
        "Explain packages and repositories.",
        "Identify the package manager used by a distribution.",
        "Understand the difference between refreshing metadata and upgrading software."
      ],
      "sections": [
        {
          "heading": "Software is distributed as packages",
          "paragraphs": [
            "A package bundles software files and metadata such as version, dependencies, maintainer, and installation scripts. A repository is a source from which a package manager obtains trusted package metadata and packages.",
            "Package managers resolve dependencies and track installed software. Use repositories configured by your distribution or organization, and verify the source before adding third-party repositories."
          ]
        },
        {
          "heading": "Recognize common package managers",
          "paragraphs": [
            "Debian and Ubuntu commonly use APT with .deb packages. Fedora commonly uses DNF with RPM packages. Arch Linux uses pacman. Commands and package names vary by distribution.",
            "On APT-based systems, apt update refreshes local package metadata. apt upgrade installs available upgrades. These are different actions. A metadata refresh does not itself upgrade installed applications."
          ],
          "code": "cat /etc/os-release\napt --version\napt list --installed 2>/dev/null | head -n 10",
          "note": "The APT examples apply to Debian-based distributions. Do not run package installation or removal commands on a managed machine without permission."
        },
        {
          "heading": "Make changes deliberately",
          "paragraphs": [
            "Review the package manager's proposed changes before confirming an installation, upgrade, or removal. Pay attention to packages that will be removed as dependencies.",
            "Avoid downloading random binaries or piping remote install scripts directly into a shell. Prefer signed distribution repositories and documented vendor installation steps."
          ],
          "code": "apt show bash",
          "note": "apt show reads package metadata. It does not install or update the package."
        }
      ],
      "lab": {
        "title": "Inspect package metadata",
        "steps": [
          "Read /etc/os-release to identify your distribution.",
          "Check which package manager is installed.",
          "On an APT-based system, run apt show bash.",
          "Identify the version, package description, and repository information shown.",
          "Explain the difference between apt update and apt upgrade without executing either command."
        ],
        "expectedOutcome": "You can identify your package-management ecosystem and inspect package metadata before making software changes."
      },
      "check": {
        "question": "What does apt update do on a Debian-based system?",
        "options": [
          "Immediately upgrades every installed package",
          "Refreshes local package metadata",
          "Deletes old user accounts",
          "Changes file permissions"
        ],
        "correctIndex": 1,
        "explanation": "apt update refreshes package indexes from configured repositories. apt upgrade is a separate operation that applies available package upgrades."
      }
    },
    {
      "slug": "logs-and-troubleshooting",
      "title": "Logs and Troubleshooting",
      "summary": "Use system logs and a structured troubleshooting process to understand what happened on a host.",
      "minutes": 20,
      "objectives": [
        "Identify common locations and sources of Linux logs.",
        "Filter recent journal entries.",
        "Build a basic evidence-led troubleshooting sequence."
      ],
      "sections": [
        {
          "heading": "Logs preserve operational events",
          "paragraphs": [
            "Logs record events emitted by the kernel, services, and applications. Depending on the distribution and configuration, text logs may be stored under /var/log, while systemd-based systems may also use the journal.",
            "Logs are useful for troubleshooting and security investigations, but they are not a complete record of every action. Retention, permissions, time synchronization, and application configuration affect what is available."
          ],
          "code": "ls -lah /var/log\njournalctl -b -n 50 --no-pager"
        },
        {
          "heading": "Filter by time and source",
          "paragraphs": [
            "Start with a narrow time window and a known service. journalctl can filter by boot, unit, and date. Text tools such as grep can help find keywords, but interpret matches in context.",
            "Record timestamps and time zones. Clock drift between systems can make events appear out of order when you correlate logs from different hosts."
          ],
          "code": "journalctl --since \"1 hour ago\" --no-pager\njournalctl -u SERVICE --since today --no-pager",
          "note": "Replace SERVICE with a service unit you are authorized to inspect."
        },
        {
          "heading": "Use a repeatable method",
          "paragraphs": [
            "Define the symptom, identify the affected host and service, establish the timeframe, collect relevant logs, and compare the evidence with a known-good baseline. Change one variable at a time and document each change.",
            "Preserve original evidence when investigating a security incident. Do not clear logs or modify evidence sources to make an error disappear."
          ]
        }
      ],
      "lab": {
        "title": "Build a short troubleshooting timeline",
        "steps": [
          "Record the current time and the host name.",
          "Read the last 50 journal entries from the current boot.",
          "Filter a narrow time window using journalctl --since.",
          "Choose one service and inspect its recent entries.",
          "Write a three-line timeline containing the observed time, event, and source."
        ],
        "expectedOutcome": "You can collect a small, time-bounded set of log evidence and summarize it without altering the underlying records."
      },
      "check": {
        "question": "Why should an investigator record timestamps and time zones when reviewing logs?",
        "options": [
          "To change the kernel version",
          "To correlate events accurately across systems",
          "To hide older entries",
          "To grant administrator rights"
        ],
        "correctIndex": 1,
        "explanation": "Timestamps and time zones are essential when correlating events from multiple systems. Clock differences can otherwise distort the event sequence."
      }
    },
    {
      "slug": "system-and-network-information",
      "title": "System and Network Information",
      "summary": "Collect a basic inventory of host identity, kernel details, interfaces, routes, and listening sockets.",
      "minutes": 20,
      "objectives": [
        "Collect basic host and kernel information.",
        "Inspect network interfaces and routes.",
        "Identify listening sockets without probing external systems."
      ],
      "sections": [
        {
          "heading": "Collect host information",
          "paragraphs": [
            "A baseline begins with host identity, distribution, kernel release, architecture, and uptime. These details help explain differences between machines and provide context for troubleshooting.",
            "Use read-only utilities to collect an inventory. Be mindful that hostnames, local usernames, addresses, and process arguments may be sensitive when shared."
          ],
          "code": "hostnamectl\nuname -r\nuname -m\nuptime"
        },
        {
          "heading": "Understand interfaces and routes",
          "paragraphs": [
            "An interface represents a network attachment such as Ethernet, Wi-Fi, loopback, or a virtual interface. ip address shows interface addresses; ip route shows the routing table.",
            "An IP address identifies an interface within an address plan. A route describes where traffic should be sent. The default route is normally used when no more-specific route matches."
          ],
          "code": "ip address show\nip route show"
        },
        {
          "heading": "Inspect local listening sockets",
          "paragraphs": [
            "A socket is an endpoint for communication. ss can display socket information, including listening TCP and UDP sockets. A listening socket is not automatically vulnerable; exposure depends on its bind address, authentication, firewall policy, and application behaviour.",
            "This lesson focuses on inventory of your own host. Do not scan or probe systems outside your ownership or explicit authorization."
          ],
          "code": "ss -lnt\nss -lnu",
          "note": "These commands list local listening TCP and UDP sockets. Additional process details may require elevated privileges."
        }
      ],
      "lab": {
        "title": "Create a local host inventory",
        "steps": [
          "Run hostnamectl and record the operating-system and host information you are comfortable documenting.",
          "Run uname -r and uname -m to record kernel release and architecture.",
          "Run ip address show and identify the loopback interface.",
          "Run ip route show and identify the default route, if present.",
          "Run ss -lnt and note one listening port on your own machine, if any."
        ],
        "expectedOutcome": "You can describe the basic identity and network configuration of your own Linux host using read-only commands."
      },
      "check": {
        "question": "Which command displays the local routing table?",
        "options": [
          "ip route show",
          "chmod -R",
          "journalctl -b",
          "touch route"
        ],
        "correctIndex": 0,
        "explanation": "ip route show displays the kernel's routing table. ip address show lists network interfaces and their addresses."
      }
    },
    {
      "slug": "bash-scripting-basics",
      "title": "Bash Scripting Basics",
      "summary": "Turn repeatable command-line tasks into small, readable scripts with safe quoting and predictable exit behaviour.",
      "minutes": 25,
      "objectives": [
        "Create and execute a simple Bash script.",
        "Use variables, quoting, and conditional expressions.",
        "Interpret exit status and validate script inputs."
      ],
      "sections": [
        {
          "heading": "A script is a repeatable sequence",
          "paragraphs": [
            "A shell script stores commands in a text file so they can be reviewed, repeated, and version-controlled. A shebang such as #!/usr/bin/env bash asks the environment to locate Bash.",
            "Use descriptive names, comments, and predictable output. Keep early scripts read-only or limited to a dedicated practice directory."
          ],
          "code": "#!/usr/bin/env bash\n\nprintf 'Hello from Linux learning\\n'\nprintf 'Current user: %s\\n' \"$USER\""
        },
        {
          "heading": "Variables and quoting",
          "paragraphs": [
            "Assign a variable without spaces around the equals sign. Expand it with a dollar sign. Quote variable expansions to preserve spaces and prevent unintended word splitting or wildcard expansion.",
            "Prefer printf for predictable formatted output. Use clear variable names and validate values before passing them to commands."
          ],
          "code": "#!/usr/bin/env bash\n\npractice_dir=\"$HOME/linux-learning\"\nprintf 'Practice directory: %s\\n' \"$practice_dir\"\n\nif [[ -d \"$practice_dir\" ]]; then\n  printf 'Directory exists\\n'\nelse\n  printf 'Directory does not exist\\n'\nfi"
        },
        {
          "heading": "Exit status and safer habits",
          "paragraphs": [
            "A command returns an exit status: zero conventionally indicates success, and a non-zero value indicates an error or another condition. The special parameter $? contains the previous command's status.",
            "Use safe defaults. Avoid evaluating untrusted strings as shell code. Do not use eval for ordinary variable handling. Test scripts with sample data and read every command before running it."
          ],
          "code": "mkdir -p \"$HOME/linux-learning/scripts\"\ncat > \"$HOME/linux-learning/scripts/check-dir.sh\" <<'EOF'\n#!/usr/bin/env bash\n\npractice_dir=\"$HOME/linux-learning\"\n\nif [[ -d \"$practice_dir\" ]]; then\n  printf 'OK: %s exists\\n' \"$practice_dir\"\nelse\n  printf 'Missing: %s\\n' \"$practice_dir\" >&2\n  exit 1\nfi\nEOF\nbash \"$HOME/linux-learning/scripts/check-dir.sh\"",
          "note": "The example writes one script into your practice directory and runs it with Bash. It does not require changing system files or permissions."
        }
      ],
      "lab": {
        "title": "Write a directory-check script",
        "steps": [
          "Create ~/linux-learning/scripts.",
          "Create check-dir.sh with a Bash shebang and a variable named practice_dir.",
          "Use an if statement with [[ -d \"$practice_dir\" ]] to check whether the directory exists.",
          "Print a success message when it exists and a clear error message otherwise.",
          "Run the script with bash check-dir.sh and inspect its exit status using echo $?."
        ],
        "expectedOutcome": "You can write and run a small script that uses a variable, quoted path, conditional, and meaningful exit status."
      },
      "check": {
        "question": "Why should shell variable expansions usually be quoted?",
        "options": [
          "To change the variable's value",
          "To prevent unwanted word splitting and wildcard expansion",
          "To run the command as root",
          "To disable exit codes"
        ],
        "correctIndex": 1,
        "explanation": "Quoting variable expansions generally preserves the value as one argument and prevents spaces or wildcard characters from being interpreted unexpectedly."
      }
    }
  ]
} as LearningModulePath;

export const linuxLessons = linuxSystemBasics.lessons;

export const linuxLessonIndex = new Map(
  linuxLessons.map((lesson, index) => [lesson.slug, index] as const)
);

export function getLinuxLesson(slug: string): LearningLesson | undefined {
  return linuxLessons.find((lesson) => lesson.slug === slug);
}

export function getLinuxModuleForLesson(
  lessonSlug: string
): LearningModule | undefined {
  return linuxSystemBasics.modules.find((module) =>
    module.lessonSlugs.includes(lessonSlug)
  );
}

export const linuxTotalMinutes = linuxLessons.reduce(
  (total, lesson) => total + lesson.minutes,
  0
);
