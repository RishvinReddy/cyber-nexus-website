import type { LearningModulePath } from "@/content/learning-modules/types";

export const webInput: LearningModulePath = {
  slug: "web-input",
  title: "Web Input",
  level: "beginner",
  category: "Web Security",
  summary:
    "Understand how user-controlled input affects databases, browser rendering, and application security.",
  description:
    "Most web vulnerabilities stem from mixing untrusted user data with code or markup interpreters. This path examines trust boundaries, SQL parameterization, HTML/DOM context encoding, Content Security Policy, and CSRF defenses in local lab apps.",
  prerequisites: ["Web Access"],
  outcomes: [
    "Identify every entry point where HTTP requests carry untrusted user input",
    "Prevent SQL injection using parameterized prepared statements",
    "Explain reflected, stored, and DOM XSS through browser parsing contexts",
    "Apply context-aware output encoding, CSP, and anti-CSRF protections",
  ],
  labSafety:
    "Practice all input-validation and encoding exercises exclusively in local lab applications or isolated sandbox containers.",
  modules: [
    {
      slug: "trust-boundaries-and-validation",
      title: "Trust Boundaries & Input Validation",
      description:
        "Map untrusted HTTP inputs and apply allowlist validation on the server.",
      lessonSlugs: [
        "untrusted-input-surfaces",
        "server-side-allowlists",
        "canonicalization-and-encoding-layers",
      ],
    },
    {
      slug: "database-query-boundaries",
      title: "Database Query Boundaries",
      description:
        "Understand how string-concatenated SQL breaks and how parameterization fixes it.",
      lessonSlugs: [
        "sql-concatenation-vs-binding",
        "parameterized-queries-in-practice",
        "orm-and-dynamic-identifiers",
      ],
    },
    {
      slug: "browser-rendering-and-cross-site-defenses",
      title: "Browser Rendering & Cross-Site Defenses",
      description:
        "Protect browser DOM contexts and state-changing requests.",
      lessonSlugs: [
        "html-attribute-and-js-contexts",
        "reflected-stored-and-dom-xss",
        "content-security-policy-basics",
        "csrf-tokens-and-samesite-cookies",
      ],
    },
  ],
  lessons: [
    {
      slug: "untrusted-input-surfaces",
      title: "Mapping Untrusted Input Surfaces",
      summary:
        "Recognize that query params, headers, cookies, and JSON bodies are all user-controlled.",
      minutes: 12,
      objectives: [
        "List all HTTP request components controlled by a client",
        "Explain why client-side validation is UX only, never a security control",
      ],
      sections: [
        {
          heading: "Everything From the Client Is Untrusted",
          paragraphs: [
            "Form fields and query strings are obvious inputs, but HTTP headers (User-Agent, Referer, X-Forwarded-For), cookies, URL path segments, and JSON fields can also be modified freely by any HTTP client.",
            "Browser HTML attributes like maxlength or pattern improve user experience, yet any request can bypass the browser UI entirely. Every trust boundary check must run on the server.",
          ],
          code: `# Example: validate on the server even if HTML sets <input type="number" min="1">\nqty = int(request_data.get("qty", 0))\nif not (1 <= qty <= 100):\n    raise ValueError("Quantity out of bounds")`,
        },
      ],
      lab: {
        title: "Audit Request Entry Points",
        steps: [
          "Inspect a sample HTTP POST request in browser DevTools Network tab.",
          "List at least four distinct client-controlled fields across URL, headers, cookies, and body.",
        ],
        expectedOutcome: "Complete inventory of untrusted request surfaces.",
      },
      check: {
        question: "Why is HTML5 client-side form validation insufficient for security?",
        options: [
          "Browsers disable it on HTTPS",
          "Clients can send raw HTTP requests directly to the server, bypassing browser checks",
          "It only works in Safari",
          "It encrypts form data",
        ],
        correctIndex: 1,
        explanation:
          "Any HTTP client (curl, Python, proxy) can send arbitrary payloads directly to the server endpoint.",
      },
    },
    {
      slug: "server-side-allowlists",
      title: "Allowlists vs. Blocklists",
      summary:
        "Prefer strict type, range, and format allowlists over fragile character blocklists.",
      minutes: 13,
      objectives: [
        "Contrast allowlist validation with brittle blocklist filtering",
        "Validate enums, integers, and strict regexes on server boundaries",
      ],
      sections: [
        {
          heading: "Why Blocklists Fail",
          paragraphs: [
            "Blocklists try to enumerate bad strings (like stripping '<script>' or 'SELECT'). Attackers easily bypass them with case changes, nested tags, or alternate encodings.",
            "Allowlists define exactly what is valid—for example, sort_dir must be 'asc' or 'desc', and username must match ^[a-z0-9_]{3,20}$. Anything else is rejected immediately.",
          ],
          code: `ALLOWED_SORT = {"asc", "desc"}\nsort_dir = params.get("dir", "asc")\nif sort_dir not in ALLOWED_SORT:\n    sort_dir = "asc"`,
        },
      ],
      lab: {
        title: "Replace a Blocklist with an Allowlist",
        steps: [
          "Write a Python helper that validates a sort column against {'created_at', 'title', 'level'}.",
          "Test it with valid values and unexpected strings to confirm safe fallback or rejection.",
        ],
        expectedOutcome: "Strict allowlist validation function.",
      },
      check: {
        question: "Why is an allowlist generally stronger than a blocklist?",
        options: [
          "Allowlists accept every possible string",
          "Allowlists permit only known-good formats and reject all unexpected variants by default",
          "Blocklists require TLS",
          "Allowlists skip UTF-8 decoding",
        ],
        correctIndex: 1,
        explanation:
          "Allowlists fail closed: anything not explicitly matching the valid specification is rejected.",
      },
    },
    {
      slug: "canonicalization-and-encoding-layers",
      title: "Decoding Order & Canonicalization",
      summary:
        "Decode once to canonical form before validating so double-encoding cannot slip through.",
      minutes: 13,
      objectives: [
        "Explain why validation must run after URL/JSON decoding, not before",
        "Recognize double-encoding pitfalls across reverse proxies and apps",
      ],
      sections: [
        {
          heading: "Validate the Canonical Representation",
          paragraphs: [
            "If a filter inspects raw percent-encoded text (%2e%2e%2f) before the framework URL-decodes it, forbidden patterns pass through unseen. Conversely, decoding twice can turn %252e into %2e and then '.'.",
            "Decode exactly once at the entry boundary, normalize Unicode/path forms if needed, and then apply allowlist checks.",
          ],
          code: `from urllib.parse import unquote\n\nraw = "report%20final.pdf"\ndecoded = unquote(raw)\nprint(decoded)`,
        },
      ],
      lab: {
        title: "Observe Single vs. Double URL Decoding",
        steps: [
          "Run urllib.parse.unquote('%252e%252e') once and then a second time in Python.",
          "Note how a single decode yields '%2e%2e' while a second decode yields '..'.",
        ],
        expectedOutcome: "Clear demonstration of why double-decoding breaks filters.",
      },
      check: {
        question: "When should input validation run relative to URL/JSON decoding?",
        options: [
          "Before any decoding",
          "After decoding once to the canonical value the application will actually use",
          "Only in the browser",
          "After writing to the database",
        ],
        correctIndex: 1,
        explanation:
          "Validating the canonical value after single decoding ensures the check matches what the backend processes.",
      },
    },
    {
      slug: "sql-concatenation-vs-binding",
      title: "How SQL String Concatenation Breaks",
      summary:
        "Understand the parser boundary between SQL syntax and SQL data literals.",
      minutes: 14,
      objectives: [
        "Explain why string interpolation mixes SQL keywords with user data",
        "Identify vulnerable query patterns during code review",
      ],
      sections: [
        {
          heading: "Code vs. Data in SQL",
          paragraphs: [
            "When an application builds SQL with f\"SELECT * FROM users WHERE name = '{name}'\", the database engine receives one flat string and cannot tell which quotes came from the developer and which came from the user.",
            "Parameterized queries send the SQL template and parameter values separately so user input is always treated strictly as a literal value, never executable syntax.",
          ],
          code: `# Vulnerable pattern (never use):\n# query = f"SELECT id FROM users WHERE email = '{email}'"\n\n# Safe parameterized pattern (sqlite3):\n# cursor.execute("SELECT id FROM users WHERE email = ?", (email,))`,
        },
      ],
      lab: {
        title: "Spot Unsafe Query Construction",
        steps: [
          "Review a 5-line Python snippet using sqlite3 with f-strings vs. '?' placeholders.",
          "Rewrite the f-string query to pass a tuple of bound parameters.",
        ],
        expectedOutcome: "Refactored SQLite query using parameter binding.",
      },
      check: {
        question: "Why do parameterized queries prevent SQL injection?",
        options: [
          "They strip all spaces from user input",
          "They keep SQL structure and bound parameter values separate in the database driver",
          "They encrypt the SQLite file",
          "They disable WHERE clauses",
        ],
        correctIndex: 1,
        explanation:
          "Bound parameters are never parsed as SQL syntax, regardless of quotes or keywords inside the value.",
      },
    },
    {
      slug: "parameterized-queries-in-practice",
      title: "Parameterized Queries with SQLite & Postgres",
      summary:
        "Use placeholder syntax accurately across Python database drivers.",
      minutes: 14,
      objectives: [
        "Use '?' in sqlite3 and '%s' / '$1' in PostgreSQL drivers properly",
        "Avoid mistakenly formatting '%s' with Python's % operator",
      ],
      sections: [
        {
          heading: "Driver Placeholders",
          paragraphs: [
            "A common mistake in Python is writing cursor.execute('SELECT ... WHERE id = %s' % user_id), which performs string formatting in Python before the driver ever sees it. Always pass parameters as the second argument tuple: cursor.execute('SELECT ... WHERE id = %s', (user_id,)).",
          ],
          code: `import sqlite3\n\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE items (id INTEGER, name TEXT)")\nconn.execute("INSERT INTO items VALUES (?, ?)", (1, "O'Reilly"))\nprint(conn.execute("SELECT name FROM items WHERE id = ?", (1,)).fetchone())`,
        },
      ],
      lab: {
        title: "Run an In-Memory Parameterized SQLite Test",
        steps: [
          "Run the in-memory sqlite3 snippet above inserting \"O'Reilly\" with a single quote.",
          "Verify the apostrophe is stored and queried cleanly without escaping hacks.",
        ],
        expectedOutcome: "Quotes handled safely by parameter binding.",
      },
      check: {
        question: "Which call is properly parameterized in sqlite3?",
        options: [
          "cur.execute(f'SELECT * FROM t WHERE k={k}')",
          "cur.execute('SELECT * FROM t WHERE k = ?', (k,))",
          "cur.execute('SELECT * FROM t WHERE k = ?' % k)",
          "cur.execute('SELECT * FROM t WHERE k = ' + k)",
        ],
        correctIndex: 1,
        explanation:
          "Passing (k,) as the second argument to execute() binds k safely as a parameter.",
      },
    },
    {
      slug: "orm-and-dynamic-identifiers",
      title: "ORMs, ORDER BY & Dynamic Identifiers",
      summary:
        "Handle table names, column names, and ORDER BY clauses that cannot be parameterized.",
      minutes: 13,
      objectives: [
        "Explain why SQL parameters cannot bind column or table names",
        "Use strict allowlist dictionaries for dynamic sorting and filtering",
      ],
      sections: [
        {
          heading: "Beyond Value Placeholders",
          paragraphs: [
            "Database drivers only bind literal values (strings, numbers) with placeholders—not SQL identifiers like table names, column names, or ASC/DESC keywords. Even applications using an ORM can become vulnerable if they pass raw user strings into order_by() or raw() helpers.",
            "Map user-friendly keys through a fixed dictionary of approved SQL columns.",
          ],
          code: `COLUMN_MAP = {"name": "display_name", "date": "created_at"}\ncol = COLUMN_MAP.get(user_sort, "created_at")`,
        },
      ],
      lab: {
        title: "Build an Allowlist Column Mapper",
        steps: [
          "Create COLUMN_MAP mapping 'title' and 'minutes' to safe SQL column names.",
          "Verify unknown keys fall back to a default safe column.",
        ],
        expectedOutcome: "Safe dynamic sorting without raw user strings in SQL.",
      },
      check: {
        question: "How should dynamic ORDER BY column names be secured?",
        options: [
          "Bind them with '?'",
          "Map user input through a strict server-side allowlist of approved column names",
          "Quote them with single quotes",
          "Validate them only in JavaScript",
        ],
        correctIndex: 1,
        explanation:
          "SQL placeholders cannot bind identifiers, so a server-side allowlist/map is required.",
      },
    },
    {
      slug: "html-attribute-and-js-contexts",
      title: "Browser Contexts: HTML, Attributes, URLs & JS",
      summary:
        "Understand why safe output encoding depends on where data lands in the document.",
      minutes: 14,
      objectives: [
        "Distinguish HTML body text, quoted attributes, URLs, and inline script contexts",
        "Explain why HTML-escaping alone cannot protect an unquoted attribute or javascript: URL",
      ],
      sections: [
        {
          heading: "Context-Aware Encoding",
          paragraphs: [
            "Escaping <, >, &, \", and ' protects HTML element text and double-quoted attributes. However, placing user input inside href=\"...\" allows javascript: URLs unless the scheme is validated (http/https only).",
            "Never concatenate untrusted strings into inline <script> blocks; pass structured data safely via JSON or data-* attributes.",
          ],
          code: `import html\n\nunsafe = '<img src=x onerror=alert(1)>'\nprint(html.escape(unsafe, quote=True))`,
        },
      ],
      lab: {
        title: "Inspect html.escape() Output",
        steps: [
          "Run html.escape('<script>\"test\"</script>', quote=True) in Python.",
          "Check how <, >, and \" are converted to HTML entities.",
        ],
        expectedOutcome: "HTML entities neutralize tag and attribute breakouts.",
      },
      check: {
        question: "Why is html.escape() alone not enough for a user-supplied <a href=\"...\"> link?",
        options: [
          "html.escape() removes https://",
          "A value like 'javascript:...' contains no < or > characters and still executes when clicked",
          "Browsers ignore href attributes",
          "html.escape() only works on integers",
        ],
        correctIndex: 1,
        explanation:
          "URLs require scheme allowlisting (e.g., http/https) in addition to attribute escaping.",
      },
    },
    {
      slug: "reflected-stored-and-dom-xss",
      title: "Reflected, Stored & DOM-Based XSS",
      summary:
        "Compare the three primary cross-site scripting data flows and how modern frameworks mitigate them.",
      minutes: 15,
      objectives: [
        "Differentiate reflected, stored, and DOM-based XSS",
        "Prefer textContent over innerHTML in client-side DOM updates",
      ],
      sections: [
        {
          heading: "Three Flows, One Root Cause",
          paragraphs: [
            "Reflected XSS bounces untrusted request data straight back in the HTTP response. Stored XSS saves untrusted input in a database and renders it to later visitors. DOM XSS occurs entirely in client-side JavaScript when untrusted sources (like location.search) flow into dangerous sinks (like innerHTML).",
            "React/JSX auto-escapes text expressions, and vanilla DOM code should use element.textContent instead of innerHTML.",
          ],
          code: `// Safe DOM text update:\n// el.textContent = userComment;\n// Avoid raw HTML sinks: el.innerHTML = userComment;`,
        },
      ],
      lab: {
        title: "Compare textContent vs. innerHTML",
        steps: [
          "Review a small HTML snippet comparing el.textContent = input vs. el.innerHTML = input.",
          "Verify why textContent renders '<b>hi</b>' literally as text rather than bold HTML.",
        ],
        expectedOutcome: "Clear preference for safe DOM text APIs.",
      },
      check: {
        question: "Which DOM property safely inserts untrusted text without parsing HTML?",
        options: ["innerHTML", "outerHTML", "textContent", "document.write"],
        correctIndex: 2,
        explanation:
          "textContent sets literal text nodes and never parses markup or executes event handlers.",
      },
    },
    {
      slug: "content-security-policy-basics",
      title: "Content Security Policy (CSP) Defense-in-Depth",
      summary:
        "Use CSP headers to restrict script origins and limit the impact of injection bugs.",
      minutes: 13,
      objectives: [
        "Read basic CSP directives such as default-src, script-src, and object-src",
        "Understand why CSP complements—never replaces—proper output encoding",
      ],
      sections: [
        {
          heading: "Defense in Depth for Browsers",
          paragraphs: [
            "A strong Content-Security-Policy header tells the browser which script sources are trusted and blocks inline <script> execution unless a cryptographic nonce or hash matches.",
            "Avoid 'unsafe-inline' and 'unsafe-eval' in script-src whenever possible.",
          ],
          code: `Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'`,
        },
      ],
      lab: {
        title: "Read and Critique a CSP Header",
        steps: [
          "Compare default-src 'self'; script-src 'self' against script-src * 'unsafe-inline'.",
          "Identify why 'unsafe-inline' weakens XSS mitigation.",
        ],
        expectedOutcome: "Ability to evaluate basic CSP directives.",
      },
      check: {
        question: "Which CSP directive restricts where JavaScript can be loaded and executed from?",
        options: ["img-src", "script-src", "font-src", "style-src"],
        correctIndex: 1,
        explanation:
          "script-src controls allowed JavaScript sources and inline script policies.",
      },
    },
    {
      slug: "csrf-tokens-and-samesite-cookies",
      title: "CSRF Tokens & SameSite Cookies",
      summary:
        "Prevent third-party sites from triggering unwanted authenticated actions.",
      minutes: 14,
      objectives: [
        "Explain how browsers automatically attach cookies on cross-site requests",
        "Combine SameSite=Lax/Strict cookies with server-verified CSRF tokens",
      ],
      sections: [
        {
          heading: "Cross-Site Request Forgery Defenses",
          paragraphs: [
            "Because browsers automatically send session cookies with requests to a domain, a malicious page can submit a hidden form to another site unless defenses are present.",
            "Modern apps combine SameSite=Lax (or Strict) session cookies, GET-must-be-safe semantics, and unpredictable per-session CSRF tokens verified on state-changing POST/PUT/DELETE requests.",
          ],
          code: `Set-Cookie: session_id=...; HttpOnly; Secure; SameSite=Lax; Path=/`,
        },
      ],
      lab: {
        title: "Inspect Session Cookie Flags",
        steps: [
          "Open DevTools Application/Storage -> Cookies on a local site and inspect HttpOnly, Secure, and SameSite columns.",
          "Explain what each of the three flags protects against.",
        ],
        expectedOutcome: "Clear understanding of HttpOnly, Secure, and SameSite.",
      },
      check: {
        question: "What does the HttpOnly flag on a session cookie protect against?",
        options: [
          "It prevents the cookie from being sent over HTTPS",
          "It blocks client-side JavaScript (document.cookie) from reading the cookie",
          "It compresses the cookie value",
          "It disables SameSite checks",
        ],
        correctIndex: 1,
        explanation:
          "HttpOnly hides the cookie from JavaScript APIs like document.cookie, reducing session-theft impact from XSS.",
      },
    },
  ],
};
