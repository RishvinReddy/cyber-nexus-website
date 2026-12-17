import type { LearningModulePath } from "@/content/learning-modules/types";

export const dynamicAnalysisWithDebuggers: LearningModulePath = {
  slug: "dynamic-analysis-with-debuggers",
  title: "Dynamic Analysis with Debuggers",
  level: "intermediate",
  category: "Malware Analysis",
  summary:
    "Use breakpoints, exceptions, and debugger workflows to observe program execution in isolated environments.",
  description:
    "Static disassembly struggles against runtime-decrypted strings, dynamic API resolution, and complex control flow. This path teaches disciplined debugger workflows in isolated VMs: software vs. hardware breakpoints, memory/access watchpoints, ASLR rebase alignment, exception handling, and runtime state dumping.",
  prerequisites: ["Basic Malware Analysis", "Reading the Disassembly"],
  outcomes: [
    "Choose appropriately between software (INT 3), hardware (DR0–DR3), and memory breakpoints",
    "Align static disassembler addresses with ASLR-rebased debugger addresses",
    "Handle exceptions (first-chance vs. second-chance) cleanly in a debugger",
    "Break right after decryption/unpacking loops to inspect or dump decoded buffers",
  ],
  labSafety:
    "Perform all dynamic debugging of untrusted samples strictly inside an isolated, snapshot-backed VM.",
  modules: [
    {
      slug: "debugger-mechanics-and-breakpoints",
      title: "Debugger Mechanics & Breakpoints",
      description:
        "Understand software, hardware, and memory breakpoints and ASLR address alignment.",
      lessonSlugs: [
        "software-breakpoints-int3",
        "hardware-and-memory-breakpoints",
        "aligning-aslr-base-addresses",
        "conditional-and-api-breakpoints",
      ],
    },
    {
      slug: "stepping-exceptions-and-threads",
      title: "Stepping, Exceptions & Threads",
      description:
        "Navigate loops, first/second-chance exceptions, and multi-threaded targets.",
      lessonSlugs: [
        "run-to-return-and-loop-skipping",
        "first-vs-second-chance-exceptions",
        "debugging-dlls-and-child-processes",
      ],
    },
    {
      slug: "runtime-inspection-and-dumping",
      title: "Runtime Inspection & Dumping",
      description:
        "Capture decrypted strings, dynamic imports, and unpacked buffers cleanly.",
      lessonSlugs: [
        "breaking-after-decryption-routines",
        "tracing-and-logging-without-pausing",
        "modifying-registers-and-flags-in-lab",
        "dynamic-debugging-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "software-breakpoints-int3",
      title: "Software Breakpoints (0xCC / INT 3)",
      summary:
        "Understand how debuggers patch 0xCC temporarily to pause execution—and why self-checksums notice.",
      minutes: 12,
      objectives: [
        "Explain how a software breakpoint replaces 1 byte with 0xCC (INT 3) and restores it on hit",
        "Note why software breakpoints cannot be set on memory that hasn't been unpacked yet",
      ],
      sections: [
        {
          heading: "How INT 3 Works",
          paragraphs: [
            "When you set a software breakpoint at address X, the debugger saves the original byte and writes 0xCC (INT 3). When RIP hits X, the CPU raises a breakpoint exception, the debugger pauses and restores the original byte for display.",
          ],
          code: `// 0xCC = x86 INT 3 (1-byte software breakpoint instruction)`,
        },
      ],
      lab: {
        title: "Compare Software Breakpoint Limits",
        steps: [
          "List two situations where software breakpoints (0xCC) fail (packed/unwritten code, code integrity checksums).",
          "Verify you can set an unlimited number of software breakpoints.",
        ],
        expectedOutcome: "Clear understanding of INT 3 mechanics and limits.",
      },
      check: {
        question: "Which 1-byte x86 instruction does a debugger write to set a software breakpoint?",
        options: ["0x90 (NOP)", "0xCC (INT 3)", "0xC3 (RET)", "0xEB (JMP)"],
        correctIndex: 1,
        explanation: "0xCC is the 1-byte INT 3 breakpoint trap.",
      },
    },
    {
      slug: "hardware-and-memory-breakpoints",
      title: "Hardware (DR0–DR3) & Memory Breakpoints",
      summary:
        "Use CPU debug registers and page-guard breakpoints to watch data reads/writes without modifying code bytes.",
      minutes: 13,
      objectives: [
        "Use hardware breakpoints (4 slots: DR0–DR3) for execute, write, or read/write triggers",
        "Use memory/page-guard breakpoints to catch when a packed section is executed",
      ],
      sections: [
        {
          heading: "Zero Byte Modification",
          paragraphs: [
            "Hardware breakpoints use CPU debug registers DR0–DR3—leaving memory bytes completely untouched (defeating simple 0xCC checksums) and supporting data-write watchpoints. Memory breakpoints toggle page permissions (PAGE_GUARD / NX) to catch access across an entire 4 KB page.",
          ],
          code: `// DR0..DR3: 4 hardware breakpoint slots (Execute / Write / Read-Write)`,
        },
      ],
      lab: {
        title: "Choose the Right Breakpoint Type",
        steps: [
          "Match 3 scenarios (watch a 4-byte config variable, break on .text without modifying bytes, catch execution in an unpacked page) to Hardware vs. Memory vs. Software breakpoints.",
          "Note the 4-slot hardware limit on x86-64.",
        ],
        expectedOutcome: "Accurate breakpoint selection across scenarios.",
      },
      check: {
        question: "How many hardware breakpoint address registers (DR0–DR3) does x86-64 provide?",
        options: ["2", "4", "16", "Unlimited"],
        correctIndex: 1,
        explanation: "x86/x86-64 CPUs provide four hardware debug address registers: DR0 through DR3.",
      },
    },
    {
      slug: "aligning-aslr-base-addresses",
      title: "Aligning Static Disassembly With ASLR Base Addresses",
      summary:
        "Rebase addresses cleanly using Target_VA = Runtime_ImageBase + RVA.",
      minutes: 13,
      objectives: [
        "Compute RVA = Static_VA - Static_ImageBase",
        "Compute Runtime_VA = Runtime_ImageBase + RVA when ASLR shifts the module",
      ],
      sections: [
        {
          heading: "Never Paste Static Addresses Blindly",
          paragraphs: [
            "If your disassembler shows ImageBase 0x140000000 and a target function at 0x1400018A0 (RVA 0x18A0), yet ASLR loaded the binary at 0x7FF710000000 in the debugger, set your breakpoint at 0x7FF7100018A0 (or rebase the disassembler).",
          ],
          code: `static_base = 0x140000000\nstatic_fn = 0x1400018A0\nrva = static_fn - static_base\nruntime_base = 0x7FF710000000\nprint(hex(runtime_base + rva))`,
        },
      ],
      lab: {
        title: "Calculate Rebased Breakpoint Addresses",
        steps: [
          "Compute the runtime VA for RVA 0x24F0 when ImageBase is 0x7FF620000000.",
          "Explain why rebasing your static disassembler to match the debugger saves mental math.",
        ],
        expectedOutcome: "Zero confusion from ASLR address shifts.",
      },
      check: {
        question: "If static VA is 0x401200 (static base 0x400000) and runtime base is 0x900000, what is the runtime VA?",
        options: ["0x401200", "0x901200", "0xD01200", "0x501200"],
        correctIndex: 1,
        explanation: "RVA = 0x1200, so Runtime_VA = 0x900000 + 0x1200 = 0x901200.",
      },
    },
    {
      slug: "conditional-and-api-breakpoints",
      title: "API Breakpoints & Conditional Triggers",
      summary:
        "Break on key OS APIs (VirtualAlloc, RegSetValueExW) and filter noisy hits with conditions.",
      minutes: 12,
      objectives: [
        "Set breakpoints directly on imported OS APIs (e.g., bp kernel32!CreateFileW)",
        "Add a condition (e.g., R8 == 0x40) so the debugger only pauses on interesting calls",
      ],
      sections: [
        {
          heading: "Skip 500 Benign Calls",
          paragraphs: [
            "OS startup calls VirtualAlloc and CreateFileW dozens of times. Setting a conditional breakpoint (such as flProtect == 0x40 on VirtualAlloc) pauses only when executable RWX memory is requested.",
          ],
          code: `// Example condition on Win64 VirtualAlloc(lpAddress, dwSize, flAllocationType, flProtect):\n// r9 == 0x40`,
        },
      ],
      lab: {
        title: "Write a Conditional API Breakpoint",
        steps: [
          "Identify which Win64 register holds the 4th parameter (flProtect) of VirtualAlloc.",
          "Write the condition expression checking for PAGE_EXECUTE_READWRITE (0x40).",
        ],
        expectedOutcome: "Targeted conditional breakpoint on r9 == 0x40.",
      },
      check: {
        question: "In Windows x64, which register holds VirtualAlloc's 4th argument (flProtect)?",
        options: ["RCX", "RDX", "R8", "R9"],
        correctIndex: 3,
        explanation: "Win64 passes arguments 1–4 in RCX, RDX, R8, R9.",
      },
    },
    {
      slug: "run-to-return-and-loop-skipping",
      title: "Run-to-Return, Step-Over & Skipping Long Loops",
      summary:
        "Avoid getting stuck single-stepping 10,000-iteration decryption loops.",
      minutes: 12,
      objectives: [
        "Use 'run until return' (Ctrl+F9 / finish) to exit noisy functions",
        "Set a one-shot breakpoint immediately after a loop rather than stepping every iteration",
      ],
      sections: [
        {
          heading: "Step Smart, Not Slow",
          paragraphs: [
            "Never single-step through a 4,096-byte XOR loop or libc internal. Step over helper calls, use 'execute till return' if you stepped in by mistake, and place a temporary breakpoint on the instruction right after a loop.",
          ],
          code: `// GDB: finish (run till return) | advance <addr> (one-shot temp breakpoint)`,
        },
      ],
      lab: {
        title: "Practice Loop-Exit Navigation",
        steps: [
          "In a local compiled loop binary, break at the loop start, then set a temp breakpoint after the loop.",
          "Continue once and inspect the final result register.",
        ],
        expectedOutcome: "Fast loop-skipping without losing execution control.",
      },
      check: {
        question: "In GDB, what does the 'finish' command do?",
        options: [
          "Terminates the process immediately",
          "Runs until the current function returns and pauses in the caller",
          "Deletes all breakpoints",
          "Skips the next instruction",
        ],
        correctIndex: 1,
        explanation: "finish executes the rest of the current function and stops upon return.",
      },
    },
    {
      slug: "first-vs-second-chance-exceptions",
      title: "First-Chance vs. Second-Chance Exceptions",
      summary:
        "Understand how debuggers intercept exceptions before the program's own SEH/VEH handlers run.",
      minutes: 13,
      objectives: [
        "Distinguish first-chance (debugger sees it before app handler) from second-chance (app didn't handle it; fatal)",
        "Recognize intentional exceptions used for anti-debug or control-flow obfuscation",
      ],
      sections: [
        {
          heading: "Exceptions Aren't Always Crashes",
          paragraphs: [
            "When an exception occurs under a debugger, the debugger gets first chance to inspect it. If the program installed a Structured Exception Handler (SEH/VEH) to catch it intentionally, passing the exception to the application lets execution continue normally. Only an unhandled second-chance exception is a true crash.",
          ],
          code: `// Exception -> Debugger (1st chance) -> App Handler (SEH/VEH) -> If unhandled -> Debugger (2nd chance)`,
        },
      ],
      lab: {
        title: "Trace Exception Dispatch Flow",
        steps: [
          "Diagram the 4-step dispatch from CPU fault -> 1st-chance -> App SEH -> 2nd-chance.",
          "Explain why swallowing an intentional exception inside the debugger can break the sample's intended path.",
        ],
        expectedOutcome: "Clear handling of first-chance vs. second-chance exceptions.",
      },
      check: {
        question: "What does a 'second-chance' exception in a Windows debugger mean?",
        options: [
          "The user pressed Step twice",
          "The application's own exception handlers did not handle the exception, so it is fatal",
          "A software breakpoint was hit",
          "ASLR is disabled",
        ],
        correctIndex: 1,
        explanation:
          "Second-chance exceptions occur when the target's own handlers fail to catch or resolve the exception.",
      },
    },
    {
      slug: "debugging-dlls-and-child-processes",
      title: "Debugging DLLs & Child Processes",
      summary:
        "Pause on DLL load events and follow spawned child processes cleanly.",
      minutes: 12,
      objectives: [
        "Launch a DLL via rundll32.exe in a debugger with 'Break on DLL Load'",
        "Configure child-process attach (follow-fork-mode / child debugging) when a loader spawns a worker",
      ],
      sections: [
        {
          heading: "Don't Lose the Trail at CreateProcess",
          paragraphs: [
            "If a first-stage launcher spawns a child process and exits, your debugger stays attached to the exiting parent unless child-process debugging is enabled or you break on CreateProcessW with CREATE_SUSPENDED.",
          ],
          code: `// GDB: set follow-fork-mode child | Win: Child Process Debugging / Break on DLL load`,
        },
      ],
      lab: {
        title: "Plan a DLL Debug Session",
        steps: [
          "Outline how to debug ExportFunc in sample.dll using rundll32.exe sample.dll,ExportFunc.",
          "Explain why enabling 'Break on DLL Load' catches DllMain before ExportFunc runs.",
        ],
        expectedOutcome: "Clean workflow for debugging DLLs and child processes.",
      },
      check: {
        question: "Why enable 'Break on DLL Load' when debugging a DLL via rundll32.exe?",
        options: [
          "To skip DllMain",
          "To pause as soon as the DLL maps into memory so you can set breakpoints before DllMain runs",
          "To disable ASLR",
          "To convert the DLL to an EXE",
        ],
        correctIndex: 1,
        explanation:
          "DLLs aren't loaded at process start, so breaking on DLL load lets you inspect DllMain before exports run.",
      },
    },
    {
      slug: "breaking-after-decryption-routines",
      title: "Capturing Decoded Buffers After Decryption Loops",
      summary:
        "Let the binary's own decryption routine run in the sandbox, then inspect the plaintext buffer in RAM.",
      minutes: 14,
      objectives: [
        "Set a breakpoint immediately after a suspected decode/decrypt call returns",
        "Inspect the output buffer pointer (RAX or saved arg pointer) in memory",
      ],
      sections: [
        {
          heading: "Let the Program Do the Hard Work",
          paragraphs: [
            "Instead of re-implementing a complex 200-line custom decryption function by hand, set a breakpoint right after the function returns in your isolated VM and dump the decrypted config or string directly from memory.",
          ],
          code: `// Break right after decode_config(enc_buf, out_buf) -> inspect out_buf in memory dump`,
        },
      ],
      lab: {
        title: "Dump a Decoded Buffer in a Local Test",
        steps: [
          "Compile a local C program that XOR-decodes a string into a heap buffer.",
          "Break right after the decode function returns in GDB/LLDB and print the decoded string.",
        ],
        expectedOutcome: "Decoded string captured directly from runtime memory.",
      },
      check: {
        question: "Why is breaking right after a decryption helper returns often faster than reversing every instruction inside it?",
        options: [
          "It skips VM isolation",
          "The binary itself computes the plaintext into memory where you can read it directly",
          "Debuggers decompile XOR automatically",
          "It removes the need for snapshots",
        ],
        correctIndex: 1,
        explanation:
          "Letting the routine execute in an isolated debugger yields the exact decoded buffer in RAM.",
      },
    },
    {
      slug: "tracing-and-logging-without-pausing",
      title: "Trace Logging Without Interactive Pauses",
      summary:
        "Use non-pausing log breakpoints to record API arguments or loop iterations cleanly.",
      minutes: 11,
      objectives: [
        "Configure log-only breakpoints (print expression and auto-continue)",
        "Avoid timing-out network or watchdog checks during interactive pauses",
      ],
      sections: [
        {
          heading: "Observe Without Halting",
          paragraphs: [
            "Some programs check elapsed wall-clock time or drop connections if paused interactively for 30 seconds. Log-breakpoints print a register/string and resume immediately.",
          ],
          code: `// GDB: (gdb) commands 1\n// > silent\n// > x/s $rdi\n// > continue\n// > end`,
        },
      ],
      lab: {
        title: "Create a Non-Pausing GDB Log Breakpoint",
        steps: [
          "Review the GDB 'commands' block above (silent + print + continue).",
          "Explain why silent logpoints avoid skewing time-sensitive checks.",
        ],
        expectedOutcome: "Clean non-blocking trace logging in a debugger.",
      },
      check: {
        question: "When are non-pausing log breakpoints preferred over interactive pauses?",
        options: [
          "When you want to edit registers manually",
          "When tracing high-frequency calls or avoiding timeouts/anti-debug timing checks",
          "When the binary is not running",
          "Only on static files",
        ],
        correctIndex: 1,
        explanation:
          "Log breakpoints record runtime values without stalling execution for seconds.",
      },
    },
    {
      slug: "modifying-registers-and-flags-in-lab",
      title: "Steering Execution via Flags & Registers",
      summary:
        "Flip Zero Flag (ZF) or return value (EAX/RAX) temporarily in a lab debugger to explore alternate branches.",
      minutes: 12,
      objectives: [
        "Toggle ZF on a conditional jump to inspect an unreached branch safely in memory",
        "Keep notes on every manual state edit so findings stay reproducible",
      ],
      sections: [
        {
          heading: "Testing Alternate Paths Without Patching Disk",
          paragraphs: [
            "If a sample checks 'is_sandbox()' and exits when RAX == 1, flipping RAX = 0 or toggling ZF right before 'jz' lets you explore the main payload branch in that session without modifying the file on disk.",
          ],
          code: `// GDB: set $rax = 0   (override return value before branch check)`,
        },
      ],
      lab: {
        title: "Flip a Branch Condition in a Local Binary",
        steps: [
          "In a tiny local C binary with 'if (flag == 1)', break at the check and override the register in GDB/LLDB.",
          "Verify execution enters the alternate branch cleanly.",
        ],
        expectedOutcome: "Controlled branch steering in debugger.",
      },
      check: {
        question: "What does overriding RAX = 0 right after a check function returns allow in a lab debugger?",
        options: [
          "Recompiling the binary",
          "Exploring the alternate branch without patching the binary on disk",
          "Disabling hardware breakpoints",
          "Fixing heap corruption permanently",
        ],
        correctIndex: 1,
        explanation:
          "Temporary register/flag edits steer execution down alternate paths for inspection.",
      },
    },
    {
      slug: "dynamic-debugging-capstone",
      title: "Dynamic Debugger Workflow Capstone",
      summary:
        "Combine ASLR rebasing, post-decryption breakpoints, and logpoints in a reproducible debug session.",
      minutes: 15,
      objectives: [
        "Rebase a target RVA to a runtime VA and set a breakpoint after a decode routine",
        "Capture the decoded output and document exact register/memory state",
      ],
      sections: [
        {
          heading: "Disciplined Dynamic Verification",
          paragraphs: [
            "A reproducible debugger workflow always starts from a clean VM snapshot, computes rebased VAs accurately, breaks right after decryption/resolution, and logs findings before reverting.",
          ],
          code: `# Session log: Snapshot -> Rebase RVA -> Break after decode -> Capture -> Revert`,
        },
      ],
      lab: {
        title: "Run a Reproducible Local Debug Session",
        steps: [
          "Compile a local C test program that decodes a short string and prints it.",
          "Set a breakpoint after the decode call, log the decoded string, and document the RVA + register state.",
        ],
        expectedOutcome: "Complete, reproducible dynamic debugging note.",
      },
      check: {
        question: "Which sequence represents a sound dynamic debugging workflow?",
        options: [
          "Run on host -> guess addresses -> skip snapshots",
          "Clean VM snapshot -> rebase RVA to runtime VA -> break after decode/API -> log evidence -> revert",
          "Patch original sample -> delete hashes",
          "Single-step 10,000 XOR iterations by hand",
        ],
        correctIndex: 1,
        explanation:
          "Isolation, ASLR rebasing, targeted breakpoints, and clean reversion keep dynamic analysis safe and fast.",
      },
    },
  ],
};
