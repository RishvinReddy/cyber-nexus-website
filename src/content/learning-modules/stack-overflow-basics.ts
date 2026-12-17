import type { LearningModulePath } from "@/content/learning-modules/types";

export const stackOverflowBasics: LearningModulePath = {
  slug: "stack-overflow-basics",
  title: "Stack Overflow Basics",
  level: "beginner",
  category: "Binary Exploitation",
  summary:
    "Understand stack memory, unsafe input handling, and return-address corruption through lab exercises.",
  description:
    "Memory-safety bugs in C/C++ arise when bounded stack buffers receive unbounded input. This path explains stack frame layout, unsafe functions (gets, strcpy, scanf), adjacent-variable and return-address corruption, compiler mitigations (canaries, NX, ASLR, PIE), and safe bounded replacements.",
  prerequisites: ["Native Code Basics"],
  outcomes: [
    "Trace how local buffers, saved RBP, and saved RIP sit on the call stack",
    "Identify unsafe C input/copy functions and replace them with bounded alternatives",
    "Explain how stack canaries, NX/DEP, ASLR, and PIE defend against stack corruption",
    "Inspect binary mitigations using checksec or readelf",
  ],
  labSafety:
    "Compile and inspect all memory-safety examples locally in an isolated lab VM using AddressSanitizer (-fsanitize=address) and standard compiler warnings.",
  modules: [
    {
      slug: "stack-layout-and-unsafe-apis",
      title: "Stack Layout & Unsafe C Input APIs",
      description:
        "See how local buffers sit next to control metadata and why unbounded C functions fail.",
      lessonSlugs: [
        "process-virtual-memory-layout",
        "stack-frame-adjacent-variables",
        "unsafe-c-functions-gets-strcpy",
        "off-by-one-and-null-byte-bugs",
      ],
    },
    {
      slug: "control-flow-and-corruption",
      title: "Control-Flow Corruption Concepts",
      description:
        "Understand how overflowing a stack buffer reaches saved RBP and saved RIP.",
      lessonSlugs: [
        "overwriting-saved-return-address",
        "stack-alignment-and-16-byte-abi",
        "integer-signedness-and-size-checks",
      ],
    },
    {
      slug: "compiler-mitigations-and-defenses",
      title: "Compiler Mitigations & Safe Remediation",
      description:
        "Understand stack canaries, NX, ASLR, PIE, and AddressSanitizer.",
      lessonSlugs: [
        "stack-canaries-and-fstack-protector",
        "nx-dep-non-executable-stack",
        "aslr-and-pie-randomization",
        "checksec-mitigation-auditing",
        "bounded-apis-and-asan",
        "stack-safety-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "process-virtual-memory-layout",
      title: "Process Virtual Memory Layout",
      summary:
        "Map text, data/bss, heap, shared libraries, and stack regions in a Linux process.",
      minutes: 12,
      objectives: [
        "Identify the growth directions of the heap (upward) and stack (downward)",
        "Inspect a process's memory map via /proc/self/maps",
      ],
      sections: [
        {
          heading: "Regions & Permissions",
          paragraphs: [
            "A running process splits virtual address space into code (.text, r-x), data (.data/.bss, rw-), heap (rw-, growing up), shared libraries, and stack (rw-, growing down). Enforcing strict W^X (writable XOR executable) permissions is the foundation of memory defense.",
          ],
          code: `cat /proc/self/maps 2>/dev/null | head -n 10 || true`,
        },
      ],
      lab: {
        title: "Inspect Process Memory Regions",
        steps: [
          "Inspect /proc/self/maps on Linux (or vmmap on macOS) to observe r-xp vs. rw-p segments.",
          "Note where [stack] and [heap] sit in virtual memory.",
        ],
        expectedOutcome: "Observed virtual memory segments and permissions.",
      },
      check: {
        question: "In standard virtual memory layouts on x86-64, which direction does the stack grow?",
        options: [
          "Toward higher addresses",
          "Toward lower addresses",
          "Into .rodata",
          "Randomly per function",
        ],
        correctIndex: 1,
        explanation:
          "Pushing onto the stack decrements RSP toward lower virtual addresses.",
      },
    },
    {
      slug: "stack-frame-adjacent-variables",
      title: "Adjacent Stack Variables & Data Corruption",
      summary:
        "See how writing past a 16-byte buffer overwrites neighboring local variables on the stack.",
      minutes: 13,
      objectives: [
        "Trace memory order when a buffer sits below a flag variable on the stack",
        "Observe how a buffer overflow alters adjacent state even before reaching saved RIP",
      ],
      sections: [
        {
          heading: "Overflowing Into Neighbors",
          paragraphs: [
            "Because buffers are written upward (buf[0], buf[1], ...) while local frames sit below RBP, writing 20 bytes into a 16-byte char buf[16] spills into whatever variable or saved metadata sits immediately above it in memory.",
          ],
          code: `struct Frame {\n    char buf[16];\n    int is_authorized; // adjacent in memory\n};`,
        },
      ],
      lab: {
        title: "Test Bounds Checking with ASan",
        steps: [
          "Compile a tiny local C test with -fsanitize=address that writes 17 bytes into a 16-byte stack buffer.",
          "Observe AddressSanitizer immediately report 'stack-buffer-overflow'.",
        ],
        expectedOutcome: "ASan catches stack out-of-bounds write cleanly.",
      },
      check: {
        question: "Why does writing past the end of buf[16] threaten adjacent variables at higher stack addresses?",
        options: [
          "Arrays index downward",
          "Array indexing writes toward higher addresses, moving toward neighboring variables and saved frame metadata",
          "C automatically resizes stack arrays",
          "Only heap buffers have neighbors",
        ],
        correctIndex: 1,
        explanation:
          "Writing buf[16], buf[17], ... advances upward in memory toward adjacent locals, saved RBP, and saved RIP.",
      },
    },
    {
      slug: "unsafe-c-functions-gets-strcpy",
      title: "Unsafe C APIs: gets, strcpy, sprintf & scanf(\"%s\")",
      summary:
        "Recognize C standard-library functions with no destination size parameter and replace them.",
      minutes: 13,
      objectives: [
        "Explain why gets() was removed from the C11 standard completely",
        "Replace strcpy/sprintf/scanf(\"%s\") with fgets, snprintf, and bounded width specifiers",
      ],
      sections: [
        {
          heading: "Never Copy Without a Destination Bound",
          paragraphs: [
            "gets(), strcpy(), strcat(), sprintf(), and unbounded scanf(\"%s\", buf) read until NUL or whitespace regardless of buffer size. Always pass the destination buffer size using fgets(buf, sizeof(buf), stdin) or snprintf(buf, sizeof(buf), ...).",
          ],
          code: `char buf[64];\nif (fgets(buf, sizeof(buf), stdin) != NULL) {\n    // Safe bounded read\n}`,
        },
      ],
      lab: {
        title: "Audit and Fix Unsafe C Calls",
        steps: [
          "Replace strcpy(dst, src) and sprintf(dst, \"%s\", src) with snprintf(dst, sizeof(dst), \"%s\", src).",
          "Compile with -Wall -Wextra -Wformat-security to catch common warnings.",
        ],
        expectedOutcome: "Bounded C string handling without truncation bugs.",
      },
      check: {
        question: "Which C function is so inherently unsafe that it was removed entirely from the C11 standard?",
        options: ["fgets", "snprintf", "gets", "memcpy"],
        correctIndex: 2,
        explanation:
          "gets() accepts no buffer length parameter and can never be used safely on untrusted input.",
      },
    },
    {
      slug: "off-by-one-and-null-byte-bugs",
      title: "Off-by-One & Missing NUL-Terminator Pitfalls",
      summary:
        "Catch subtle <= vs. < loop bounds and strncpy truncation traps.",
      minutes: 12,
      objectives: [
        "Spot <= sizeof(buf) off-by-one writes",
        "Explain why strncpy() may leave a buffer without a NUL terminator",
      ],
      sections: [
        {
          heading: "One Byte Is Enough to Break Invariants",
          paragraphs: [
            "Writing for (i = 0; i <= 16; i++) on a 16-byte buffer writes 17 bytes, corrupting the lowest byte of the next value (such as saved RBP). Also remember that strncpy(dst, src, n) does NOT NUL-terminate if strlen(src) >= n—prefer snprintf.",
          ],
          code: `// Safe: snprintf always NUL-terminates when size > 0\nsnprintf(dst, sizeof(dst), "%s", src);`,
        },
      ],
      lab: {
        title: "Spot an Off-by-One Loop",
        steps: [
          "Review 'for (size_t i = 0; i <= sizeof(buf); i++)' and fix the boundary condition.",
          "Explain why strlen() on an unterminated strncpy buffer reads out of bounds.",
        ],
        expectedOutcome: "Accurate off-by-one and NUL-termination checks.",
      },
      check: {
        question: "What happens when strncpy(dst, src, sizeof(dst)) copies a string longer than sizeof(dst)?",
        options: [
          "It always appends '\\0' at the end",
          "It leaves dst WITHOUT a NUL terminator",
          "It expands dst on the heap",
          "It crashes immediately",
        ],
        correctIndex: 1,
        explanation:
          "strncpy omits the trailing NUL byte when the source length meets or exceeds n.",
      },
    },
    {
      slug: "overwriting-saved-return-address",
      title: "How Overflows Reach Saved Return Addresses",
      summary:
        "Understand how overflowing past locals and saved RBP corrupts the saved RIP used by ret.",
      minutes: 14,
      objectives: [
        "Calculate the byte distance from a stack buffer to saved RIP conceptually",
        "Explain why corrupting saved RIP causes SIGSEGV (or control-flow hijack if unprotected)",
      ],
      sections: [
        {
          heading: "Saved Control Data on the Stack",
          paragraphs: [
            "Because x86-64 places local buffers on the same stack that stores saved RBP and saved RIP, an unbounded write past the buffer reaches saved RIP. When the function executes ret, the CPU pops that corrupted value into RIP.",
          ],
          code: `// Conceptual frame order (low -> high addresses):\n// [ local buf ] -> [ padding / locals ] -> [ saved RBP (8B) ] -> [ saved RIP (8B) ]`,
        },
      ],
      lab: {
        title: "Inspect a Controlled Crash in Debugger",
        steps: [
          "In a local -fno-stack-protector lab binary, inspect 'info frame' in GDB/LLDB to see where saved RIP sits.",
          "Confirm why separating control flow from data stacks (like Shadow Stacks) prevents return-address tampering.",
        ],
        expectedOutcome: "Clear mental model of saved RIP corruption.",
      },
      check: {
        question: "What happens when a function executes 'ret' after its saved return address on the stack has been overwritten with invalid bytes?",
        options: [
          "The CPU ignores it",
          "ret pops the corrupted address into RIP, typically triggering a segmentation fault (SIGSEGV)",
          "The OS repairs the stack automatically",
          "The heap is freed",
        ],
        correctIndex: 1,
        explanation:
          "ret transfers execution to whatever address sits at [RSP], crashing or redirecting control flow.",
      },
    },
    {
      slug: "stack-alignment-and-16-byte-abi",
      title: "16-Byte Stack Alignment in x86-64 ABI",
      summary:
        "Understand why System V x86-64 requires RSP to be 16-byte aligned before call instructions.",
      minutes: 12,
      objectives: [
        "Explain why SSE/XMM instructions (movaps) fault on unaligned 16-byte stack addresses",
        "Recognize alignment padding in function prologues",
      ],
      sections: [
        {
          heading: "Why Alignment Crashes Happen",
          paragraphs: [
            "The System V AMD64 ABI requires RSP to be 16-byte aligned before any 'call' instruction so 128-bit SSE/XMM operations (movaps) inside libc functions like printf or system do not trigger a general protection fault.",
          ],
          code: `// Compiler ensures (RSP % 16 == 0) before every 'call'`,
        },
      ],
      lab: {
        title: "Verify Prologue Stack Alignment",
        steps: [
          "Check RSP modulo 16 before and after 'call' in a local disassembly.",
          "Note how 'push rbp' (8 bytes) + 'call' return address (8 bytes) = 16 bytes.",
        ],
        expectedOutcome: "Clear grasp of 16-byte ABI stack alignment.",
      },
      check: {
        question: "Why can an unaligned stack cause a crash inside standard libc functions on x86-64?",
        options: [
          "Integers become negative",
          "128-bit SSE instructions like movaps require 16-byte aligned memory operands",
          "ASLR disables itself",
          "ret pops 4 bytes instead of 8",
        ],
        correctIndex: 1,
        explanation:
          "Aligned SSE moves fault when RSP violates the 16-byte ABI alignment requirement.",
      },
    },
    {
      slug: "integer-signedness-and-size-checks",
      title: "Signedness & Integer Overflow in Length Checks",
      summary:
        "Spot negative-int bypasses and integer truncation before memcpy/read.",
      minutes: 14,
      objectives: [
        "Use unsigned size_t for all buffer lengths and array indices",
        "Check for integer overflow before computing allocation sizes (e.g., count * elem_size)",
      ],
      sections: [
        {
          heading: "Signed Checks vs. Unsigned Sizes",
          paragraphs: [
            "If a check tests 'if (len > 64) return;' using a signed int len, a negative value like -1 passes the check—and then gets converted to a huge unsigned size_t inside memcpy(buf, src, len). Always use size_t and check both upper and lower bounds.",
          ],
          code: `// Safe: use size_t so negative values cannot pass '<= MAX_LEN'`,
        },
      ],
      lab: {
        title: "Audit a Signed Length Check",
        steps: [
          "Identify why 'int len = get_len(); if (len < 64) memcpy(dst, src, len);' is unsafe for len = -5.",
          "Rewrite using size_t and explicit bounds validation.",
        ],
        expectedOutcome: "Eliminated signed-to-unsigned length conversion bug.",
      },
      check: {
        question: "Why is using signed 'int' for buffer length checks before memcpy() dangerous?",
        options: [
          "int is 128 bits",
          "A negative signed int passes '<= MAX' checks and converts to a huge positive size_t in memcpy",
          "memcpy rejects size_t",
          "Signed ints cannot hold 0",
        ],
        correctIndex: 1,
        explanation:
          "Implicit conversion from negative int to unsigned size_t wraps to a huge positive count.",
      },
    },
    {
      slug: "stack-canaries-and-fstack-protector",
      title: "Stack Canaries (-fstack-protector-strong)",
      summary:
        "Detect sequential stack buffer overflows before ret executes using a random per-process canary.",
      minutes: 13,
      objectives: [
        "Explain where the canary sits (between local buffers and saved RBP/RIP)",
        "Note that stack canaries detect contiguous overflows, though leaks or non-contiguous writes can bypass them",
      ],
      sections: [
        {
          heading: "Tripwire Before Return",
          paragraphs: [
            "With -fstack-protector-strong, the compiler places a random secret value (with a leading 0x00 byte to stop string-function leaks) between local buffers and saved RBP. Before returning, the epilogue checks whether the canary changed and aborts via __stack_chk_fail.",
          ],
          code: `// Epilogue check: mov rax, [rbp - 8]; xor rax, fs:0x28; jnz __stack_chk_fail`,
        },
      ],
      lab: {
        title: "Observe Stack Canary Protection",
        steps: [
          "Compile a small C buffer-copy sample with -fstack-protector-strong and inspect the prologue/epilogue.",
          "Note the __stack_chk_fail call in disassembly.",
        ],
        expectedOutcome: "Identified canary setup and verification in disassembly.",
      },
      check: {
        question: "Why do Linux/glibc stack canaries typically include a 0x00 (null) byte?",
        options: [
          "To save 1 byte of RAM",
          "To stop C string functions like printf/strcpy from reading or writing past the canary",
          "To align the heap",
          "To disable ASLR",
        ],
        correctIndex: 1,
        explanation:
          "A NUL byte terminates string reads/copies, making accidental canary disclosure via %s harder.",
      },
    },
    {
      slug: "nx-dep-non-executable-stack",
      title: "NX / DEP (Non-Executable Stack)",
      summary:
        "Prevent executing bytes injected onto the stack or heap via hardware W^X enforcement.",
      minutes: 12,
      objectives: [
        "Explain W^X (Write XOR Execute) hardware page permissions",
        "Check GNU_STACK flags (RW vs. RWE) with readelf -l",
      ],
      sections: [
        {
          heading: "Data Pages Cannot Execute",
          paragraphs: [
            "Modern CPUs support the NX (No-Execute) page bit. Marking the stack and heap rw- (non-executable) means jumping to bytes inside a stack buffer immediately raises a segmentation fault.",
          ],
          code: `# readelf -l ./bin | grep -A 2 GNU_STACK   # Expect 'RW', not 'RWE'`,
        },
      ],
      lab: {
        title: "Verify Non-Executable Stack Flags",
        steps: [
          "Run readelf -l on a compiled binary (or inspect linker flags -Wl,-z,noexecstack).",
          "Confirm GNU_STACK is marked RW rather than RWE.",
        ],
        expectedOutcome: "Verified NX stack enforcement.",
      },
      check: {
        question: "What does NX (DEP) prevent?",
        options: [
          "Reading from the stack",
          "Executing CPU instructions directly from writable data pages like the stack or heap",
          "Calling printf",
          "Using ASLR",
        ],
        correctIndex: 1,
        explanation:
          "NX enforces non-executable permissions on writable memory pages.",
      },
    },
    {
      slug: "aslr-and-pie-randomization",
      title: "ASLR & Position-Independent Executables (PIE)",
      summary:
        "Randomize code, library, heap, and stack addresses on every execution.",
      minutes: 13,
      objectives: [
        "Contrast ASLR (stack/heap/libc randomization) with PIE (main executable code randomization)",
        "Explain why compiling with -fPIE -pie is required for full address randomization",
      ],
      sections: [
        {
          heading: "Moving Targets",
          paragraphs: [
            "OS-level ASLR randomizes stack, heap, and shared-library (libc) base addresses each run. However, if the main executable was compiled without -pie, its own .text addresses remain fixed—so modern toolchains enable -fPIE -pie by default.",
          ],
          code: `// Compile full PIE binary: cc -fPIE -pie -fstack-protector-strong app.c -o app`,
        },
      ],
      lab: {
        title: "Observe ASLR Across Runs",
        steps: [
          "Compile a tiny C program printing &main and a stack variable address with -fPIE -pie.",
          "Run it twice and verify both addresses change each execution.",
        ],
        expectedOutcome: "Observed full address-space randomization.",
      },
      check: {
        question: "What happens if OS ASLR is enabled, but a binary was compiled with -no-pie?",
        options: [
          "The binary crashes on startup",
          "Stack and libc randomize, but the main executable's own .text/.plt/.got addresses stay fixed",
          "Stack canaries are disabled",
          "NX is turned off",
        ],
        correctIndex: 1,
        explanation:
          "Without PIE, the main binary loads at a fixed base address even when ASLR is active.",
      },
    },
    {
      slug: "checksec-mitigation-auditing",
      title: "Auditing Binary Mitigations (RELRO, Canary, NX, PIE)",
      summary:
        "Inspect all four core ELF binary hardening flags systematically.",
      minutes: 12,
      objectives: [
        "Distinguish Partial RELRO from Full RELRO (read-only GOT after dynamic linking)",
        "Audit binaries for Canary, NX, PIE, and Full RELRO",
      ],
      sections: [
        {
          heading: "The Four Pillars of Binary Hardening",
          paragraphs: [
            "A fully hardened Linux ELF binary enables: Stack Canary, NX, PIE, and Full RELRO (-Wl,-z,relro,-z,now), which resolves all GOT entries at startup and marks the GOT read-only.",
          ],
          code: `# Full hardening flags:\n# cc -O2 -fPIE -pie -fstack-protector-strong -D_FORTIFY_SOURCE=2 -Wl,-z,relro,-z,now`,
        },
      ],
      lab: {
        title: "Compile a Fully Hardened Local Binary",
        steps: [
          "Compile a local C test program with the full hardening flags above.",
          "Verify GNU_STACK (RW), ET_DYN (PIE), and BIND_NOW (Full RELRO) with readelf.",
        ],
        expectedOutcome: "All four ELF hardening mitigations verified.",
      },
      check: {
        question: "What additional protection does Full RELRO (-Wl,-z,now) add over Partial RELRO?",
        options: [
          "Encrypts .rodata",
          "Resolves all dynamic symbols at startup and marks the entire GOT read-only",
          "Disables stack frames",
          "Increases heap size",
        ],
        correctIndex: 1,
        explanation:
          "Full RELRO prevents runtime GOT overwrites by resolving symbols eagerly and mprotecting the GOT read-only.",
      },
    },
    {
      slug: "bounded-apis-and-asan",
      title: "Bounded APIs, FORTIFY_SOURCE & Sanitizers",
      summary:
        "Catch memory bugs early in development and testing using ASan, UBSan, and _FORTIFY_SOURCE.",
      minutes: 13,
      objectives: [
        "Run test suites under -fsanitize=address,undefined",
        "Understand how -D_FORTIFY_SOURCE=2/3 inserts compile-time and runtime bounds checks",
      ],
      sections: [
        {
          heading: "Catch Bugs Before Release",
          paragraphs: [
            "AddressSanitizer (ASan) instruments stack, heap, and global accesses during testing to fail loudly on any 1-byte out-of-bounds read/write. In production builds, _FORTIFY_SOURCE=2 upgrades known-size memcpy/strcpy calls to checked variants.",
          ],
          code: `cc -g -O1 -fsanitize=address,undefined app.c -o app_asan`,
        },
      ],
      lab: {
        title: "Run a Sample Under ASan + UBSan",
        steps: [
          "Compile a small C test with -fsanitize=address,undefined.",
          "Verify clean input passes with exit 0 while out-of-bounds input triggers a detailed sanitizer report.",
        ],
        expectedOutcome: "Working sanitizer-instrumented test build.",
      },
      check: {
        question: "When is AddressSanitizer (-fsanitize=address) most commonly used?",
        options: [
          "To obfuscate release binaries",
          "During development, unit testing, and fuzzing to detect out-of-bounds and use-after-free bugs immediately",
          "To compress ELF files",
          "To disable stack canaries",
        ],
        correctIndex: 1,
        explanation:
          "ASan is a testing/debugging instrumentation tool for catching memory-safety bugs reliably.",
      },
    },
    {
      slug: "stack-safety-capstone",
      title: "Stack Hardening & Remediation Capstone",
      summary:
        "Audit a vulnerable C input parser, reproduce the bug under ASan, and harden both code and build flags.",
      minutes: 16,
      objectives: [
        "Replace unsafe gets/strcpy/signed length checks with bounded size_t + fgets/snprintf",
        "Verify the patched build passes ASan and enables Canary, NX, PIE, and Full RELRO",
      ],
      sections: [
        {
          heading: "Defense in Depth: Code + Compiler",
          paragraphs: [
            "Fixing memory bugs requires both eliminating root causes (bounded APIs, unsigned sizes, explicit NUL termination) and enabling compiler/linker mitigations (Canary, NX, PIE, Full RELRO) as defense in depth.",
          ],
          code: `// Hardened input pattern: size_t bounds + fgets/snprintf + full compiler mitigations`,
        },
      ],
      lab: {
        title: "Patch and Verify a Local C Parser",
        steps: [
          "Write a small C snippet with an unsafe strcpy + signed length check and reproduce the overflow under ASan.",
          "Patch it with snprintf + size_t bounds and re-test under ASan to confirm clean execution.",
        ],
        expectedOutcome: "Verified memory-safe C parser passing ASan.",
      },
      check: {
        question: "Why are compiler mitigations (Canary, NX, PIE, RELRO) not a substitute for fixing unsafe C code?",
        options: [
          "Mitigations slow programs by 100x",
          "Mitigations raise the bar against exploitation, but bugs can still crash services or be bypassed if root causes remain",
          "Compilers ignore -Wall",
          "ASLR only works on Windows",
        ],
        correctIndex: 1,
        explanation:
          "Fix the underlying bounds/lifetime bug first; mitigations provide defense in depth.",
      },
    },
  ],
};
