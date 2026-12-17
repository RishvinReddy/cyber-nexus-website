export type LearningLevel = "beginner" | "intermediate" | "advanced";

export type LearningPath = {
  slug: string;
  title: string;
  description: string;
  level: LearningLevel;
  lessons: number;
};

export type LearningCategory = {
  slug: string;
  title: string;
  description: string;
  paths: LearningPath[];
};

export const learningCategories: LearningCategory[] = [
  {
    slug: "cyber-foundations",
    title: "Cyber Foundations",
    description:
      "Build the fundamentals of cybersecurity and structured problem solving.",
    paths: [
      {
        slug: "your-first-ctf",
        title: "Your First CTF",
        description:
          "Understand challenge formats, follow competition rules, and solve your first flag in a controlled lab.",
        level: "beginner",
        lessons: 5,
      },
      {
        slug: "files-and-hidden-data",
        title: "Files and Hidden Data",
        description:
          "Inspect file signatures, metadata, archives, and digital artifacts to identify useful evidence.",
        level: "beginner",
        lessons: 5,
      },
      {
        slug: "steganography",
        title: "Steganography",
        description:
          "Explore methods for discovering concealed information in images, audio, and text.",
        level: "beginner",
        lessons: 9,
      },
      {
        slug: "osint-basics",
        title: "OSINT Basics",
        description:
          "Conduct responsible open-source investigations using public profiles, images, and archived information.",
        level: "beginner",
        lessons: 16,
      },
      {
        slug: "security-basics",
        title: "Security Basics",
        description:
          "Learn essential security concepts, common threats, phishing indicators, and safe online practices.",
        level: "beginner",
        lessons: 16,
      },
    ],
  },
  {
    slug: "operating-systems",
    title: "Operating Systems",
    description:
      "Understand operating-system internals, administration, processes, and access control.",
    paths: [
      {
        slug: "linux-system-basics",
        title: "Linux System Basics",
        description:
          "Navigate the Linux filesystem, use shell commands, manage files, and understand user permissions.",
        level: "beginner",
        lessons: 14,
      },
      {
        slug: "inspect-a-linux-host",
        title: "Inspect a Linux Host",
        description:
          "Investigate running processes, system services, installed packages, and configuration settings.",
        level: "beginner",
        lessons: 9,
      },
      {
        slug: "windows-host-basics",
        title: "Windows Host Basics",
        description:
          "Explore Windows accounts, processes, services, filesystem structures, and registry fundamentals.",
        level: "beginner",
        lessons: 8,
      },
      {
        slug: "linux-privilege-escalation",
        title: "Linux Privilege Escalation",
        description:
          "Evaluate permissions, scheduled tasks, capabilities, and configuration weaknesses in authorized labs.",
        level: "intermediate",
        lessons: 16,
      },
      {
        slug: "windows-privilege-escalation",
        title: "Windows Privilege Escalation",
        description:
          "Study service configurations, scheduled tasks, token privileges, and local access-control weaknesses.",
        level: "intermediate",
        lessons: 10,
      },
    ],
  },
  {
    slug: "programming",
    title: "Programming",
    description:
      "Develop scripting and programming skills for automation and security engineering.",
    paths: [
      {
        slug: "python-basics",
        title: "Python Basics",
        description:
          "Learn Python syntax, data types, conditions, loops, functions, and practical scripting.",
        level: "beginner",
        lessons: 14,
      },
      {
        slug: "bytes-and-bits-in-python",
        title: "Bytes and Bits in Python",
        description:
          "Work with binary data, encodings, bitwise operations, integer representations, and byte sequences.",
        level: "beginner",
        lessons: 13,
      },
      {
        slug: "python-files-and-text",
        title: "Python Files and Text",
        description:
          "Read and process text, CSV, and JSON files, then extract patterns from structured data.",
        level: "beginner",
        lessons: 10,
      },
      {
        slug: "bash-scripts-for-solvers",
        title: "Bash Scripts for Solvers",
        description:
          "Build command-line scripts using shell variables, loops, conditions, pipes, and text-processing tools.",
        level: "beginner",
        lessons: 15,
      },
      {
        slug: "automate-ctf-tasks",
        title: "Automate CTF Tasks",
        description:
          "Use Python networking libraries and automation frameworks to streamline authorized challenge workflows.",
        level: "intermediate",
        lessons: 14,
      },
    ],
  },
  {
    slug: "networking",
    title: "Networking",
    description:
      "Understand network communication, protocols, traffic inspection, and service discovery.",
    paths: [
      {
        slug: "network-basics",
        title: "Network Basics",
        description:
          "Understand addressing, ports, protocols, TCP/IP layers, and how devices communicate.",
        level: "beginner",
        lessons: 16,
      },
      {
        slug: "packet-captures",
        title: "Packet Captures",
        description:
          "Analyze PCAP files with Wireshark and command-line tools to investigate network conversations.",
        level: "beginner",
        lessons: 16,
      },
      {
        slug: "service-discovery",
        title: "Service Discovery",
        description:
          "Identify services, interpret authorized scan results, and investigate DNS and exposed interfaces.",
        level: "intermediate",
        lessons: 11,
      },
      {
        slug: "tls-inspection",
        title: "TLS Inspection",
        description:
          "Examine certificates, TLS handshakes, session metadata, and supplied decryption key logs.",
        level: "intermediate",
        lessons: 10,
      },
    ],
  },
  {
    slug: "web-security",
    title: "Web Security",
    description:
      "Understand browser-server interactions, application vulnerabilities, and secure input handling.",
    paths: [
      {
        slug: "web-access",
        title: "Web Access",
        description:
          "Explore HTTP requests, authentication flows, session handling, account recovery, and API access.",
        level: "beginner",
        lessons: 15,
      },
      {
        slug: "web-input",
        title: "Web Input",
        description:
          "Understand how user-controlled input affects databases, browser rendering, and application security.",
        level: "beginner",
        lessons: 10,
      },
      {
        slug: "server-side-input",
        title: "Server-Side Input",
        description:
          "Examine input-handling boundaries involving commands, file paths, uploads, external requests, and templates.",
        level: "intermediate",
        lessons: 12,
      },
      {
        slug: "tokens-and-timing",
        title: "Tokens and Timing",
        description:
          "Study token validation, authentication boundaries, request ordering, and race conditions in test environments.",
        level: "intermediate",
        lessons: 14,
      },
    ],
  },
  {
    slug: "cryptography",
    title: "Cryptography",
    description:
      "Explore cryptographic principles, encryption systems, hashing, and implementation weaknesses.",
    paths: [
      {
        slug: "crypto-ctf-foundations",
        title: "Crypto CTF Foundations",
        description:
          "Recognize common cryptographic artifacts, distinguish encoding from encryption, and solve basic XOR exercises.",
        level: "beginner",
        lessons: 6,
      },
      {
        slug: "classical-ciphers",
        title: "Classical Ciphers",
        description:
          "Understand substitution and transposition ciphers and recover messages using cryptanalysis fundamentals.",
        level: "beginner",
        lessons: 10,
      },
      {
        slug: "hashes-and-passwords",
        title: "Hashes and Passwords",
        description:
          "Identify hash algorithms, understand password-storage practices, and examine weak authentication designs.",
        level: "beginner",
        lessons: 12,
      },
      {
        slug: "symmetric-cipher-attacks",
        title: "Symmetric Cipher Attacks",
        description:
          "Investigate encryption misuse, incorrect nonce handling, weak randomness, and implementation errors.",
        level: "intermediate",
        lessons: 14,
      },
      {
        slug: "rsa-attacks",
        title: "RSA Attacks",
        description:
          "Apply number theory and modular arithmetic to identify weaknesses in poorly configured RSA systems.",
        level: "intermediate",
        lessons: 18,
      },
      {
        slug: "key-exchange-and-signatures",
        title: "Key Exchange and Signatures",
        description:
          "Explore Diffie-Hellman, elliptic-curve cryptography, digital signatures, and trust assumptions.",
        level: "advanced",
        lessons: 11,
      },
    ],
  },
  {
    slug: "digital-forensics",
    title: "Digital Forensics",
    description:
      "Develop evidence-handling, acquisition, examination, and investigation skills.",
    paths: [
      {
        slug: "evidence-handling",
        title: "Evidence Handling",
        description:
          "Preserve evidence integrity, document acquisition, verify forensic images, and examine disk artifacts.",
        level: "beginner",
        lessons: 20,
      },
      {
        slug: "host-artifacts",
        title: "Host Artifacts",
        description:
          "Examine Windows event records, registry artifacts, timestamps, and user activity during investigations.",
        level: "intermediate",
        lessons: 17,
      },
      {
        slug: "live-systems-and-other-sources",
        title: "Live Systems and Other Sources",
        description:
          "Expand an investigation across memory, Linux systems, network devices, mobile platforms, and cloud sources.",
        level: "intermediate",
        lessons: 16,
      },
      {
        slug: "cross-source-cases",
        title: "Cross-Source Cases",
        description:
          "Correlate disk, host, network, and log evidence to develop defensible investigative findings.",
        level: "advanced",
        lessons: 13,
      },
    ],
  },
  {
    slug: "reverse-engineering",
    title: "Reverse Engineering",
    description:
      "Understand executable programs through static inspection and runtime analysis.",
    paths: [
      {
        slug: "native-code-basics",
        title: "Native Code Basics",
        description:
          "Connect C programming, x86-64 instructions, stack behaviour, and debugger fundamentals.",
        level: "beginner",
        lessons: 16,
      },
      {
        slug: "practical-reversing",
        title: "Practical Reversing",
        description:
          "Combine static and dynamic examination to understand compiled programs and recover expected inputs.",
        level: "intermediate",
        lessons: 11,
      },
      {
        slug: "other-reversing-targets",
        title: "Other Reversing Targets",
        description:
          "Explore managed applications, virtual machines, packed executables, and unfamiliar binary formats.",
        level: "advanced",
        lessons: 11,
      },
    ],
  },
  {
    slug: "binary-exploitation",
    title: "Binary Exploitation",
    description:
      "Study memory safety, program behaviour, and vulnerability analysis in controlled environments.",
    paths: [
      {
        slug: "stack-overflow-basics",
        title: "Stack Overflow Basics",
        description:
          "Understand stack memory, unsafe input handling, and return-address corruption through lab exercises.",
        level: "beginner",
        lessons: 13,
      },
      {
        slug: "format-strings-and-rop",
        title: "Format Strings and ROP",
        description:
          "Study format-string vulnerabilities, memory disclosure, and return-oriented programming concepts.",
        level: "intermediate",
        lessons: 9,
      },
      {
        slug: "heap-memory-bugs",
        title: "Heap Memory Bugs",
        description:
          "Understand dynamic allocation, memory lifetimes, object reuse, and common heap corruption patterns.",
        level: "advanced",
        lessons: 13,
      },
    ],
  },
  {
    slug: "malware-analysis",
    title: "Malware Analysis",
    description:
      "Learn safe malware triage, executable inspection, dynamic analysis, and reverse-engineering techniques.",
    paths: [
      {
        slug: "basic-malware-analysis",
        title: "Basic Malware Analysis",
        description:
          "Perform initial malware triage through fingerprints, strings, imports, isolated virtual machines, and monitoring.",
        level: "beginner",
        lessons: 16,
      },
      {
        slug: "reading-the-disassembly",
        title: "Reading the Disassembly",
        description:
          "Interpret assembly instructions, examine executable internals, and understand relevant operating-system APIs.",
        level: "intermediate",
        lessons: 16,
      },
      {
        slug: "dynamic-analysis-with-debuggers",
        title: "Dynamic Analysis with Debuggers",
        description:
          "Use breakpoints, exceptions, and debugger workflows to observe program execution in isolated environments.",
        level: "intermediate",
        lessons: 11,
      },
      {
        slug: "malware-functionality",
        title: "Malware Functionality",
        description:
          "Recognize suspicious behaviours involving persistence, execution, encoded data, and network communication.",
        level: "advanced",
        lessons: 16,
      },
      {
        slug: "anti-reverse-engineering",
        title: "Anti-Reverse-Engineering",
        description:
          "Study anti-debugging, anti-analysis, packing, virtualization checks, and techniques that complicate examination.",
        level: "advanced",
        lessons: 12,
      },
      {
        slug: "special-targets",
        title: "Special Targets",
        description:
          "Examine advanced targets involving shellcode, C++ object structures, and 64-bit executable behaviour.",
        level: "advanced",
        lessons: 10,
      },
    ],
  },
];

export const learningPaths = learningCategories.flatMap(
  (category) => category.paths
);

export const totalLessons = learningPaths.reduce(
  (total, path) => total + path.lessons,
  0
);
