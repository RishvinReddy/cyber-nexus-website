import type { LearningModulePath } from "@/content/learning-modules/types";

export const pythonBasics: LearningModulePath = {
  slug: "python-basics",
  title: "Python Basics",
  level: "beginner",
  category: "Programming",
  summary:
    "Learn Python syntax, data structures, file handling, functions, error handling, and practical security-oriented scripting.",
  description:
    "A structured, hands-on programming path that builds practical Python fluency for automation, data parsing, and cybersecurity engineering.",
  prerequisites: [
    "Basic computer literacy and comfort using a terminal or code editor",
    "Python 3.10 or newer installed locally",
    "A dedicated practice folder for running scripts safely",
  ],
  outcomes: [
    "Write clean, readable Python scripts using variables, control flow, and functions",
    "Process text, JSON, and log files with lists, dictionaries, and file I/O",
    "Use standard-library modules and CLI arguments to automate security tasks",
    "Build a reusable defensive log-scanning script from scratch",
  ],
  labSafety:
    "All scripting exercises run locally inside an isolated practice folder. Never run untrusted scripts or scan networks and systems without explicit authorization.",
  modules: [
    {
      slug: "python-foundations",
      title: "Python Foundations",
      description:
        "Understand Python execution, variables, core data types, strings, and expressions.",
      lessonSlugs: [
        "why-python-for-security",
        "variables-and-data-types",
        "strings-and-formatting",
        "numbers-booleans-and-operators",
      ],
    },
    {
      slug: "control-flow-and-functions",
      title: "Control Flow & Functions",
      description:
        "Direct program execution with conditionals, loops, and modular reusable functions.",
      lessonSlugs: [
        "conditionals-and-logic",
        "loops-and-iteration",
        "functions-and-scope",
      ],
    },
    {
      slug: "data-structures-and-files",
      title: "Data Structures & Files",
      description:
        "Store structured records in collections and parse text and JSON files.",
      lessonSlugs: [
        "lists-tuples-and-sets",
        "dictionaries-and-lookups",
        "reading-and-writing-files",
        "parsing-json-and-logs",
      ],
    },
    {
      slug: "security-scripting-and-automation",
      title: "Security Scripting & Automation",
      description:
        "Combine standard-library tools, error handling, and CLI arguments into a complete utility.",
      lessonSlugs: [
        "modules-and-standard-library",
        "error-handling-and-cli-args",
        "building-a-log-scanner-script",
      ],
    },
  ],
  lessons: [
    {
      slug: "why-python-for-security",
      title: "Why Python for Security Engineering",
      summary:
        "Explore why Python is widely used in automation, log analysis, and security tooling, and run your first script.",
      minutes: 15,
      objectives: [
        "Verify your local Python 3 installation from the terminal",
        "Run Python interactively and as a saved .py script",
        "Understand how indentation defines code blocks in Python",
      ],
      sections: [
        {
          heading: "Python in engineering and security",
          paragraphs: [
            "Python prioritizes readability and rapid prototyping while offering a rich standard library for file handling, networking, cryptography wrappers, and data parsing.",
            "Security engineers use Python to automate repetitive log triage, validate configurations, build CTF solvers, and prototype defensive utilities.",
          ],
          code: `python3 --version\npython3 -c "print('Cyber Nexus Lab Ready')"`,
        },
        {
          heading: "Running your first script",
          paragraphs: [
            "While the interactive REPL is great for quick experiments, real tools live in .py files that you can version-control and reuse.",
          ],
          code: `# hello.py\ncommunity = "Cyber Nexus"\nprint(f"Welcome to {community} Python Basics")`,
          note: "Always use Python 3 (`python3`). Python 2 reached end-of-life and is unsupported.",
        },
      ],
      lab: {
        title: "Verify Python and run your first script",
        steps: [
          "Create a practice directory named `python-lab` and move into it.",
          "Create a file named `hello.py` that prints your name and current learning track.",
          "Run `python3 hello.py` and verify the output.",
        ],
        expectedOutcome:
          "The terminal displays your formatted greeting without syntax errors.",
      },
      check: {
        question: "How does Python group statements inside a block such as a function or loop?",
        options: [
          "By consistent indentation (spaces)",
          "By wrapping blocks in curly braces { }",
          "By ending every line with a semicolon ;",
          "By writing BEGIN and END keywords",
        ],
        correctIndex: 0,
        explanation:
          "Python uses consistent indentation (typically 4 spaces per level) rather than curly braces to define code blocks.",
      },
    },
    {
      slug: "variables-and-data-types",
      title: "Variables and Core Data Types",
      summary:
        "Store values in clearly named variables and inspect strings, integers, floats, and booleans.",
      minutes: 16,
      objectives: [
        "Assign and reassign variables using snake_case naming",
        "Distinguish between str, int, float, and bool types",
        "Inspect runtime types with type() and convert safely",
      ],
      sections: [
        {
          heading: "Dynamic typing with clear names",
          paragraphs: [
            "Variables in Python are labels bound to objects in memory. Clear snake_case names make security scripts far easier to audit later.",
          ],
          code: `port = 443\nhost = "127.0.0.1"\nis_tls = True\nlatency_ms = 12.4\n\nprint(type(port), type(host), type(is_tls))`,
        },
        {
          heading: "Type conversion",
          paragraphs: [
            "Input read from the terminal or text files always starts as a string (`str`). Convert explicitly with `int()` or `float()` before performing math.",
          ],
          code: `raw_port = "8080"\nport_num = int(raw_port)\nprint(port_num + 1)`,
        },
      ],
      lab: {
        title: "Inspect and convert types",
        steps: [
          "Create `types_check.py` with variables for a service name, port string `'22'`, and boolean `is_open = True`.",
          "Convert the port string to an integer and print both `type(raw_port)` and `type(port_num)`.",
        ],
        expectedOutcome:
          "Output confirms `<class 'str'>` before conversion and `<class 'int'>` after `int()`.",
      },
      check: {
        question: "What is the type of `value = \"443\"` in Python?",
        options: ["int", "str", "bool", "float"],
        correctIndex: 1,
        explanation:
          "Anything enclosed in quotes is a string (`str`), even if the characters inside are digits.",
      },
    },
    {
      slug: "strings-and-formatting",
      title: "Strings, Slicing, and Formatting",
      summary:
        "Manipulate text, slice substrings, clean whitespace, and format structured output with f-strings.",
      minutes: 18,
      objectives: [
        "Format dynamic output cleanly using f-strings",
        "Normalize text with .strip(), .lower(), and .split()",
        "Extract slices using [start:end] indexing",
      ],
      sections: [
        {
          heading: "Cleaning and splitting log lines",
          paragraphs: [
            "Most log files and configuration records arrive as messy text lines. Methods like `.strip()` and `.split()` let you extract fields reliably.",
          ],
          code: `line = "  2026-12-17 | WARN | Failed login for user=admin  \\n"\nclean = line.strip()\nparts = clean.split(" | ")\nprint(parts)`,
        },
        {
          heading: "Readable f-strings",
          paragraphs: [
            "F-strings embed expressions directly inside string literals and support alignment and number formatting.",
          ],
          code: `target = "auth-gateway"\ncode = 401\nprint(f"[{target}] HTTP {code}")`,
        },
      ],
      lab: {
        title: "Parse a sample log entry",
        steps: [
          "In `strings_lab.py`, store a log line with leading/trailing spaces and pipe separators.",
          "Strip whitespace, split on `|`, and print a clean f-string summary.",
        ],
        expectedOutcome:
          "The script outputs the cleaned timestamp, severity, and message without extra whitespace.",
      },
      check: {
        question: "Which string method removes leading and trailing whitespace including newlines?",
        options: [".split()", ".strip()", ".replace()", ".find()"],
        correctIndex: 1,
        explanation:
          "`.strip()` removes whitespace characters (spaces, tabs, and newlines) from both ends of a string.",
      },
    },
    {
      slug: "numbers-booleans-and-operators",
      title: "Numbers, Booleans, and Operators",
      summary:
        "Use arithmetic, comparison, and logical operators to evaluate conditions and thresholds.",
      minutes: 16,
      objectives: [
        "Use //, %, and ** alongside standard arithmetic",
        "Combine boolean conditions with and, or, and not",
        "Compare values with ==, !=, <, <=, >, and >=",
      ],
      sections: [
        {
          heading: "Arithmetic and modulo",
          paragraphs: [
            "Integer division (`//`) and modulo (`%`) appear constantly in cryptography exercises, pagination, and byte alignment.",
          ],
          code: `total_bytes = 515\nblocks = total_bytes // 64\nremainder = total_bytes % 64\nprint(f"Blocks: {blocks}, Remainder: {remainder}")`,
        },
        {
          heading: "Boolean expressions",
          paragraphs: [
            "Logical operators evaluate truthiness and help express security rules clearly.",
          ],
          code: `failed_attempts = 6\nis_locked = failed_attempts >= 5 and not False\nprint("Account locked:", is_locked)`,
        },
      ],
      lab: {
        title: "Evaluate threshold rules",
        steps: [
          "Write a script that computes `total_seconds = 3725` into hours, minutes, and remaining seconds using `//` and `%`.",
          "Add a boolean expression checking whether `failed_attempts >= 5`.",
        ],
        expectedOutcome:
          "The script prints `1h 2m 5s` and evaluates the threshold boolean accurately.",
      },
      check: {
        question: "What does `17 % 5` evaluate to in Python?",
        options: ["3", "2", "3.4", "12"],
        correctIndex: 1,
        explanation:
          "The modulo operator `%` returns the remainder after division: 17 divided by 5 is 3 with a remainder of 2.",
      },
    },
    {
      slug: "conditionals-and-logic",
      title: "Conditionals and Decision Logic",
      summary:
        "Branch program execution cleanly using if, elif, and else statements.",
      minutes: 18,
      objectives: [
        "Write multi-branch if/elif/else checks",
        "Guard against invalid inputs early",
        "Avoid deeply nested conditionals",
      ],
      sections: [
        {
          heading: "Classifying events by severity",
          paragraphs: [
            "Conditionals let your script react differently depending on status codes, port numbers, or severity labels.",
          ],
          code: `status = 403\nif status >= 500:\n    level = "CRITICAL"\nelif status >= 400:\n    level = "WARNING"\nelse:\n    level = "OK"\nprint(level)`,
        },
      ],
      lab: {
        title: "Build a port classifier",
        steps: [
          "Create `classify_port.py` that inspects a `port` variable.",
          "Print `'Well-known port'` for `1..1023`, `'Registered port'` for `1024..49151`, and `'Dynamic/Invalid'` otherwise.",
        ],
        expectedOutcome:
          "Testing ports 22, 8080, and 70000 prints the expected classification for each.",
      },
      check: {
        question: "In an `if / elif / else` chain, how many branches can execute for a single evaluation?",
        options: [
          "All branches whose conditions are true",
          "At most one branch — the first matching condition",
          "Always two branches",
          "Only the `else` branch",
        ],
        correctIndex: 1,
        explanation:
          "Python evaluates conditions top-to-bottom and runs only the first branch that evaluates to True.",
      },
    },
    {
      slug: "loops-and-iteration",
      title: "Loops and Iteration",
      summary:
        "Process collections and repeated tasks with for loops, range(), enumerate(), and while loops.",
      minutes: 19,
      objectives: [
        "Iterate over lists and ranges using for loops",
        "Track indices cleanly with enumerate()",
        "Control loop termination with break and continue",
      ],
      sections: [
        {
          heading: "Scanning a sequence of items",
          paragraphs: [
            "`for` loops iterate directly over items in a sequence. Pair with `enumerate()` when you also need line numbers.",
          ],
          code: `ports = [22, 80, 443, 8080]\nfor idx, port in enumerate(ports, start=1):\n    print(f"#{idx}: checking port {port}")`,
        },
      ],
      lab: {
        title: "Filter suspicious entries in a loop",
        steps: [
          "Create a list of 5 sample HTTP status codes `[200, 401, 200, 500, 403]`.",
          "Loop through with `enumerate(start=1)` and print only entries where `code >= 400`.",
        ],
        expectedOutcome:
          "Only entries 2, 4, and 5 (401, 500, 403) are printed with their line numbers.",
      },
      check: {
        question: "What does `continue` do inside a Python loop?",
        options: [
          "Exits the entire loop immediately",
          "Skips the rest of the current iteration and moves to the next one",
          "Restarts the whole script from line 1",
          "Pauses execution for 1 second",
        ],
        correctIndex: 1,
        explanation:
          "`continue` jumps straight to the next iteration, whereas `break` exits the loop completely.",
      },
    },
    {
      slug: "functions-and-scope",
      title: "Functions, Parameters, and Scope",
      summary:
        "Encapsulate reusable logic in functions with typed parameters, return values, and clear scope.",
      minutes: 20,
      objectives: [
        "Define functions with parameters and default values",
        "Return values instead of relying solely on print()",
        "Understand local vs module-level variable scope",
      ],
      sections: [
        {
          heading: "Small, testable functions",
          paragraphs: [
            "Breaking scripts into small functions with explicit inputs and return values makes them easy to test and reuse across projects.",
          ],
          code: `def is_privileged_port(port: int) -> bool:\n    return 1 <= port <= 1023\n\nprint(is_privileged_port(22))\nprint(is_privileged_port(8443))`,
        },
      ],
      lab: {
        title: "Extract a reusable parser function",
        steps: [
          "Write a function `extract_ip(line: str) -> str | None` that returns the IP field from `'SRC=10.0.0.5 PROTO=TCP'`.",
          "Test it on both a valid line and an empty string.",
        ],
        expectedOutcome:
          "The function returns `'10.0.0.5'` for the valid line and `None` when no `SRC=` token exists.",
      },
      check: {
        question: "What does a Python function return if it finishes without executing a `return` statement?",
        options: ["0", "False", "None", "An empty string"],
        correctIndex: 2,
        explanation:
          "Functions without an explicit `return` value implicitly return `None`.",
      },
    },
    {
      slug: "lists-tuples-and-sets",
      title: "Lists, Tuples, and Sets",
      summary:
        "Choose the right collection for ordered sequences, immutable records, and deduplicated memberships.",
      minutes: 20,
      objectives: [
        "Create and mutate lists with append(), slicing, and comprehensions",
        "Use tuples for fixed multi-field records",
        "Use sets for fast deduplication and membership checks",
      ],
      sections: [
        {
          heading: "Deduplicating indicators with sets",
          paragraphs: [
            "When collecting IP addresses or domains from logs, converting to a `set` removes duplicates and supports fast `in` lookups.",
          ],
          code: `seen_ips = ["10.0.0.2", "10.0.0.5", "10.0.0.2", "10.0.0.9"]\nunique_ips = sorted(set(seen_ips))\nprint(unique_ips)`,
        },
      ],
      lab: {
        title: "Deduplicate and sort hostnames",
        steps: [
          "Start with a list containing duplicate domain names.",
          "Deduplicate using `set()`, sort alphabetically, and print the count before and after.",
        ],
        expectedOutcome:
          "The output shows unique sorted hostnames with accurate counts.",
      },
      check: {
        question: "Which built-in collection automatically enforces unique elements?",
        options: ["list", "tuple", "set", "str"],
        correctIndex: 2,
        explanation:
          "A `set` stores only unique hashable items and provides O(1) average-case membership checks.",
      },
    },
    {
      slug: "dictionaries-and-lookups",
      title: "Dictionaries and Frequency Counting",
      summary:
        "Map keys to values with dictionaries for fast lookups, configuration tables, and event counting.",
      minutes: 20,
      objectives: [
        "Read and update dictionary keys safely with .get()",
        "Iterate over .items() cleanly",
        "Count occurrences of events or IP addresses",
      ],
      sections: [
        {
          heading: "Counting failed logins per IP",
          paragraphs: [
            "Dictionaries (`dict`) map unique keys to values. Using `counts.get(ip, 0) + 1` avoids `KeyError` on first-seen keys.",
          ],
          code: `events = ["10.0.0.4", "10.0.0.8", "10.0.0.4", "10.0.0.4"]\ncounts: dict[str, int] = {}\nfor ip in events:\n    counts[ip] = counts.get(ip, 0) + 1\n\nfor ip, total in counts.items():\n    print(f"{ip} -> {total}")`,
        },
      ],
      lab: {
        title: "Build a service-port lookup table",
        steps: [
          "Create a dictionary mapping `{22: 'SSH', 80: 'HTTP', 443: 'HTTPS'}`.",
          "Look up ports `22` and `3306` using `.get(port, 'Unknown')`.",
        ],
        expectedOutcome:
          "Port 22 prints `'SSH'` and port 3306 safely prints `'Unknown'` without raising `KeyError`.",
      },
      check: {
        question: "Why is `d.get(key, 0)` preferred over `d[key]` when a key might be missing?",
        options: [
          "It sorts the dictionary automatically",
          "It returns the default value instead of raising KeyError",
          "It converts the key to an integer",
          "It deletes missing keys",
        ],
        correctIndex: 1,
        explanation:
          "`.get(key, default)` safely returns `default` when `key` is absent instead of crashing with `KeyError`.",
      },
    },
    {
      slug: "reading-and-writing-files",
      title: "Reading and Writing Files Safely",
      summary:
        "Use pathlib and `with open(...)` context managers to read logs and write reports reliably.",
      minutes: 18,
      objectives: [
        "Open files using `with open(...)` so handles always close",
        "Build cross-platform paths with `pathlib.Path`",
        "Read line-by-line to keep memory usage low",
      ],
      sections: [
        {
          heading: "Context managers and pathlib",
          paragraphs: [
            "Using `with open(...)` guarantees the file descriptor is closed even if an error occurs mid-read.",
          ],
          code: `from pathlib import Path\n\nlog_path = Path("sample.log")\nlog_path.write_text("INFO startup complete\\nWARN retry\\n", encoding="utf-8")\n\nwith log_path.open("r", encoding="utf-8") as handle:\n    for line in handle:\n        if "WARN" in line:\n            print(line.strip())`,
        },
      ],
      lab: {
        title: "Filter a practice log file",
        steps: [
          "Create `sample.log` with 6 lines mixing `INFO`, `WARN`, and `ERROR`.",
          "Read it line-by-line and write only `WARN`/`ERROR` lines to `alerts.log`.",
        ],
        expectedOutcome:
          "`alerts.log` contains only the warning and error lines from `sample.log`.",
      },
      check: {
        question: "What is the primary benefit of opening a file with a `with` statement?",
        options: [
          "It encrypts the file contents",
          "It automatically closes the file when the block exits",
          "It converts the file to JSON",
          "It makes the file read-only",
        ],
        correctIndex: 1,
        explanation:
          "A `with` context manager ensures the file is properly closed when leaving the block, even if an exception occurs.",
      },
    },
    {
      slug: "parsing-json-and-logs",
      title: "Parsing JSON and Structured Logs",
      summary:
        "Decode JSON telemetry with the `json` module and extract structured fields for analysis.",
      minutes: 20,
      objectives: [
        "Parse JSON strings and files using json.loads() and json.load()",
        "Serialize Python dicts to formatted JSON with json.dumps()",
        "Safely access nested keys in structured events",
      ],
      sections: [
        {
          heading: "Working with JSON telemetry",
          paragraphs: [
            "Modern APIs, cloud audit logs, and security scanners emit JSON. Python's built-in `json` module maps JSON objects directly to dictionaries.",
          ],
          code: `import json\n\npayload = '{"service": "auth", "status": "ok", "alerts": 0}'\ndata = json.loads(payload)\nprint(data["service"], data.get("alerts", 0))`,
        },
      ],
      lab: {
        title: "Summarize a JSON event list",
        steps: [
          "Create a JSON array string of 3 simulated alert objects with `severity` and `source`.",
          "Parse it with `json.loads()` and count how many have `severity == 'high'`.",
        ],
        expectedOutcome:
          "The script outputs the exact count of high-severity events.",
      },
      check: {
        question: "Which function parses a JSON-formatted string into Python objects?",
        options: ["json.dumps()", "json.loads()", "json.write()", "json.encode()"],
        correctIndex: 1,
        explanation:
          "`json.loads()` ('load string') parses a JSON string into Python dicts/lists; `json.dumps()` serializes back to a string.",
      },
    },
    {
      slug: "modules-and-standard-library",
      title: "Modules and the Standard Library",
      summary:
        "Leverage built-in Python modules including hashlib, datetime, re, and ipaddress.",
      minutes: 19,
      objectives: [
        "Import and use standard-library modules cleanly",
        "Compute SHA-256 digests with hashlib",
        "Validate IPv4/IPv6 addresses with ipaddress",
      ],
      sections: [
        {
          heading: "Hashing and IP validation",
          paragraphs: [
            "Before installing third-party packages, check Python's standard library—`hashlib`, `ipaddress`, `re`, and `datetime` cover many core security tasks.",
          ],
          code: `import hashlib\nimport ipaddress\n\ndigest = hashlib.sha256(b"cyber-nexus").hexdigest()\nip = ipaddress.ip_address("192.168.1.10")\nprint(digest[:16], ip.is_private)`,
        },
      ],
      lab: {
        title: "Verify file integrity with hashlib",
        steps: [
          "Write a script that hashes the bytes of `sample.log` using `hashlib.sha256`.",
          "Print the hex digest and validate an IP address with `ipaddress.ip_address()`.",
        ],
        expectedOutcome:
          "A 64-character SHA-256 hex digest and `is_private` boolean are printed.",
      },
      check: {
        question: "Which standard-library module computes SHA-256 digests?",
        options: ["hashlib", "ipaddress", "pathlib", "csv"],
        correctIndex: 0,
        explanation:
          "`hashlib` provides cryptographic hash algorithms including SHA-256, SHA-512, and BLAKE2.",
      },
    },
    {
      slug: "error-handling-and-cli-args",
      title: "Error Handling and CLI Arguments",
      summary:
        "Handle runtime failures gracefully with try/except and accept command-line flags via argparse.",
      minutes: 20,
      objectives: [
        "Catch specific exceptions with try/except blocks",
        "Parse command-line options cleanly with argparse",
        "Return meaningful exit codes and user-friendly messages",
      ],
      sections: [
        {
          heading: "Defensive exception handling",
          paragraphs: [
            "Catch specific exceptions like `FileNotFoundError` or `ValueError` rather than bare `except:`, so unexpected bugs are never silently hidden.",
          ],
          code: `import argparse\nfrom pathlib import Path\n\nparser = argparse.ArgumentParser(description="Inspect a local log file")\nparser.add_argument("path", help="Path to log file")\nargs = parser.parse_args()\n\ntry:\n    text = Path(args.path).read_text(encoding="utf-8")\n    print(f"Lines: {len(text.splitlines())}")\nexcept FileNotFoundError:\n    print("Error: specified file does not exist.")`,
        },
      ],
      lab: {
        title: "Add CLI flags and error handling",
        steps: [
          "Create `line_count.py` using `argparse` to accept a file path.",
          "Test it with an existing file and a missing file path to verify the error message.",
        ],
        expectedOutcome:
          "Existing files print their line count; missing files print a clear error without a traceback.",
      },
      check: {
        question: "Why should you catch specific exceptions (like `FileNotFoundError`) instead of a bare `except:`?",
        options: [
          "Specific exceptions run 10x faster",
          "Bare `except:` can hide unrelated bugs and interrupt signals like KeyboardInterrupt",
          "Python forbids bare `except:` in files",
          "Specific exceptions automatically retry the operation",
        ],
        correctIndex: 1,
        explanation:
          "Catching specific exceptions avoids masking unexpected programming errors or system interrupts.",
      },
    },
    {
      slug: "building-a-log-scanner-script",
      title: "Capstone: Building a Defensive Log Scanner",
      summary:
        "Combine functions, dictionaries, pathlib, argparse, and error handling into a complete local log analyzer.",
      minutes: 25,
      objectives: [
        "Structure a multi-function CLI script with main() guard",
        "Summarize alert counts by severity and source IP",
        "Export a structured JSON summary report",
      ],
      sections: [
        {
          heading: "Putting everything together",
          paragraphs: [
            "A well-structured script separates argument parsing, file reading, analysis, and output formatting into focused functions.",
          ],
          code: `import json\nfrom pathlib import Path\n\ndef analyze_lines(lines: list[str]) -> dict[str, int]:\n    summary: dict[str, int] = {"INFO": 0, "WARN": 0, "ERROR": 0}\n    for line in lines:\n        for level in summary:\n            if line.startswith(level):\n                summary[level] += 1\n    return summary\n\nif __name__ == "__main__":\n    sample = ["INFO boot", "WARN disk 80%", "ERROR auth fail"]\n    print(json.dumps(analyze_lines(sample), indent=2))`,
        },
      ],
      lab: {
        title: "Run and export your log scanner report",
        steps: [
          "Combine `argparse`, `Path`, `analyze_lines()`, and `json.dumps()` into `log_scanner.py`.",
          "Run it against your practice `sample.log` and write the JSON summary to `report.json`.",
        ],
        expectedOutcome:
          "`report.json` contains accurate counts for INFO, WARN, and ERROR entries.",
      },
      check: {
        question: "What is the purpose of `if __name__ == \"__main__\":` in a Python script?",
        options: [
          "It compiles the script into machine code",
          "It runs the block only when executed directly, not when imported as a module",
          "It defines a class constructor",
          "It enables multi-threading",
        ],
        correctIndex: 1,
        explanation:
          "The `__main__` guard lets other scripts import your functions without triggering CLI execution.",
      },
    },
  ],
};
