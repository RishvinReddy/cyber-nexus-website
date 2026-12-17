import type { LearningModulePath } from "@/content/learning-modules/types";

export const practicalReversing: LearningModulePath = {
  slug: "practical-reversing",
  title: "Practical Reversing",
  level: "intermediate",
  category: "Reverse Engineering",
  summary:
    "Combine static and dynamic examination to understand compiled programs and recover expected inputs.",
  description:
    "Real-world binaries are stripped, optimized, and full of helper functions. This path teaches systematic workflows in decompilers (Ghidra/Binary Ninja concepts), struct/type recovery, patching branches safely, dynamic tracing (ltrace/strace), and symbolic/constraint solving with Python.",
  prerequisites: ["Native Code Basics", "Python Basics"],
  outcomes: [
    "Navigate stripped binaries by pivoting from strings and library imports",
    "Rename functions, apply C structs, and clean up decompiler output",
    "Trace library and system calls dynamically with ltrace and strace",
    "Model keygen/validator constraints in Python to recover valid inputs",
  ],
  labSafety:
    "Perform all static/dynamic reversing, binary patching, and constraint-solving exercises strictly on local lab binaries.",
  modules: [
    {
      slug: "static-triage-and-decompilers",
      title: "Static Triage & Decompiler Workflows",
      description:
        "Find entry points, cross-references, and types in stripped binaries.",
      lessonSlugs: [
        "pivoting-from-strings-and-xrefs",
        "decompiler-cleanup-and-renaming",
        "recovering-structs-and-arrays",
        "recognizing-compiler-idioms",
      ],
    },
    {
      slug: "dynamic-tracing-and-patching",
      title: "Dynamic Tracing & Safe Patching",
      description:
        "Observe runtime API calls and patch checks cleanly in lab copies.",
      lessonSlugs: [
        "ltrace-and-strace-triage",
        "ld-preload-and-hook-concepts",
        "binary-patching-branches-safely",
      ],
    },
    {
      slug: "reversing-algorithms-and-constraints",
      title: "Reversing Algorithms & Constraint Solving",
      description:
        "Invert custom transforms and solve multi-equation input validators.",
      lessonSlugs: [
        "reversing-xor-and-lookup-tables",
        "identifying-crc32-and-standard-crypto",
        "constraint-solving-with-python",
        "practical-reversing-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "pivoting-from-strings-and-xrefs",
      title: "Pivoting From Strings & Cross-References (Xrefs)",
      summary:
        "Jump straight to interesting validation logic in large stripped binaries using string xrefs.",
      minutes: 13,
      objectives: [
        "Locate user-facing prompts ('Correct!', 'Invalid key') and follow Xrefs to the caller",
        "Trace callers upward to map the main validation flow",
      ],
      sections: [
        {
          heading: "Start With What You Know",
          paragraphs: [
            "A stripped binary may contain thousands of functions, most of which are CRT startup or library boilerplate. Searching strings for prompts or error messages and jumping to their cross-references (Xrefs) lands you directly inside the decision logic.",
          ],
          code: `# Workflow: Strings window -> "Invalid license" -> Xref -> Calling function`,
        },
      ],
      lab: {
        title: "Trace String Xrefs",
        steps: [
          "Find a string offset in a local binary with strings -t x ./sample.",
          "Locate the LEA/ADRP instruction referencing that address in objdump.",
        ],
        expectedOutcome: "Located exact validation function via string Xref.",
      },
      check: {
        question: "Why are string cross-references (Xrefs) usually the fastest starting point in a stripped binary?",
        options: [
          "Strings are always encrypted",
          "Xrefs jump directly from readable prompts/errors to the functions that use them",
          "Xrefs delete CRT boilerplate",
          "Strings reveal C variable names",
        ],
        correctIndex: 1,
        explanation:
          "Following Xrefs from error or success messages bypasses hundreds of irrelevant startup functions.",
      },
    },
    {
      slug: "decompiler-cleanup-and-renaming",
      title: "Decompiler Hygiene: Renaming & Retyping",
      summary:
        "Turn cryptic FUN_00401210 and param_1 pseudocode into readable logic.",
      minutes: 13,
      objectives: [
        "Rename functions and variables as soon as their purpose is confirmed",
        "Fix pointer types (e.g., char * instead of undefined8) to clean up decompiled casts",
      ],
      sections: [
        {
          heading: "Document as You Go",
          paragraphs: [
            "Decompilers emit generic names like FUN_1400010a0 and iVar2. Renaming each helper as soon as you recognize it (e.g., check_checksum, xor_decode) and setting parameter types turns messy pointer arithmetic into clear C-like pseudocode.",
          ],
          code: `// Before: FUN_401120(param_1, 0x10)\n// After:  verify_token(char *user_input, size_t len)`,
        },
      ],
      lab: {
        title: "Refactor Decompiler Pseudocode",
        steps: [
          "Take a 6-line generic pseudocode snippet with param_1, uVar1, and FUN_1000.",
          "Rename variables and set types to reflect a length-checked string validator.",
        ],
        expectedOutcome: "Readable, self-documenting pseudocode.",
      },
      check: {
        question: "What is the biggest benefit of retyping a variable from 'long' to 'char *' in a decompiler?",
        options: [
          "It recompiles the binary",
          "It clarifies array indexing and string operations instead of raw pointer arithmetic",
          "It removes all loops",
          "It disables ASLR",
        ],
        correctIndex: 1,
        explanation:
          "Correct types let the decompiler render clean array/struct accesses instead of opaque offsets.",
      },
    },
    {
      slug: "recovering-structs-and-arrays",
      title: "Recovering Structs & Heap Objects",
      summary:
        "Recognize malloc(N) + fixed-offset writes as C structs in disassembly.",
      minutes: 14,
      objectives: [
        "Spot malloc(0x20) followed by writes at [rax + 0], [rax + 8], [rax + 0x18]",
        "Define matching struct layouts in your analysis tool",
      ],
      sections: [
        {
          heading: "Offsets Reveal Fields",
          paragraphs: [
            "Compilers strip struct field names, leaving only byte offsets like [rbx + 0x10]. Grouping all accesses relative to a base pointer reveals field sizes, alignment padding, and nested pointers.",
          ],
          code: `// Pattern: malloc(24) -> [ptr+0] = id (int), [ptr+8] = name (char*), [ptr+16] = len (size_t)`,
        },
      ],
      lab: {
        title: "Reconstruct a 24-Byte Struct",
        steps: [
          "Given accesses at +0 (4-byte int), +8 (8-byte pointer), and +16 (8-byte size_t), explain why +4..+7 is padding.",
          "Write the matching C struct definition.",
        ],
        expectedOutcome: "Accurate C struct recovered from offset accesses.",
      },
      check: {
        question: "Why might a C struct have 4 unused bytes between a 4-byte int at +0 and an 8-byte pointer at +8?",
        options: [
          "Compiler bug",
          "Natural 8-byte alignment padding for the pointer on 64-bit architectures",
          "Stack overflow",
          "Endianness",
        ],
        correctIndex: 1,
        explanation:
          "64-bit pointers are normally 8-byte aligned, so the compiler inserts 4 bytes of padding after a 4-byte int.",
      },
    },
    {
      slug: "recognizing-compiler-idioms",
      title: "Recognizing Compiler Optimization Idioms",
      summary:
        "Spot division-by-magic-multiplication, memset inlining, and tail calls.",
      minutes: 13,
      objectives: [
        "Recognize magic-constant multiplication (imul) as optimized integer division",
        "Recognize jmp target at the end of a function as a tail-call optimization",
      ],
      sections: [
        {
          heading: "Compilers Trade Intuition for Speed",
          paragraphs: [
            "Division instructions are slow on CPUs, so -O2 compilers replace x / 10 with multiplication by a large magic constant (0xcccccccd) plus a right shift. Likewise, a jmp at the end of a function instead of call + ret is a tail call.",
          ],
          code: `// x / 10 often compiles to: mul 0xcccccccd + shr edx, 3`,
        },
      ],
      lab: {
        title: "Identify an Inlined Tail Call",
        steps: [
          "Compile a C wrapper 'int f(int x) { return g(x + 1); }' with -O2 and inspect assembly.",
          "Confirm the compiler emits 'jmp g' instead of 'call g; ret'.",
        ],
        expectedOutcome: "Recognized tail-call optimization in assembly.",
      },
      check: {
        question: "Why do optimizing compilers replace division by a constant (e.g., x / 10) with multiplication by a large constant and a shift?",
        options: [
          "To obfuscate code intentionally",
          "Integer multiplication and bit shifts execute much faster than CPU division instructions",
          "x86-64 lacks a division instruction",
          "To save stack space",
        ],
        correctIndex: 1,
        explanation:
          "Strength reduction replaces expensive integer division with fast multiply-and-shift sequences.",
      },
    },
    {
      slug: "ltrace-and-strace-triage",
      title: "Dynamic Triage with ltrace & strace",
      summary:
        "Observe library calls (strcmp, malloc) and kernel syscalls (openat, connect) without full debugging.",
      minutes: 14,
      objectives: [
        "Trace dynamic library calls with ltrace (Linux)",
        "Trace OS syscalls with strace -e trace=file,network",
      ],
      sections: [
        {
          heading: "Black-Box Behavioral X-Ray",
          paragraphs: [
            "Before reading 500 lines of assembly, run strace to see which files, env vars, or sockets a program touches, and ltrace to see dynamic library calls like strcmp or getenv.",
          ],
          code: `# strace -e trace=openat,connect ./sample\n# ltrace -e strcmp ./sample`,
        },
      ],
      lab: {
        title: "Filter Syscalls on a Local Binary",
        steps: [
          "Run strace -e trace=openat /bin/ls (on Linux) or dtruss/fs_usage concepts on macOS.",
          "Note which config/locale files a simple binary opens at startup.",
        ],
        expectedOutcome: "Clean filtered syscall trace.",
      },
      check: {
        question: "What is the difference between strace and ltrace on Linux?",
        options: [
          "strace traces static binaries only; ltrace traces Python",
          "strace traces kernel system calls; ltrace traces dynamic user-space library calls",
          "ltrace modifies the binary on disk",
          "They are identical",
        ],
        correctIndex: 1,
        explanation:
          "strace hooks syscall boundaries; ltrace hooks PLT calls to shared libraries like libc.",
      },
    },
    {
      slug: "ld-preload-and-hook-concepts",
      title: "Library Interposition (LD_PRELOAD) Concepts",
      summary:
        "Understand how custom shared libraries can intercept calls like rand() or time() in local lab tests.",
      minutes: 13,
      objectives: [
        "Explain how LD_PRELOAD overrides non-static libc symbols for a test run",
        "Note why setuid binaries ignore LD_PRELOAD for security",
      ],
      sections: [
        {
          heading: "Deterministic Lab Testing",
          paragraphs: [
            "When a local lab binary calls time(0) or rand(), preloading a tiny shared library with a fixed time() stub makes behavior deterministic for debugging. The dynamic linker ignores LD_PRELOAD on setuid/setgid binaries.",
          ],
          code: `// Stub example: time_t time(time_t *t) { return 1700000000; }`,
        },
      ],
      lab: {
        title: "Review LD_PRELOAD Scope",
        steps: [
          "Explain why LD_PRELOAD only intercepts dynamically linked library calls (not direct syscalls or static binaries).",
          "Confirm why Linux ignores LD_PRELOAD on setuid executables.",
        ],
        expectedOutcome: "Accurate scope and security boundaries of LD_PRELOAD.",
      },
      check: {
        question: "Why does LD_PRELOAD NOT work on statically linked binaries?",
        options: [
          "Static binaries have no main()",
          "Static binaries embed library code directly instead of resolving symbols through the dynamic linker",
          "LD_PRELOAD only works on Python",
          "Static binaries run in kernel mode",
        ],
        correctIndex: 1,
        explanation:
          "LD_PRELOAD relies on dynamic symbol resolution at load time.",
      },
    },
    {
      slug: "binary-patching-branches-safely",
      title: "Safe Binary Patching on Working Copies",
      summary:
        "Invert conditional jumps (jz <-> jnz) or NOP out checks on a working copy when analyzing.",
      minutes: 13,
      objectives: [
        "Always copy and hash the original binary before patching",
        "Know x86 NOP (0x90) and conditional jump opcode pairs (0x74/0x75)",
      ],
      sections: [
        {
          heading: "Patching Working Copies Only",
          paragraphs: [
            "During analysis of a local lab binary, inverting a single branch (e.g., 0x74 je -> 0x75 jne) or replacing a call with 0x90 NOPs lets you explore unreachable branches. Always work on a copy and note that patching alters the binary's hash.",
          ],
          code: `# Short x86 jumps: 0x74 (JZ/JE) <-> 0x75 (JNZ/JNE) | 0x90 = NOP`,
        },
      ],
      lab: {
        title: "Test a 1-Byte Patch in Python",
        steps: [
          "Take a tiny dummy byte buffer containing b'\\x74\\x05' and flip 0x74 to 0x75 on a copy.",
          "Verify original bytes remain untouched.",
        ],
        expectedOutcome: "Clean non-destructive working-copy patch.",
      },
      check: {
        question: "What does opcode 0x90 represent on x86/x86-64?",
        options: ["RET", "NOP (No Operation)", "INT 3", "SYSCALL"],
        correctIndex: 1,
        explanation: "0x90 is the 1-byte NOP instruction.",
      },
    },
    {
      slug: "reversing-xor-and-lookup-tables",
      title: "Reversing Custom Transforms & Lookup Tables",
      summary:
        "Extract embedded byte tables from .rodata and invert byte-by-byte transformations in Python.",
      minutes: 14,
      objectives: [
        "Identify S-box / lookup tables and constant arrays in .rodata",
        "Invert reversible arithmetic/XOR chains in Python",
      ],
      sections: [
        {
          heading: "Invert Step by Step in Reverse Order",
          paragraphs: [
            "If a validator computes out[i] = ((in[i] ^ 0x33) + i) & 0xFF, inverting it reverses the order of operations: in[i] = ((out[i] - i) & 0xFF) ^ 0x33.",
          ],
          code: `target = [((ord(c) ^ 0x33) + i) & 0xFF for i, c in enumerate("NEXUS")]\nrecovered = bytes(((v - i) & 0xFF) ^ 0x33 for i, v in enumerate(target))\nprint(recovered)`,
        },
      ],
      lab: {
        title: "Invert a Multi-Step Byte Transform",
        steps: [
          "Run the forward and inverse expressions above in Python.",
          "Verify 8-bit wrap-around (& 0xFF) handles negative differences cleanly.",
        ],
        expectedOutcome: "Exact byte-for-byte inverse.",
      },
      check: {
        question: "When inverting a sequence of reversible operations (first XOR, then ADD), in what order do you undo them?",
        options: [
          "Same order (XOR first, then subtract)",
          "Reverse order (subtract first, then XOR)",
          "Either order always gives the same result",
          "Multiply by 2",
        ],
        correctIndex: 1,
        explanation:
          "Inverting composed functions (f o g)^-1 = g^-1 o f^-1 undoes the last operation first.",
      },
    },
    {
      slug: "identifying-crc32-and-standard-crypto",
      title: "Identifying Standard Constants (CRC32, AES, SHA)",
      summary:
        "Recognize standard cryptographic/checksum constants so you don't reverse-engineer well-known algorithms by hand.",
      minutes: 12,
      objectives: [
        "Recognize classic magic constants: 0xEDB88320 (CRC32), 0x67452301 (MD5/SHA-1), 0x6A09E667 (SHA-256)",
        "Recognize AES S-box first bytes (63 7c 77 7b)",
      ],
      sections: [
        {
          heading: "Spot Constants Before Reversing Loops",
          paragraphs: [
            "Seeing 0x6A09E667, 0xBB67AE85, ... in a function immediately tells you it is SHA-256 without needing to trace 64 rounds. Similarly, 0xEDB88320 identifies standard CRC32.",
          ],
          code: `KNOWN_CONSTS = {"0xedb88320": "CRC32", "0x6a09e667": "SHA-256", "0x67452301": "MD5/SHA-1"}`,
        },
      ],
      lab: {
        title: "Scan for Crypto Constants",
        steps: [
          "Verify zlib.crc32(b'CyberNexus') in Python.",
          "Explain why recognizing standard constants saves hours of manual reversing.",
        ],
        expectedOutcome: "Quick identification of standard hash/checksum functions.",
      },
      check: {
        question: "Which algorithm is indicated by initialization constants 0x6A09E667, 0xBB67AE85, 0x3C6EF372?",
        options: ["AES-128", "SHA-256", "CRC32", "Base64"],
        correctIndex: 1,
        explanation:
          "Those are the first three fractional-square-root IV words of SHA-256.",
      },
    },
    {
      slug: "constraint-solving-with-python",
      title: "Constraint-Based Input Recovery in Python",
      summary:
        "Translate multi-equation input checks into clean Python linear/constraint solvers.",
      minutes: 14,
      objectives: [
        "Express byte-level checks as equations or per-character search spaces",
        "Prune invalid candidates early rather than brute-forcing entire strings",
      ],
      sections: [
        {
          heading: "Pruning Beats Brute Force",
          paragraphs: [
            "A 12-character key has too many combinations to guess blindly, yet if each equation constrains 1–3 bytes (or printable ASCII 0x20–0x7E), solving byte-by-byte or with an SMT solver like Z3 finds valid inputs instantaneously.",
          ],
          code: `# Example: find (a, b) in printable ASCII where (a ^ b) == 0x1b and (a + b) == 0x99\nfor a in range(32, 127):\n    b = a ^ 0x1b\n    if 32 <= b < 127 and a + b == 0x99:\n        print(chr(a), chr(b))`,
        },
      ],
      lab: {
        title: "Solve a 2-Equation Byte Constraint",
        steps: [
          "Run the Python snippet above to find all printable ASCII pairs satisfying both constraints.",
          "Observe how deriving b from a reduces O(95^2) to O(95).",
        ],
        expectedOutcome: "Valid printable pairs recovered instantly.",
      },
      check: {
        question: "Why is algebraic constraint solving or per-byte pruning better than full-string brute force?",
        options: [
          "It skips checking outputs",
          "It reduces exponential search spaces to linear or millisecond-scale checks",
          "It only works on integers above 10^9",
          "It disables compiler optimizations",
        ],
        correctIndex: 1,
        explanation:
          "Solving or pruning per constraint avoids exponential blowup.",
      },
    },
    {
      slug: "practical-reversing-capstone",
      title: "Stripped Validator Binary Capstone",
      summary:
        "Combine string Xrefs, ltrace/strace concepts, constant recognition, and Python inversion to solve a local validator.",
      minutes: 16,
      objectives: [
        "Navigate a stripped local validator using strings and disassembly",
        "Write a standalone Python solver recovering a valid input",
      ],
      sections: [
        {
          heading: "Complete Reversing Workflow",
          paragraphs: [
            "Triage with file/strings -> trace calls -> pivot on Xrefs -> rename & type decompiler functions -> invert or solve constraints in Python -> verify against the local binary.",
          ],
          code: `# Workflow: file -> strings -> Xref -> decompile/rename -> Python inverse -> verify`,
        },
      ],
      lab: {
        title: "Verify End-to-End Input Recovery",
        steps: [
          "Write a small C validator using a 2-step XOR+add transform and compile with -s (stripped).",
          "Recover the valid input from the disassembly/strings and verify it passes the binary.",
        ],
        expectedOutcome: "Stripped local validator solved cleanly.",
      },
      check: {
        question: "In a structured reversing workflow, when should you write a Python inverse/solver script?",
        options: [
          "Before running 'file' on the binary",
          "After identifying the validation function via Xrefs/tracing and mapping its exact transform",
          "Instead of checking inputs",
          "Only on Python scripts",
        ],
        correctIndex: 1,
        explanation:
          "Map the exact transform first, then encode the inverse/solver cleanly in Python.",
      },
    },
  ],
};
