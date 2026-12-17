import type { LearningModulePath } from "@/content/learning-modules/types";

export const heapMemoryBugs: LearningModulePath = {
  slug: "heap-memory-bugs",
  title: "Heap Memory Bugs",
  level: "advanced",
  category: "Binary Exploitation",
  summary:
    "Understand dynamic allocation, memory lifetimes, object reuse, and common heap corruption patterns.",
  description:
    "Dynamic memory allocators manage variable-lifetime objects across chunks, freelists, and metadata. This advanced path explains allocator mechanics, heap overflows, use-after-free (UAF), double-free, type confusion, and modern allocator hardening and memory-safe practices.",
  prerequisites: ["Stack Overflow Basics", "Format Strings and ROP"],
  outcomes: [
    "Explain how malloc/free manage chunks, sizes, and freelist bins conceptually",
    "Distinguish heap buffer overflows, use-after-free (UAF), and double-free bugs",
    "Trace how dangling pointers lead to stale-object reuse or type confusion",
    "Apply ownership discipline, pointer nulling, ASan, and safe-pointer mitigations",
  ],
  labSafety:
    "Analyze all heap-lifetime and allocator examples locally in isolated lab builds using AddressSanitizer (-fsanitize=address).",
  modules: [
    {
      slug: "heap-allocator-mechanics",
      title: "Dynamic Allocation & Heap Mechanics",
      description:
        "Understand chunks, size headers, freelists, and allocator metadata.",
      lessonSlugs: [
        "malloc-free-and-chunk-layout",
        "freelist-bins-and-lifo-reuse",
        "heap-vs-stack-lifetimes",
      ],
    },
    {
      slug: "spatial-and-temporal-heap-bugs",
      title: "Spatial & Temporal Heap Bugs",
      description:
        "Examine heap overflows, use-after-free, double-free, and uninitialized memory.",
      lessonSlugs: [
        "heap-buffer-overflows",
        "use-after-free-dangling-pointers",
        "double-free-and-metadata-corruption",
        "type-confusion-and-vtable-risks",
        "uninitialized-heap-memory-leaks",
      ],
    },
    {
      slug: "allocator-hardening-and-modern-defenses",
      title: "Allocator Hardening & Safe Ownership",
      description:
        "Explore safe-linking, hardened allocators, ASan, and memory-safe languages.",
      lessonSlugs: [
        "safe-linking-and-tcache-checks",
        "hardened-allocators-and-quarantine",
        "detecting-uaf-with-asan-and-valgrind",
        "smart-pointers-and-rust-ownership",
        "heap-safety-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "malloc-free-and-chunk-layout",
      title: "malloc, free & Heap Chunk Layout",
      summary:
        "Understand how allocators store chunk size and flags alongside user payload memory.",
      minutes: 13,
      objectives: [
        "Distinguish allocator chunk metadata (size/flags) from the user pointer returned by malloc",
        "Explain why corrupting adjacent metadata breaks allocator invariants",
      ],
      sections: [
        {
          heading: "Metadata Lives Next to Data",
          paragraphs: [
            "When you call malloc(32), the allocator reserves slightly more than 32 bytes: a small header storing the chunk's size and status bits sits right before the pointer returned to your program, and free() reads that header to know how large the chunk is.",
          ],
          code: `// [ prev_size | size+flags ] <- chunk header\n// [ user data ...          ] <- pointer returned by malloc()`,
        },
      ],
      lab: {
        title: "Verify Chunk Alignment",
        steps: [
          "Allocate two 24-byte buffers with malloc in a tiny C test and print their pointer difference.",
          "Observe 16-byte alignment and header overhead between consecutive allocations.",
        ],
        expectedOutcome: "Observed heap chunk spacing and alignment.",
      },
      check: {
        question: "Where does a typical heap allocator like glibc ptmalloc store a chunk's size?",
        options: [
          "In a separate disk file",
          "In metadata header words immediately preceding the user data pointer",
          "Inside RIP",
          "In .rodata",
        ],
        correctIndex: 1,
        explanation:
          "Heap chunks place size and status flags in a header right before the returned user pointer.",
      },
    },
    {
      slug: "freelist-bins-and-lifo-reuse",
      title: "Freelist Bins & LIFO Chunk Reuse",
      summary:
        "See why allocators cache recently freed chunks in per-thread/size bins for fast reuse.",
      minutes: 13,
      objectives: [
        "Explain why freeing a 32-byte object and immediately allocating 32 bytes often returns the same address",
        "Understand how LIFO caching improves performance while making dangling pointers dangerous",
      ],
      sections: [
        {
          heading: "Performance Caching Meets Dangling Pointers",
          paragraphs: [
            "Returning memory to the OS kernel on every free() would be far too slow. Instead, allocators keep freed chunks in size-indexed freelists (such as glibc's per-thread tcache). A subsequent malloc() of matching size pops the most recently freed chunk right back out.",
          ],
          code: `// Free A (32B) -> goes to 32B freelist -> next malloc(32) often reuses A's exact address`,
        },
      ],
      lab: {
        title: "Observe Same-Size Reuse in C",
        steps: [
          "In a tiny C program, malloc(32), print pointer p1, free(p1), then malloc(32) as p2 and print p2.",
          "Check whether p1 == p2 due to LIFO bin caching.",
        ],
        expectedOutcome: "Observed LIFO address reuse by the allocator.",
      },
      check: {
        question: "Why does malloc(32) right after free(p) (where p was 32 bytes) often return the exact same address?",
        options: [
          "free() does nothing",
          "The allocator caches freed chunks in size-specific LIFO freelists for fast reuse",
          "C pointers are immutable",
          "The stack moved",
        ],
        correctIndex: 1,
        explanation:
          "Size-indexed LIFO bins/tcache recycle recently freed chunks quickly.",
      },
    },
    {
      slug: "heap-vs-stack-lifetimes",
      title: "Spatial vs. Temporal Memory Bugs",
      summary:
        "Categorize heap bugs into spatial (out-of-bounds) and temporal (lifetime/use-after-free).",
      minutes: 12,
      objectives: [
        "Distinguish spatial bugs (buffer overflow/underflow) from temporal bugs (UAF, double-free)",
        "Explain why manual lifetime management across callbacks and threads is error-prone",
      ],
      sections: [
        {
          heading: "Two Classes of Heap Failure",
          paragraphs: [
            "Spatial bugs access outside an object's allocated bounds (e.g., writing 40 bytes into a 32-byte malloc buffer). Temporal bugs access an object outside its valid lifetime—either after free() or before initialization.",
          ],
          code: `// Spatial:  out-of-bounds read/write\n// Temporal: use-after-free, double-free, uninitialized read`,
        },
      ],
      lab: {
        title: "Classify Four Sample C Bugs",
        steps: [
          "Classify: (a) memcpy(buf, src, 64) on 32B buf, (b) reading p->id after free(p), (c) calling free(p) twice, (d) reading malloc'd struct without memset.",
          "Map each to spatial vs. temporal.",
        ],
        expectedOutcome: "Clear taxonomy of spatial and temporal heap bugs.",
      },
      check: {
        question: "Which bug is a TEMPORAL memory-safety error?",
        options: [
          "Writing past the end of a heap array",
          "Dereferencing a pointer after its backing chunk has been freed (Use-After-Free)",
          "Integer division by zero",
          "Missing const keyword",
        ],
        correctIndex: 1,
        explanation:
          "Use-after-free violates object lifetime rules, making it a temporal safety bug.",
      },
    },
    {
      slug: "heap-buffer-overflows",
      title: "Heap Buffer Overflows",
      summary:
        "Understand how writing past a heap chunk corrupts neighboring objects or allocator headers.",
      minutes: 13,
      objectives: [
        "Trace how overflowing chunk A overwrites adjacent chunk B's header or fields",
        "Prevent heap overflows with explicit capacity tracking and checked allocation sizes",
      ],
      sections: [
        {
          heading: "No Return Address, Still Dangerous",
          paragraphs: [
            "Although the heap holds no saved RIP return addresses, overflowing chunk A can overwrite function pointers, length fields, or permissions inside an adjacent heap object B, or corrupt B's chunk metadata.",
          ],
          code: `// Always store capacity alongside dynamic buffers and check len < cap before copying.`,
        },
      ],
      lab: {
        title: "Catch a Heap Overflow with ASan",
        steps: [
          "Compile a tiny C snippet allocating 16 bytes on the heap and writing index 16 under -fsanitize=address.",
          "Observe ASan's 'heap-buffer-overflow' diagnostic.",
        ],
        expectedOutcome: "Heap out-of-bounds write caught immediately by ASan.",
      },
      check: {
        question: "What can a heap buffer overflow corrupt in an adjacent heap chunk?",
        options: [
          "Only CPU flags",
          "Adjacent object fields (pointers, lengths, flags) or the next chunk's allocator metadata",
          "Read-only .text instructions",
          "Kernel BIOS",
        ],
        correctIndex: 1,
        explanation:
          "Adjacent heap chunks sit sequentially in memory, so overflowing one spills into the next chunk's header or data.",
      },
    },
    {
      slug: "use-after-free-dangling-pointers",
      title: "Use-After-Free (UAF) & Dangling Pointers",
      summary:
        "See how keeping a stale pointer after free() allows new allocations to alias old references.",
      minutes: 14,
      objectives: [
        "Trace the 3-step UAF lifecycle: allocate A -> free A (keep dangling ptr) -> allocate B in A's slot",
        "Set pointers to NULL immediately after free() and clarify single ownership",
      ],
      sections: [
        {
          heading: "Two Pointers, One Memory Slot",
          paragraphs: [
            "If pointer p1 is freed yet remains stored in another list or callback, and a new object p2 of similar size is allocated into the recycled slot, both p1 and p2 now point to the exact same bytes—allowing edits through p2 to corrupt what p1 thinks it owns.",
          ],
          code: `free(obj);\nobj = NULL; // Eliminates single-pointer dangling references`,
        },
      ],
      lab: {
        title: "Detect Use-After-Free with ASan",
        steps: [
          "Compile a 6-line C snippet that frees a pointer and then reads its first byte under -fsanitize=address.",
          "Inspect ASan's 'heap-use-after-free' report showing both the free site and use site.",
        ],
        expectedOutcome: "Observed ASan tracking both allocation/free and UAF sites.",
      },
      check: {
        question: "What is a 'dangling pointer'?",
        options: [
          "A pointer initialized to NULL",
          "A pointer that still holds the address of memory that has already been freed",
          "A pointer to .rodata",
          "A function pointer with 0 arguments",
        ],
        correctIndex: 1,
        explanation:
          "A dangling pointer continues referencing deallocated memory after free().",
      },
    },
    {
      slug: "double-free-and-metadata-corruption",
      title: "Double-Free & Allocator Metadata Corruption",
      summary:
        "Understand why freeing the same chunk twice corrupts freelist invariants.",
      minutes: 13,
      objectives: [
        "Explain how double-free puts the same chunk into a freelist twice",
        "Note how modern allocators detect naive double-frees via key/checksums",
      ],
      sections: [
        {
          heading: "Never Free Twice",
          paragraphs: [
            "Calling free(p) twice without an intervening reallocation can insert the same chunk into a freelist twice, causing two future allocations to share the same address. Modern glibc tcache stores a random per-process key in freed chunks to abort on double-free.",
          ],
          code: `// Safe pattern: clear pointer after free and maintain a single clear owner.\nfree(ptr);\nptr = NULL;  // free(NULL) is a safe no-op in C`,
        },
      ],
      lab: {
        title: "Observe Double-Free Detection",
        steps: [
          "Test free(NULL) in C to confirm it is a safe no-op.",
          "Verify under ASan that freeing a non-NULL pointer twice aborts with 'attempting double-free'.",
        ],
        expectedOutcome: "Verified double-free detection and NULL-after-free habit.",
      },
      check: {
        question: "In standard C, what happens if you call free(NULL)?",
        options: [
          "Undefined behavior / crash",
          "It is guaranteed to be a safe no-op",
          "It frees the entire heap",
          "It triggers double-free",
        ],
        correctIndex: 1,
        explanation:
          "The C standard specifies that free(NULL) performs no action, making ptr = NULL after free() great practice.",
      },
    },
    {
      slug: "type-confusion-and-vtable-risks",
      title: "Type Confusion & Function-Pointer / Vtable Risks",
      summary:
        "Understand how interpreting raw bytes as the wrong struct or C++ class corrupts control flow.",
      minutes: 13,
      objectives: [
        "Explain type confusion in C unions, void* casts, and C++ downcasts",
        "Use tagged unions or safe dynamic_cast checks rather than unchecked C-style casts",
      ],
      sections: [
        {
          heading: "Wrong Type, Wrong Interpretation",
          paragraphs: [
            "If memory holding user data (or a UAF-reallocated buffer) is cast to a struct containing a function pointer or C++ vtable pointer, calling a method dereferences attacker-controlled bytes as a code pointer.",
          ],
          code: `// Safe C pattern: pair every union with an explicit enum tag and check tag before access.`,
        },
      ],
      lab: {
        title: "Design a Tagged Union Guard",
        steps: [
          "Write a C struct combining enum Kind { KIND_INT, KIND_PTR } with a union.",
          "Verify the accessor checks kind before reading the union field.",
        ],
        expectedOutcome: "Type-safe tagged union pattern.",
      },
      check: {
        question: "What causes a type-confusion bug?",
        options: [
          "Using too many local variables",
          "Allocating or writing an object as one type and later accessing/casting it as an incompatible type",
          "Enabling PIE",
          "Using size_t",
        ],
        correctIndex: 1,
        explanation:
          "Type confusion misinterprets memory layout, turning data fields into pointers or vice versa.",
      },
    },
    {
      slug: "uninitialized-heap-memory-leaks",
      title: "Uninitialized Heap Reads & Information Leaks",
      summary:
        "Remember that malloc() does NOT zero memory—stale data from prior allocations remains.",
      minutes: 12,
      objectives: [
        "Contrast malloc() (uninitialized) with calloc() (zero-initialized)",
        "Zero sensitive buffers before freeing (explicit_bzero) and initialize structs completely",
      ],
      sections: [
        {
          heading: "Stale Bytes From Previous Owners",
          paragraphs: [
            "malloc() returns recycled heap chunks containing whatever bytes the previous owner left behind. Reading uninitialized fields or struct padding bytes can leak pointers (breaking ASLR) or prior secrets. Use calloc() or memset()/designated initializers.",
          ],
          code: `// Prefer calloc(count, size) or = {0} initialization for structs.`,
        },
      ],
      lab: {
        title: "Compare malloc vs. calloc",
        steps: [
          "List two benefits of calloc(n, size): zero-initialization and built-in overflow check on n * size.",
          "Note why struct padding bytes may still hold stale data unless zeroed with memset().",
        ],
        expectedOutcome: "Clear habit of zero-initializing heap allocations.",
      },
      check: {
        question: "Which standard C allocation function zero-initializes memory AND checks multiplication overflow on (count * size)?",
        options: ["malloc", "realloc", "calloc", "alloca"],
        correctIndex: 2,
        explanation:
          "calloc(count, size) zeros the allocated bytes and guards against count * size integer overflow.",
      },
    },
    {
      slug: "safe-linking-and-tcache-checks",
      title: "Modern Allocator Mitigations: Safe-Linking & Keys",
      summary:
        "Understand how modern glibc protects freelist pointers using ASLR pointer mangling.",
      minutes: 13,
      objectives: [
        "Explain Safe-Linking (XORing freelist next-pointers with addr >> 12)",
        "Explain how Safe-Linking ties freelist integrity to ASLR",
      ],
      sections: [
        {
          heading: "Hardening the Freelist Itself",
          paragraphs: [
            "In glibc 2.32+, single-linked freelist pointers (tcache/fastbin) are XOR-masked with (chunk_address >> 12) (Safe-Linking), preventing blind partial overwrites of freelist pointers unless an attacker already has an ASLR heap leak.",
          ],
          code: `// Safe-Linking concept: stored_ptr = next_ptr ^ (addr >> 12)`,
        },
      ],
      lab: {
        title: "Model Safe-Linking Pointer Masking",
        steps: [
          "Compute masked = next_ptr ^ (addr >> 12) on two sample 64-bit addresses in Python.",
          "Verify XORing again with (addr >> 12) recovers next_ptr.",
        ],
        expectedOutcome: "Clear understanding of Safe-Linking pointer mangling.",
      },
      check: {
        question: "What does glibc's Safe-Linking mitigation XOR freelist 'next' pointers with?",
        options: [
          "0xFFFFFFFF",
          "The chunk's own address shifted right by 12 bits (addr >> 12)",
          "The process PID",
          "The stack canary",
        ],
        correctIndex: 1,
        explanation:
          "Safe-Linking masks next-pointers using the randomized ASLR page bits (addr >> 12).",
      },
    },
    {
      slug: "hardened-allocators-and-quarantine",
      title: "Hardened Allocators, Guard Pages & Quarantine",
      summary:
        "Explore out-of-line metadata, guard pages, and delayed reuse (quarantine).",
      minutes: 12,
      objectives: [
        "Explain how out-of-line metadata prevents adjacent overflows from corrupting allocator headers",
        "Understand how quarantine delays and randomized bins raise the bar against UAF",
      ],
      sections: [
        {
          heading: "Designing Safer Allocators",
          paragraphs: [
            "Hardened allocators (such as scudo, hardened_malloc, or PartitionAlloc) move metadata out-of-line away from user chunks, place unmapped guard pages around large allocations, and delay/randomize chunk reuse.",
          ],
          code: `# Hardened allocator traits: out-of-line metadata + guard pages + delayed reuse`,
        },
      ],
      lab: {
        title: "Compare Standard vs. Hardened Allocator Traits",
        steps: [
          "List three techniques hardened allocators use to mitigate heap overflows and UAF.",
          "Explain why guard pages catch sequential overflows immediately with SIGSEGV.",
        ],
        expectedOutcome: "Understanding of modern allocator hardening design.",
      },
      check: {
        question: "Why do hardened allocators store chunk metadata 'out-of-line' (separate from user data)?",
        options: [
          "To save CPU cycles",
          "So a heap buffer overflow in user data cannot corrupt allocator size/freelist metadata",
          "To disable ASLR",
          "To make malloc return NULL",
        ],
        correctIndex: 1,
        explanation:
          "Separating metadata from user chunks isolates allocator internals from adjacent overflows.",
      },
    },
    {
      slug: "detecting-uaf-with-asan-and-valgrind",
      title: "Detecting Heap Bugs with ASan & Valgrind",
      summary:
        "Use shadow-memory sanitizers and fuzzing to find heap corruption before deployment.",
      minutes: 13,
      objectives: [
        "Interpret ASan shadow-memory reports (READ/WRITE of size N, freed by, allocated by)",
        "Combine libFuzzer + ASan to test parsers automatically",
      ],
      sections: [
        {
          heading: "Quarantine & Poisoning in ASan",
          paragraphs: [
            "AddressSanitizer surrounds heap allocations with poisoned redzones and places freed chunks in a temporary quarantine, catching overflows, UAFs, and double-frees deterministically during testing.",
          ],
          code: `cc -g -O1 -fsanitize=address,undefined heap_test.c -o heap_test`,
        },
      ],
      lab: {
        title: "Read an ASan Heap Report",
        steps: [
          "Trigger a controlled heap bug in a local -fsanitize=address test binary.",
          "Identify the three key stack traces in ASan output: error site, free site (if UAF), and allocation site.",
        ],
        expectedOutcome: "Fluent reading of ASan diagnostic traces.",
      },
      check: {
        question: "How does AddressSanitizer catch heap buffer overflows?",
        options: [
          "By running inside a browser",
          "By placing poisoned 'redzone' guard bytes around allocations and checking shadow memory on access",
          "By disabling free()",
          "By encrypting heap pointers",
        ],
        correctIndex: 1,
        explanation:
          "ASan instruments memory accesses against shadow memory to detect redzone or freed-chunk touches.",
      },
    },
    {
      slug: "smart-pointers-and-rust-ownership",
      title: "RAII, Smart Pointers & Memory-Safe Ownership",
      summary:
        "Eliminate whole classes of manual heap bugs using C++ RAII/unique_ptr or Rust ownership.",
      minutes: 13,
      objectives: [
        "Use std::unique_ptr / std::vector instead of raw new/delete in C++",
        "Understand how Rust's borrow checker enforces single mutable ownership at compile time",
      ],
      sections: [
        {
          heading: "Compile-Time Lifetime Enforcement",
          paragraphs: [
            "Manual malloc/free scales poorly in large codebases. In modern C++, RAII containers (std::vector, std::unique_ptr) tie heap lifetimes to scope. In Rust, the borrow checker rejects dangling references and data races at compile time with zero runtime overhead.",
          ],
          code: `// Modern C++: auto buf = std::make_unique<uint8_t[]>(64); // freed automatically at scope exit`,
        },
      ],
      lab: {
        title: "Contrast Manual free() vs. RAII/Ownership",
        steps: [
          "List two heap bugs prevented by std::unique_ptr (leaks and double-free).",
          "Explain why Rust's borrow checker prevents UAF at compile time rather than runtime.",
        ],
        expectedOutcome: "Clear rationale for RAII and memory-safe languages.",
      },
      check: {
        question: "How does Rust prevent Use-After-Free bugs?",
        options: [
          "By running a garbage collector",
          "Through compile-time ownership and lifetime/borrow checking",
          "By disabling heap allocation",
          "By zeroing pointers at runtime",
        ],
        correctIndex: 1,
        explanation:
          "Rust's borrow checker enforces lifetime rules at compile time so references cannot outlive their owner.",
      },
    },
    {
      slug: "heap-safety-capstone",
      title: "Heap Lifetime & Hardening Capstone",
      summary:
        "Audit a C dynamic-object manager for overflow, UAF, double-free, and uninitialized reads.",
      minutes: 16,
      objectives: [
        "Identify and fix spatial, temporal, and initialization bugs in a sample C manager",
        "Verify zero findings under AddressSanitizer + UBSan",
      ],
      sections: [
        {
          heading: "Complete Heap Hygiene",
          paragraphs: [
            "Check every dynamic allocation for: (1) calloc/overflow-safe size math, (2) zero-initialization, (3) bounds-checked writes, (4) clear single ownership + ptr = NULL on free, and (5) ASan testing.",
          ],
          code: `# Heap checklist: calloc + bounds check + single owner + ptr=NULL + ASan`,
        },
      ],
      lab: {
        title: "Harden a Sample C Object Manager",
        steps: [
          "Review a tiny C create/use/delete workflow for missing NULL-after-free and malloc uninitialized bytes.",
          "Switch to calloc, add capacity checks, null freed pointers, and verify under -fsanitize=address.",
        ],
        expectedOutcome: "Clean, ASan-verified heap management code.",
      },
      check: {
        question: "Which combination of practices best eliminates heap corruption bugs in C?",
        options: [
          "Raw malloc + strcpy + manual casts",
          "Overflow-safe calloc, strict bounds checks, clear ownership with ptr=NULL on free, and ASan/fuzz testing",
          "Ignoring compiler warnings",
          "Disabling NX",
        ],
        correctIndex: 1,
        explanation:
          "Combining safe allocation, bounds, lifetime ownership, and sanitizer testing catches both spatial and temporal bugs.",
      },
    },
  ],
};
