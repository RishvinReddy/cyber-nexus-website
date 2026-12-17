import type { LearningModulePath } from "@/content/learning-modules/types";

export const readingTheDisassembly: LearningModulePath = {
  slug: "reading-the-disassembly",
  title: "Reading the Disassembly",
  level: "intermediate",
  category: "Malware Analysis",
  summary:
    "Interpret assembly instructions, examine executable internals, and understand relevant operating-system APIs.",
  description:
    "Basic triage tells you what a binary imports; reading disassembly tells you *when*, *why*, and *with what arguments* those APIs run. This path teaches PE/Windows disassembly patterns, calling conventions (cdecl, stdcall, x64), control-flow graphs, structs, and key Win32/POSIX APIs.",
  prerequisites: ["Basic Malware Analysis", "Native Code Basics"],
  outcomes: [
    "Read x86 (32-bit) and x86-64 Windows calling conventions in disassembly",
    "Interpret PE internals (IAT, EAT, resources, TLS callbacks) statically",
    "Recognize control-flow graphs, loops, bitmasks, and C++ / Win32 patterns",
    "Trace Win32 File, Registry, Process, and HTTP/Socket API calls with exact arguments",
  ],
  labSafety:
    "Perform all static disassembly and PE-inspection exercises on local synthetic samples in an isolated lab environment.",
  modules: [
    {
      slug: "calling-conventions-and-pe-internals",
      title: "Calling Conventions & PE Internals",
      description:
        "Bridge 32-bit x86 (cdecl/stdcall) and 64-bit Windows disassembly and PE structures.",
      lessonSlugs: [
        "x86-cdecl-stdcall-and-win64",
        "rva-va-and-file-offsets",
        "pe-resources-and-version-info",
        "tls-callbacks-before-main",
      ],
    },
    {
      slug: "control-flow-and-data-structures",
      title: "Control Flow & Data Structures in Disassembly",
      description:
        "Read basic blocks, loops, arrays, and Windows-style structs.",
      lessonSlugs: [
        "basic-blocks-and-cfg-reading",
        "recognizing-strlen-memcpy-inlined",
        "windows-handles-and-error-codes",
        "wide-strings-and-unicode-struct",
      ],
    },
    {
      slug: "core-win32-apis-in-disassembly",
      title: "Core Win32 APIs in Disassembly",
      description:
        "Trace File, Registry, Process, and Network API calls and their flags.",
      lessonSlugs: [
        "file-apis-createfile-writefile",
        "registry-apis-regopen-regset",
        "process-apis-createprocess-shellexecute",
        "memory-apis-virtualalloc-protect",
        "network-apis-wininet-winhttp-ws2",
      ],
    },
    {
      slug: "disassembly-synthesis-capstone",
      title: "Static Disassembly Synthesis",
      description:
        "Annotate multi-function call graphs and extract behavior without running the binary.",
      lessonSlugs: [
        "dynamic-api-resolution-getprocaddress",
        "annotating-functions-and-bookmarks",
        "reading-disassembly-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "x86-cdecl-stdcall-and-win64",
      title: "Windows Calling Conventions: cdecl, stdcall & Win64",
      summary:
        "Distinguish 32-bit stack-passed arguments from 64-bit RCX, RDX, R8, R9 register arguments.",
      minutes: 13,
      objectives: [
        "Read 32-bit cdecl/stdcall push-right-to-left arguments (and who cleans the stack)",
        "Read Windows x64 register arguments: RCX, RDX, R8, R9 + shadow space",
      ],
      sections: [
        {
          heading: "Know Your ABI Before Reading Calls",
          paragraphs: [
            "32-bit Windows Win32 APIs use stdcall: arguments are pushed right-to-left onto the stack and the callee cleans the stack via 'ret N'. Windows x64 passes the first 4 arguments in RCX, RDX, R8, R9 (with 32 bytes of caller-allocated shadow space on the stack).",
          ],
          code: `; Win64 call:\nmov rcx, hKey\nmov rdx, subKey\ncall RegOpenKeyExW`,
        },
      ],
      lab: {
        title: "Map Arguments in Win32 vs. Win64",
        steps: [
          "Write down the argument order for MessageBoxW(NULL, text, title, 0) in 32-bit stdcall vs. Win64.",
          "Note why System V Linux uses RDI/RSI/RDX/RCX while Win64 uses RCX/RDX/R8/R9.",
        ],
        expectedOutcome: "Fluent argument tracking across 32-bit and 64-bit Windows disassembly.",
      },
      check: {
        question: "Which registers hold the first four integer/pointer arguments in the Windows x64 calling convention?",
        options: [
          "RDI, RSI, RDX, RCX",
          "RCX, RDX, R8, R9",
          "RAX, RBX, RCX, RDX",
          "X0, X1, X2, X3",
        ],
        correctIndex: 1,
        explanation:
          "Win64 uses RCX, RDX, R8, R9 (unlike System V AMD64's RDI, RSI, RDX, RCX).",
      },
    },
    {
      slug: "rva-va-and-file-offsets",
      title: "File Offsets, RVAs & Virtual Addresses",
      summary:
        "Convert between on-disk file offsets and in-memory Virtual Addresses (VA = ImageBase + RVA).",
      minutes: 13,
      objectives: [
        "Define ImageBase, RVA (Relative Virtual Address), and VA",
        "Map an RVA back to a disk file offset using section VirtualAddress and PointerToRawData",
      ],
      sections: [
        {
          heading: "Why Disk Offsets Differ From Memory Addresses",
          paragraphs: [
            "On disk, PE sections are aligned to FileAlignment (often 0x200). In memory, they map at SectionAlignment (0x1000). Therefore, FileOffset = Section.PointerToRawData + (RVA - Section.VirtualAddress).",
          ],
          code: `image_base = 0x140000000\nrva = 0x1200\nva = image_base + rva`,
        },
      ],
      lab: {
        title: "Convert RVA to File Offset",
        steps: [
          "Given .text VirtualAddress=0x1000, PointerToRawData=0x400, compute the file offset for RVA 0x1250.",
          "Verify the result is 0x650.",
        ],
        expectedOutcome: "Accurate RVA-to-file-offset conversion.",
      },
      check: {
        question: "What is an RVA (Relative Virtual Address) in a PE file?",
        options: [
          "An absolute physical RAM address",
          "An offset relative to the PE ImageBase once loaded into memory",
          "A raw disk sector number",
          "A checksum",
        ],
        correctIndex: 1,
        explanation:
          "VA = ImageBase + RVA; RVAs make PE structures relocatable when ASLR shifts ImageBase.",
      },
    },
    {
      slug: "pe-resources-and-version-info",
      title: "PE Resources (.rsrc) & Embedded Payloads",
      summary:
        "Inspect icons, manifests, and embedded binary blobs stored in the .rsrc section.",
      minutes: 12,
      objectives: [
        "Understand the .rsrc tree (Type -> Name/ID -> Language)",
        "Recognize FindResource / LoadResource / LockResource API sequences",
      ],
      sections: [
        {
          heading: "More Than Icons and Dialogs",
          paragraphs: [
            "Executables legitimately store icons, strings, and manifests in .rsrc, yet binaries can also embed configuration blobs or secondary payloads under custom RCDATA resource IDs, accessed via FindResource -> LoadResource -> LockResource.",
          ],
          code: `// Pattern: FindResourceW -> SizeofResource -> LoadResource -> LockResource`,
        },
      ],
      lab: {
        title: "Identify Resource Extraction APIs",
        steps: [
          "List the 4-call Win32 resource-loading sequence in order.",
          "Explain why checking .rsrc entropy helps spot embedded compressed payloads.",
        ],
        expectedOutcome: "Clear recognition of PE resource-loading patterns.",
      },
      check: {
        question: "Which Win32 API sequence loads an embedded RCDATA blob from a binary's .rsrc section?",
        options: [
          "RegOpenKey -> RegSetValue",
          "FindResource -> LoadResource -> LockResource",
          "socket -> connect -> send",
          "malloc -> strcpy -> free",
        ],
        correctIndex: 1,
        explanation:
          "FindResource locates the entry, LoadResource loads it, and LockResource returns a memory pointer.",
      },
    },
    {
      slug: "tls-callbacks-before-main",
      title: "TLS Callbacks: Code Running Before Entry Point",
      summary:
        "Check the PE TLS Directory so initialization or anti-debug code running before main() never surprises you.",
      minutes: 13,
      objectives: [
        "Explain what Thread Local Storage (TLS) callbacks are in PE headers",
        "Check the TLS Directory in static tools before assuming execution starts at AddressOfEntryPoint",
      ],
      sections: [
        {
          heading: "Before main() Even Starts",
          paragraphs: [
            "The Windows loader executes functions listed in the PE's TLS (Thread Local Storage) callback array *before* jumping to AddressOfEntryPoint. Always check for a non-empty TLS Directory during static analysis.",
          ],
          code: `// Loader runs TLS callbacks (DLL_PROCESS_ATTACH) -> then AddressOfEntryPoint`,
        },
      ],
      lab: {
        title: "Check for TLS Callbacks in Triage",
        steps: [
          "Add 'Inspect PE TLS Directory' to your static checklist.",
          "Explain why setting a debugger breakpoint only at main() can miss TLS callback checks.",
        ],
        expectedOutcome: "Awareness of pre-entrypoint TLS callback execution.",
      },
      check: {
        question: "When does a PE Thread Local Storage (TLS) callback execute?",
        options: [
          "Only after main() returns",
          "Before the main AddressOfEntryPoint runs",
          "Only when a file is deleted",
          "Only in Python scripts",
        ],
        correctIndex: 1,
        explanation:
          "The Windows OS loader invokes TLS callbacks during process initialization prior to the main entry point.",
      },
    },
    {
      slug: "basic-blocks-and-cfg-reading",
      title: "Basic Blocks & Control-Flow Graphs (CFGs)",
      summary:
        "Break large functions into single-entry, single-exit basic blocks to read logic quickly.",
      minutes: 12,
      objectives: [
        "Define a basic block (linear instructions ending at a branch/ret)",
        "Trace true/false edges in a disassembler's CFG view",
      ],
      sections: [
        {
          heading: "Read Blocks, Not One Line at a Time",
          paragraphs: [
            "A basic block has one entry point and one exit branch. Reading the CFG (green = taken, red = fall-through) lets you skip error-handling blocks and follow the main success path.",
          ],
          code: `; Basic block ends at: jz/jnz/jmp/ret`,
        },
      ],
      lab: {
        title: "Sketch a 4-Block CFG",
        steps: [
          "Draw basic blocks for: if (check()) { work(); } else { err(); }.",
          "Label conditional edges and merge block.",
        ],
        expectedOutcome: "Clear mental model of CFG block structure.",
      },
      check: {
        question: "What defines a 'basic block' in a Control-Flow Graph?",
        options: [
          "A 16-byte AES block",
          "A straight-line sequence of instructions with one entry at the top and one branch/return at the end",
          "Every 100 instructions",
          "A DLL export",
        ],
        correctIndex: 1,
        explanation:
          "Control enters a basic block only at its first instruction and leaves only at its last.",
      },
    },
    {
      slug: "recognizing-strlen-memcpy-inlined",
      title: "Recognizing Inlined String & Memory Loops",
      summary:
        "Spot rep movsb, rep stosb, and inline byte-scanning loops instead of mistaking them for custom crypto.",
      minutes: 12,
      objectives: [
        "Recognize rep movsb (memcpy) and rep stosb (memset) instructions",
        "Recognize inline strlen loops scanning for 0x00",
      ],
      sections: [
        {
          heading: "Don't Over-Analyze Compiler Boilerplate",
          paragraphs: [
            "Compilers frequently inline small memset, memcpy, and strlen calls into tight rep stosb/movsb or byte-scan loops. Recognizing them lets you label the block 'zero_buffer' and move on.",
          ],
          code: `xor eax, eax\nmov ecx, 0x20\nrep stosb       ; zeroes 32 bytes at [RDI]`,
        },
      ],
      lab: {
        title: "Identify an Inlined memset",
        steps: [
          "Read the 3-line rep stosb snippet above and state what RDI, AL, and RCX represent.",
          "Explain how repnz scasb implements inline strlen.",
        ],
        expectedOutcome: "Quick recognition of inlined memory/string primitives.",
      },
      check: {
        question: "What does 'xor eax, eax; mov ecx, 16; rep stosb' accomplish?",
        options: [
          "Copies 16 bytes from RSI to RDI",
          "Zeroes 16 bytes starting at RDI",
          "Compares two strings",
          "Opens a file",
        ],
        correctIndex: 1,
        explanation:
          "rep stosb writes AL (0) into [RDI] RCX times, acting as memset(rdi, 0, 16).",
      },
    },
    {
      slug: "windows-handles-and-error-codes",
      title: "Windows HANDLEs, INVALID_HANDLE_VALUE & GetLastError",
      summary:
        "Recognize Win32 error-checking patterns (cmp rax, -1 / test rax, rax) in disassembly.",
      minutes: 12,
      objectives: [
        "Distinguish APIs returning NULL on failure from CreateFile returning INVALID_HANDLE_VALUE (-1)",
        "Recognize GetLastError() error-handling branches",
      ],
      sections: [
        {
          heading: "Spotting Success vs. Failure Paths",
          paragraphs: [
            "Most Win32 allocation/open APIs return 0 (NULL) on failure, checked with 'test rax, rax; jz fail'. CreateFileW is famous for returning INVALID_HANDLE_VALUE (-1), checked with 'cmp rax, -1; jz fail'.",
          ],
          code: `call CreateFileW\ncmp  rax, -1\njz   open_failed`,
        },
      ],
      lab: {
        title: "Spot Success Branches in Win32 Calls",
        steps: [
          "Identify which branch is the success path after 'cmp rax, -1; je error_handler'.",
          "Note that Registry APIs (RegOpenKeyEx) return 0 (ERROR_SUCCESS) on success instead of a handle.",
        ],
        expectedOutcome: "Accurate branch-direction reading on Win32 calls.",
      },
      check: {
        question: "What value does CreateFileW return on failure?",
        options: ["0 (NULL)", "-1 (INVALID_HANDLE_VALUE)", "1", "0x5A4D"],
        correctIndex: 1,
        explanation:
          "CreateFile returns INVALID_HANDLE_VALUE (-1), whereas many other Win32 APIs return NULL or 0.",
      },
    },
    {
      slug: "wide-strings-and-unicode-struct",
      title: "Wide Strings & UNICODE_STRING Structures",
      summary:
        "Read UTF-16LE literals and Windows UNICODE_STRING { Length, MaximumLength, Buffer } structs.",
      minutes: 12,
      objectives: [
        "Recognize W-suffix Win32 APIs expecting UTF-16LE wchar_t* pointers",
        "Read UNICODE_STRING fields (Length in bytes, not characters)",
      ],
      sections: [
        {
          heading: "Bytes vs. Characters",
          paragraphs: [
            "Windows native/kernel structs use UNICODE_STRING, storing Length (2 bytes), MaximumLength (2 bytes), padding, and Buffer pointer. Notice Length is in *bytes* (2 * character count).",
          ],
          code: `// UNICODE_STRING: USHORT Length (bytes); USHORT MaximumLength; PWSTR Buffer;`,
        },
      ],
      lab: {
        title: "Calculate UNICODE_STRING.Length",
        steps: [
          "Compute Length in bytes for L\"cmd.exe\" (7 UTF-16LE code units).",
          "Confirm Length = 14 bytes.",
        ],
        expectedOutcome: "Accurate interpretation of UNICODE_STRING lengths.",
      },
      check: {
        question: "In a Windows UNICODE_STRING structure, what unit is the 'Length' field measured in?",
        options: ["Characters", "Bytes (excluding optional NUL)", "Bits", "Pages"],
        correctIndex: 1,
        explanation:
          "Length is measured in bytes (so 7 UTF-16LE characters = 14 bytes).",
      },
    },
    {
      slug: "file-apis-createfile-writefile",
      title: "Tracing File APIs (CreateFile, ReadFile, WriteFile)",
      summary:
        "Read desired-access flags (GENERIC_READ/WRITE) and creation dispositions in disassembly.",
      minutes: 13,
      objectives: [
        "Interpret dwDesiredAccess (0x80000000 GENERIC_READ, 0x40000000 GENERIC_WRITE)",
        "Distinguish reading an existing file from dropping/overwriting a new file",
      ],
      sections: [
        {
          heading: "Flags Reveal Intent",
          paragraphs: [
            "Seeing CreateFileW alone could mean reading config or dropping a file. Checking dwDesiredAccess (0x40000000 = GENERIC_WRITE) and dwCreationDisposition (2 = CREATE_ALWAYS) tells you immediately whether the code is writing a new file.",
          ],
          code: `// GENERIC_READ = 0x80000000 | GENERIC_WRITE = 0x40000000 | CREATE_ALWAYS = 2`,
        },
      ],
      lab: {
        title: "Decode CreateFileW Constants",
        steps: [
          "Look at arguments dwDesiredAccess=0x40000000 and dwCreationDisposition=2.",
          "Determine whether the call reads an existing file or creates/overwrites one.",
        ],
        expectedOutcome: "Instant recognition of file read vs. file drop in assembly.",
      },
      check: {
        question: "What does dwDesiredAccess = 0x40000000 signify in a CreateFileW call?",
        options: ["GENERIC_READ", "GENERIC_WRITE", "DELETE_ON_CLOSE", "FILE_SHARE_READ"],
        correctIndex: 1,
        explanation:
          "0x40000000 is GENERIC_WRITE (0x80000000 is GENERIC_READ).",
      },
    },
    {
      slug: "registry-apis-regopen-regset",
      title: "Tracing Registry APIs (RegOpenKeyEx, RegSetValueEx)",
      summary:
        "Decode root hive constants (HKCU 0x80000001, HKLM 0x80000002) in Registry calls.",
      minutes: 13,
      objectives: [
        "Recognize HKEY_CURRENT_USER (0x80000001) and HKEY_LOCAL_MACHINE (0x80000002)",
        "Distinguish RegQueryValueEx (reading) from RegSetValueEx (writing/persisting)",
      ],
      sections: [
        {
          heading: "Root Hive Constants",
          paragraphs: [
            "In disassembly, Registry root keys appear as hex constants: 0x80000001 is HKCU and 0x80000002 is HKLM. Pairing that with the subkey string (like Software\\Microsoft\\Windows\\CurrentVersion\\Run) shows exact persistence targets.",
          ],
          code: `// 0x80000001 = HKEY_CURRENT_USER | 0x80000002 = HKEY_LOCAL_MACHINE`,
        },
      ],
      lab: {
        title: "Decode a RegOpenKeyExW Call",
        steps: [
          "Given RCX = 0x80000001 and RDX -> L'Software\\\\...\\\\Run', identify the full Registry path.",
          "Contrast RegQueryValueExW vs. RegSetValueExW.",
        ],
        expectedOutcome: "Accurate Registry path reconstruction from assembly.",
      },
      check: {
        question: "Which Windows Registry root hive corresponds to constant 0x80000002?",
        options: ["HKEY_CLASSES_ROOT", "HKEY_CURRENT_USER", "HKEY_LOCAL_MACHINE", "HKEY_USERS"],
        correctIndex: 2,
        explanation:
          "0x80000001 is HKCU and 0x80000002 is HKLM.",
      },
    },
    {
      slug: "process-apis-createprocess-shellexecute",
      title: "Process Launch APIs (CreateProcess, ShellExecute)",
      summary:
        "Inspect command lines, hidden-window flags (CREATE_NO_WINDOW), and suspended launches.",
      minutes: 13,
      objectives: [
        "Spot command-line arguments passed to CreateProcessW / ShellExecuteW",
        "Recognize CREATE_SUSPENDED (0x4) and CREATE_NO_WINDOW (0x08000000)",
      ],
      sections: [
        {
          heading: "Flags Explain How Children Spawn",
          paragraphs: [
            "CreateProcessW takes lpApplicationName, lpCommandLine, and dwCreationFlags. Flag 0x08000000 hides console windows, while 0x4 (CREATE_SUSPENDED) pauses the child's main thread before execution.",
          ],
          code: `// CREATE_SUSPENDED = 0x4 | CREATE_NO_WINDOW = 0x08000000`,
        },
      ],
      lab: {
        title: "Interpret CreateProcess Flags",
        steps: [
          "Decode dwCreationFlags = 0x08000004 (bitmask of 0x08000000 | 0x4).",
          "Explain what both flags together accomplish.",
        ],
        expectedOutcome: "Accurate bitmask decoding on process creation.",
      },
      check: {
        question: "What does dwCreationFlags = 0x4 (CREATE_SUSPENDED) do in CreateProcessW?",
        options: [
          "Deletes the executable after exit",
          "Creates the child process with its primary thread suspended before running user code",
          "Runs as SYSTEM automatically",
          "Hides network traffic",
        ],
        correctIndex: 1,
        explanation:
          "CREATE_SUSPENDED pauses the new process's primary thread until ResumeThread is called.",
      },
    },
    {
      slug: "memory-apis-virtualalloc-protect",
      title: "Memory APIs (VirtualAlloc, VirtualProtect, HeapAlloc)",
      summary:
        "Spot dynamic executable allocations (PAGE_EXECUTE_READWRITE = 0x40) in disassembly.",
      minutes: 13,
      objectives: [
        "Recognize VirtualAlloc / VirtualProtect protection constants (0x04 RW, 0x20 RX, 0x40 RWX)",
        "Identify when a binary allocates RW memory, writes decoded bytes, and flips to RX/RWX",
      ],
      sections: [
        {
          heading: "Memory Permissions in Hex",
          paragraphs: [
            "Watching VirtualAlloc(..., 0x3000, 0x40) — MEM_COMMIT|MEM_RESERVE with PAGE_EXECUTE_READWRITE — or VirtualProtect changing a buffer to 0x20 (PAGE_EXECUTE_READ) points straight to dynamically unpacked or decoded code.",
          ],
          code: `// 0x04 = PAGE_READWRITE | 0x20 = PAGE_EXECUTE_READ | 0x40 = PAGE_EXECUTE_READWRITE`,
        },
      ],
      lab: {
        title: "Decode Memory Protection Constants",
        steps: [
          "Map 0x04, 0x20, and 0x40 to their PAGE_* names.",
          "Explain why allocating RW (0x04) then calling VirtualProtect(RX 0x20) is cleaner W^X than RWX.",
        ],
        expectedOutcome: "Instant recognition of VirtualAlloc/VirtualProtect flags.",
      },
      check: {
        question: "Which Windows memory-protection constant equals 0x40?",
        options: ["PAGE_READONLY", "PAGE_READWRITE", "PAGE_EXECUTE_READ", "PAGE_EXECUTE_READWRITE"],
        correctIndex: 3,
        explanation: "0x40 is PAGE_EXECUTE_READWRITE (RWX).",
      },
    },
    {
      slug: "network-apis-wininet-winhttp-ws2",
      title: "Network APIs (WinINet, WinHTTP & Winsock)",
      summary:
        "Trace socket setup, HTTP sessions, headers, and data transfers statically.",
      minutes: 13,
      objectives: [
        "Trace WinINet flow: InternetOpen -> InternetConnect -> HttpOpenRequest -> HttpSendRequest",
        "Trace Winsock flow: WSAStartup -> socket -> connect -> send/recv",
      ],
      sections: [
        {
          heading: "Follow the Network Call Chain",
          paragraphs: [
            "WinINet and WinHTTP handle HTTP/HTTPS high-level requests (including User-Agent, host, port, and URI path arguments), while ws2_32.dll (WSAStartup, socket, connect, send, recv) handles raw TCP/UDP sockets.",
          ],
          code: `// WinINet: InternetOpenW -> InternetConnectW -> HttpOpenRequestW -> HttpSendRequestW`,
        },
      ],
      lab: {
        title: "Trace Arguments to InternetConnectW",
        steps: [
          "Inspect the parameter list of InternetConnectW (host, port, service type).",
          "Note how htons(port) converts port numbers to big-endian in Winsock sockaddr_in.",
        ],
        expectedOutcome: "Clean extraction of host/port/URI from network APIs.",
      },
      check: {
        question: "Which DLL provides low-level BSD-style socket APIs (socket, connect, send, recv) on Windows?",
        options: ["kernel32.dll", "advapi32.dll", "ws2_32.dll", "user32.dll"],
        correctIndex: 2,
        explanation: "ws2_32.dll implements Windows Sockets 2 (Winsock).",
      },
    },
    {
      slug: "dynamic-api-resolution-getprocaddress",
      title: "Dynamic API Resolution (LoadLibrary & GetProcAddress)",
      summary:
        "Trace how binaries resolve hidden APIs at runtime to keep the static IAT minimal.",
      minutes: 13,
      objectives: [
        "Track LoadLibraryA/W -> GetProcAddress(hMod, 'ApiName') -> store function pointer -> call [var]",
        "Rename resolved function pointer variables in your disassembler",
      ],
      sections: [
        {
          heading: "Resolving Imports on Demand",
          paragraphs: [
            "When a binary calls LoadLibraryA(\"wininet.dll\") and GetProcAddress(hMod, \"InternetOpenA\") and stores the result in global pointer g_InternetOpen, renaming that global variable restores full readability at every indirect 'call [g_InternetOpen]' site.",
          ],
          code: `// Resolve once -> store in global -> call [g_ResolvedApi]`,
        },
      ],
      lab: {
        title: "Track Indirect Call Targets",
        steps: [
          "Trace a 3-line LoadLibrary + GetProcAddress + indirect call pattern.",
          "Show how renaming the destination global pointer cleans up all downstream call sites.",
        ],
        expectedOutcome: "Clean handling of dynamic API resolution in disassembly.",
      },
      check: {
        question: "What does GetProcAddress(hModule, \"VirtualAlloc\") return?",
        options: [
          "A file handle",
          "The runtime memory address of VirtualAlloc inside kernel32.dll",
          "A Registry key",
          "A SHA-256 hash",
        ],
        correctIndex: 1,
        explanation:
          "GetProcAddress looks up an exported function's address from a loaded DLL.",
      },
    },
    {
      slug: "annotating-functions-and-bookmarks",
      title: "Bottom-Up vs. Top-Down Disassembly Annotation",
      summary:
        "Combine WinMain/entry top-down reading with leaf-function bottom-up naming.",
      minutes: 12,
      objectives: [
        "Label small leaf helpers (xor_decode, log_error) bottom-up",
        "Trace high-level execution flow top-down from entry point",
      ],
      sections: [
        {
          heading: "Two Complementary Directions",
          paragraphs: [
            "Top-down reading from main() shows high-level phases (init -> decode config -> network). Bottom-up reading names small utility helpers first so main() becomes easy to skim.",
          ],
          code: `# Top-down: entry -> phases | Bottom-up: leaf helpers -> rename -> bubble up`,
        },
      ],
      lab: {
        title: "Plan an Annotation Pass",
        steps: [
          "Pick 3 small leaf functions in a local compiled binary and name them bottom-up.",
          "Verify how naming them clarifies main() immediately.",
        ],
        expectedOutcome: "Structured disassembly annotation workflow.",
      },
      check: {
        question: "What is 'bottom-up' disassembly analysis?",
        options: [
          "Reading from the last byte of .data backwards",
          "Understanding and naming small leaf utility functions first, then working up to callers",
          "Ignoring all API calls",
          "Running the binary without a VM",
        ],
        correctIndex: 1,
        explanation:
          "Naming leaf helpers clarifies every higher-level function that calls them.",
      },
    },
    {
      slug: "reading-disassembly-capstone",
      title: "Static Disassembly Report Capstone",
      summary:
        "Reconstruct a sample binary's config-decode, persistence, and network phases purely from disassembly.",
      minutes: 16,
      objectives: [
        "Identify calling convention, API arguments, and constant flags in a multi-function sample",
        "Document expected runtime behavior accurately before dynamic verification",
      ],
      sections: [
        {
          heading: "Static Prediction -> Dynamic Confirmation",
          paragraphs: [
            "A strong analyst predicts behavior statically from disassembly (decoded config path, Registry Run key, HTTP endpoint), then confirms those exact hypotheses in a sandboxed debugger.",
          ],
          code: `# Static summary: Entry -> Decode Strings -> RegSetValueW (HKCU) -> InternetOpenW`,
        },
      ],
      lab: {
        title: "Synthesize a 3-Phase Static Summary",
        steps: [
          "Trace a sample 3-function call graph (decode -> RegSetValueExW -> InternetConnectW) in Win64 assembly.",
          "Write a concise summary of its arguments and likely behavior.",
        ],
        expectedOutcome: "Accurate static behavior prediction ready for debugger verification.",
      },
      check: {
        question: "Why document static predictions from disassembly before launching a debugger?",
        options: [
          "Debuggers cannot set breakpoints",
          "Static predictions tell you exactly where to set breakpoints and what runtime values to verify",
          "Disassembly deletes strings",
          "To avoid using snapshots",
        ],
        correctIndex: 1,
        explanation:
          "Static analysis identifies key functions and branches so dynamic debugging stays focused and efficient.",
      },
    },
  ],
};
