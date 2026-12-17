import type { LearningModulePath } from "@/content/learning-modules/types";

export const serverSideInput: LearningModulePath = {
  slug: "server-side-input",
  title: "Server-Side Input",
  level: "intermediate",
  category: "Web Security",
  summary:
    "Examine input-handling boundaries involving commands, file paths, uploads, external requests, and templates.",
  description:
    "Beyond SQL and browsers, backend services pass user input to OS shells, filesystems, HTTP clients, XML parsers, and template engines. This path teaches how those boundaries break and how to harden each one.",
  prerequisites: ["Web Access", "Web Input", "Python Basics"],
  outcomes: [
    "Eliminate OS command injection by avoiding shell interpolation",
    "Prevent path traversal using canonical path resolution and base-directory checks",
    "Harden file uploads, SSRF-prone URL fetchers, and server-side templates",
    "Apply safe deserialization and XML parser configurations",
  ],
  labSafety:
    "Verify all server-side boundary patterns exclusively in local Python/Node test scripts or isolated lab containers.",
  modules: [
    {
      slug: "os-and-filesystem-boundaries",
      title: "OS & Filesystem Boundaries",
      description:
        "Keep user input out of shell interpreters and confined within safe directories.",
      lessonSlugs: [
        "command-execution-without-shell",
        "path-traversal-and-realpath",
        "symlink-and-archive-extraction-risks",
      ],
    },
    {
      slug: "uploads-and-outbound-requests",
      title: "Uploads & Outbound Requests",
      description:
        "Validate uploaded files safely and defend server-side URL fetchers against SSRF.",
      lessonSlugs: [
        "file-upload-type-and-storage",
        "serving-uploads-safely",
        "ssrf-concepts-and-internal-networks",
        "ssrf-defenses-and-dns-rebinding",
      ],
    },
    {
      slug: "templates-deserialization-and-parsers",
      title: "Templates, Deserialization & Parsers",
      description:
        "Avoid code execution in template engines, deserializers, and XML parsers.",
      lessonSlugs: [
        "server-side-template-boundaries",
        "safe-template-rendering",
        "unsafe-deserialization-vs-json",
        "xxe-and-xml-parser-hardening",
        "server-side-hardening-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "command-execution-without-shell",
      title: "Avoiding OS Command Injection",
      summary:
        "Replace shell string formatting with native APIs or argument-list subprocess calls.",
      minutes: 14,
      objectives: [
        "Explain how shell metacharacters (;, |, &&, $()) hijack shell=True commands",
        "Use native libraries or subprocess.run([...], shell=False)",
      ],
      sections: [
        {
          heading: "Prefer Native APIs Over Subprocesses",
          paragraphs: [
            "Before spawning an external command like ping or convert, check whether a native library exists. When you must invoke a binary, pass an argument array with shell=False so user input cannot inject extra commands.",
          ],
          code: `import subprocess\n\nhostname = "localhost"\n# Safe: argument list, no shell\nres = subprocess.run(["ping", "-c", "1", hostname], capture_output=True, text=True, timeout=3)`,
        },
      ],
      lab: {
        title: "Refactor a Shell Call to Argument List",
        steps: [
          "Compare subprocess.run(f'wc -l {name}', shell=True) vs. subprocess.run(['wc', '-l', '--', name]).",
          "Note how '--' also prevents filenames starting with '-' from being parsed as flags.",
        ],
        expectedOutcome: "Hardened subprocess call using argument array and '--'.",
      },
      check: {
        question: "Why add '--' before a user-supplied filename in a CLI argument list?",
        options: [
          "To enable shell expansion",
          "To signal end-of-options so filenames starting with '-' are not treated as command flags",
          "To run as root",
          "To ignore errors",
        ],
        correctIndex: 1,
        explanation:
          "POSIX tools treat '--' as end-of-flags, preventing argument injection via leading hyphens.",
      },
    },
    {
      slug: "path-traversal-and-realpath",
      title: "Path Traversal & Canonical Containment",
      summary:
        "Resolve paths with pathlib.Path.resolve() and verify containment inside the base directory.",
      minutes: 14,
      objectives: [
        "Explain why stripping '../' once fails against '....//'",
        "Use Path.resolve().is_relative_to(base_dir) in Python",
      ],
      sections: [
        {
          heading: "Canonicalize Then Check Containment",
          paragraphs: [
            "Naive string checks like filename.replace('../', '') fail against nested sequences like '....//'. Instead, resolve both the base directory and the joined target path to canonical absolute paths, then verify containment with target.is_relative_to(base_dir).",
          ],
          code: `from pathlib import Path\n\nBASE = Path("/tmp/public_docs").resolve()\ndef safe_join(user_name: str) -> Path:\n    target = (BASE / user_name).resolve()\n    if not target.is_relative_to(BASE):\n        raise ValueError("Path escapes base directory")\n    return target`,
        },
      ],
      lab: {
        title: "Test Path Containment in Python",
        steps: [
          "Create /tmp/public_docs and test safe_join('readme.txt') vs. safe_join('../../etc/passwd').",
          "Confirm the traversal attempt raises ValueError.",
        ],
        expectedOutcome: "Canonical containment check blocks traversal.",
      },
      check: {
        question: "Why is Path.resolve() + is_relative_to(base) better than replacing '../'?",
        options: [
          "It deletes parent directories",
          "It resolves all symlinks and '..' segments canonically before checking directory boundaries",
          "It is faster than string comparison",
          "It converts Windows paths to URLs",
        ],
        correctIndex: 1,
        explanation:
          "Canonical resolution collapses all traversal tricks and symlinks before enforcing the base-directory boundary.",
      },
    },
    {
      slug: "symlink-and-archive-extraction-risks",
      title: "Zip Slip & Symlink Extraction Risks",
      summary:
        "Inspect archive member paths before extracting user-uploaded ZIP or TAR files.",
      minutes: 14,
      objectives: [
        "Explain the Zip Slip vulnerability in archive extractors",
        "Validate every archive member path and reject symlinks before writing",
      ],
      sections: [
        {
          heading: "Never Blindly Extract Untrusted Archives",
          paragraphs: [
            "Archive entries can contain '../' in member filenames (Zip Slip) or symlinks pointing outside the extraction folder. Always check every member's resolved destination against the extraction root before writing bytes.",
          ],
          code: `from pathlib import Path\n\ndef check_member(dest_root: Path, member_name: str) -> Path:\n    out = (dest_root / member_name).resolve()\n    if not out.is_relative_to(dest_root.resolve()):\n        raise ValueError(f"Unsafe archive entry: {member_name}")\n    return out`,
        },
      ],
      lab: {
        title: "Validate Archive Member Names",
        steps: [
          "Test check_member(Path('/tmp/extract'), '../../evil.txt') in Python.",
          "Verify it rejects the path before any file is created.",
        ],
        expectedOutcome: "Unsafe archive member rejected cleanly.",
      },
      check: {
        question: "What is 'Zip Slip'?",
        options: [
          "Compressing an empty file",
          "An archive extraction flaw where member paths containing '../' write files outside the target directory",
          "A ZIP password-cracking tool",
          "Corrupted CRC32 headers",
        ],
        correctIndex: 1,
        explanation:
          "Zip Slip occurs when extractors join archive member names directly to an output directory without path-containment checks.",
      },
    },
    {
      slug: "file-upload-type-and-storage",
      title: "Hardening File Uploads",
      summary:
        "Validate file size, magic bytes, and generated storage names instead of trusting client filenames.",
      minutes: 15,
      objectives: [
        "Explain why client Content-Type and filenames cannot be trusted",
        "Store uploads with generated UUID filenames outside the web root",
      ],
      sections: [
        {
          heading: "Upload Defense Checklist",
          paragraphs: [
            "Never save an uploaded file under its original filename or inside an executable web directory. Enforce maximum byte size, verify file signatures (magic bytes) for expected formats like PNG/PDF, and store under a random UUID key.",
          ],
          code: `import uuid\nfrom pathlib import Path\n\nPNG_MAGIC = b"\\x89PNG\\r\\n\\x1a\\n"\ndef is_png(header: bytes) -> bool:\n    return header.startswith(PNG_MAGIC)\n\nsafe_key = f"{uuid.uuid4().hex}.png"`,
        },
      ],
      lab: {
        title: "Check Magic Bytes and Generate Safe Keys",
        steps: [
          "Test is_png() with b'\\x89PNG\\r\\n\\x1a\\n...' vs. b'<html>fake</html>'.",
          "Generate a UUID-based storage key independent of the user's filename.",
        ],
        expectedOutcome: "Fake extension rejected; safe storage key generated.",
      },
      check: {
        question: "Why should uploaded files be renamed to server-generated UUIDs?",
        options: [
          "UUIDs compress images",
          "It prevents path traversal, filename collisions, and executable extension tricks",
          "Browsers require UUID filenames",
          "It removes EXIF metadata automatically",
        ],
        correctIndex: 1,
        explanation:
          "Server-generated keys eliminate user-controlled path characters, overwrites, and dangerous extensions.",
      },
    },
    {
      slug: "serving-uploads-safely",
      title: "Serving User Uploads Safely",
      summary:
        "Use Content-Disposition, X-Content-Type-Options: nosniff, and separate origins.",
      minutes: 12,
      objectives: [
        "Prevent browser MIME sniffing with X-Content-Type-Options: nosniff",
        "Serve untrusted downloads from a separate sandboxed domain or Content-Disposition: attachment",
      ],
      sections: [
        {
          heading: "Download Headers Matter",
          paragraphs: [
            "If user-uploaded HTML or SVG files are served inline on your main origin, scripts inside them run with access to your domain's origin. Set X-Content-Type-Options: nosniff, Content-Disposition: attachment, and ideally serve user content from a separate storage domain.",
          ],
          code: `Content-Type: application/octet-stream\nContent-Disposition: attachment; filename="report.pdf"\nX-Content-Type-Options: nosniff`,
        },
      ],
      lab: {
        title: "Verify Download Response Headers",
        steps: [
          "Review the three response headers above and explain why SVG files can carry <script> tags.",
          "Check how Content-Disposition: attachment changes browser behavior.",
        ],
        expectedOutcome: "Clear understanding of safe download header policies.",
      },
      check: {
        question: "What does 'X-Content-Type-Options: nosniff' instruct the browser to do?",
        options: [
          "Ignore TLS errors",
          "Trust the declared Content-Type strictly instead of guessing/sniffing HTML or scripts from file bytes",
          "Cache responses forever",
          "Compress downloads with gzip",
        ],
        correctIndex: 1,
        explanation:
          "nosniff stops browsers from reinterpreting non-HTML responses as executable HTML or JavaScript.",
      },
    },
    {
      slug: "ssrf-concepts-and-internal-networks",
      title: "Server-Side Request Forgery (SSRF) Concepts",
      summary:
        "Understand how outbound URL-fetch features can expose internal or loopback services.",
      minutes: 14,
      objectives: [
        "Identify features prone to SSRF (webhooks, URL previews, PDF generators)",
        "Explain why loopback (127.0.0.1) and link-local metadata (169.254.169.254) are sensitive",
      ],
      sections: [
        {
          heading: "When the Server Becomes Your Proxy",
          paragraphs: [
            "If a backend fetches an arbitrary URL supplied by a user (such as an avatar URL or webhook endpoint), the request originates from inside the server's network perimeter—potentially reaching localhost admin ports or cloud metadata endpoints.",
          ],
          code: `# Sensitive internal IP ranges to block on user-supplied URLs:\n# 127.0.0.0/8 (loopback), 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.0.0/16`,
        },
      ],
      lab: {
        title: "Classify Public vs. Non-Public IPs",
        steps: [
          "Use Python's ipaddress.ip_address() to test 127.0.0.1, 169.254.169.254, 10.0.0.5, and 93.184.216.34.",
          "Inspect .is_private, .is_loopback, and .is_link_local on each.",
        ],
        expectedOutcome: "Accurate classification of internal/reserved IP addresses.",
      },
      check: {
        question: "Why is 169.254.169.254 commonly restricted in SSRF defenses?",
        options: [
          "It is the default DNS root server",
          "Cloud providers often expose instance metadata services on that link-local IP",
          "It is reserved for IPv6 multicast",
          "It is an invalid IPv4 address",
        ],
        correctIndex: 1,
        explanation:
          "Cloud VMs often serve instance metadata (and temporary credentials if unprotected) on 169.254.169.254.",
      },
    },
    {
      slug: "ssrf-defenses-and-dns-rebinding",
      title: "SSRF Defenses: Domain Allowlists & Resolved IP Checks",
      summary:
        "Defend outbound fetchers against redirects and DNS-rebinding tricks.",
      minutes: 15,
      objectives: [
        "Restrict schemes to https:// and prefer explicit domain allowlists",
        "Check the resolved IP address right before connecting and disable unsafe redirects",
      ],
      sections: [
        {
          heading: "Closing Bypass Gaps",
          paragraphs: [
            "Checking only the hostname string '127.0.0.1' fails against alternate IP notations (0x7f000001), HTTP 302 redirects to localhost, or DNS names that resolve to private IPs.",
            "Strong SSRF defense enforces https://, uses an allowlist of approved hosts when possible, resolves DNS once, verifies ip.is_global, connects to that validated IP, and disables automatic redirects.",
          ],
          code: `import ipaddress, socket\n\ndef is_public_host(host: str) -> bool:\n    infos = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)\n    return all(ipaddress.ip_address(info[4][0]).is_global for info in infos)`,
        },
      ],
      lab: {
        title: "Verify .is_global on Resolved Addresses",
        steps: [
          "Test ipaddress.ip_address('127.0.0.1').is_global and ipaddress.ip_address('::1').is_global in Python.",
          "Explain why disabling automatic HTTP redirects prevents redirect-based SSRF.",
        ],
        expectedOutcome: "Loopback/private IPs return is_global == False.",
      },
      check: {
        question: "Why should an SSRF-safe HTTP client disable or re-validate HTTP redirects?",
        options: [
          "Redirects break TLS",
          "An approved external URL could return a 302 redirect to http://127.0.0.1/ or 169.254.169.254",
          "Redirects double the payload size",
          "HTTP 302 is deprecated",
        ],
        correctIndex: 1,
        explanation:
          "Without redirect checks, an external server can bounce the backend client back into internal addresses.",
      },
    },
    {
      slug: "server-side-template-boundaries",
      title: "Server-Side Template Boundaries (SSTI)",
      summary:
        "Understand why user input must be passed as template data, never as template source code.",
      minutes: 14,
      objectives: [
        "Distinguish template code from template context variables",
        "Recognize why rendering user-controlled template strings is dangerous",
      ],
      sections: [
        {
          heading: "Template Source vs. Template Data",
          paragraphs: [
            "Template engines like Jinja2 evaluate expressions inside {{ ... }} and {% ... %}. If a developer concatenates user input into the template string before compiling it, user-supplied expressions get evaluated on the server.",
            "Always keep templates static on disk and pass user values strictly as context variables.",
          ],
          code: `# Unsafe: template = f"Hello {user_name}" -> render_template_string(template)\n# Safe:   render_template("hello.html", name=user_name)`,
        },
      ],
      lab: {
        title: "Audit Template Rendering Calls",
        steps: [
          "Compare f-string template construction vs. passing keyword context arguments.",
          "Identify why static template files prevent expression injection.",
        ],
        expectedOutcome: "Clear separation of template source and context data.",
      },
      check: {
        question: "What causes Server-Side Template Injection (SSTI)?",
        options: [
          "Using static HTML files",
          "Embedding untrusted user input directly into template source code instead of passing it as a data variable",
          "Enabling autoescaping",
          "Using JSON responses",
        ],
        correctIndex: 1,
        explanation:
          "When user input becomes part of the template syntax itself, the engine evaluates it as template expressions.",
      },
    },
    {
      slug: "safe-template-rendering",
      title: "Autoescaping & Sandboxed Rendering",
      summary:
        "Ensure template engines enable HTML autoescaping by default.",
      minutes: 12,
      objectives: [
        "Verify autoescape=True in template engine configuration",
        "Avoid marking untrusted user strings as 'safe' or raw HTML",
      ],
      sections: [
        {
          heading: "Keep Autoescaping Enabled",
          paragraphs: [
            "Modern template engines autoescape HTML variables by default, but raw/unsafe filters (like |safe or dangerouslySetInnerHTML) bypass that protection. Reserve raw rendering only for trusted, sanitized content.",
          ],
          code: `import html\n\ndef render_greeting(name: str) -> str:\n    return f"<p>Hello, {html.escape(name)}</p>"`,
        },
      ],
      lab: {
        title: "Verify Escaped Greeting Output",
        steps: [
          "Call render_greeting('<b>Alice</b>') in Python.",
          "Confirm the output contains &lt;b&gt; rather than raw HTML tags.",
        ],
        expectedOutcome: "Escaped safe HTML string.",
      },
      check: {
        question: "When is it safe to use a template's '|safe' or raw-HTML escape hatch?",
        options: [
          "On every user comment",
          "Only on trusted or strictly sanitized HTML, never on raw user input",
          "Whenever CSS is used",
          "On all URL query parameters",
        ],
        correctIndex: 1,
        explanation:
          "Bypassing autoescaping on untrusted input directly reintroduces XSS.",
      },
    },
    {
      slug: "unsafe-deserialization-vs-json",
      title: "Unsafe Deserialization vs. JSON",
      summary:
        "Understand why pickle and yaml.load() execute arbitrary objects and why JSON is safer.",
      minutes: 14,
      objectives: [
        "Explain why Python pickle must never deserialize untrusted data",
        "Use json.loads() or yaml.safe_load() for untrusted payloads",
      ],
      sections: [
        {
          heading: "Data Formats vs. Object Graphs",
          paragraphs: [
            "Python's pickle format is a stack-based virtual machine that can invoke arbitrary callables via __reduce__ during deserialization. Never pass untrusted network or cookie bytes to pickle.loads() or yaml.unsafe_load().",
            "Use JSON (json.loads) or YAML safe_load, which only construct plain primitives (dicts, lists, strings, numbers).",
          ],
          code: `import json\n\n# Safe data-only deserialization\npayload = '{"user": "student", "role": "member"}'\ndata = json.loads(payload)\nprint(data["role"])`,
        },
      ],
      lab: {
        title: "Compare Data-Only JSON Parsing",
        steps: [
          "Parse a JSON object with json.loads() and validate expected field types with isinstance().",
          "Document why pickle.loads() should never be exposed to HTTP or file uploads.",
        ],
        expectedOutcome: "Safe JSON deserialization with schema type checks.",
      },
      check: {
        question: "Why should pickle.loads() never be used on untrusted user input?",
        options: [
          "pickle does not support dictionaries",
          "pickle can invoke arbitrary Python callables during unpickling, leading to code execution",
          "pickle is slower than CSV",
          "pickle only works on Python 2",
        ],
        correctIndex: 1,
        explanation:
          "Unpickling executes opcodes that can import modules and call functions specified in the byte stream.",
      },
    },
    {
      slug: "xxe-and-xml-parser-hardening",
      title: "XML External Entities (XXE) & Parser Hardening",
      summary:
        "Disable DTDs and external entities when parsing XML documents.",
      minutes: 13,
      objectives: [
        "Explain how XML DTD external entities can read local files or trigger SSRF",
        "Disable external entity resolution or use defusedxml in Python",
      ],
      sections: [
        {
          heading: "Safe XML Processing",
          paragraphs: [
            "XML supports Document Type Definitions (DTDs) that can declare external entities pointing to file:// or http:// URIs. Legacy parsers that resolve DTDs by default risk local file disclosure and SSRF.",
            "In Python, prefer JSON where possible, or use defusedxml (or explicitly disable DTDs and external entities in your XML parser).",
          ],
          code: `import xml.etree.ElementTree as ET\n\n# Python's stdlib ElementTree does not expand external entities,\n# though defusedxml also guards against billion-laughs entity expansion.\nroot = ET.fromstring("<status><ok>true</ok></status>")\nprint(root.findtext("ok"))`,
        },
      ],
      lab: {
        title: "Parse Simple XML Safely",
        steps: [
          "Parse '<note><from>alice</from></note>' with xml.etree.ElementTree.fromstring().",
          "List the two XXE mitigations: disable DTDs and disable external entity resolution.",
        ],
        expectedOutcome: "Clean XML parsing and documented XXE hardening rules.",
      },
      check: {
        question: "What is the primary defense against XML External Entity (XXE) vulnerabilities?",
        options: [
          "Using larger XML files",
          "Disabling DTD processing and external entity resolution in the XML parser",
          "Base64-encoding all XML tags",
          "Switching from UTF-8 to ASCII",
        ],
        correctIndex: 1,
        explanation:
          "Disabling DTDs and external entities prevents the parser from resolving file:// or http:// entity references.",
      },
    },
    {
      slug: "server-side-hardening-capstone",
      title: "Server-Side Boundary Audit Capstone",
      summary:
        "Review a multi-endpoint local handler and fix command, path, SSRF, and deserialization flaws.",
      minutes: 16,
      objectives: [
        "Identify four server-side input-boundary issues in a sample handler",
        "Apply canonical path checks, subprocess arrays, IP checks, and JSON parsing",
      ],
      sections: [
        {
          heading: "Unified Defense Pattern",
          paragraphs: [
            "Across commands, paths, URLs, templates, and parsers, the rule is identical: separate data from interpreter syntax, canonicalize before checking boundaries, and fail closed.",
          ],
          code: `# Hardening checklist:\n# 1. Commands -> argument list, shell=False\n# 2. Paths    -> Path.resolve().is_relative_to(BASE)\n# 3. URLs     -> https allowlist + is_global IP check\n# 4. Data     -> json.loads() + schema validation`,
        },
      ],
      lab: {
        title: "Audit and Patch a 4-Function Sample",
        steps: [
          "Review the four checklist items above and write one unit test for a path-traversal rejection.",
          "Verify all four boundaries fail closed on invalid input.",
        ],
        expectedOutcome: "Verified fail-closed behavior across server-side boundaries.",
      },
      check: {
        question: "What single principle unifies defenses against SQLi, Command Injection, and SSTI?",
        options: [
          "Hiding error messages only",
          "Keeping untrusted user data strictly separate from executable code/syntax",
          "Using Base64 on all parameters",
          "Disabling HTTPS",
        ],
        correctIndex: 1,
        explanation:
          "Separating data from code/syntax (bound parameters, arg arrays, template context) eliminates injection at the root.",
      },
    },
  ],
};
