import type { LearningModulePath } from "@/content/learning-modules/types";

export const otherReversingTargets: LearningModulePath = {
  slug: "other-reversing-targets",
  title: "Other Reversing Targets",
  level: "advanced",
  category: "Reverse Engineering",
  summary:
    "Explore managed applications, virtual machines, packed executables, and unfamiliar binary formats.",
  description:
    "Not every target is native x86-64 C. This advanced path covers Python bytecode (.pyc), JVM (.class/.jar) and .NET CIL managed runtimes, Android DEX/APK structure, WebAssembly (Wasm), packed binaries (UPX), and custom bytecode VMs.",
  prerequisites: ["Practical Reversing"],
  outcomes: [
    "Inspect Python bytecode with dis and understand .pyc headers",
    "Explain how managed runtimes (JVM, .NET, Android DEX) preserve rich metadata",
    "Analyze WebAssembly (WAT/Wasm) and packed binaries (UPX / OEP concepts)",
    "Reverse-engineer a small custom bytecode virtual machine",
  ],
  labSafety:
    "Run all bytecode, unpacking, and VM-reversing exercises exclusively on local synthetic samples.",
  modules: [
    {
      slug: "managed-runtimes-and-bytecode",
      title: "Managed Runtimes & Bytecode",
      description:
        "Inspect Python .pyc, JVM .class, .NET CIL, and Android DEX binaries.",
      lessonSlugs: [
        "python-pyc-and-dis-module",
        "jvm-bytecode-and-jar-structure",
        "dotnet-cil-and-metadata",
        "android-apk-and-dex-overview",
      ],
    },
    {
      slug: "wasm-and-non-x86-targets",
      title: "WebAssembly & Non-x86 Targets",
      description:
        "Read WebAssembly text format (WAT) and orient yourself on ARM64 disassembly.",
      lessonSlugs: [
        "webassembly-wasm-and-wat",
        "arm64-aarch64-essentials",
        "go-and-rust-binary-quirks",
      ],
    },
    {
      slug: "packers-and-custom-vms",
      title: "Packers, Custom VMs & Capstone",
      description:
        "Recognize packed executables, find unpacked memory, and reverse custom bytecode VMs.",
      lessonSlugs: [
        "entropy-and-packer-detection",
        "unpacking-upx-and-oep-concepts",
        "custom-bytecode-vm-architecture",
        "other-reversing-targets-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "python-pyc-and-dis-module",
      title: "Python Bytecode (.pyc) & dis",
      summary:
        "Inspect compiled Python code objects and opcodes using the standard dis module.",
      minutes: 13,
      objectives: [
        "Disassemble Python functions using dis.dis()",
        "Inspect co_consts, co_names, and co_varnames on __code__ objects",
      ],
      sections: [
        {
          heading: "Stack-Based Python VM",
          paragraphs: [
            "Python compiles .py source to stack-based bytecode stored in .pyc files (16-byte header + marshaled code object). Even without source, dis.dis() and code.co_consts expose constants and control flow clearly.",
          ],
          code: `import dis\ndef check(x):\n    return (x ^ 0x2A) == 0x41\ndis.dis(check)\nprint(check.__code__.co_consts)`,
        },
      ],
      lab: {
        title: "Disassemble a Python Function",
        steps: [
          "Run dis.dis(check) and inspect check.__code__.co_consts in Python.",
          "Trace how LOAD_FAST, LOAD_CONST, and BINARY_OP manipulate the evaluation stack.",
        ],
        expectedOutcome: "Readable Python bytecode trace and constant table.",
      },
      check: {
        question: "Which attribute on a Python function's __code__ object holds literal constants used by the function?",
        options: ["co_stacksize", "co_consts", "co_flags", "co_lnotab"],
        correctIndex: 1,
        explanation: "co_consts stores the tuple of constants referenced by LOAD_CONST.",
      },
    },
    {
      slug: "jvm-bytecode-and-jar-structure",
      title: "JVM Bytecode & JAR Archives",
      summary:
        "Inspect Java .jar packages (ZIP archives) and .class bytecode with javap.",
      minutes: 12,
      objectives: [
        "Recognize JARs as ZIP files containing META-INF/MANIFEST.MF and .class files",
        "Inspect constant pools and instructions with javap -c -p",
      ],
      sections: [
        {
          heading: "Rich Metadata Survives Compilation",
          paragraphs: [
            "Java .class files start with magic bytes CA FE BA BE and retain class names, method signatures, and string constants—making decompilation far cleaner than native C.",
          ],
          code: `# unzip -l app.jar\n# javap -c -p MyClass.class`,
        },
      ],
      lab: {
        title: "Inspect JVM Magic Bytes",
        steps: [
          "Verify the 4-byte .class header 0xCAFEBABE and explain why JARs open with standard unzip/zipfile.",
          "Note what Main-Class in META-INF/MANIFEST.MF tells an analyst.",
        ],
        expectedOutcome: "Clear entry-point triage for JAR/class targets.",
      },
      check: {
        question: "What 4-byte magic number begins every compiled Java .class file?",
        options: ["0x7F454C46", "0xCAFEBABE", "0x4D5A9000", "0x504B0304"],
        correctIndex: 1,
        explanation: "Java .class files start with 0xCAFEBABE (while JARs are ZIPs starting with PK / 0x504B0304).",
      },
    },
    {
      slug: "dotnet-cil-and-metadata",
      title: ".NET Assemblies & CIL Metadata",
      summary:
        "Understand PE-wrapped .NET assemblies, IL instructions, and metadata tables.",
      minutes: 12,
      objectives: [
        "Distinguish native Windows PE binaries from .NET PE assemblies containing CLR metadata",
        "Note why .NET assemblies decompile cleanly unless obfuscated",
      ],
      sections: [
        {
          heading: "Managed PE Binaries",
          paragraphs: [
            ".NET executables use the Windows PE container but store Common Intermediate Language (CIL) and rich type/method metadata in the CLR header rather than raw x86 instructions.",
          ],
          code: `# Look for CLR / mscoree.dll import in PE headers to identify .NET assemblies`,
        },
      ],
      lab: {
        title: "Identify .NET Indicators",
        steps: [
          "List two clues that distinguish a .NET PE from a native C++ PE (CLR data directory, mscoree.dll).",
          "Explain why IL metadata preserves class and method names.",
        ],
        expectedOutcome: "Reliable identification of .NET reversing targets.",
      },
      check: {
        question: "What type of instructions do standard .NET assemblies contain?",
        options: [
          "Raw ARM64 machine code",
          "Common Intermediate Language (CIL) bytecode executed by the CLR",
          "Python .pyc opcodes",
          "SQLite queries",
        ],
        correctIndex: 1,
        explanation: ".NET compiles C#/VB/F# to CIL bytecode with rich CLR metadata.",
      },
    },
    {
      slug: "android-apk-and-dex-overview",
      title: "Android APK & Dalvik DEX Structure",
      summary:
        "Unpack APK archives to locate AndroidManifest.xml, classes.dex, and native .so libraries.",
      minutes: 13,
      objectives: [
        "Identify AndroidManifest.xml, classes.dex, res/, and lib/<arch>/*.so inside an APK",
        "Understand that APK/DEX targets may combine Java/Kotlin DEX with native JNI C++ libraries",
      ],
      sections: [
        {
          heading: "Inside an Android Package",
          paragraphs: [
            "An APK is a ZIP archive. AndroidManifest.xml declares exported activities, services, and permissions; classes.dex holds Dalvik bytecode; lib/arm64-v8a/*.so holds native JNI libraries when sensitive logic is pushed to C/C++.",
          ],
          code: `# APK layout: AndroidManifest.xml | classes.dex | res/ | lib/arm64-v8a/*.so`,
        },
      ],
      lab: {
        title: "Map APK Components to Analysis Tools",
        steps: [
          "Map AndroidManifest.xml, classes.dex, and lib/*.so to their roles.",
          "Explain why analysts check lib/ when DEX code contains 'System.loadLibrary'.",
        ],
        expectedOutcome: "Structured Android APK triage plan.",
      },
      check: {
        question: "Where is compiled Java/Kotlin application bytecode stored inside an Android APK?",
        options: ["AndroidManifest.xml", "classes.dex", "resources.arsc", "META-INF/CERT.RSA"],
        correctIndex: 1,
        explanation: "Android compiles JVM classes into Dalvik Executable (classes.dex) files.",
      },
    },
    {
      slug: "webassembly-wasm-and-wat",
      title: "WebAssembly (Wasm) & WAT Text Format",
      summary:
        "Read stack-based WebAssembly text (WAT) S-expressions and linear memory.",
      minutes: 13,
      objectives: [
        "Recognize Wasm magic bytes (\\x00asm) and S-expression WAT syntax",
        "Understand Wasm's isolated linear memory and exported JS-callable functions",
      ],
      sections: [
        {
          heading: "Portable Stack Bytecode in Browsers",
          paragraphs: [
            "WebAssembly binaries start with 00 61 73 6d ('\\0asm') and convert cleanly to readable WAT text format (wasm2wat). Functions operate on a typed value stack and an isolated linear memory array.",
          ],
          code: `(module\n  (func (export "add") (param i32 i32) (result i32)\n    local.get 0\n    local.get 1\n    i32.add))`,
        },
      ],
      lab: {
        title: "Read a WAT Function",
        steps: [
          "Trace the stack values in the WAT 'add' function above for inputs (7, 5).",
          "Note the 4-byte Wasm magic header (0x00 0x61 0x73 0x6d).",
        ],
        expectedOutcome: "Ability to read basic WAT stack operations.",
      },
      check: {
        question: "What 4-byte magic header begins a binary WebAssembly (.wasm) module?",
        options: ["7F 45 4C 46", "00 61 73 6D (\\0asm)", "CA FE BA BE", "50 4B 03 04"],
        correctIndex: 1,
        explanation: "Wasm binaries always start with '\\0asm' (00 61 73 6d).",
      },
    },
    {
      slug: "arm64-aarch64-essentials",
      title: "ARM64 (AArch64) Disassembly Essentials",
      summary:
        "Orient yourself on fixed-width 32-bit ARM64 instructions, X0–X30 registers, and BL/RET.",
      minutes: 13,
      objectives: [
        "Recognize X0–X7 argument registers, X30 (LR link register), and SP",
        "Contrast x86-64's stack-pushed return address with ARM64's BL -> LR (X30)",
      ],
      sections: [
        {
          heading: "RISC Load/Store Architecture",
          paragraphs: [
            "On AArch64 (Apple Silicon, modern Android, cloud ARM servers), every instruction is 4 bytes wide, memory is accessed only via ldr/str, arguments pass in X0–X7, and 'bl func' stores the return address in Link Register X30 instead of pushing to the stack.",
          ],
          code: `mov w0, #42\nret          ; returns W0/X0 to address in LR (X30)`,
        },
      ],
      lab: {
        title: "Compare x86-64 vs. ARM64 Call Mechanics",
        steps: [
          "Compare how x86-64 (call -> stack) and ARM64 (bl -> X30/LR) save return addresses.",
          "Note why non-leaf ARM64 functions must save X30 (stp x29, x30, [sp, #-16]!) on the stack.",
        ],
        expectedOutcome: "Clean mental bridge from x86-64 to ARM64.",
      },
      check: {
        question: "In AArch64 (ARM64), where does the 'bl' (Branch with Link) instruction store the return address?",
        options: ["On the stack automatically", "In the Link Register X30 (LR)", "In RDI", "In X0"],
        correctIndex: 1,
        explanation: "ARM64 'bl' writes the return address into X30 (LR).",
      },
    },
    {
      slug: "go-and-rust-binary-quirks",
      title: "Go & Rust Binary Characteristics",
      summary:
        "Navigate large statically linked Go/Rust binaries using pclntab, panic strings, and demangling.",
      minutes: 12,
      objectives: [
        "Understand why Go and Rust binaries are larger and statically bundle runtime/std",
        "Spot Go's .gopclntab metadata and Rust's mangled symbol patterns",
      ],
      sections: [
        {
          heading: "Don't Panic at 10,000 Functions",
          paragraphs: [
            "Go and Rust compile statically by default, bundling runtime schedulers, allocators, and formatting code. In Go, .gopclntab often preserves package/function names (main.checkKey) even when stripped; in Rust, look for main:: or panic/format strings.",
          ],
          code: `# Pivot on package/crate strings like "main.main" or panic file paths`,
        },
      ],
      lab: {
        title: "Locate Entry Points in Go/Rust",
        steps: [
          "Explain why Go strings are not null-terminated (stored as ptr + length).",
          "Identify how searching for 'main.' or crate names narrows down thousands of std functions.",
        ],
        expectedOutcome: "Effective triage strategy for Go/Rust targets.",
      },
      check: {
        question: "How does Go represent strings in memory compared to C?",
        options: [
          "Null-terminated ASCII only",
          "As a (pointer, length) pair rather than null-terminated C strings",
          "As UTF-16LE with 0xFFFF",
          "As linked lists",
        ],
        correctIndex: 1,
        explanation:
          "Go strings are two-word headers (data pointer + byte length), so adjacent strings in .rodata lack null bytes.",
      },
    },
    {
      slug: "entropy-and-packer-detection",
      title: "Shannon Entropy & Packer Detection",
      summary:
        "Use section entropy, tiny import tables, and section names to spot packed/encrypted binaries.",
      minutes: 14,
      objectives: [
        "Compute Shannon entropy (0.0 to 8.0 bits/byte) in Python",
        "Recognize entropy > 7.2 + minimal imports + odd section names (UPX0/UPX1) as packing clues",
      ],
      sections: [
        {
          heading: "Measuring Randomness",
          paragraphs: [
            "Normal compiled x86-64 code has Shannon entropy around 5.5–6.5 bits/byte. Compressed or encrypted payloads push entropy near 7.5–8.0. High entropy paired with very few imports (only VirtualAlloc/GetProcAddress) strongly indicates a packer.",
          ],
          code: `import math\nfrom collections import Counter\n\ndef entropy(data: bytes) -> float:\n    n = len(data)\n    return -sum((c / n) * math.log2(c / n) for c in Counter(data).values()) if n else 0.0`,
        },
      ],
      lab: {
        title: "Compare Entropy of Text vs. Random Bytes",
        steps: [
          "Compute entropy(b'A' * 1000), entropy(b'Cyber Nexus ' * 100), and entropy(os.urandom(1000)) in Python.",
          "Confirm random/compressed bytes score near ~7.8–8.0.",
        ],
        expectedOutcome: "Working Shannon entropy calculator.",
      },
      check: {
        question: "What Shannon entropy range (bits per byte) typically indicates compressed or encrypted data?",
        options: ["0.0–1.0", "2.0–3.5", "7.2–8.0", "10.0–12.0"],
        correctIndex: 2,
        explanation:
          "Byte entropy maxes out at 8.0; compressed/encrypted sections typically score above ~7.2.",
      },
    },
    {
      slug: "unpacking-upx-and-oep-concepts",
      title: "Packers, UPX & Original Entry Point (OEP)",
      summary:
        "Understand how packers decompress code in memory and jump to the Original Entry Point.",
      minutes: 13,
      objectives: [
        "Explain the packer stub lifecycle: decompress/decrypt -> resolve imports -> jump to OEP",
        "Unpack standard UPX binaries cleanly with upx -d (without executing untrusted samples)",
      ],
      sections: [
        {
          heading: "Inside a Packer Stub",
          paragraphs: [
            "A packer wraps the original executable inside compressed/encrypted sections and sets the entry point to a small unpacking stub. At runtime (or statically via upx -d for unmodified UPX), the stub restores the original sections and transfers control to the Original Entry Point (OEP).",
          ],
          code: `# Static unpack for standard UPX: upx -d packed_sample -o unpacked_sample`,
        },
      ],
      lab: {
        title: "Trace the Packer Lifecycle",
        steps: [
          "Diagram the 3 phases of a runtime packer stub (unpack -> fix IAT/imports -> tail-jump to OEP).",
          "Explain why static 'upx -d' is safer than running an unknown packed sample.",
        ],
        expectedOutcome: "Clear understanding of OEP and safe static unpacking.",
      },
      check: {
        question: "In unpacking terminology, what is the OEP?",
        options: [
          "Output Encryption Protocol",
          "Original Entry Point—the true start address of the unpacked program after the stub finishes",
          "Offset Error Pointer",
          "Object Export Table",
        ],
        correctIndex: 1,
        explanation:
          "OEP is the original program's entry point reached once the unpacking stub restores the code.",
      },
    },
    {
      slug: "custom-bytecode-vm-architecture",
      title: "Reversing Custom Bytecode Virtual Machines",
      summary:
        "Map a custom VM's fetch-decode-execute loop, opcode handlers, and virtual registers.",
      minutes: 15,
      objectives: [
        "Identify the VM dispatcher loop (while running: op = code[vip++])",
        "Build a Python disassembler for a custom bytecode table",
      ],
      sections: [
        {
          heading: "Write a Disassembler for the VM",
          paragraphs: [
            "VM-based challenges embed a custom bytecode array plus a small interpreter switch-loop in C. Rather than tracing thousands of interpreter iterations in GDB, reverse each opcode handler once (ADD, XOR, LOAD, CMP) and write a 30-line Python disassembler to print the VM program cleanly.",
          ],
          code: `OPCODES = {0x01: "PUSH", 0x02: "XOR", 0x03: "EQ", 0xFF: "HALT"}`,
        },
      ],
      lab: {
        title: "Write a Mini VM Disassembler",
        steps: [
          "Given bytecode b'\\x01\\x41\\x01\\x10\\x02\\xff', decode each opcode using OPCODES.",
          "Print human-readable lines like '0000: PUSH 0x41'.",
        ],
        expectedOutcome: "Clean Python disassembler for a toy bytecode VM.",
      },
      check: {
        question: "What is the most effective way to reverse a program protected by a custom bytecode VM?",
        options: [
          "Ignore the bytecode",
          "Reverse the VM dispatcher and opcode handlers once, then write a script to disassemble the bytecode",
          "Run strings only",
          "Rename main() to start()",
        ],
        correctIndex: 1,
        explanation:
          "Mapping each opcode handler and disassembling the bytecode turns an opaque interpreter loop into readable logic.",
      },
    },
    {
      slug: "other-reversing-targets-capstone",
      title: "Multi-Target Reversing Capstone",
      summary:
        "Triage an unknown binary by format, entropy, and runtime before choosing the right reversing strategy.",
      minutes: 16,
      objectives: [
        "Classify ELF, PE/.NET, .pyc, JAR, Wasm, and packed targets by magic/entropy",
        "Disassemble and solve a tiny custom VM validation program in Python",
      ],
      sections: [
        {
          heading: "Right Tool for the Right Target",
          paragraphs: [
            "A disciplined reverse engineer checks magic bytes and entropy first: .pyc -> dis; .jar -> javap; .wasm -> wasm2wat; high-entropy UPX -> upx -d; custom VM -> write a Python disassembler.",
          ],
          code: `# Triage table: magic bytes -> entropy -> runtime/ISA -> targeted disassembler`,
        },
      ],
      lab: {
        title: "Triage and Disassemble a Toy VM Check",
        steps: [
          "Write a 10-line Python function identifying magic headers (ELF, Wasm, ZIP/JAR, class).",
          "Disassemble a 6-instruction toy VM buffer and determine the expected input byte.",
        ],
        expectedOutcome: "Accurate format triage and solved toy VM.",
      },
      check: {
        question: "Which two checks quickly tell you what reversing workflow an unknown binary requires?",
        options: [
          "File modification date and filename",
          "Magic bytes/headers (ELF, PE, Wasm, JAR, .pyc) and section Shannon entropy",
          "Monitor brightness and OS theme",
          "TCP port number",
        ],
        correctIndex: 1,
        explanation:
          "Magic bytes identify the format/runtime, and entropy reveals packing or encryption.",
      },
    },
  ],
};
