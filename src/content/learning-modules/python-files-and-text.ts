import type { LearningModulePath } from "@/content/learning-modules/types";

export const pythonFilesAndText: LearningModulePath = {
  slug: "python-files-and-text",
  title: "Python Files and Text",
  level: "beginner",
  category: "Programming",
  summary:
    "Read and process text, CSV, and JSON files, then extract patterns from structured data.",
  description:
    "Security analysts and engineers spend a lot of time turning messy logs, configuration files, CSV exports, and JSON API responses into clean answers. This path teaches safe file handling with pathlib, structured parsing, and regular expressions.",
  prerequisites: ["Python Basics"],
  outcomes: [
    "Read and write files safely using pathlib and context managers",
    "Parse and filter CSV and JSON datasets without fragile string splitting",
    "Extract IP addresses, timestamps, and tokens with Python's re module",
    "Build a reusable log-summary script",
  ],
  labSafety:
    "Run all file-parsing and regex exercises on synthetic sample files inside /tmp or a local lab directory.",
  modules: [
    {
      slug: "safe-file-io-and-paths",
      title: "Safe File I/O & Paths",
      description:
        "Handle file paths portably and stream large files line by line.",
      lessonSlugs: [
        "pathlib-and-context-managers",
        "streaming-large-text-files",
        "string-cleaning-and-splitting",
      ],
    },
    {
      slug: "structured-formats-csv-and-json",
      title: "Structured Formats (CSV & JSON)",
      description:
        "Parse tabular and nested data using Python's standard library.",
      lessonSlugs: [
        "csv-reader-and-dictreader",
        "json-loads-dumps-and-files",
        "nested-json-and-safe-lookups",
      ],
    },
    {
      slug: "pattern-extraction-and-reporting",
      title: "Pattern Extraction & Reporting",
      description:
        "Extract indicators from text with regex and aggregate findings.",
      lessonSlugs: [
        "regex-basics-with-re",
        "named-capture-groups",
        "counting-and-grouping-with-collections",
        "log-parser-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "pathlib-and-context-managers",
      title: "Portable Paths with pathlib & with open()",
      summary:
        "Use Path objects and context managers so files always close cleanly across OSes.",
      minutes: 12,
      objectives: [
        "Construct cross-platform file paths with pathlib.Path",
        "Open files with explicit encoding='utf-8' inside a with block",
      ],
      sections: [
        {
          heading: "Why pathlib Replaces Manual String Paths",
          paragraphs: [
            "Joining paths with '+' or hardcoded '/' breaks across Windows and POSIX systems. pathlib.Path handles separators automatically and provides .exists(), .is_file(), .suffix, and .read_text().",
            "Always use a with open(..., encoding='utf-8') block so file descriptors are closed automatically even if an exception occurs.",
          ],
          code: `from pathlib import Path\n\nlog_path = Path("samples") / "auth.log"\nif log_path.exists():\n    with log_path.open("r", encoding="utf-8") as fh:\n        first_line = fh.readline().strip()`,
        },
      ],
      lab: {
        title: "Create and Read a Sample File with Path",
        steps: [
          "Use Path('/tmp/cnx_sample.txt').write_text('hello\\nworld\\n', encoding='utf-8') in Python.",
          "Read it back with a with Path('/tmp/cnx_sample.txt').open(encoding='utf-8') block and print each line stripped.",
        ],
        expectedOutcome: "Clean file creation and context-managed reading.",
      },
      check: {
        question: "What is the main advantage of opening a file with a 'with' statement?",
        options: [
          "It compresses the file automatically",
          "It guarantees the file handle is closed when exiting the block, even on error",
          "It skips UTF-8 decoding",
          "It makes the file read-only on disk",
        ],
        correctIndex: 1,
        explanation:
          "Context managers ensure deterministic cleanup and close file handles even when exceptions occur.",
      },
    },
    {
      slug: "streaming-large-text-files",
      title: "Streaming Large Files Line by Line",
      summary:
        "Process multi-gigabyte log files in constant memory by iterating file objects directly.",
      minutes: 12,
      objectives: [
        "Avoid .read() or .readlines() on large files",
        "Use enumerate(fh, start=1) to track line numbers while streaming",
      ],
      sections: [
        {
          heading: "Memory-Safe Iteration",
          paragraphs: [
            "Calling .read() loads the entire file into RAM at once. Iterating directly over a file object (for line_no, line in enumerate(fh, 1):) reads one line at a time, keeping memory usage flat even on huge log archives.",
          ],
          code: `def count_errors(path):\n    hits = 0\n    with open(path, "r", encoding="utf-8", errors="replace") as fh:\n        for line in fh:\n            if "ERROR" in line:\n                hits += 1\n    return hits`,
        },
      ],
      lab: {
        title: "Stream and Filter Lines",
        steps: [
          "Write 100 lines to /tmp/stream_test.log where every 10th line contains 'WARN'.",
          "Stream the file with enumerate(fh, 1) and print only line numbers containing 'WARN'.",
        ],
        expectedOutcome: "Only matching line numbers printed using constant memory.",
      },
      check: {
        question:
          "Which approach uses the least memory when scanning a 2 GB log file?",
        options: [
          "fh.read().splitlines()",
          "fh.readlines()",
          "Iterating directly with 'for line in fh:'",
          "Loading into a Python list first",
        ],
        correctIndex: 2,
        explanation:
          "Iterating directly over the file object yields one line at a time without loading the full file.",
      },
    },
    {
      slug: "string-cleaning-and-splitting",
      title: "Normalizing Whitespace & Safe Splitting",
      summary:
        "Clean trailing newlines, irregular spacing, and key=value pairs reliably.",
      minutes: 12,
      objectives: [
        "Distinguish .split() (arbitrary whitespace) from .split(' ')",
        "Use maxsplit=1 and .partition('=') for key=value fields",
      ],
      sections: [
        {
          heading: "Avoid Brittle Splitting",
          paragraphs: [
            "Calling .split(' ') on a log line with double spaces produces empty strings. Calling .split() with no argument collapses runs of whitespace cleanly.",
            "When parsing key=value pairs where the value itself might contain '=', use line.partition('=') or line.split('=', 1) so the value is never truncated.",
          ],
          code: `entry = "  user=alice  token=abc==  "\nfor part in entry.strip().split():\n    key, _, val = part.partition("=")\n    print(key, "->", val)`,
        },
      ],
      lab: {
        title: "Parse Key-Value Pairs Safely",
        steps: [
          "Split 'host=web01 note=a=b=c status=200' using .split().",
          "Extract each key and value using .partition('=') and verify note preserves 'a=b=c'.",
        ],
        expectedOutcome: "Intact key-value dictionary including embedded '='.",
      },
      check: {
        question: "What does 'token=abc=='.partition('=') return?",
        options: [
          "['token', 'abc', '', '']",
          "('token', '=', 'abc==')",
          "('token', 'abc')",
          "Raises ValueError",
        ],
        correctIndex: 1,
        explanation:
          "partition('=') splits only on the first '=' and returns a 3-tuple (before, sep, after).",
      },
    },
    {
      slug: "csv-reader-and-dictreader",
      title: "Reading & Writing CSV with DictReader",
      summary:
        "Parse comma-separated exports accurately even when fields contain commas or quotes.",
      minutes: 14,
      objectives: [
        "Use csv.DictReader to access columns by header name",
        "Write clean CSV reports with newline='' and csv.DictWriter",
      ],
      sections: [
        {
          heading: "Never Parse CSV with .split(',')",
          paragraphs: [
            "Real CSV files quote fields that contain commas, such as \"Hyderabad, IN\". Naive line.split(',') breaks immediately on quoted commas.",
            "csv.DictReader handles quoting and maps each row to a dictionary keyed by column headers. When writing CSVs in Python, always pass newline='' to open() to prevent blank lines on Windows.",
          ],
          code: `import csv\nimport io\n\nsample = 'host,location\\nnode1,"Hyderabad, IN"\\n'\nfor row in csv.DictReader(io.StringIO(sample)):\n    print(row["host"], "|", row["location"])`,
        },
      ],
      lab: {
        title: "Filter a Sample CSV with DictReader",
        steps: [
          "Use io.StringIO with a 3-row CSV containing a quoted comma in one column.",
          "Iterate with csv.DictReader and print rows matching a specific column value.",
        ],
        expectedOutcome: "Quoted commas preserved inside a single column value.",
      },
      check: {
        question: "Why should you use csv.DictReader instead of line.split(',')?",
        options: [
          "DictReader is only for JSON files",
          "DictReader handles quoted commas, escaping, and maps columns by header name",
          "line.split(',') skips the first column",
          "DictReader encrypts the CSV output",
        ],
        correctIndex: 1,
        explanation:
          "csv.DictReader implements RFC-style CSV quoting and gives readable header-keyed dictionaries.",
      },
    },
    {
      slug: "json-loads-dumps-and-files",
      title: "Working with JSON & JSON Lines",
      summary:
        "Deserialize API responses and newline-delimited JSON logs safely.",
      minutes: 14,
      objectives: [
        "Distinguish json.load/dump (files) from json.loads/dumps (strings)",
        "Parse JSON Lines (.jsonl) files one event per line",
      ],
      sections: [
        {
          heading: "JSON vs. JSONL",
          paragraphs: [
            "Security tools and cloud logs often emit JSON Lines (.jsonl / .ndjson), where every line is an independent JSON object rather than one giant array.",
            "Use json.loads(line) inside a streaming file loop to process millions of JSON events without loading the entire file.",
          ],
          code: `import json\n\nlines = ['{"event":"login","ok":true}', '{"event":"scan","ok":false}']\nevents = [json.loads(item) for item in lines]\nprint(json.dumps(events, indent=2))`,
        },
      ],
      lab: {
        title: "Parse and Pretty-Print JSONL",
        steps: [
          "Parse a 3-line JSONL string into Python dicts using json.loads().",
          "Filter for events where ok is False and serialize the summary with json.dumps(..., indent=2).",
        ],
        expectedOutcome: "Filtered JSON summary formatted cleanly.",
      },
      check: {
        question: "What is the difference between json.load() and json.loads()?",
        options: [
          "json.load() reads from a file-like object; json.loads() parses a string",
          "json.loads() is only for lists",
          "json.load() writes JSON to disk",
          "There is no difference",
        ],
        correctIndex: 0,
        explanation:
          "The 's' in loads/dumps stands for string, while load/dump operate on file-like streams.",
      },
    },
    {
      slug: "nested-json-and-safe-lookups",
      title: "Safe Lookups in Nested JSON",
      summary:
        "Navigate optional or missing JSON keys without crashing on KeyError.",
      minutes: 13,
      objectives: [
        "Use .get() with sensible defaults for optional nested objects",
        "Handle missing keys and unexpected null values defensively",
      ],
      sections: [
        {
          heading: "Defensive Dictionary Access",
          paragraphs: [
            "Real telemetry payloads frequently omit optional fields or set them to null (None in Python). Chaining record['user']['ip'] crashes the whole pipeline on a single incomplete event.",
            "Using (record.get('user') or {}).get('ip', 'unknown') safely handles both missing keys and explicit null values.",
          ],
          code: `events = [{"id": 1, "user": None}, {"id": 2, "user": {"ip": "10.0.0.5"}}]\nfor ev in events:\n    ip = (ev.get("user") or {}).get("ip", "unknown")\n    print(ev["id"], ip)`,
        },
      ],
      lab: {
        title: "Guard Against Null Nested Objects",
        steps: [
          "Create a list of 3 dicts where one lacks 'meta', one has 'meta': None, and one has 'meta': {'score': 9}.",
          "Extract score safely with a default of 0 without raising AttributeError or KeyError.",
        ],
        expectedOutcome: "All 3 records processed without exceptions.",
      },
      check: {
        question:
          "Why can record.get('user', {}).get('ip') still fail if JSON contains {\"user\": null}?",
        options: [
          "dict.get() ignores null",
          "Because 'user' key exists with value None, so .get('user', {}) returns None instead of {}",
          "JSON does not support null",
          "It returns a list instead of a dict",
        ],
        correctIndex: 1,
        explanation:
          "When the key exists with value None, .get(key, {}) returns None, and calling .get() on None raises AttributeError.",
      },
    },
    {
      slug: "regex-basics-with-re",
      title: "Pattern Matching with Python's re Module",
      summary:
        "Compile regular expressions and extract structured tokens from raw text.",
      minutes: 15,
      objectives: [
        "Use raw strings r'...' and re.compile() for readable patterns",
        "Distinguish re.search(), re.match(), and re.findall()",
      ],
      sections: [
        {
          heading: "Searching vs. Matching",
          paragraphs: [
            "In Python, re.match() only checks the beginning of the string, which surprises beginners. Use re.search() to find the first match anywhere, or re.findall() / re.finditer() to collect all matches.",
            "Always prefix regex patterns with r'...' (raw string) so backslashes like \\d and \\s are passed directly to the regex engine.",
          ],
          code: `import re\n\nIP_RE = re.compile(r"\\b\\d{1,3}(?:\\.\\d{1,3}){3}\\b")\nlog = "Accepted connection from 192.168.1.40 via 10.0.0.2"\nprint(IP_RE.findall(log))`,
        },
      ],
      lab: {
        title: "Extract IPv4-Shaped Tokens",
        steps: [
          "Compile a raw regex for IPv4-shaped tokens and run .findall() on a sample log line.",
          "Validate each extracted match with ipaddress.ip_address() to reject invalid octets like 999.1.2.3.",
        ],
        expectedOutcome: "Valid IPv4 addresses extracted and verified.",
      },
      check: {
        question: "Why should regex patterns in Python use raw strings like r'\\d+'?",
        options: [
          "Raw strings run 10x faster",
          "Raw strings prevent Python from interpreting backslashes as string escape sequences first",
          "re.compile rejects normal strings",
          "Raw strings automatically anchor to ^ and $",
        ],
        correctIndex: 1,
        explanation:
          "Raw strings pass backslashes literally to the regex engine rather than interpreting \\n, \\t, or \\d as Python escapes.",
      },
    },
    {
      slug: "named-capture-groups",
      title: "Named Capture Groups & re.finditer",
      summary:
        "Turn unstructured log lines into clean dictionaries using (?P<name>...).",
      minutes: 15,
      objectives: [
        "Define named groups (?P<name>...) inside a compiled regex",
        "Extract structured dicts using match.groupdict()",
      ],
      sections: [
        {
          heading: "Self-Documenting Regexes",
          paragraphs: [
            "Numbered groups like match.group(3) become unreadable as patterns grow. Named capture groups (?P<user>\\w+) let you call match.groupdict() and get an instant dictionary.",
          ],
          code: `import re\n\nLINE_RE = re.compile(r"(?P<ts>\\S+)\\s+user=(?P<user>\\w+)\\s+code=(?P<code>\\d+)")\nm = LINE_RE.search("2026-01-10T12:00Z user=alex code=401")\nif m:\n    print(m.groupdict())`,
        },
      ],
      lab: {
        title: "Parse Structured Log Lines with groupdict()",
        steps: [
          "Write a compiled pattern with named groups ts, method, path, and status.",
          "Parse 3 sample HTTP log lines and print m.groupdict() for each.",
        ],
        expectedOutcome: "Clean dictionaries produced from raw log lines.",
      },
      check: {
        question: "What does match.groupdict() return for a pattern with (?P<ip>...) and (?P<port>...)?",
        options: [
          "A tuple of strings",
          "A dictionary mapping 'ip' and 'port' to their matched substrings",
          "A list of all regex patterns",
          "An integer count of groups",
        ],
        correctIndex: 1,
        explanation:
          "groupdict() returns a dict mapping each named capture group to its matched substring.",
      },
    },
    {
      slug: "counting-and-grouping-with-collections",
      title: "Summarizing Data with Counter & defaultdict",
      summary:
        "Aggregate frequencies and group events without boilerplate dictionary checks.",
      minutes: 13,
      objectives: [
        "Rank top occurrences with collections.Counter.most_common()",
        "Group records by key using collections.defaultdict(list)",
      ],
      sections: [
        {
          heading: "Fast Aggregation",
          paragraphs: [
            "collections.Counter counts hashable items in one line and provides .most_common(n) for top-N summaries. defaultdict(list) lets you append to a group without checking if the key already exists.",
          ],
          code: `from collections import Counter, defaultdict\n\nevents = [("10.0.0.1", "401"), ("10.0.0.2", "200"), ("10.0.0.1", "401")]\ncounts = Counter(ip for ip, _ in events)\nby_ip = defaultdict(list)\nfor ip, code in events:\n    by_ip[ip].append(code)\nprint(counts.most_common(2), dict(by_ip))`,
        },
      ],
      lab: {
        title: "Top Talkers Summary",
        steps: [
          "Create a list of 10 (ip, status) tuples and count IP frequencies with Counter.",
          "Group status codes per IP with defaultdict(list) and print the top 2 IPs.",
        ],
        expectedOutcome: "Ranked IP summary and grouped status codes.",
      },
      check: {
        question: "What does Counter(['a', 'b', 'a']).most_common(1) return?",
        options: ["'a'", "[('a', 2)]", "{'a': 2}", "2"],
        correctIndex: 1,
        explanation:
          "most_common(n) returns a list of (item, count) tuples ordered from highest count to lowest.",
      },
    },
    {
      slug: "log-parser-capstone",
      title: "Log Summary Pipeline Capstone",
      summary:
        "Combine streaming file I/O, named regexes, Counter, and JSON output into a small analyzer.",
      minutes: 18,
      objectives: [
        "Stream a log file and parse matching lines with named capture groups",
        "Emit a structured JSON summary report of status counts and top sources",
      ],
      sections: [
        {
          heading: "End-to-End Text Pipeline",
          paragraphs: [
            "A clean log-analysis script separates I/O, line parsing, and aggregation. Streaming keeps memory constant, named groups keep parsing readable, and JSON output lets downstream dashboards or scripts consume the results.",
          ],
          code: `import json, re\nfrom collections import Counter\n\nPAT = re.compile(r"ip=(?P<ip>\\S+)\\s+status=(?P<status>\\d+)")\nsample = ["ip=10.0.0.1 status=401", "ip=10.0.0.1 status=401", "ip=10.0.0.5 status=200"]\nstatus_counts = Counter()\nfor line in sample:\n    m = PAT.search(line)\n    if m:\n        status_counts[m.group("status")] += 1\nprint(json.dumps(status_counts, indent=2))`,
        },
      ],
      lab: {
        title: "Build and Run the Summary Script",
        steps: [
          "Write a sample 6-line log file in /tmp/access_sample.log and parse it by streaming.",
          "Output a JSON object containing total_lines, matched_lines, and top_ips.",
        ],
        expectedOutcome: "Valid JSON summary printed from streamed log input.",
      },
      check: {
        question:
          "Why is separating line parsing from file I/O good engineering practice?",
        options: [
          "It makes the file larger on disk",
          "You can unit-test the parser function directly on sample strings without needing files",
          "Python forbids regexes inside with blocks",
          "It disables UTF-8 decoding",
        ],
        correctIndex: 1,
        explanation:
          "Pure parsing functions are easy to test and reuse across files, stdin, or network streams.",
      },
    },
  ],
};
