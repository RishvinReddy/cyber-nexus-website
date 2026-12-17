import type { LearningModulePath } from "@/content/learning-modules/types";

export const formatStringsAndRop: LearningModulePath = {
  slug: "format-strings-and-rop",
  title: "Format Strings and ROP",
  level: "intermediate",
  category: "Binary Exploitation",
  summary:
    "Study format-string vulnerabilities, memory disclosure, and return-oriented programming concepts.",
  description:
    "Modern binaries mark the stack non-executable (NX) and randomize addresses (ASLR). This path examines two classic concepts conceptually and defensively: format-string bugs (how printf(user_input) leaks or corrupts memory) and Return-Oriented Programming (why NX alone does not stop code reuse, and how CFI/Shadow Stacks defend against it).",
  prerequisites: ["Stack Overflow Basics"],
  outcomes: [
    "Explain why passing user input directly as printf's format string is dangerous",
    "Trace how format specifiers (%p, %s, %n) read or write stack/register values",
    "Explain Return-Oriented Programming (ROP) conceptually as code reuse under NX",
    "Describe modern defenses: -Wformat-security, %n removal, Full RELRO, and CFI/Shadow Stack",
  ],
  labSafety:
    "Verify all format-string and mitigation concepts locally in isolated lab builds using compiler warnings and static inspection.",
  modules: [
    {
      slug: "format-string-mechanics",
      title: "Format-String Vulnerability Mechanics",
      description:
        "Understand how printf(user_str) diverges from printf(\"%s\", user_str).",
      lessonSlugs: [
        "printf-format-vs-argument",
        "stack-and-register-leaks-percent-p",
        "arbitrary-read-and-write-percent-n",
        "format-string-defenses",
      ],
    },
    {
      slug: "code-reuse-and-rop-concepts",
      title: "Code Reuse & ROP Concepts",
      description:
        "Understand how NX forces code reuse and how gadgets, GOT/PLT, and CFI work.",
      lessonSlugs: [
        "why-nx-led-to-code-reuse",
        "ret2libc-and-gadget-chaining",
        "got-plt-and-aslr-information-leaks",
        "cfi-cet-shadow-stacks",
        "format-and-rop-defense-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "printf-format-vs-argument",
      title: "printf(input) vs. printf(\"%s\", input)",
      summary:
        "Understand why treating untrusted text as a format specification exposes stack and register data.",
      minutes: 12,
      objectives: [
        "Distinguish a format string from a data argument in variadic C functions",
        "Enable -Wformat -Wformat-security to catch non-literal format strings at compile time",
      ],
      sections: [
        {
          heading: "Variadic Functions Trust the Format String",
          paragraphs: [
            "printf() is variadic: it has no idea how many arguments the caller actually pushed. It counts '%' specifiers in the first argument and blindly reads subsequent registers/stack slots for each one. Passing user input directly as the format string turns data into format instructions.",
          ],
          code: `// Vulnerable: printf(user_buf);\n// Safe:       printf("%s", user_buf);  // or puts(user_buf);`,
        },
      ],
      lab: {
        title: "Catch Format Bugs with Compiler Warnings",
        steps: [
          "Compile a 4-line C snippet with printf(buf) using cc -Wformat -Wformat-security.",
          "Observe the compiler warning and fix it to printf(\"%s\", buf).",
        ],
        expectedOutcome: "Compiler warning triggered and resolved cleanly.",
      },
      check: {
        question: "Why can printf(user_input) read unintended memory even though no extra arguments were passed?",
        options: [
          "printf encrypts the stack",
          "printf is variadic and reads registers/stack slots corresponding to whatever '%' specifiers appear in user_input",
          "C checks argument counts at runtime",
          "printf allocates heap memory",
        ],
        correctIndex: 1,
        explanation:
          "Variadic C functions have no runtime argument count, so format specifiers pull values straight from registers and the stack.",
      },
    },
    {
      slug: "stack-and-register-leaks-percent-p",
      title: "Memory Disclosure via %p, %x & %s",
      summary:
        "See how format specifiers leak pointer addresses (defeating ASLR) and stack canaries.",
      minutes: 13,
      objectives: [
        "Trace which registers/stack slots %p reads on x86-64 (RSI, RDX, RCX, R8, R9, then stack)",
        "Explain how leaking one code or libc pointer defeats ASLR",
      ],
      sections: [
        {
          heading: "One Leaked Pointer Undoes Randomization",
          paragraphs: [
            "On x86-64, %p prints pointer-sized values from RSI, RDX, RCX, R8, R9, and then consecutive stack slots. Even a single leaked return address or libc pointer reveals the randomized ASLR base address for that process.",
          ],
          code: `// Positional parameter syntax like %6$p reads the 6th format argument slot directly.`,
        },
      ],
      lab: {
        title: "Map x86-64 Variadic Argument Slots",
        steps: [
          "List the first 5 register slots after RDI (format string) in System V x86-64: RSI, RDX, RCX, R8, R9.",
          "Identify that slot 6+ reads directly from the stack.",
        ],
        expectedOutcome: "Accurate mapping of %N$p slots on x86-64.",
      },
      check: {
        question: "Why is leaking a single pointer via %p significant when ASLR is enabled?",
        options: [
          "It disables NX",
          "Subtracting the known static offset reveals the randomized ASLR base address of that binary or library",
          "It overwrites saved RIP",
          "It turns off RELRO",
        ],
        correctIndex: 1,
        explanation:
          "ASLR shifts an entire module by a random base offset; leaking one address inside it reveals the base.",
      },
    },
    {
      slug: "arbitrary-read-and-write-percent-n",
      title: "Dereferencing (%s) & Writing (%n) Concepts",
      summary:
        "Understand why %n (writing character counts to a pointer) makes format-string bugs write-capable.",
      minutes: 13,
      objectives: [
        "Explain what %n does in C's printf family",
        "Note why modern toolchains and _FORTIFY_SOURCE restrict %n in writable format strings",
      ],
      sections: [
        {
          heading: "The Dangerous %n Specifier",
          paragraphs: [
            "Unlike %p or %d which only read values, %n writes the number of characters printed so far as an integer to the pointer argument in that slot. With _FORTIFY_SOURCE=2, glibc aborts if %n appears in a writable (non-read-only) format string.",
          ],
          code: `// %n writes bytes-printed-so-far to *(int *)arg — blocked in writable strings by _FORTIFY_SOURCE=2`,
        },
      ],
      lab: {
        title: "Verify _FORTIFY_SOURCE Format Hardening",
        steps: [
          "Review how -D_FORTIFY_SOURCE=2 replaces printf with __printf_chk.",
          "Explain why __printf_chk rejects %n when the format string resides in writable memory.",
        ],
        expectedOutcome: "Clear understanding of %n risk and runtime fortification.",
      },
      check: {
        question: "What does the %n format specifier do in standard C printf?",
        options: [
          "Prints a newline",
          "Writes the count of characters output so far into the memory address pointed to by the corresponding argument",
          "Prints a 64-bit pointer in hex",
          "Skips the next argument",
        ],
        correctIndex: 1,
        explanation:
          "%n is a write specifier, which is why writable format strings with %n are blocked by fortified libc.",
      },
    },
    {
      slug: "format-string-defenses",
      title: "Format-String Remediation & Hardening",
      summary:
        "Eliminate format-string bugs permanently with literal format strings and compiler flags.",
      minutes: 11,
      objectives: [
        "Always use constant literal format strings (printf(\"%s\", msg) or puts(msg))",
        "Treat -Wformat-security as a build error (-Werror=format-security) in CI",
      ],
      sections: [
        {
          heading: "Simple, Complete Fix",
          paragraphs: [
            "Format-string vulnerabilities have a 100% effective fix: never pass non-literal strings as the format argument. Enable -Werror=format-security in builds so any accidental printf(var) fails compilation immediately.",
          ],
          code: `cc -Wall -Werror=format-security -D_FORTIFY_SOURCE=2 app.c -o app`,
        },
      ],
      lab: {
        title: "Enforce -Werror=format-security",
        steps: [
          "Test compiling printf(buf) with -Werror=format-security and observe build failure.",
          "Confirm printf(\"%s\", buf) compiles cleanly with zero warnings.",
        ],
        expectedOutcome: "CI-ready compiler enforcement against format bugs.",
      },
      check: {
        question: "Which compiler flag turns unsafe non-literal format strings into a hard build error?",
        options: ["-O2", "-Werror=format-security", "-fno-pie", "-g"],
        correctIndex: 1,
        explanation:
          "-Werror=format-security fails the build whenever a non-constant format string is passed to printf-family functions.",
      },
    },
    {
      slug: "why-nx-led-to-code-reuse",
      title: "Why NX Led to Code-Reuse Concepts",
      summary:
        "Understand why non-executable stacks shift memory corruption toward reusing existing executable code.",
      minutes: 12,
      objectives: [
        "Explain why injecting new instructions onto the stack fails under NX",
        "Define code reuse conceptually (reusing existing executable .text / libc code)",
      ],
      sections: [
        {
          heading: "Existing Code Is Already Executable",
          paragraphs: [
            "When NX blocks executing bytes on the stack, corrupting control flow cannot run newly injected machine code. Instead, control-flow corruption redirects execution to instructions already mapped as executable in .text or shared libraries.",
          ],
          code: `// NX stops stack shellcode, motivating code-reuse defenses like ASLR + CFI.`,
        },
      ],
      lab: {
        title: "Contrast Code Injection vs. Code Reuse",
        steps: [
          "Compare what NX blocks (executing writable stack/heap pages) vs. what it does not block (jumping to existing .text).",
          "Explain why ASLR/PIE is paired with NX to randomize where existing code lives.",
        ],
        expectedOutcome: "Clear rationale for layering NX + ASLR + CFI.",
      },
      check: {
        question: "Why must NX (non-executable stack) be paired with ASLR/PIE?",
        options: [
          "NX disables stack canaries",
          "Without ASLR/PIE, existing executable functions remain at predictable fixed addresses for code reuse",
          "ASLR makes the stack executable",
          "PIE removes .text",
        ],
        correctIndex: 1,
        explanation:
          "ASLR/PIE randomizes the addresses of existing executable code so targets aren't fixed.",
      },
    },
    {
      slug: "ret2libc-and-gadget-chaining",
      title: "ret2libc & ROP Gadget Concepts",
      summary:
        "Understand how short instruction sequences ending in 'ret' (gadgets) compose under NX.",
      minutes: 14,
      objectives: [
        "Define a ROP gadget conceptually (short instruction sequence ending in ret)",
        "Understand how sequential stack addresses chain return targets without injecting code",
      ],
      sections: [
        {
          heading: "Instruction Sequences Ending in ret",
          paragraphs: [
            "In x86-64, ret pops the next 8-byte address from RSP into RIP. A 'gadget' is a tiny existing instruction sequence in .text or libc ending in ret (for example, pop rdi; ret). Chaining addresses on a corrupted stack executes existing fragments in sequence.",
          ],
          code: `// Conceptual gadget: pop rdi; ret  (loads next stack word into arg 1, then returns to next target)`,
        },
      ],
      lab: {
        title: "Explain Why Fixed Gadgets Fail Under PIE + ASLR",
        steps: [
          "Trace how a gadget address in a PIE binary changes on every launch.",
          "Explain why an information leak is generally required before code reuse can locate gadgets.",
        ],
        expectedOutcome: "Clear link between ASLR/PIE and gadget-address uncertainty.",
      },
      check: {
        question: "What defines a classic ROP 'gadget' in executable memory?",
        options: [
          "A writable stack buffer",
          "An existing instruction sequence ending in 'ret' (or indirect branch) inside executable code",
          "A Python script",
          "A compiler warning",
        ],
        correctIndex: 1,
        explanation:
          "ROP gadgets are existing executable instruction sequences ending in ret that chain via the stack.",
      },
    },
    {
      slug: "got-plt-and-aslr-information-leaks",
      title: "PLT, GOT & Why Full RELRO Matters",
      summary:
        "Understand how dynamic linking uses the PLT/GOT and why Full RELRO locks the GOT.",
      minutes: 13,
      objectives: [
        "Explain lazy binding via Procedure Linkage Table (PLT) and Global Offset Table (GOT)",
        "Explain how Full RELRO prevents modifying resolved GOT function pointers",
      ],
      sections: [
        {
          heading: "Protecting Dynamic Function Pointers",
          paragraphs: [
            "Dynamically linked binaries call libc functions through small PLT stubs that jump through pointers stored in the GOT. Under Partial RELRO, the GOT stays writable for lazy binding; under Full RELRO (-Wl,-z,now), all symbols resolve at startup and the GOT becomes read-only.",
          ],
          code: `// PLT stub -> jmp [GOT entry] -> resolved libc function (read-only under Full RELRO)`,
        },
      ],
      lab: {
        title: "Inspect PLT/GOT Sections",
        steps: [
          "Run objdump -d -j .plt on a local ELF binary (or inspect dynamic imports).",
          "Verify why Full RELRO eliminates runtime GOT-overwrite targets.",
        ],
        expectedOutcome: "Clear understanding of PLT/GOT and Full RELRO.",
      },
      check: {
        question: "Why does Full RELRO mark the Global Offset Table (GOT) read-only after startup?",
        options: [
          "To speed up printf",
          "To prevent memory-corruption bugs from overwriting resolved shared-library function pointers",
          "To disable dynamic linking",
          "To remove stack canaries",
        ],
        correctIndex: 1,
        explanation:
          "Making the GOT read-only removes a prime writable target for redirecting library calls.",
      },
    },
    {
      slug: "cfi-cet-shadow-stacks",
      title: "Control-Flow Integrity (CFI) & Hardware Shadow Stacks",
      summary:
        "Explore modern hardware and compiler defenses that stop ROP and indirect-call hijacking.",
      minutes: 13,
      objectives: [
        "Explain Control-Flow Integrity (forward-edge indirect call checks)",
        "Explain hardware Shadow Stacks (Intel CET / ARM PAC) protecting backward-edge returns",
      ],
      sections: [
        {
          heading: "Beyond NX and ASLR",
          paragraphs: [
            "Forward-edge CFI validates that indirect calls/jumps only target valid function signatures. Backward-edge protections like Intel CET Shadow Stack keep a hardware-protected copy of return addresses separate from the data stack—if a buffer overflow alters the normal stack's return address, the mismatch faults immediately.",
          ],
          code: `// Forward-edge: CFI checks indirect call targets\n// Backward-edge: Shadow Stack / PAC protects return addresses`,
        },
      ],
      lab: {
        title: "Compare Forward-Edge vs. Backward-Edge Protections",
        steps: [
          "Explain what a Shadow Stack compares on every 'ret' instruction.",
          "Explain why separating return addresses from writable data stacks stops stack-based ROP.",
        ],
        expectedOutcome: "Clear understanding of modern hardware/compiler CFI.",
      },
      check: {
        question: "How does a hardware Shadow Stack defend against Return-Oriented Programming (ROP)?",
        options: [
          "It encrypts stdout",
          "It stores return addresses in a separate protected stack and faults if the data stack's return address was tampered with",
          "It disables all function calls",
          "It turns off PIE",
        ],
        correctIndex: 1,
        explanation:
          "Shadow stacks detect return-address tampering before 'ret' can redirect control flow.",
      },
    },
    {
      slug: "format-and-rop-defense-capstone",
      title: "Mitigation & Format-Safety Audit Capstone",
      summary:
        "Audit a C codebase for format bugs, info leaks, and missing compiler/linker hardening.",
      minutes: 15,
      objectives: [
        "Fix non-literal format calls and unsafe stack writes",
        "Verify Full RELRO, Canary, NX, PIE, and -Werror=format-security in the build",
      ],
      sections: [
        {
          heading: "Layered Defense Checklist",
          paragraphs: [
            "Combine source fixes (literal format strings, bounded copies) with build hardening (-Werror=format-security, -fstack-protector-strong, -fPIE -pie, -Wl,-z,relro,-z,now, and CFI where supported).",
          ],
          code: `# Hardened build baseline:\n# cc -O2 -Wall -Werror=format-security -fPIE -pie -fstack-protector-strong -D_FORTIFY_SOURCE=2 -Wl,-z,relro,-z,now`,
        },
      ],
      lab: {
        title: "Verify a Hardened Build Profile",
        steps: [
          "Compile a small C program with the full hardened build command above.",
          "Confirm zero format warnings and verify all four ELF mitigations are active.",
        ],
        expectedOutcome: "Verified hardened C build profile.",
      },
      check: {
        question: "Which combination best defends against both format-string writes and GOT-overwrite code reuse?",
        options: [
          "printf(buf) + -no-pie",
          "Literal format strings + -Werror=format-security + Full RELRO + PIE + Canary + NX",
          "strncpy without bounds + Partial RELRO",
          "Disabling ASLR",
        ],
        correctIndex: 1,
        explanation:
          "Source fixes eliminate the bug while Full RELRO, PIE, Canary, and NX provide layered defense.",
      },
    },
  ],
};
