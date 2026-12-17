import type { LearningModulePath } from "@/content/learning-modules/types";

export const nativeCodeBasics: LearningModulePath = {
  slug: "native-code-basics",
  title: "Native Code Basics",
  level: "beginner",
  category: "Reverse Engineering",
  summary:
    "Connect C programming, x86-64 instructions, stack behaviour, and debugger fundamentals.",
  description:
    "Reverse engineering starts by understanding how C source code compiles into machine instructions. This path bridges C types and pointers, ELF/PE binary sections, x86-64 registers and calling conventions, stack frames, and basic GDB/objdump inspection.",
  prerequisites: ["Linux System Basics"],
  outcomes: [
    "Explain how C variables, pointers, and structs map to memory",
    "Inspect ELF sections, symbols, and imports using file, readelf, strings, and objdump",
    "Read x86-64 registers, calling convention (System V ABI), and stack frames",
    "Step through compiled binaries in a debugger to inspect registers and memory",
  ],
  labSafety:
    "Compile and inspect all sample C programs locally in an isolated lab folder using gcc/clang and standard binutils.",
  modules: [
    {
      slug: "from-c-source-to-binary",
      title: "From C Source to Binary",
      description:
        "Understand compilation, linking, ELF sections, and symbol tables.",
      lessonSlugs: [
        "compiling-and-linking-c",
        "elf-headers-and-sections",
        "symbols-strings-and-stripping",
        "pointers-arrays-and-endianness",
      ],
    },
    {
      slug: "x86-64-registers-and-instructions",
      title: "x86-64 Registers & Core Instructions",
      description:
        "Read general-purpose registers, data movement, arithmetic, and flags.",
      lessonSlugs: [
        "x86-64-registers-and-widths",
        "mov-lea-and-addressing-modes",
        "arithmetic-bitwise-and-eflags",
        "cmp-test-and-conditional-jumps",
      ],
    },
    {
      slug: "stack-frames-and-calling-conventions",
      title: "Stack Frames & Calling Conventions",
      description:
        "Trace function prologues, arguments, return values, and local variables.",
      lessonSlugs: [
        "the-stack-push-pop-call-ret",
        "system-v-amd64-calling-convention",
        "function-prologue-and-local-vars",
        "recognizing-loops-and-switches",
      ],
    },
    {
      slug: "static-and-debugger-basics",
      title: "Disassembly & Debugger Basics",
      description:
        "Use objdump and GDB to inspect compiled programs dynamically.",
      lessonSlugs: [
        "reading-objdump-disassembly",
        "gdb-breakpoints-and-stepping",
        "inspecting-registers-and-memory-in-gdb",
        "native-code-basics-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "compiling-and-linking-c",
      title: "Preprocessing, Compiling, Assembling & Linking",
      summary:
        "Trace how C source becomes an executable ELF or Mach-O binary.",
      minutes: 12,
      objectives: [
        "Distinguish object files (.o) from linked executables",
        "Compare -O0 (unoptimized) vs. -O2 (optimized) disassembly output",
      ],
      sections: [
        {
          heading: "What Compilers Do",
          paragraphs: [
            "Compiling C runs preprocessing, compilation to assembly, assembly to an object file (.o), and linking against libraries (like libc). Unoptimized -O0 builds map closely to source lines, while -O2 inlines functions and folds constants.",
          ],
          code: `// Compile locally with debug info vs. stripped:\n// gcc -O0 -g sample.c -o sample_dbg`,
        },
      ],
      lab: {
        title: "Inspect Compiler Assembly Output",
        steps: [
          "Write a 5-line C function add(int a, int b) and compile with cc -S -O0 vs. cc -S -O2.",
          "Compare how -O2 eliminates stack-frame stores.",
        ],
        expectedOutcome: "Clear contrast between -O0 and -O2 assembly.",
      },
      check: {
        question: "Which GCC/Clang flag stops after generating human-readable assembly (.s)?",
        options: ["-c", "-S", "-o", "-g"],
        correctIndex: 1,
        explanation: "-S outputs assembly text; -c compiles to an object file (.o); -g adds debug symbols.",
      },
    },
    {
      slug: "elf-headers-and-sections",
      title: "ELF Headers, Sections & Segments",
      summary:
        "Locate code (.text), read-only strings (.rodata), and initialized data (.data) in ELF binaries.",
      minutes: 13,
      objectives: [
        "Identify .text, .rodata, .data, and .bss sections",
        "Distinguish static-analysis sections from runtime PT_LOAD segments",
      ],
      sections: [
        {
          heading: "Anatomy of a Linux Binary",
          paragraphs: [
            "ELF files start with magic bytes 7F 45 4C 46 ('\\x7fELF'). Executable code lives in .text (RX), string literals and constants in .rodata (R), globals in .data (RW), and zero-initialized globals in .bss.",
          ],
          code: `file /bin/ls\nreadelf -S /bin/ls 2>/dev/null | head -n 20 || true`,
        },
      ],
      lab: {
        title: "Inspect Sections of a Local Binary",
        steps: [
          "Run file on a local binary and confirm architecture and dynamic/static linking.",
          "Use readelf -S (or otool -l on macOS) to list .text and .rodata sections.",
        ],
        expectedOutcome: "Located code and read-only constant sections.",
      },
      check: {
        question: "In an ELF executable, which section normally holds string literals like \"Access Denied\"?",
        options: [".text", ".rodata", ".bss", ".plt"],
        correctIndex: 1,
        explanation:
          ".rodata stores read-only data such as string literals and constant tables.",
      },
    },
    {
      slug: "symbols-strings-and-stripping",
      title: "Symbols, Imports & Stripped Binaries",
      summary:
        "Understand what strip removes and why dynamic library imports (puts, strcmp) still remain.",
      minutes: 12,
      objectives: [
        "Inspect symbols with nm and strings with strings -n 6",
        "Explain why stripping removes internal function names but preserves dynamic imports",
      ],
      sections: [
        {
          heading: "Clues That Survive Stripping",
          paragraphs: [
            "Running strip deletes the local symbol table (.symtab), turning internal function names into raw addresses like sub_4011a0. However, dynamic imports (printf, malloc, strcmp) in .dynsym and string literals in .rodata remain visible.",
          ],
          code: `strings -n 6 /bin/ls | head -n 10`,
        },
      ],
      lab: {
        title: "Compare Stripped vs. Unstripped Symbols",
        steps: [
          "Compile a small C file, run nm on it, then copy and strip the copy.",
          "Run nm and nm -D on the stripped copy to see which symbols survive.",
        ],
        expectedOutcome: "Observed internal symbols removed while dynamic imports remain.",
      },
      check: {
        question: "Which symbols survive after running 'strip' on a dynamically linked ELF binary?",
        options: [
          "All local variable names",
          "Dynamic library imports/exports in .dynsym (e.g., printf, strcmp)",
          "C source-line numbers",
          "Inline comments",
        ],
        correctIndex: 1,
        explanation:
          "The dynamic linker needs .dynsym at runtime to resolve shared-library calls, so strip cannot remove it.",
      },
    },
    {
      slug: "pointers-arrays-and-endianness",
      title: "Pointers, Arrays & Little-Endian Memory",
      summary:
        "See how C pointers and multi-byte integers look inside raw memory dumps.",
      minutes: 13,
      objectives: [
        "Explain pointer dereferencing vs. address arithmetic",
        "Read 32-bit and 64-bit little-endian values in memory",
      ],
      sections: [
        {
          heading: "Memory Is Byte-Addressed",
          paragraphs: [
            "On x86-64, 0x12345678 stored at address 0x1000 appears in memory bytes as 78 56 34 12. C arrays decay to pointers to their first element, and pointer arithmetic scales by sizeof(*ptr).",
          ],
          code: `int x = 0x12345678;\n// Memory bytes at &x on x86-64: 78 56 34 12`,
        },
      ],
      lab: {
        title: "Verify Little-Endian Byte Layout",
        steps: [
          "Print the 4 bytes of integer 0x41424344 in Python using .to_bytes(4, 'little').",
          "Observe how 'DCBA' appears in raw memory order.",
        ],
        expectedOutcome: "Fluency reading little-endian values in hex dumps.",
      },
      check: {
        question: "In little-endian memory on x86-64, how is the 32-bit integer 0xDEADBEEF stored across 4 consecutive bytes?",
        options: ["DE AD BE EF", "EF BE AD DE", "ED DA EB FE", "BE EF DE AD"],
        correctIndex: 1,
        explanation:
          "Little-endian stores the least significant byte (EF) at the lowest memory address.",
      },
    },
    {
      slug: "x86-64-registers-and-widths",
      title: "x86-64 Registers & Sub-Register Widths",
      summary:
        "Map 64-bit RAX, 32-bit EAX, 16-bit AX, and 8-bit AL/AH—and note 32-bit zero-extension.",
      minutes: 13,
      objectives: [
        "List the 16 general-purpose x86-64 registers (RAX–R15) and RIP/RSP/RBP",
        "Remember that writing to a 32-bit register (e.g., mov eax, 1) zero-extends the upper 32 bits of RAX",
      ],
      sections: [
        {
          heading: "Register Naming & Zero-Extension",
          paragraphs: [
            "RAX is 64 bits, EAX is its low 32 bits, AX is low 16 bits, and AL is low 8 bits. Crucially on x86-64, writing a 32-bit register like xor eax, eax clears all 64 bits of RAX—a common compiler idiom for setting RAX = 0 in fewer instruction bytes.",
          ],
          code: `xor eax, eax    ; sets RAX = 0 (32-bit write zero-extends to 64 bits)`,
        },
      ],
      lab: {
        title: "Map Register Aliases",
        steps: [
          "Write down the 64/32/16/8-bit names for RAX, RBX, RCX, RDX, RDI, RSI.",
          "Explain why compilers emit 'xor eax, eax' instead of 'mov rax, 0'.",
        ],
        expectedOutcome: "Quick recognition of register widths in disassembly.",
      },
      check: {
        question: "What happens to the upper 32 bits of RAX when 'mov eax, 5' executes on x86-64?",
        options: [
          "They remain unchanged",
          "They are zeroed out automatically",
          "They are sign-extended",
          "A fault occurs",
        ],
        correctIndex: 1,
        explanation:
          "In 64-bit mode, 32-bit register writes always zero-extend into the full 64-bit register.",
      },
    },
    {
      slug: "mov-lea-and-addressing-modes",
      title: "mov vs. lea & Memory Addressing Modes",
      summary:
        "Distinguish loading a value from memory (mov) from computing an address (lea).",
      minutes: 14,
      objectives: [
        "Read [base + index*scale + disp] addressing syntax",
        "Explain why compilers use lea for fast arithmetic (e.g., lea eax, [rdi + rdi*2])",
      ],
      sections: [
        {
          heading: "Value vs. Address",
          paragraphs: [
            "mov rax, [rbp - 8] dereferences memory and loads the 8-byte value at rbp - 8. By contrast, lea rax, [rbp - 8] computes the address rbp - 8 without touching memory—like C's '&' operator—and compilers also abuse lea to compute x*3 or x*5 in one instruction.",
          ],
          code: `lea rax, [rdi + rdi*4]   ; computes RAX = RDI * 5 without memory access`,
        },
      ],
      lab: {
        title: "Trace mov vs. lea",
        steps: [
          "Given rdi = 10, evaluate lea rax, [rdi + rdi*2 + 4].",
          "Explain why no memory read occurs during lea.",
        ],
        expectedOutcome: "RAX = 34 computed purely as address arithmetic.",
      },
      check: {
        question: "What does 'lea rax, [rbp - 0x10]' do?",
        options: [
          "Reads 8 bytes from memory at rbp - 0x10",
          "Computes the address (rbp - 0x10) and stores that address in RAX without reading memory",
          "Subtracts RAX from RBP",
          "Pushes RAX onto the stack",
        ],
        correctIndex: 1,
        explanation:
          "LEA (Load Effective Address) calculates the bracketed expression without dereferencing memory.",
      },
    },
    {
      slug: "arithmetic-bitwise-and-eflags",
      title: "Arithmetic, Bitwise Ops & CPU Flags",
      summary:
        "Understand how add, sub, xor, shl, and shr update Zero (ZF), Sign (SF), and Carry (CF) flags.",
      minutes: 13,
      objectives: [
        "Read common Intel-syntax arithmetic and shift instructions",
        "Explain what ZF (Zero Flag) and SF (Sign Flag) indicate after an instruction",
      ],
      sections: [
        {
          heading: "Flags Drive Branching",
          paragraphs: [
            "Arithmetic and logic instructions update RFLAGS: ZF=1 when the result is zero, SF=1 when the result's MSB is 1 (negative in two's complement), CF=1 on unsigned carry/borrow, and OF=1 on signed overflow.",
          ],
          code: `sub eax, ebx   ; sets ZF=1 if eax == ebx`,
        },
      ],
      lab: {
        title: "Predict Flag States",
        steps: [
          "Determine ZF and SF after 'sub eax, eax' and after 'mov eax, 5; sub eax, 10'.",
          "Check why shifts (shl/shr) often replace multiplication/division by powers of 2.",
        ],
        expectedOutcome: "Clear understanding of RFLAGS updates.",
      },
      check: {
        question: "Which flag is set to 1 when an instruction's result is zero?",
        options: ["CF (Carry Flag)", "ZF (Zero Flag)", "DF (Direction Flag)", "IF (Interrupt Flag)"],
        correctIndex: 1,
        explanation: "ZF is set whenever the arithmetic/logical result equals zero.",
      },
    },
    {
      slug: "cmp-test-and-conditional-jumps",
      title: "cmp, test & Conditional Jumps",
      summary:
        "Recognize if/else branches and unsigned vs. signed comparisons in disassembly.",
      minutes: 14,
      objectives: [
        "Contrast cmp a, b (a - b) with test a, b (a & b)",
        "Distinguish signed jumps (jg/jl) from unsigned jumps (ja/jb)",
      ],
      sections: [
        {
          heading: "How Branches Are Encoded",
          paragraphs: [
            "cmp a, b computes a - b and discards the result, keeping only flags. test eax, eax computes eax & eax—the standard idiom to check whether eax == 0 (jz/je) or != 0 (jnz/jne). Unsigned comparisons use ja/jb (above/below), whereas signed comparisons use jg/jl (greater/less).",
          ],
          code: `test eax, eax\njz   invalid_input   ; jump if eax == 0`,
        },
      ],
      lab: {
        title: "Identify Signed vs. Unsigned Jumps",
        steps: [
          "Map je, jne, jg, jl, ja, jb to their C comparison equivalents.",
          "Explain why 'test rax, rax; jz ...' is used for NULL-pointer checks.",
        ],
        expectedOutcome: "Fluent reading of conditional branches.",
      },
      check: {
        question: "Which jump instruction follows 'cmp' for an UNSIGNED greater-than comparison?",
        options: ["jg", "ja", "jl", "js"],
        correctIndex: 1,
        explanation:
          "ja/jb (above/below) test unsigned values; jg/jl (greater/less) test signed values.",
      },
    },
    {
      slug: "the-stack-push-pop-call-ret",
      title: "The Stack: push, pop, call & ret",
      summary:
        "Trace how the stack grows downward toward lower addresses and how call/ret manage return addresses.",
      minutes: 13,
      objectives: [
        "Explain that RSP decreases on push/call and increases on pop/ret",
        "Trace what call and ret push and pop on the stack",
      ],
      sections: [
        {
          heading: "Downward-Growing LIFO Stack",
          paragraphs: [
            "On x86-64, the stack grows toward lower memory addresses. push rax decrements RSP by 8 and writes RAX at [RSP]. call target pushes the return address (next RIP) onto the stack and jumps to target; ret pops that address back into RIP.",
          ],
          code: `call helper   ; pushes return address, jumps to helper\nret           ; pops return address into RIP`,
        },
      ],
      lab: {
        title: "Trace RSP Through push/call/ret",
        steps: [
          "Start with RSP = 0x7fffffffe000 and trace its value after push rbp and call func.",
          "Verify ret restores RSP back to its pre-call value.",
        ],
        expectedOutcome: "Exact RSP tracking across calls.",
      },
      check: {
        question: "What does the x86-64 'call' instruction push onto the stack?",
        options: [
          "All 16 general-purpose registers",
          "The return address (address of the instruction immediately following call)",
          "Only RAX",
          "The heap pointer",
        ],
        correctIndex: 1,
        explanation:
          "call pushes the address of the next instruction so 'ret' can resume execution after the call.",
      },
    },
    {
      slug: "system-v-amd64-calling-convention",
      title: "System V AMD64 Calling Convention",
      summary:
        "Know which registers hold function arguments and return values on Linux/macOS x86-64.",
      minutes: 13,
      objectives: [
        "Recall the 6 integer argument registers: RDI, RSI, RDX, RCX, R8, R9",
        "Recognize RAX as the return value register and distinguish caller-saved vs. callee-saved registers",
      ],
      sections: [
        {
          heading: "Reading Function Calls at a Glance",
          paragraphs: [
            "Under the System V AMD64 ABI (Linux, macOS, BSD), the first six integer/pointer arguments arrive in RDI, RSI, RDX, RCX, R8, R9, and return values come back in RAX. (Windows x64 uses RCX, RDX, R8, R9 instead.)",
          ],
          code: `mov rdi, format_str   ; arg 1\nmov rsi, 42           ; arg 2\ncall printf           ; result in RAX`,
        },
      ],
      lab: {
        title: "Read Arguments Before a call",
        steps: [
          "Identify the 3 arguments passed to strncmp(buf, secret, 16) in System V x86-64.",
          "Contrast System V (RDI, RSI, RDX, RCX) with Windows x64 (RCX, RDX, R8, R9).",
        ],
        expectedOutcome: "Instant recognition of function arguments in disassembly.",
      },
      check: {
        question: "In the Linux/macOS System V x86-64 ABI, which registers hold the first three integer arguments?",
        options: [
          "RAX, RBX, RCX",
          "RDI, RSI, RDX",
          "RCX, RDX, R8",
          "RSP, RBP, RIP",
        ],
        correctIndex: 1,
        explanation:
          "System V AMD64 passes the first six arguments in RDI, RSI, RDX, RCX, R8, R9.",
      },
    },
    {
      slug: "function-prologue-and-local-vars",
      title: "Function Prologues & Local Stack Variables",
      summary:
        "Map [rbp - offset] stack slots back to local variables in C.",
      minutes: 13,
      objectives: [
        "Recognize push rbp; mov rbp, rsp; sub rsp, N prologues",
        "Map negative RBP offsets (e.g., [rbp - 4], [rbp - 0x20]) to local variables and buffers",
      ],
      sections: [
        {
          heading: "Frame Layout",
          paragraphs: [
            "A standard frame saves the caller's RBP, anchors RBP = RSP, and reserves space for locals with sub rsp, N. Local variables sit at negative offsets below RBP, while leave; ret tears the frame down.",
          ],
          code: `push rbp\nmov  rbp, rsp\nsub  rsp, 0x20\n; local buffer at [rbp - 0x20]`,
        },
      ],
      lab: {
        title: "Sketch a Stack Frame",
        steps: [
          "Draw the stack layout for a function with sub rsp, 0x20 holding an int at [rbp-4] and char[16] at [rbp-0x20].",
          "Mark where saved RBP and saved RIP sit.",
        ],
        expectedOutcome: "Clear spatial map of a local stack frame.",
      },
      check: {
        question: "Where do local variables sit relative to RBP in a classic frame-pointer function?",
        options: [
          "At positive offsets above RBP",
          "At negative offsets below RBP (e.g., [rbp - 0x10])",
          "Inside RIP",
          "In .rodata",
        ],
        correctIndex: 1,
        explanation:
          "Because the stack grows downward, local variables allocated after mov rbp, rsp sit at negative offsets from RBP.",
      },
    },
    {
      slug: "recognizing-loops-and-switches",
      title: "Recognizing Loops & Switch Tables",
      summary:
        "Spot for/while loops and compiler-generated jump tables in disassembly.",
      minutes: 13,
      objectives: [
        "Identify backward jumps as loop back-edges",
        "Recognize indirect jumps jmp [table + rax*8] as switch statements",
      ],
      sections: [
        {
          heading: "Control-Flow Shapes",
          paragraphs: [
            "A conditional or unconditional jump to an earlier address is the signature of a loop. Dense switch statements often compile to a bounds check (cmp eax, max_case; ja default) followed by an indexed jump table.",
          ],
          code: `loop_top:\n  ; body\n  add ecx, 1\n  cmp ecx, 10\n  jl  loop_top   ; backward jump = loop`,
        },
      ],
      lab: {
        title: "Spot Loop Bounds in Assembly",
        steps: [
          "Read the loop snippet above and determine how many iterations execute starting from ecx = 0.",
          "Explain how a bounds check protects a switch jump table.",
        ],
        expectedOutcome: "Quick pattern recognition for loops and switches.",
      },
      check: {
        question: "What usually indicates a loop in flat disassembly?",
        options: [
          "A call to printf",
          "A jump target pointing to an earlier instruction address (back-edge)",
          "A mov into RAX",
          "A nop instruction",
        ],
        correctIndex: 1,
        explanation:
          "A backward branch forms a cycle in the control-flow graph, representing a loop.",
      },
    },
    {
      slug: "reading-objdump-disassembly",
      title: "Disassembling Binaries with objdump",
      summary:
        "Dump Intel-syntax disassembly with objdump -d -M intel and locate main().",
      minutes: 13,
      objectives: [
        "Use objdump -d -M intel <binary> to read instructions in Intel syntax",
        "Cross-reference addresses in .text with string offsets in .rodata",
      ],
      sections: [
        {
          heading: "Intel Syntax for Readability",
          paragraphs: [
            "objdump defaults to AT&T syntax (dst second, %rax). Passing -M intel switches to Intel syntax (dst first, rax), matching most reverse-engineering tools and documentation.",
          ],
          code: `objdump -d -M intel ./sample_bin | grep -A 25 "<main>:"`,
        },
      ],
      lab: {
        title: "Disassemble a Local C Binary",
        steps: [
          "Compile a tiny C 'hello' program and run objdump -d -M intel (or otool -tvV on macOS).",
          "Locate main and identify the call to puts or printf.",
        ],
        expectedOutcome: "Readable disassembly of main() located.",
      },
      check: {
        question: "What does '-M intel' change in objdump output?",
        options: [
          "Decrypts the binary",
          "Formats assembly in Intel syntax (destination first, no %/$ prefixes) instead of AT&T syntax",
          "Strips symbols",
          "Runs the binary",
        ],
        correctIndex: 1,
        explanation:
          "Intel syntax places the destination operand first and omits % and $ prefixes.",
      },
    },
    {
      slug: "gdb-breakpoints-and-stepping",
      title: "Debugging Basics: Breakpoints & Stepping in GDB/LLDB",
      summary:
        "Set breakpoints at main or addresses, single-step instructions (si/ni), and continue.",
      minutes: 14,
      objectives: [
        "Distinguish stepi/si (into calls) from nexti/ni (over calls)",
        "Set breakpoints by symbol (b main) or address (b *0x401150)",
      ],
      sections: [
        {
          heading: "Controlling Execution",
          paragraphs: [
            "In GDB (or LLDB on macOS), b main breaks at main; si steps one machine instruction into function calls; ni steps over function calls without entering library internals; c resumes until the next breakpoint.",
          ],
          code: `# GDB: (gdb) b main | run | ni | si | c\n# LLDB: (lldb) b main | run | thread step-inst-over | thread step-inst`,
        },
      ],
      lab: {
        title: "Step Through a Local Binary",
        steps: [
          "Load your local compiled C binary in gdb or lldb, set a breakpoint at main, and run.",
          "Step 3 instructions with ni/step-inst-over and observe RIP/PC advance.",
        ],
        expectedOutcome: "Interactive debugger control over instruction stepping.",
      },
      check: {
        question: "In GDB, what is the difference between 'si' and 'ni'?",
        options: [
          "si skips breakpoints",
          "si steps INTO call instructions, whereas ni steps OVER call instructions",
          "ni exits GDB",
          "si only works on Python",
        ],
        correctIndex: 1,
        explanation:
          "stepi (si) enters the called function; nexti (ni) executes the call and stops at the next instruction in the caller.",
      },
    },
    {
      slug: "inspecting-registers-and-memory-in-gdb",
      title: "Inspecting Registers & Memory in a Debugger",
      summary:
        "Examine register values, stack contents, and strings at runtime.",
      minutes: 13,
      objectives: [
        "Print registers (info registers / register read) and memory (x/16gx $rsp, x/s $rdi)",
        "Inspect return values in RAX right after a function call",
      ],
      sections: [
        {
          heading: "Seeing Runtime State",
          paragraphs: [
            "Dynamic inspection resolves what static reading makes tedious: x/s $rdi prints the C string pointed to by arg 1, and x/8gx $rsp dumps 8 quadwords from the top of the stack.",
          ],
          code: `# GDB: info registers | x/s $rdi | x/8gx $rsp`,
        },
      ],
      lab: {
        title: "Inspect String Arguments at a Call",
        steps: [
          "Break right before puts/printf in your local test binary.",
          "Print the first argument register (RDI on Linux/macOS x86-64, X0 on Apple Silicon ARM64) as a string.",
        ],
        expectedOutcome: "Live string argument inspected in debugger.",
      },
      check: {
        question: "In GDB, what does 'x/s $rdi' display?",
        options: [
          "The size of RDI",
          "A null-terminated string starting at the memory address held in RDI",
          "The source code of main",
          "All stack frames",
        ],
        correctIndex: 1,
        explanation:
          "x/s examines memory at the given address formatted as a C string.",
      },
    },
    {
      slug: "native-code-basics-capstone",
      title: "Password-Check Binary Capstone",
      summary:
        "Analyze a locally compiled C password-check binary using strings, disassembly, and debugger inspection.",
      minutes: 16,
      objectives: [
        "Locate the comparison logic inside main() of a local C program",
        "Verify the expected input statically from disassembly and dynamically in a debugger",
      ],
      sections: [
        {
          heading: "Putting Static & Dynamic Basics Together",
          paragraphs: [
            "Compile a tiny local C program that checks a transformed input against constants. Practice finding main, identifying the comparison branch (cmp/test + je/jne), and confirming the expected input.",
          ],
          code: `// Local lab exercise: compile a tiny check(const char *s) program and reverse your own binary.`,
        },
      ],
      lab: {
        title: "Reverse Your Own Local Check Binary",
        steps: [
          "Compile a small C program that compares argv[1] against a short XORed constant array.",
          "Strip a copy of the binary, locate the check loop in disassembly, and recover the expected input.",
        ],
        expectedOutcome: "Expected input recovered from a stripped local binary.",
      },
      check: {
        question: "Why is combining static disassembly with dynamic debugging effective for beginners?",
        options: [
          "Disassembly shows overall control flow while the debugger reveals exact runtime register and memory values",
          "Debuggers automatically rewrite C source code",
          "Static tools cannot read ELF headers",
          "Dynamic tools require no CPU",
        ],
        correctIndex: 0,
        explanation:
          "Static analysis maps the structure; dynamic debugging confirms concrete runtime state.",
      },
    },
  ],
};
