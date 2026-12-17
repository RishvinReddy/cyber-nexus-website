import type { LearningModulePath } from "@/content/learning-modules/types";

export const automateCtfTasks: LearningModulePath = {
  slug: "automate-ctf-tasks",
  title: "Automate CTF Tasks",
  level: "intermediate",
  category: "Programming",
  summary:
    "Use Python networking libraries and automation frameworks to streamline authorized challenge workflows.",
  description:
    "Manual copy-pasting breaks down quickly in multi-round challenges and local lab verification. This path teaches disciplined Python automation for authorized local/sandbox environments: raw TCP sockets, HTTP session clients, subprocess orchestration, parallel workers, and reproducible solver scripts.",
  prerequisites: ["Python Basics", "Bytes and Bits in Python", "Network Basics"],
  outcomes: [
    "Build reliable TCP client workflows with timeouts and framing",
    "Automate multi-step HTTP workflows with persistent sessions",
    "Orchestrate local CLI tools safely with subprocess.run",
    "Speed up independent checks with ThreadPoolExecutor and argparse",
  ],
  labSafety:
    "Run automation scripts strictly against 127.0.0.1 or authorized sandbox challenges with bounded retries and explicit timeouts.",
  modules: [
    {
      slug: "socket-and-framing-automation",
      title: "Socket & Framing Automation",
      description:
        "Communicate reliably with local TCP challenge services.",
      lessonSlugs: [
        "authorized-automation-principles",
        "tcp-clients-with-socket",
        "buffering-and-recv-until",
        "timeouts-and-clean-teardown",
      ],
    },
    {
      slug: "http-session-workflows",
      title: "HTTP Session Workflows",
      description:
        "Automate multi-request HTTP interactions against local lab apps.",
      lessonSlugs: [
        "http-clients-and-cookies",
        "parsing-html-and-json-responses",
        "handling-redirects-and-retries",
      ],
    },
    {
      slug: "process-and-concurrency-control",
      title: "Process & Concurrency Control",
      description:
        "Wrap local binaries safely and parallelize independent solver checks.",
      lessonSlugs: [
        "subprocess-without-shell-true",
        "streaming-interactive-processes",
        "bounded-concurrency-with-futures",
        "rate-limiting-and-backoff",
      ],
    },
    {
      slug: "reproducible-solver-architecture",
      title: "Reproducible Solver Architecture",
      description:
        "Package clean, parameterized solver scripts for local lab verification.",
      lessonSlugs: [
        "cli-flags-with-argparse",
        "structured-logging-and-artifacts",
        "solver-automation-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "authorized-automation-principles",
      title: "Authorized & Reproducible Automation",
      summary:
        "Scope every automation script to authorized local or sandbox targets with safe defaults.",
      minutes: 10,
      objectives: [
        "Configure target host/port via CLI flags or localhost defaults",
        "Enforce timeouts and bounded retries so scripts never hang or flood",
      ],
      sections: [
        {
          heading: "Engineering Discipline First",
          paragraphs: [
            "Automation multiplies both productivity and mistakes. Every Cyber Nexus solver script should default to 127.0.0.1 / sandbox targets, enforce explicit network timeouts, and cap concurrency and retry counts.",
          ],
          code: `DEFAULT_HOST = "127.0.0.1"\nDEFAULT_PORT = 9001\nREQUEST_TIMEOUT = 3.0`,
        },
      ],
      lab: {
        title: "Define Safe Script Defaults",
        steps: [
          "Write a small config dictionary with host='127.0.0.1', timeout=3.0, and max_retries=3.",
          "Verify how each parameter prevents runaway loops against a local test endpoint.",
        ],
        expectedOutcome: "Bounded configuration template ready for solver scripts.",
      },
      check: {
        question: "Why must every automated network client set an explicit timeout?",
        options: [
          "To disable TCP handshakes",
          "To prevent the script from hanging indefinitely if a peer stalls",
          "To bypass TLS verification",
          "To increase packet size",
        ],
        correctIndex: 1,
        explanation:
          "Without a timeout, blocking socket or HTTP calls can hang forever on stalled connections.",
      },
    },
    {
      slug: "tcp-clients-with-socket",
      title: "TCP Clients with Python's socket Module",
      summary:
        "Connect to local TCP services, send byte payloads, and read responses cleanly.",
      minutes: 14,
      objectives: [
        "Use socket.create_connection((host, port), timeout=...) with a with block",
        "Use sendall() instead of send() to guarantee complete transmission",
      ],
      sections: [
        {
          heading: "Why sendall() Matters",
          paragraphs: [
            "socket.send() is allowed to transmit fewer bytes than requested when OS buffers are busy. socket.sendall() loops until all bytes are sent or an error occurs.",
          ],
          code: `import socket\n\ndef query_local(host: str, port: int, msg: bytes) -> bytes:\n    with socket.create_connection((host, port), timeout=2.0) as sock:\n        sock.sendall(msg)\n        return sock.recv(4096)`,
        },
      ],
      lab: {
        title: "Echo Test Against a Local Python Server",
        steps: [
          "Start a one-off local echo server on 127.0.0.1 in a background thread or second terminal.",
          "Send b'PING\\n' using socket.create_connection and print the echoed bytes.",
        ],
        expectedOutcome: "Successful round-trip TCP exchange on localhost.",
      },
      check: {
        question: "Why prefer sock.sendall(data) over sock.send(data)?",
        options: [
          "sendall() encrypts the payload",
          "sendall() ensures the entire buffer is transmitted rather than a partial write",
          "send() only works on UDP",
          "sendall() automatically closes the socket",
        ],
        correctIndex: 1,
        explanation:
          "send() may write only part of the buffer; sendall() continues until all bytes are sent.",
      },
    },
    {
      slug: "buffering-and-recv-until",
      title: "Line Buffering & recv_until Helpers",
      summary:
        "Handle TCP stream fragmentation by reading until a known delimiter.",
      minutes: 15,
      objectives: [
        "Explain why a single sock.recv(4096) may return partial lines",
        "Implement a buffered recv_until(delimiter) helper",
      ],
      sections: [
        {
          heading: "TCP Is a Byte Stream, Not Messages",
          paragraphs: [
            "TCP does not preserve message boundaries. A 200-byte banner might arrive across two recv() calls, or two lines might arrive in one call. Keeping a bytearray buffer and slicing up to b'\\n' or b'> ' keeps protocol parsing deterministic.",
          ],
          code: `def recv_until(sock, delim: bytes, buf: bytearray) -> bytes:\n    while delim not in buf:\n        chunk = sock.recv(1024)\n        if not chunk:\n            raise EOFError("Connection closed before delimiter")\n        buf.extend(chunk)\n    idx = buf.index(delim) + len(delim)\n    out = bytes(buf[:idx])\n    del buf[:idx]\n    return out`,
        },
      ],
      lab: {
        title: "Test Fragmented Stream Reassembly",
        steps: [
          "Simulate two chunks b'Hel' and b'lo\\nWorld\\n' arriving into a bytearray buffer.",
          "Call your delimiter slicer twice and verify it returns b'Hello\\n' then b'World\\n'.",
        ],
        expectedOutcome: "Exact line boundaries extracted despite chunk splits.",
      },
      check: {
        question: "Why can a single sock.recv(4096) call return fewer than 4096 bytes even when more data is coming?",
        options: [
          "Python limits recv() to 64 bytes",
          "TCP delivers bytes as a stream as packets arrive, not as fixed-size messages",
          "4096 is in bits, not bytes",
          "recv() stops at every space character",
        ],
        correctIndex: 1,
        explanation:
          "TCP is stream-oriented; recv(n) returns up to n bytes currently available in the kernel buffer.",
      },
    },
    {
      slug: "timeouts-and-clean-teardown",
      title: "Timeouts, EOF Handling & Clean Teardown",
      summary:
        "Handle socket.timeout and empty recv() returns gracefully in automated loops.",
      minutes: 12,
      objectives: [
        "Recognize b'' from recv() as clean peer EOF",
        "Catch socket.timeout without leaving sockets open",
      ],
      sections: [
        {
          heading: "Clean Failure Modes",
          paragraphs: [
            "When a remote peer closes its write side, sock.recv() returns b'' immediately instead of blocking. Checking if not chunk prevents infinite busy-loops.",
          ],
          code: `import socket\n\ntry:\n    with socket.create_connection(("127.0.0.1", 65000), timeout=0.5) as s:\n        s.recv(1024)\nexcept (ConnectionRefusedError, socket.timeout) as exc:\n    print("Handled cleanly:", exc)`,
        },
      ],
      lab: {
        title: "Handle Refused and Timed-Out Connections",
        steps: [
          "Attempt socket.create_connection to an unused localhost port with timeout=0.5.",
          "Catch ConnectionRefusedError and socket.timeout cleanly and print a diagnostic line.",
        ],
        expectedOutcome: "No unhandled tracebacks on closed or stalled local ports.",
      },
      check: {
        question: "What does sock.recv(1024) returning b'' (empty bytes) mean?",
        options: [
          "The peer sent a blank space",
          "The peer closed the connection (EOF)",
          "The buffer is full",
          "A timeout occurred",
        ],
        correctIndex: 1,
        explanation:
          "An empty bytes return from a blocking TCP recv() signals end-of-stream (peer closed).",
      },
    },
    {
      slug: "http-clients-and-cookies",
      title: "Stateful HTTP Sessions with urllib / http.cookiejar",
      summary:
        "Maintain cookies and headers across multi-step local web lab requests.",
      minutes: 14,
      objectives: [
        "Send GET and POST requests with custom headers and timeouts",
        "Preserve session cookies automatically across sequential requests",
      ],
      sections: [
        {
          heading: "Session Continuity",
          paragraphs: [
            "Multi-step web challenges set a session cookie on login or challenge start and require it on subsequent requests. Python's standard urllib.request with http.cookiejar.CookieJar (or libraries like requests/httpx) stores and replays cookies automatically.",
          ],
          code: `import http.cookiejar, urllib.request\n\njar = http.cookiejar.CookieJar()\nopener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))\n# resp = opener.open("http://127.0.0.1:8000/", timeout=3)`,
        },
      ],
      lab: {
        title: "Inspect a Cookie-Aware Opener",
        steps: [
          "Start Python's built-in http.server or a tiny local BaseHTTPRequestHandler on 127.0.0.1.",
          "Fetch it with build_opener(HTTPCookieProcessor(jar)) and verify status 200.",
        ],
        expectedOutcome: "Working local HTTP client with cookie jar support.",
      },
      check: {
        question: "Why use a session/CookieJar in multi-step web automation?",
        options: [
          "It compiles HTML into JavaScript",
          "It automatically stores Set-Cookie headers and sends Cookie headers on follow-up requests",
          "It bypasses TLS certificates",
          "It disables HTTP redirects",
        ],
        correctIndex: 1,
        explanation:
          "A cookie jar or session object maintains server-issued session cookies across requests.",
      },
    },
    {
      slug: "parsing-html-and-json-responses",
      title: "Extracting Tokens from HTML & JSON Responses",
      summary:
        "Parse structured JSON and HTML forms without brittle string slicing.",
      minutes: 14,
      objectives: [
        "Extract CSRF or challenge tokens from HTML using html.parser or regex",
        "Decode JSON API responses and validate expected keys",
      ],
      sections: [
        {
          heading: "Structured Response Extraction",
          paragraphs: [
            "Web labs often embed a dynamic token inside an HTML hidden input or return it in JSON. Using Python's built-in html.parser.HTMLParser (or BeautifulSoup when installed) avoids breaking when attribute order changes.",
          ],
          code: `from html.parser import HTMLParser\n\nclass InputFinder(HTMLParser):\n    def __init__(self):\n        super().__init__()\n        self.values = {}\n    def handle_starttag(self, tag, attrs):\n        if tag == "input":\n            d = dict(attrs)\n            if "name" in d:\n                self.values[d["name"]] = d.get("value", "")`,
        },
      ],
      lab: {
        title: "Extract a Hidden Form Field",
        steps: [
          "Feed '<form><input type=\"hidden\" name=\"nonce\" value=\"abc123\"></form>' into InputFinder.",
          "Verify parser.values['nonce'] == 'abc123'.",
        ],
        expectedOutcome: "Hidden form token extracted cleanly via HTMLParser.",
      },
      check: {
        question: "Why is an HTML parser preferred over fixed-offset string slicing for extracting form tokens?",
        options: [
          "HTML parsers ignore all attributes",
          "Parsers handle attribute reordering, whitespace, and quote style changes reliably",
          "String slicing cannot read UTF-8",
          "HTMLParser automatically submits the form",
        ],
        correctIndex: 1,
        explanation:
          "An HTML parser handles variations in attribute order, spacing, and quotes without breaking.",
      },
    },
    {
      slug: "handling-redirects-and-retries",
      title: "Redirects, Status Codes & Bounded Retries",
      summary:
        "Handle transient local failures with capped exponential backoff.",
      minutes: 13,
      objectives: [
        "Distinguish retryable 5xx/timeout errors from non-retryable 4xx errors",
        "Implement a bounded retry loop with sleep backoff",
      ],
      sections: [
        {
          heading: "Smart Retries",
          paragraphs: [
            "Retrying a 404 Not Found or 400 Bad Request wastes time because the request itself is wrong. Only retry transient network timeouts or 503 responses, and always cap attempts (e.g., max 3).",
          ],
          code: `import time\n\ndef with_retry(fn, attempts=3, base_delay=0.25):\n    for i in range(attempts):\n        try:\n            return fn()\n        except TimeoutError:\n            if i == attempts - 1:\n                raise\n            time.sleep(base_delay * (2 ** i))`,
        },
      ],
      lab: {
        title: "Test Capped Backoff Logic",
        steps: [
          "Write a dummy function that raises TimeoutError twice and succeeds on the 3rd call.",
          "Wrap it in with_retry and confirm it succeeds after two short delays.",
        ],
        expectedOutcome: "Bounded retry succeeds on attempt 3.",
      },
      check: {
        question: "Which HTTP status code should generally NOT be retried automatically?",
        options: ["503 Service Unavailable", "400 Bad Request", "504 Gateway Timeout", "Connection reset"],
        correctIndex: 1,
        explanation:
          "400 Bad Request indicates a client-side request error that will fail identically if retried.",
      },
    },
    {
      slug: "subprocess-without-shell-true",
      title: "Running Local Tools Safely with subprocess.run",
      summary:
        "Invoke local compilers, decoders, or challenge binaries without shell injection.",
      minutes: 14,
      objectives: [
        "Pass argument lists to subprocess.run(..., shell=False)",
        "Capture stdout/stderr and enforce timeouts with check=True",
      ],
      sections: [
        {
          heading: "Never Pass Untrusted Strings to shell=True",
          paragraphs: [
            "Passing a formatted string with shell=True lets characters like ;, $(), or backticks execute unintended commands. Passing an explicit list of arguments (['file', '--brief', path]) bypasses the shell entirely.",
          ],
          code: `import subprocess\n\nres = subprocess.run(\n    ["python3", "--version"],\n    capture_output=True,\n    text=True,\n    timeout=5,\n    check=True,\n)\nprint(res.stdout.strip())`,
        },
      ],
      lab: {
        title: "Capture Local Tool Output Safely",
        steps: [
          "Run subprocess.run(['uname', '-s'], capture_output=True, text=True, check=True) in Python.",
          "Verify res.returncode == 0 and print res.stdout.strip().",
        ],
        expectedOutcome: "Safe subprocess execution with captured output.",
      },
      check: {
        question: "Why should you pass a list of arguments with shell=False to subprocess.run()?",
        options: [
          "It disables timeouts",
          "It avoids invoking a shell, preventing command injection via metacharacters",
          "It runs the command as administrator",
          "It is required for Python 2 compatibility",
        ],
        correctIndex: 1,
        explanation:
          "Passing an argument list with shell=False invokes exec directly without shell metacharacter interpretation.",
      },
    },
    {
      slug: "streaming-interactive-processes",
      title: "Interactive Local Processes with subprocess.Popen",
      summary:
        "Feed structured inputs to an interactive local verifier and read its stdout.",
      minutes: 14,
      objectives: [
        "Use Popen.communicate(input=..., timeout=...) for safe one-shot interaction",
        "Avoid deadlocks caused by full OS pipe buffers",
      ],
      sections: [
        {
          heading: "Avoiding Pipe Deadlocks",
          paragraphs: [
            "Manually calling proc.stdin.write() then proc.stdout.read() can deadlock if the child fills stdout before finishing stdin. Using proc.communicate(input=...) manages both streams concurrently and supports a timeout.",
          ],
          code: `import subprocess\n\nproc = subprocess.Popen(\n    ["python3", "-c", "print(input().upper())"],\n    stdin=subprocess.PIPE,\n    stdout=subprocess.PIPE,\n    text=True,\n)\nout, _ = proc.communicate("cyber nexus\\n", timeout=3)\nprint(out.strip())`,
        },
      ],
      lab: {
        title: "Interact with a Local Python Child Process",
        steps: [
          "Launch python3 -c 'print(int(input()) * 2)' with subprocess.Popen.",
          "Send '21\\n' via communicate(..., timeout=3) and verify output '42'.",
        ],
        expectedOutcome: "Clean stdin/stdout exchange without pipe deadlock.",
      },
      check: {
        question: "Why is proc.communicate() safer than separate stdin.write() and stdout.read() calls?",
        options: [
          "It automatically compiles C code",
          "It multiplexes stdin and stdout internally to avoid pipe buffer deadlocks",
          "It ignores non-zero exit codes",
          "It runs without a child process",
        ],
        correctIndex: 1,
        explanation:
          "communicate() reads and writes concurrently so full pipe buffers cannot deadlock parent and child.",
      },
    },
    {
      slug: "bounded-concurrency-with-futures",
      title: "Bounded Concurrency with ThreadPoolExecutor",
      summary:
        "Parallelize independent local checks cleanly without spawning hundreds of threads.",
      minutes: 14,
      objectives: [
        "Use concurrent.futures.ThreadPoolExecutor(max_workers=...)",
        "Collect results cleanly with as_completed()",
      ],
      sections: [
        {
          heading: "Controlled Parallelism",
          paragraphs: [
            "I/O-bound tasks such as checking a list of local endpoints or verifying candidate hashes benefit from bounded concurrency. Setting max_workers=4 or 8 speeds up execution while keeping resource usage predictable.",
          ],
          code: `from concurrent.futures import ThreadPoolExecutor, as_completed\nimport hashlib\n\ndef digest(word: str) -> tuple[str, str]:\n    return word, hashlib.sha256(word.encode()).hexdigest()[:12]\n\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    futures = [pool.submit(digest, w) for w in ["alpha", "beta", "gamma"]]\n    for fut in as_completed(futures):\n        print(fut.result())`,
        },
      ],
      lab: {
        title: "Run a Bounded Worker Pool",
        steps: [
          "Submit 6 hashing tasks to ThreadPoolExecutor(max_workers=3).",
          "Print each result as it finishes via as_completed().",
        ],
        expectedOutcome: "All 6 results collected from a bounded 3-worker pool.",
      },
      check: {
        question: "Why should max_workers always be explicitly bounded in ThreadPoolExecutor?",
        options: [
          "Python crashes if max_workers is below 100",
          "Unbounded workers can exhaust file descriptors, memory, or overwhelm the target service",
          "max_workers=1 disables all exceptions",
          "ThreadPoolExecutor only accepts prime numbers",
        ],
        correctIndex: 1,
        explanation:
          "Bounding worker counts prevents resource exhaustion and uncontrolled load.",
      },
    },
    {
      slug: "rate-limiting-and-backoff",
      title: "Pacing Requests & Progress Checkpoints",
      summary:
        "Keep automated scripts polite and resumable during longer local runs.",
      minutes: 12,
      objectives: [
        "Pace requests with simple interval delays",
        "Save intermediate checkpoints to JSON so runs can resume cleanly",
      ],
      sections: [
        {
          heading: "Resumable Automation",
          paragraphs: [
            "Long-running verification scripts should never lose progress if interrupted. Writing completed item IDs to a local JSON checkpoint file lets you skip already-verified items on restart.",
          ],
          code: `import json\nfrom pathlib import Path\n\nckpt = Path("/tmp/solver_ckpt.json")\ndone = set(json.loads(ckpt.read_text())) if ckpt.exists() else set()`,
        },
      ],
      lab: {
        title: "Persist a Simple Checkpoint",
        steps: [
          "Save a list of completed task IDs ['t1', 't2'] to /tmp/solver_ckpt.json.",
          "Reload the file in a second run and skip tasks already in the set.",
        ],
        expectedOutcome: "Restarting skips already-completed items.",
      },
      check: {
        question: "What is the purpose of saving checkpoints in an automation script?",
        options: [
          "To encrypt the source code",
          "To resume interrupted runs without repeating already-completed work",
          "To bypass network timeouts",
          "To disable logging",
        ],
        correctIndex: 1,
        explanation:
          "Checkpoints record completed work so interrupted runs can resume cleanly.",
      },
    },
    {
      slug: "cli-flags-with-argparse",
      title: "Parameterizing Solvers with argparse",
      summary:
        "Replace hardcoded constants with clean CLI flags and --help documentation.",
      minutes: 13,
      objectives: [
        "Define positional and optional flags with argparse.ArgumentParser",
        "Provide safe defaults for host, port, timeout, and dry-run modes",
      ],
      sections: [
        {
          heading: "Clean CLI Interfaces",
          paragraphs: [
            "Hardcoding IPs and file paths forces you to edit source code before every run. argparse generates --help automatically, validates types (int, float), and keeps scripts reusable.",
          ],
          code: `import argparse\n\nparser = argparse.ArgumentParser(description="Local challenge verifier")\nparser.add_argument("--host", default="127.0.0.1")\nparser.add_argument("--port", type=int, default=9001)\nparser.add_argument("--timeout", type=float, default=3.0)`,
        },
      ],
      lab: {
        title: "Build an argparse CLI Skeleton",
        steps: [
          "Create a script with --host, --port (int), and --verbose (action='store_true').",
          "Run python3 script.py --help to inspect the generated usage output.",
        ],
        expectedOutcome: "Auto-generated CLI help and typed argument parsing.",
      },
      check: {
        question: "What does action='store_true' do in argparse?",
        options: [
          "Stores the string 'true'",
          "Creates a boolean flag that is True when passed and False by default",
          "Forces the user to pass a file path",
          "Exits the program immediately",
        ],
        correctIndex: 1,
        explanation:
          "store_true defines a switch flag that defaults to False and becomes True when present.",
      },
    },
    {
      slug: "structured-logging-and-artifacts",
      title: "Structured Logging & Saving Evidence",
      summary:
        "Replace scattered print() statements with Python's logging module and output files.",
      minutes: 12,
      objectives: [
        "Configure logging.basicConfig with timestamps and levels",
        "Save decoded artifacts cleanly to an output directory",
      ],
      sections: [
        {
          heading: "Observable Solvers",
          paragraphs: [
            "Using logging.info and logging.debug lets you toggle verbosity with a --verbose flag without deleting debug prints. Saving extracted payloads to disk preserves evidence for writeups.",
          ],
          code: `import logging\n\nlogging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")\nlogging.info("Connected to local lab service")`,
        },
      ],
      lab: {
        title: "Configure Timestamped Logging",
        steps: [
          "Set up logging.basicConfig with INFO level and log two messages.",
          "Switch level to DEBUG and observe the additional diagnostic line.",
        ],
        expectedOutcome: "Clean timestamped logs controlled by log level.",
      },
      check: {
        question: "Why is Python's logging module better than bare print() in solver scripts?",
        options: [
          "print() cannot output strings",
          "logging supports severity levels, timestamps, and easy verbosity toggling",
          "logging automatically uploads files to the cloud",
          "logging disables exceptions",
        ],
        correctIndex: 1,
        explanation:
          "logging gives structured levels (DEBUG/INFO/WARNING/ERROR) and formatting without manual edits.",
      },
    },
    {
      slug: "solver-automation-capstone",
      title: "Local Challenge Solver Capstone",
      summary:
        "Combine argparse, socket framing, logging, and clean teardown into a complete local solver.",
      minutes: 18,
      objectives: [
        "Connect to a local challenge-response service and solve 3 automated rounds",
        "Log round progress cleanly and close resources deterministically",
      ],
      sections: [
        {
          heading: "Complete Automated Workflow",
          paragraphs: [
            "In a multi-round local lab, a server sends prompts such as arithmetic or hex-decode tasks over TCP. Your solver reads up to a prompt delimiter, computes the answer in bytes, sends it back with a newline, and logs the final confirmation.",
          ],
          code: `import argparse, logging, socket\n\n# Skeleton combining argparse + socket + logging\nlogging.basicConfig(level=logging.INFO, format="[%(levelname)s] %(message)s")\nlogging.info("Solver template ready for local 127.0.0.1 testing")`,
        },
      ],
      lab: {
        title: "Run an End-to-End Local Round-Trip",
        steps: [
          "Spin up a local Python TCP server on 127.0.0.1 that sends 'HEX 434e58\\n' and checks for 'CNX\\n'.",
          "Run your solver script with --host 127.0.0.1 and verify it decodes and replies cleanly.",
        ],
        expectedOutcome: "Automated local challenge-response solved cleanly.",
      },
      check: {
        question:
          "Which combination best describes a reliable Cyber Nexus automation script?",
        options: [
          "Hardcoded external IPs, no timeouts, shell=True",
          "CLI flags with localhost defaults, explicit timeouts, buffered framing, and structured logging",
          "Infinite retry loops without delays",
          "Unbounded threads with bare except: pass",
        ],
        correctIndex: 1,
        explanation:
          "Explicit timeouts, localhost/authorized defaults, proper framing, and structured logging make automation safe and reproducible.",
      },
    },
  ],
};
