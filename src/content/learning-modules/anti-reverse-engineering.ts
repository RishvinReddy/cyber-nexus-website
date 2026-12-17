import type { LearningModulePath } from "@/content/learning-modules/types";

export const antiReverseEngineering: LearningModulePath = {
  slug: "anti-reverse-engineering",
  title: "Anti-Reverse-Engineering",
  level: "advanced",
  category: "Malware Analysis",
  summary:
    "Study anti-debugging, anti-analysis, packing, virtualization checks, and techniques that complicate examination.",
  description:
    "Advanced binaries actively detect debuggers, virtual machines, sandboxes, and static disassemblers. This path explains how anti-debug APIs, PEB flags, timing checks, anti-VM artifacts, API hashing, and control-flow obfuscation work—and how analysts recognize and handle them cleanly in a lab.",
  prerequisites: ["Reading the Disassembly", "Dynamic Analysis with Debuggers"],
  outcomes: [
    "Recognize Windows anti-debugging checks (IsDebuggerPresent, PEB, NtQueryInformationProcess, hardware BP checks)",
    "Identify timing-based anti-analysis (RDTSC, GetTickCount) and sleep-acceleration checks",
    "Spot anti-VM / sandbox environment checks (CPUID, MAC OUIs, registry/driver artifacts)",
    "Resolve API hashing (ROR13/CRC32) and recognize control-flow flattening obfuscation",
  ],
  labSafety:
    "Study all anti-analysis patterns statically or inside isolated lab VMs using harmless test binaries.",
  modules: [
    {
      slug: "anti-debugging-mechanisms",
      title: "Anti-Debugging Mechanisms",
      description:
        "Spot API, PEB, exception, and hardware-breakpoint checks in disassembly.",
      lessonSlugs: [
        "peb-beingdebugged-and-ntglobalflag",
        "ntqueryinformationprocess-and-debug-port",
        "exception-and-trap-flag-tricks",
        "detecting-int3-and-hardware-breakpoints",
      ],
    },
    {
      slug: "timing-and-sandbox-evasion",
      title: "Timing & Sandbox / VM Evasion",
      description:
        "Recognize RDTSC deltas, sleep skipping, and VM-artifact fingerprinting.",
      lessonSlugs: [
        "timing-checks-rdtsc-and-gettickcount",
        "sleep-delays-and-user-interaction-checks",
        "vm-artifacts-cpuid-mac-and-drivers",
        "mitigating-anti-vm-in-lab",
      ],
    },
    {
      slug: "code-obfuscation-and-unpacking",
      title: "Code Obfuscation & Dynamic Unpacking",
      description:
        "Resolve hashed APIs, spot opaque predicates, and locate unpacked code cleanly.",
      lessonSlugs: [
        "api-hashing-ror13-and-crc32",
        "opaque-predicates-and-flattening",
        "api-and-memory-dump-unpacking",
        "anti-re-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "peb-beingdebugged-and-ntglobalflag",
      title: "PEB Checks: BeingDebugged & NtGlobalFlag",
      summary:
        "Spot direct Process Environment Block (PEB) reads in disassembly without any API call.",
      minutes: 13,
      objectives: [
        "Recognize fs:[0x30] (x86) and gs:[0x60] (x64) as PEB access",
        "Identify PEB+0x02 (BeingDebugged) and NtGlobalFlag (0x70) checks",
      ],
      sections: [
        {
          heading: "Silent Debugger Detection",
          paragraphs: [
            "Instead of calling IsDebuggerPresent(), binaries often inline it by reading gs:[0x60] (x64 PEB) and checking byte [rax + 2] (BeingDebugged) or NtGlobalFlag (0x70 when started under a debugger due to heap-debug flags).",
          ],
          code: `; x64 PEB BeingDebugged check:\nmov rax, gs:[0x60]\nmovzx eax, byte ptr [rax + 2]\ntest eax, eax`,
        },
      ],
      lab: {
        title: "Spot Inline PEB Access",
        steps: [
          "Identify what gs:[0x60] and fs:[0x30] point to on Windows x64 and x86.",
          "Explain why hiding BeingDebugged in a debugger plugin defeats this check.",
        ],
        expectedOutcome: "Instant recognition of inline PEB anti-debug.",
      },
      check: {
        question: "On 64-bit Windows, what does 'mov rax, gs:[0x60]' load?",
        options: [
          "The stack canary",
          "The address of the Process Environment Block (PEB)",
          "The kernel IDT",
          "The DNS cache",
        ],
        correctIndex: 1,
        explanation:
          "GS:[0x60] points to the PEB on x64 Windows (FS:[0x30] on x86).",
      },
    },
    {
      slug: "ntqueryinformationprocess-and-debug-port",
      title: "NtQueryInformationProcess & CheckRemoteDebuggerPresent",
      summary:
        "Recognize ProcessDebugPort (7), ProcessDebugFlags (0x1f), and ThreadHideFromDebugger.",
      minutes: 13,
      objectives: [
        "Recognize NtQueryInformationProcess with info class 7 (ProcessDebugPort)",
        "Recognize NtSetInformationThread(ThreadHideFromDebugger = 0x11)",
      ],
      sections: [
        {
          heading: "Kernel-Queried Debug State",
          paragraphs: [
            "NtQueryInformationProcess asks the kernel directly for ProcessDebugPort (class 7) or ProcessDebugObjectHandle (0x1E). Meanwhile, NtSetInformationThread with class 0x11 (ThreadHideFromDebugger) detaches debugger event notifications from that thread.",
          ],
          code: `// NtQueryInformationProcess(hProc, ProcessDebugPort=7, &port, ...)`,
        },
      ],
      lab: {
        title: "Map Native Anti-Debug Constants",
        steps: [
          "Record ProcessDebugPort (7), ProcessDebugObjectHandle (0x1E), and ThreadHideFromDebugger (0x11).",
          "Explain why breaking on NtSetInformationThread catches ThreadHideFromDebugger.",
        ],
        expectedOutcome: "Quick recognition of ntdll anti-debug calls.",
      },
      check: {
        question: "What does calling NtSetInformationThread with class 0x11 (ThreadHideFromDebugger) do?",
        options: [
          "Encrypts the thread stack",
          "Prevents the attached debugger from receiving debug events/breakpoints from that thread",
          "Terminates the OS",
          "Enables ASLR",
        ],
        correctIndex: 1,
        explanation:
          "ThreadHideFromDebugger stops debug events on that thread from reaching the debugger.",
      },
    },
    {
      slug: "exception-and-trap-flag-tricks",
      title: "Exception & Trap-Flag (TF) Anti-Debugging",
      summary:
        "See how intentional INT 3 / Trap Flag exceptions detect whether a debugger swallowed them.",
      minutes: 13,
      objectives: [
        "Explain how setting TF (bit 8 in EFLAGS) triggers a single-step exception",
        "Understand why a debugger consuming an intentional exception alters control flow",
      ],
      sections: [
        {
          heading: "Testing Who Catches the Exception",
          paragraphs: [
            "A binary installs an SEH/VEH handler, sets a flag, triggers an exception (e.g., RaiseException or Trap Flag), and expects its handler to clear the flag. If a debugger swallows the first-chance exception instead of passing it to the app, the handler never runs.",
          ],
          code: `// Pass unexpected/intentional first-chance exceptions to the application when debugging.`,
        },
      ],
      lab: {
        title: "Trace an SEH Anti-Debug Check",
        steps: [
          "Trace what happens when a debugger passes vs. swallows a first-chance EXCEPTION_BREAKPOINT.",
          "Confirm why passing exceptions preserves normal handler execution.",
        ],
        expectedOutcome: "Clean debugger exception-forwarding workflow.",
      },
      check: {
        question: "Why might a sample intentionally trigger an exception after registering an SEH/VEH handler?",
        options: [
          "To crash permanently",
          "To check if a debugger intercepts/swallows the exception instead of letting the app's handler run",
          "To allocate heap memory",
          "To flush DNS",
        ],
        correctIndex: 1,
        explanation:
          "If the debugger doesn't pass the first-chance exception, the app's handler won't execute.",
      },
    },
    {
      slug: "detecting-int3-and-hardware-breakpoints",
      title: "Detecting 0xCC Software & DR0–DR3 Hardware Breakpoints",
      summary:
        "Recognize code-checksum loops scanning for 0xCC and GetThreadContext checks on DR0–DR3.",
      minutes: 13,
      objectives: [
        "Spot byte scans for 0xCC or CRC/hash checks over .text",
        "Spot GetThreadContext(CONTEXT_DEBUG_REGISTERS) inspecting DR0–DR3",
      ],
      sections: [
        {
          heading: "Self-Integrity & Debug Register Checks",
          paragraphs: [
            "Because software breakpoints patch 0xCC into code, a function can scan its own prologue bytes for 0xCC or checksum its code range. To catch hardware breakpoints, samples call GetThreadContext with CONTEXT_DEBUG_REGISTERS and check if DR0–DR3 are non-zero.",
          ],
          code: `// Detection clue: GetThreadContext(..., CONTEXT_DEBUG_REGISTERS) checking Dr0..Dr3 != 0`,
        },
      ],
      lab: {
        title: "Contrast 0xCC Scans vs. GetThreadContext",
        steps: [
          "Explain why hardware breakpoints defeat 0xCC scans while GetThreadContext detects hardware breakpoints.",
          "Note how memory/page breakpoints avoid both 0xCC bytes and DR0–DR3.",
        ],
        expectedOutcome: "Complete picture of breakpoint detection vs. evasion.",
      },
      check: {
        question: "Which Windows API lets a process inspect its own DR0–DR3 hardware debug registers?",
        options: ["VirtualAlloc", "GetThreadContext", "CreateMutexW", "RegOpenKeyEx"],
        correctIndex: 1,
        explanation:
          "GetThreadContext with CONTEXT_DEBUG_REGISTERS retrieves DR0–DR3.",
      },
    },
    {
      slug: "timing-checks-rdtsc-and-gettickcount",
      title: "Timing Checks: RDTSC & GetTickCount",
      summary:
        "Spot paired timestamp reads around code blocks designed to catch single-stepping delays.",
      minutes: 13,
      objectives: [
        "Recognize paired rdtsc / QueryPerformanceCounter / GetTickCount64 calls",
        "Understand how non-pausing logpoints or stepping past the second check neutralizes timing deltas",
      ],
      sections: [
        {
          heading: "Single-Stepping Takes Seconds, Execution Takes Microseconds",
          paragraphs: [
            "Reading RDTSC (CPU cycle counter) or GetTickCount64 before and after a short routine normally yields a tiny delta (< 1 ms). If you pause at a breakpoint in between, the delta jumps to seconds and triggers evasion.",
          ],
          code: `rdtsc\nmov esi, eax\n; ... short block ...\nrdtsc\nsub eax, esi   ; huge delta -> debugger suspected`,
        },
      ],
      lab: {
        title: "Spot Paired RDTSC Instructions",
        steps: [
          "Read the 5-line RDTSC delta pattern above.",
          "Explain why placing a breakpoint *after* the comparison (or using non-pausing logpoints) avoids tripping the delta.",
        ],
        expectedOutcome: "Quick identification of timing-based anti-debug.",
      },
      check: {
        question: "What does the x86 'rdtsc' instruction read?",
        options: [
          "The Registry",
          "The CPU's Time-Stamp Counter (cycle count)",
          "The MAC address",
          "The PE header",
        ],
        correctIndex: 1,
        explanation:
          "RDTSC returns the processor's 64-bit time-stamp counter in EDX:EAX.",
      },
    },
    {
      slug: "sleep-delays-and-user-interaction-checks",
      title: "Extended Sleeps & User-Interaction Checks",
      summary:
        "Understand sandbox-timeout evasion via long sleeps, mouse-movement checks, and uptime checks.",
      minutes: 12,
      objectives: [
        "Spot Sleep / NtDelayExecution loops and GetLastInputInfo / GetCursorPos checks",
        "Recognize minimum-uptime or recent-files checks used to detect fresh sandboxes",
      ],
      sections: [
        {
          heading: "Outlasting Automated Sandboxes",
          paragraphs: [
            "Automated sandboxes often run samples for only 2–5 minutes. Samples may sleep for 10+ minutes, check GetTickCount64() for low uptime, or check GetCursorPos() across intervals to see if a real human is using the desktop.",
          ],
          code: `// Sandbox clues: Sleep(600000), GetCursorPos delta, GetTickCount64 < 10 min`,
        },
      ],
      lab: {
        title: "Identify Sandbox-Evasion APIs",
        steps: [
          "Map SleepEx, GetCursorPos, and GetTickCount64 to the sandbox limitation each tests.",
          "Explain why sandboxes simulate mouse movement and accelerate Sleep calls.",
        ],
        expectedOutcome: "Clear recognition of time/interaction sandbox evasion.",
      },
      check: {
        question: "Why might a binary call GetCursorPos() twice with a short delay in between?",
        options: [
          "To draw a window",
          "To check whether human mouse movement is occurring (detecting unattended automated sandboxes)",
          "To compute SHA-256",
          "To allocate heap memory",
        ],
        correctIndex: 1,
        explanation:
          "Checking for cursor movement helps distinguish active user desktops from automated sandboxes.",
      },
    },
    {
      slug: "vm-artifacts-cpuid-mac-and-drivers",
      title: "Anti-VM Fingerprinting (CPUID, MACs & Guest Drivers)",
      summary:
        "Spot hypervisor bit checks (CPUID), VM MAC prefixes, and VirtualBox/VMware registry/driver probes.",
      minutes: 13,
      objectives: [
        "Recognize CPUID leaf 1 ECX bit 31 (hypervisor present) and leaf 0x40000000",
        "Spot checks for VMware/VBox MAC OUIs (00:05:69, 08:00:27) and guest additions",
      ],
      sections: [
        {
          heading: "Looking for Hypervisor Footprints",
          paragraphs: [
            "Binaries check CPUID (leaf 1 ECX bit 31 = hypervisor bit, leaf 0x40000000 = hypervisor vendor string like 'VMwareVMware' or 'VBoxVBoxVBox'), low RAM/CPU counts (< 2 cores / < 4 GB), and guest-tools Registry keys or devices.",
          ],
          code: `mov eax, 1\ncpuid\nbt ecx, 31   ; tests hypervisor-present bit`,
        },
      ],
      lab: {
        title: "Audit VM Fingerprints",
        steps: [
          "List three VM artifacts checked by anti-VM code (CPUID, MAC OUI, guest drivers/RAM).",
          "Explain why noting anti-VM checks itself is valuable intelligence during triage.",
        ],
        expectedOutcome: "Accurate detection of anti-VM logic.",
      },
      check: {
        question: "What does CPUID leaf 1, ECX bit 31 indicate on modern x86-64 CPUs?",
        options: [
          "AES-NI support",
          "Hypervisor present (running inside a VM or hypervisor)",
          "64-bit mode",
          "NX support",
        ],
        correctIndex: 1,
        explanation:
          "Bit 31 of ECX on CPUID leaf 1 is the Hypervisor Present bit.",
      },
    },
    {
      slug: "mitigating-anti-vm-in-lab",
      title: "Handling Anti-VM & Anti-Debug in Lab Environments",
      summary:
        "Harden lab VMs with realistic resources and document evasion checks cleanly.",
      minutes: 12,
      objectives: [
        "Provision lab VMs with realistic CPU/RAM (>= 2 cores, >= 4 GB RAM, >= 80 GB disk)",
        "Override or patch anti-analysis branches only on disposable lab copies",
      ],
      sections: [
        {
          heading: "Realistic Lab Specs & Clean Steering",
          paragraphs: [
            "Many environment checks simply reject 1-CPU, 1-GB-RAM VMs. Provisioning realistic VM specs, using debugger hiding plugins where needed, and steering conditional branches in memory lets you observe full behavior without breaking snapshots.",
          ],
          code: `# Lab VM baseline: >= 2 vCPU, >= 4 GB RAM, >= 80 GB disk, realistic username`,
        },
      ],
      lab: {
        title: "Review Lab VM Hardening Settings",
        steps: [
          "Check your lab VM checklist for CPU cores, RAM, disk size, and MAC OUI.",
          "Explain why documenting every bypassed check is essential for accurate reporting.",
        ],
        expectedOutcome: "Realistic, well-documented lab VM configuration.",
      },
      check: {
        question: "Why do many samples exit immediately in a 1-vCPU, 1 GB RAM VM?",
        options: [
          "Windows refuses to boot",
          "Environment checks treat minimal hardware specs as an automated sandbox",
          "PE headers require 8 cores",
          "ASLR needs 16 GB RAM",
        ],
        correctIndex: 1,
        explanation:
          "Checking for low core counts, tiny RAM, or tiny disks is a common sandbox-detection heuristic.",
      },
    },
    {
      slug: "api-hashing-ror13-and-crc32",
      title: "API Hashing (ROR13, CRC32 & PEB Walk)",
      summary:
        "Understand how binaries walk the PEB InMemoryOrderModuleList and resolve APIs by 32-bit hash.",
      minutes: 15,
      objectives: [
        "Trace PEB -> Ldr -> InMemoryOrderModuleList -> DLL Export Table -> hash comparison",
        "Implement a ROR13 API-hash precomputer in Python to resolve hashed imports statically",
      ],
      sections: [
        {
          heading: "No API Strings in .rdata",
          paragraphs: [
            "Instead of storing 'VirtualAlloc' in .rdata for GetProcAddress, binaries walk loaded DLLs via PEB->Ldr, hash each exported function name (commonly ROR13 or CRC32), and compare against hardcoded 32-bit constants.",
            "Precomputing ROR13 hashes for common Windows DLL exports in Python turns opaque constants like 0x91AFCA54 back into exact API names.",
          ],
          code: `def ror13(name: str) -> int:\n    h = 0\n    for ch in name:\n        h = ((h >> 13) | (h << 19)) & 0xFFFFFFFF\n        h = (h + ord(ch)) & 0xFFFFFFFF\n    return h\nprint(hex(ror13("VirtualAlloc")))`,
        },
      ],
      lab: {
        title: "Build a ROR13 API Hash Resolver",
        steps: [
          "Run ror13() on 'VirtualAlloc', 'LoadLibraryA', and 'CreateProcessA' in Python.",
          "Explain how a lookup dictionary maps 32-bit constants back to API names.",
        ],
        expectedOutcome: "Working Python ROR13 API-hash lookup helper.",
      },
      check: {
        question: "Why do some binaries use API hashing (e.g., ROR13 over PEB->Ldr exports) instead of GetProcAddress?",
        options: [
          "To run faster on ARM64",
          "To hide imported API names from static IAT and 'strings' inspection",
          "To enable DEP/NX",
          "To compress .rsrc",
        ],
        correctIndex: 1,
        explanation:
          "API hashing eliminates readable API name strings and standard IAT entries from static inspection.",
      },
    },
    {
      slug: "opaque-predicates-and-flattening",
      title: "Opaque Predicates & Control-Flow Flattening",
      summary:
        "Recognize compiler/obfuscator CFG transformations that turn linear code into giant switch dispatchers.",
      minutes: 13,
      objectives: [
        "Define opaque predicates (always-true/always-false conditions disguised with arithmetic)",
        "Recognize control-flow flattening (state variable + while-switch dispatcher)",
      ],
      sections: [
        {
          heading: "Spotting Obfuscated Control Flow",
          paragraphs: [
            "Control-flow flattening breaks a function's basic blocks into cases inside a single giant switch(state_var) loop, hiding natural if/loop structure. Opaque predicates insert fake dead branches using identities like (x*(x+1)) % 2 == 0 (always true).",
          ],
          code: `// Flattened shape: state = INIT; while (state != END) { switch (state) { ... } }`,
        },
      ],
      lab: {
        title: "Spot an Opaque Predicate",
        steps: [
          "Verify in Python that (x * (x + 1)) % 2 == 0 holds for all integers x.",
          "Explain how flattening hides original loop and if/else structure in a CFG.",
        ],
        expectedOutcome: "Clear recognition of opaque predicates and CFG flattening.",
      },
      check: {
        question: "What does control-flow flattening do to a function's Control-Flow Graph?",
        options: [
          "Deletes all variables",
          "Moves basic blocks into a single switch-loop dispatcher driven by a state variable",
          "Converts x86 to Python",
          "Enables Full RELRO",
        ],
        correctIndex: 1,
        explanation:
          "Flattening replaces structured branches/loops with a flat dispatcher loop over a state variable.",
      },
    },
    {
      slug: "api-and-memory-dump-unpacking",
      title: "Unpacking via Memory Breakpoints & VirtualAlloc",
      summary:
        "Capture the unpacked payload cleanly by breaking on VirtualAlloc/VirtualProtect or OEP.",
      minutes: 14,
      objectives: [
        "Set breakpoints on VirtualAlloc/VirtualProtect to catch newly allocated executable buffers",
        "Dump the unpacked PE/payload from memory once decryption completes",
      ],
      sections: [
        {
          heading: "Catch the Payload Right Before Execution",
          paragraphs: [
            "Every runtime packer must eventually allocate or mark memory executable (VirtualAlloc/VirtualProtect) and jump into it. Breaking on those APIs or setting a memory-execute breakpoint on the target buffer lands you right at the unpacked stage.",
          ],
          code: `// Unpack workflow: Break on VirtualAlloc -> Note RAX -> Break on VirtualProtect/execute -> Dump`,
        },
      ],
      lab: {
        title: "Outline a Generic Unpacking Workflow",
        steps: [
          "Trace the 4-step VirtualAlloc -> write -> VirtualProtect -> jump-to-OEP sequence.",
          "Explain why dumping after unpacking lets static tools (strings, Ghidra) analyze the real payload.",
        ],
        expectedOutcome: "Clear generic dynamic-unpacking strategy.",
      },
      check: {
        question: "Why set a breakpoint on VirtualAlloc or VirtualProtect when analyzing a packed sample?",
        options: [
          "They print the source code",
          "Packers must allocate or mark memory executable before running the unpacked payload",
          "They disable ASLR",
          "They remove VM snapshots",
        ],
        correctIndex: 1,
        explanation:
          "Tracking executable allocations catches the unpacked code right before execution transfers to it.",
      },
    },
    {
      slug: "anti-re-capstone",
      title: "Anti-Analysis Identification & Resolution Capstone",
      summary:
        "Combine PEB recognition, RDTSC handling, ROR13 hash resolution, and unpacking strategy.",
      minutes: 16,
      objectives: [
        "Identify four anti-RE techniques in a sample profile",
        "Resolve hashed APIs with Python and plan a clean VM unpacking session",
      ],
      sections: [
        {
          heading: "Systematic Counter-Analysis",
          paragraphs: [
            "Anti-RE tricks look intimidating in isolation, yet follow predictable patterns: PEB/API checks, RDTSC deltas, CPUID/VM checks, and API hashing. Recognizing each pattern immediately turns confusion into a checklist.",
          ],
          code: `# Anti-RE triage: PEB/NtQuery -> RDTSC -> CPUID -> API Hashing -> VirtualAlloc unpack`,
        },
      ],
      lab: {
        title: "Resolve Hashed APIs & Plan Unpacking",
        steps: [
          "Resolve three ROR13 hashes in Python against a small list of kernel32/wininet API names.",
          "Document how to handle an inline PEB check + VirtualAlloc unpacking stub in an isolated VM.",
        ],
        expectedOutcome: "Resolved API names and structured anti-RE handling plan.",
      },
      check: {
        question: "Which combination best summarizes handling a heavily obfuscated, packed sample?",
        options: [
          "Run on host OS without snapshots",
          "Identify anti-debug/anti-VM checks statically, resolve API hashes, break on VirtualAlloc/OEP in an isolated VM, and dump unpacked code",
          "Guess strings from entropy",
          "Disable all breakpoints",
        ],
        correctIndex: 1,
        explanation:
          "Combining static check identification, hash resolution, and isolated dynamic unpacking recovers clean code.",
      },
    },
  ],
};
