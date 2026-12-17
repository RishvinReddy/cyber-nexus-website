import type { LearningModulePath } from "@/content/learning-modules/types";

export const specialTargets: LearningModulePath = {
  slug: "special-targets",
  title: "Special Targets",
  level: "advanced",
  category: "Malware Analysis",
  summary:
    "Examine advanced targets involving shellcode, C++ object structures, and 64-bit executable behaviour.",
  description:
    "Beyond standard C executables, analysts encounter position-independent shellcode, object-oriented C++ binaries with virtual method tables (vtables), and 64-bit Windows/Linux quirks such as WoW64, exception tables (.pdata), and COM objects.",
  prerequisites: ["Reading the Disassembly", "Anti-Reverse-Engineering"],
  outcomes: [
    "Analyze position-independent shellcode (call/pop, RIP-relative addressing, PEB resolution)",
    "Reconstruct C++ classes, constructors, inheritance, and vtables in disassembly",
    "Understand 64-bit PE .pdata exception unwinding and WoW64 32-to-64 transitions",
    "Recognize COM (Component Object Model) vtable calls in Windows binaries",
  ],
  labSafety:
    "Analyze all shellcode, C++ vtable, and 64-bit binary samples statically or in isolated lab VMs.",
  modules: [
    {
      slug: "position-independent-shellcode",
      title: "Position-Independent Shellcode Analysis",
      description:
        "Understand how raw blobs execute without a loader, IAT, or fixed addresses.",
      lessonSlugs: [
        "what-makes-shellcode-pic",
        "rip-relative-and-call-pop-data",
        "shellcode-peb-walk-and-emulation",
      ],
    },
    {
      slug: "cpp-objects-and-vtables",
      title: "C++ Objects, Constructors & Vtables",
      description:
        "Reconstruct C++ classes, this pointers, and virtual dispatch tables.",
      lessonSlugs: [
        "thiscall-and-this-pointer-tracking",
        "virtual-method-tables-vtables",
        "inheritance-and-rtti-metadata",
        "com-objects-and-cocreateinstance",
      ],
    },
    {
      slug: "x64-internals-and-capstone",
      title: "64-Bit Internals & Special Targets Capstone",
      description:
        "Use .pdata unwind tables, understand WoW64 transitions, and synthesize findings.",
      lessonSlugs: [
        "x64-pdata-and-exception-tables",
        "wow64-and-heavens-gate-concepts",
        "special-targets-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "what-makes-shellcode-pic",
      title: "Position-Independent Code (PIC) Fundamentals",
      summary:
        "Understand why raw shellcode has no PE/ELF headers, no relocations, and no static IAT.",
      minutes: 13,
      objectives: [
        "Explain why shellcode must run at any memory address without OS loader fixups",
        "Identify embedded string data vs. instructions in raw byte blobs",
      ],
      sections: [
        {
          heading: "No Loader, No Fixed Addresses",
          paragraphs: [
            "Unlike an EXE or DLL, raw shellcode is a flat byte blob copied into an arbitrary memory address. It cannot rely on a static Import Address Table or hardcoded global addresses—it must locate its own data and resolve OS APIs dynamically.",
          ],
          code: `// Raw blob: no MZ/ELF header, no .idata section, must be position-independent`,
        },
      ],
      lab: {
        title: "Inspect PIC Constraints",
        steps: [
          "List three OS-loader features missing from raw shellcode blobs.",
          "Explain why loading shellcode in a disassembler requires manually specifying the ISA (x86 vs. x64).",
        ],
        expectedOutcome: "Clear mental model of raw PIC blobs.",
      },
      check: {
        question: "Why can raw shellcode NOT use a standard PE Import Address Table (IAT)?",
        options: [
          "Shellcode is too small",
          "It is loaded without the OS PE loader, so no static IAT fixups are performed",
          "Windows forbids imports in 64-bit mode",
          "IAT only works in Python",
        ],
        correctIndex: 1,
        explanation:
          "Without OS loader mapping, PIC code must resolve APIs itself (e.g., via PEB->Ldr).",
      },
    },
    {
      slug: "rip-relative-and-call-pop-data",
      title: "Locating Embedded Data: call/pop & RIP-Relative Addressing",
      summary:
        "Recognize how 32-bit call/pop and 64-bit lea reg, [rip + offset] access embedded strings.",
      minutes: 13,
      objectives: [
        "Spot the classic 32-bit 'jmp data; call back; pop reg' PIC data trick",
        "Read x86-64 native RIP-relative addressing (lea rcx, [rip + 0x24])",
      ],
      sections: [
        {
          heading: "Finding Yourself in Memory",
          paragraphs: [
            "32-bit x86 lacks direct IP-relative addressing, so PIC blobs use 'call next_insn; pop ebx' (or jmp/call) to pop the return address—giving a pointer to inline data. x86-64 supports native [rip + disp32] addressing directly.",
          ],
          code: `; x64 native PIC string load:\nlea rcx, [rip + 0x15]`,
        },
      ],
      lab: {
        title: "Trace call/pop Address Discovery",
        steps: [
          "Trace what value 'pop eax' receives immediately after 'call $+5' at address 0x1000.",
          "Confirm EAX = 0x1005 (the byte immediately following the 5-byte call).",
        ],
        expectedOutcome: "Accurate trace of 32-bit call/pop PIC addressing.",
      },
      check: {
        question: "Why does x86-64 shellcode rarely need the 32-bit 'call/pop' trick to reference nearby data?",
        options: [
          "x86-64 has no stack",
          "x86-64 supports native RIP-relative addressing ([rip + offset])",
          "64-bit shellcode uses IAT",
          "Strings are stored in .rodata",
        ],
        correctIndex: 1,
        explanation:
          "Native RIP-relative addressing makes position-independent data access direct on x86-64.",
      },
    },
    {
      slug: "shellcode-peb-walk-and-emulation",
      title: "Shellcode PEB Walking & Safe Emulation",
      summary:
        "Analyze raw shellcode safely using CPU emulators (like Unicorn/Speakeasy) without running it live.",
      minutes: 14,
      objectives: [
        "Understand how CPU emulators simulate instructions and stub Win32 APIs safely",
        "Trace PEB->Ldr API resolution in shellcode without executing on a real OS",
      ],
      sections: [
        {
          heading: "Emulation Over Live Execution",
          paragraphs: [
            "Emulators like Unicorn, Qiling, or Speakeasy execute raw shellcode in a virtualized CPU/memory space and log simulated API calls (URLDownloadToFile, CreateProcess) without ever making real OS syscalls.",
          ],
          code: `# Safe workflow: Disassemble PIC -> Resolve ROR13 hashes -> Emulate in Speakeasy/Qiling`,
        },
      ],
      lab: {
        title: "Design a Safe Shellcode Triage Plan",
        steps: [
          "Outline the 3 steps to analyze a suspicious raw binary blob without executing it on an OS.",
          "Explain why emulation logs resolved APIs and decoded strings safely.",
        ],
        expectedOutcome: "Zero-risk shellcode analysis workflow.",
      },
      check: {
        question: "What is the primary safety benefit of analyzing raw shellcode in an emulator like Speakeasy?",
        options: [
          "It compiles shellcode to C",
          "It simulates CPU instructions and logs API intents in an isolated software model without real OS side effects",
          "It disables ASLR on the host",
          "It strips PE headers",
        ],
        correctIndex: 1,
        explanation:
          "Emulation models CPU and OS APIs in software so untrusted blobs cannot touch the real OS.",
      },
    },
    {
      slug: "thiscall-and-this-pointer-tracking",
      title: "C++ Objects & Tracking the 'this' Pointer",
      summary:
        "Recognize C++ member functions receiving 'this' in ECX (x86) or RCX (Win64) / RDI (System V).",
      minutes: 13,
      objectives: [
        "Identify 'this' pointer passing in ECX (32-bit MSVC thiscall) and RCX (Win64)",
        "Link operator new(size) -> constructor(this) -> member calls on the same pointer",
      ],
      sections: [
        {
          heading: "Follow the Object Pointer",
          paragraphs: [
            "C++ member methods are ordinary functions with a hidden first parameter: 'this'. Tracking the pointer returned by operator new into its constructor and subsequent method calls lets you reconstruct the class layout.",
          ],
          code: `// Pattern: rax = operator new(0x28); rcx = rax; call MyClass::MyClass()`,
        },
      ],
      lab: {
        title: "Trace an Object Lifecycle in Assembly",
        steps: [
          "Trace allocation (operator new) -> constructor (RCX = obj) -> method call (RCX = obj) -> destructor.",
          "Note how renaming the pointer variable clarifies all member field offsets.",
        ],
        expectedOutcome: "Clear C++ object-pointer tracking.",
      },
      check: {
        question: "In 32-bit MSVC C++ (thiscall), which register passes the 'this' pointer to member functions?",
        options: ["EAX", "ECX", "EDX", "ESP"],
        correctIndex: 1,
        explanation: "32-bit MSVC thiscall passes 'this' in ECX (Win64 uses RCX).",
      },
    },
    {
      slug: "virtual-method-tables-vtables",
      title: "Virtual Method Tables (vtables) in Disassembly",
      summary:
        "Spot vtable pointer initialization in constructors and indirect calls like call [rax + 0x10].",
      minutes: 14,
      objectives: [
        "Recognize 'mov qword ptr [rcx], offset vtable' inside C++ constructors",
        "Resolve indirect virtual calls 'mov rax, [rcx]; call [rax + 0x10]' using the vtable array",
      ],
      sections: [
        {
          heading: "Resolving Indirect Virtual Calls",
          paragraphs: [
            "Classes with virtual functions store a vptr (pointer to a read-only table of function pointers) at offset +0 of the object. A constructor writes the vtable address into [this]; virtual calls then dereference [this] -> vtable -> slot offset.",
          ],
          code: `mov rax, [rcx]         ; load vptr from object+0\ncall qword ptr [rax+8] ; call 2nd virtual method in vtable`,
        },
      ],
      lab: {
        title: "Resolve a Virtual Call Offset",
        steps: [
          "Given a 64-bit vtable [fn0, fn1, fn2], determine which method 'call [rax + 0x10]' invokes.",
          "Verify 0x10 / 8 = index 2 (fn2).",
        ],
        expectedOutcome: "Accurate resolution of C++ virtual calls.",
      },
      check: {
        question: "Where does a C++ constructor typically write the class's vtable pointer (vptr)?",
        options: [
          "Into RIP",
          "At offset 0 of the object ([this])",
          "Into the .rsrc section",
          "Into the stack canary",
        ],
        correctIndex: 1,
        explanation:
          "Standard C++ ABIs place the vptr at offset +0 of polymorphic objects.",
      },
    },
    {
      slug: "inheritance-and-rtti-metadata",
      title: "Class Inheritance & RTTI Metadata",
      summary:
        "Use surviving Run-Time Type Information (RTTI) strings to recover original C++ class names.",
      minutes: 12,
      objectives: [
        "Spot mangled C++ RTTI typeinfo strings (e.g., .?AVMyClass@@ or _ZTS7MyClass)",
        "Observe constructors calling Base::Base() before overwriting vptr with Derived::vftable",
      ],
      sections: [
        {
          heading: "Free Class Names From RTTI",
          paragraphs: [
            "Even in stripped C++ binaries compiled with RTTI enabled, typeinfo structures in .rdata/.rodata preserve mangled class names (MSVC .?AVName@@, GCC/Clang _ZTS...). In constructors, seeing a base vptr written and then overwritten by a derived vptr reveals inheritance hierarchies.",
          ],
          code: `// Base::Base writes Base_vftable -> Derived::Derived overwrites with Derived_vftable`,
        },
      ],
      lab: {
        title: "Demangle C++ RTTI Names",
        steps: [
          "Explain how 'c++filt _ZTS10HttpClient' recovers class names on Linux/macOS.",
          "Note how derived constructors overwrite the base vptr.",
        ],
        expectedOutcome: "Ability to recover C++ class names and hierarchies.",
      },
      check: {
        question: "In a derived C++ class constructor, why is the object's vptr often written twice?",
        options: [
          "Compiler error",
          "First the Base constructor sets Base's vptr, then the Derived constructor overwrites it with Derived's vptr",
          "To enable ASLR",
          "To zero the heap",
        ],
        correctIndex: 1,
        explanation:
          "Base construction runs first (setting Base vptr), then Derived construction updates it to Derived vptr.",
      },
    },
    {
      slug: "com-objects-and-cocreateinstance",
      title: "Windows COM Objects in Disassembly",
      summary:
        "Recognize CoInitializeEx, CoCreateInstance, CLSIDs/IIDs, and COM vtable calls.",
      minutes: 13,
      objectives: [
        "Recognize CoCreateInstance(CLSID, ..., IID, &ppv) returning an interface pointer",
        "Identify COM calls as indirect vtable calls (e.g., ITaskService, IWebBrowser2)",
      ],
      sections: [
        {
          heading: "Everything in COM Is a Vtable",
          paragraphs: [
            "Windows features like Task Scheduler, WMI, and BITS expose COM interfaces. In disassembly, you see 16-byte GUIDs (CLSID + IID) passed to CoCreateInstance, returning an interface pointer whose methods are called via vtable offsets.",
          ],
          code: `// CoCreateInstance(&CLSID_TaskScheduler, ..., &IID_ITaskService, &pService)`,
        },
      ],
      lab: {
        title: "Identify COM GUIDs in .rdata",
        steps: [
          "Format a 16-byte little-endian GUID structure (Data1 uint32, Data2 uint16, Data3 uint16, Data4 8 bytes).",
          "Explain why looking up CLSID/IID GUIDs immediately reveals which Windows subsystem is used.",
        ],
        expectedOutcome: "Clear workflow for identifying COM interfaces.",
      },
      check: {
        question: "How are methods invoked on a Windows COM interface pointer returned by CoCreateInstance?",
        options: [
          "Via HTTP requests",
          "Through indirect vtable pointer offsets, just like C++ virtual methods",
          "Via environment variables",
          "Via system() calls",
        ],
        correctIndex: 1,
        explanation:
          "COM interfaces are binary-compatible with C++ single-inheritance vtables.",
      },
    },
    {
      slug: "x64-pdata-and-exception-tables",
      title: "64-Bit PE .pdata & Function Boundary Discovery",
      summary:
        "Understand how x64 Windows exception unwinding tables (.pdata) help disassemblers find every non-leaf function.",
      minutes: 12,
      objectives: [
        "Explain what RUNTIME_FUNCTION entries in .pdata store (BeginAddress, EndAddress, UnwindInfo)",
        "Use .pdata to discover functions missed by recursive descent",
      ],
      sections: [
        {
          heading: "Cleaner Function Boundaries on Win64",
          paragraphs: [
            "Windows x64 requires every non-leaf function to register a RUNTIME_FUNCTION entry (start RVA, end RVA, unwind info) in the .pdata section for exception handling—giving disassemblers an exact map of function boundaries even in stripped binaries.",
          ],
          code: `// .pdata RUNTIME_FUNCTION: { DWORD BeginAddress; DWORD EndAddress; DWORD UnwindData; }`,
        },
      ],
      lab: {
        title: "Inspect .pdata Role in Win64",
        steps: [
          "List the three 32-bit RVA fields inside a Win64 RUNTIME_FUNCTION entry.",
          "Explain why leaf functions (no stack allocation or calls) may omit .pdata entries.",
        ],
        expectedOutcome: "Understanding of Win64 .pdata function discovery.",
      },
      check: {
        question: "What does the .pdata section in a 64-bit Windows PE file store?",
        options: [
          "Encrypted strings",
          "RUNTIME_FUNCTION exception-unwinding records mapping function start/end RVAs",
          "PNG icons",
          "User passwords",
        ],
        correctIndex: 1,
        explanation:
          ".pdata stores table-based exception unwinding metadata for Win64 functions.",
      },
    },
    {
      slug: "wow64-and-heavens-gate-concepts",
      title: "WoW64 & 32-to-64-Bit Transition Concepts",
      summary:
        "Understand how 32-bit processes run on 64-bit Windows and why far jumps (cs=0x33) stand out.",
      minutes: 12,
      objectives: [
        "Explain WoW64's dual 32-bit and 64-bit ntdll layers",
        "Recognize far-jump/retf segment switches to 64-bit code segment 0x33 ('Heaven's Gate') as an unusual anomaly",
      ],
      sections: [
        {
          heading: "Crossing From 32-Bit to 64-Bit Mode",
          paragraphs: [
            "On 64-bit Windows, 32-bit processes run under WoW64 (cs=0x23) and transition to 64-bit mode (cs=0x33) inside wow64cpu.dll to make syscalls. Custom far jumps (jmp 0x33:addr) inside user code attempt to execute 64-bit syscalls directly, bypassing 32-bit user-mode hooks.",
          ],
          code: `; Unusual 32-bit anomaly: far jump/retf switching CS from 0x23 (x86) to 0x33 (x64)`,
        },
      ],
      lab: {
        title: "Identify WoW64 Segment Selectors",
        steps: [
          "Record segment selector 0x23 (32-bit compatibility mode) vs. 0x33 (64-bit long mode) on Windows.",
          "Explain why 32-bit debuggers struggle when a thread switches into CS=0x33.",
        ],
        expectedOutcome: "Recognition of WoW64 segment-switch anomalies.",
      },
      check: {
        question: "On 64-bit Windows, what does a 32-bit binary executing a far jump to segment selector 0x33 indicate?",
        options: [
          "Normal printf output",
          "Transitioning the CPU from 32-bit WoW64 mode (0x23) into 64-bit long mode (0x33)",
          "Exiting the process",
          "Loading a .NET assembly",
        ],
        correctIndex: 1,
        explanation:
          "Selector 0x33 switches execution to 64-bit mode on x64 Windows.",
      },
    },
    {
      slug: "special-targets-capstone",
      title: "Special Targets Synthesis Capstone",
      summary:
        "Combine PIC shellcode triage, C++ vtable resolution, and x64 .pdata/.com inspection.",
      minutes: 16,
      objectives: [
        "Choose the right analysis workflow for PIC shellcode, C++ vtable binaries, and Win64 COM targets",
        "Resolve a sample vtable call and PIC addressing pattern accurately",
      ],
      sections: [
        {
          heading: "Adapting Your Toolkit to the Target",
          paragraphs: [
            "No single reversing habit fits every binary: raw PIC blobs call for emulation and PEB-walk recognition; C++ targets call for tracking 'this', vptrs, and RTTI; Win64 targets leverage .pdata and COM GUID lookups.",
          ],
          code: `# Target playbook: PIC -> Emulate | C++ -> Track 'this' & vtables | Win64 -> .pdata & COM GUIDs`,
        },
      ],
      lab: {
        title: "Solve a Multi-Target Triage Exercise",
        steps: [
          "Given three short disassembly snippets (call/pop, mov rax,[rcx]; call [rax+0x10], CoCreateInstance), classify each target type.",
          "Write the exact next analysis step for each.",
        ],
        expectedOutcome: "Confident classification and workflow selection for special targets.",
      },
      check: {
        question: "Which clue best identifies a compiled C++ polymorphic object in disassembly?",
        options: [
          "call/pop at offset 0",
          "Writing a .rdata table pointer (vptr) into [this+0] and dispatching methods via [obj] -> [vtable + offset]",
          "A 0x33 far jump",
          "A raw .pyc header",
        ],
        correctIndex: 1,
        explanation:
          "Setting a vptr at offset 0 and calling through [vptr + slot] is the signature of C++ virtual dispatch.",
      },
    },
  ],
};
