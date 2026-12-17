import type { LearningModulePath } from "@/content/learning-modules/types";

export const webAccess: LearningModulePath = {
  slug: "web-access",
  title: "Web Access",
  level: "beginner",
  category: "Web Security",
  summary:
    "Explore HTTP requests and responses, browser security boundaries (SOP & CORS), cookies and session lifecycles, authentication, JWTs, REST APIs, and web security assessment.",
  description:
    "A structured, hands-on web application security path connecting HTTP fundamentals and browser behavior to authentication, authorization, and API assessment.",
  prerequisites: [
    "Basic networking concepts (TCP/IP, DNS, ports) — Network Basics is recommended",
    "Familiarity with a web browser's Developer Tools (Network & Application tabs) and `curl`",
    "All testing exercises are restricted to local or intentionally vulnerable lab applications",
  ],
  outcomes: [
    "Inspect HTTP requests, responses, security headers, and TLS behavior using DevTools and curl",
    "Explain Same-Origin Policy, CORS headers, cookie attributes, and session lifecycles",
    "Evaluate password/MFA flows, JWT structure/validation, and role-based access control",
    "Conduct and document a structured local web application security assessment capstone",
  ],
  labSafety:
    "All web inspection and authorization checks must be performed strictly against local test servers, intentionally vulnerable lab apps, or systems you own with explicit authorization. Never test real third-party accounts or production websites.",
  modules: [
    {
      slug: "web-architecture-and-http",
      title: "Web Architecture & HTTP",
      description:
        "Trace the end-to-end web request lifecycle, HTTP message anatomy, headers, status codes, and HTTPS/TLS.",
      lessonSlugs: [
        "how-the-web-works",
        "http-requests-and-responses",
        "http-methods-status-codes-and-headers",
        "https-tls-and-secure-communication",
      ],
    },
    {
      slug: "browser-cookies-and-sessions",
      title: "Browser, Cookies & Sessions",
      description:
        "Understand Same-Origin Policy, cookie security flags, session state lifecycles, and cross-origin CORS rules.",
      lessonSlugs: [
        "browser-architecture-and-same-origin-policy",
        "cookies-attributes-and-browser-storage",
        "sessions-and-session-lifecycle",
        "cors-origins-and-cross-origin-requests",
      ],
    },
    {
      slug: "authentication-and-application-access",
      title: "Authentication & Application Access",
      description:
        "Distinguish AuthN from AuthZ, secure password/recovery flows, inspect JWTs, and identify broken access control.",
      lessonSlugs: [
        "authentication-vs-authorization-in-web-apps",
        "password-based-authentication-and-mfa",
        "session-tokens-jwts-and-secure-token-handling",
        "access-control-user-roles-and-common-flaws",
      ],
    },
    {
      slug: "apis-and-web-security-assessment",
      title: "APIs & Web Security Assessment",
      description:
        "Evaluate REST API authentication, understand core web vulnerability classes, and complete a local assessment capstone.",
      lessonSlugs: [
        "rest-apis-json-and-api-authentication",
        "understanding-common-web-vulnerabilities",
        "practical-web-application-security-assessment-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "how-the-web-works",
      title: "How the Web Works",
      summary:
        "Follow a single browser navigation from URL parsing and DNS lookup through TCP, TLS, and HTTP rendering.",
      minutes: 14,
      objectives: [
        "Trace the sequence: URL -> DNS -> TCP -> TLS -> HTTP -> DOM rendering",
        "Identify client-side (browser) vs. server-side (API/database) responsibilities",
        "Use Browser DevTools Network tab to time each connection phase",
      ],
      sections: [
        {
          heading: "From URL to rendered page",
          paragraphs: [
            "When you enter `https://portal.example.test/dashboard` into a browser, the browser parses the scheme (`https`), host (`portal.example.test`), and path (`/dashboard`). It resolves the host via DNS, opens a TCP connection to port `443`, negotiates TLS encryption, and sends an HTTP request.",
            "The server processes the request, queries its backend/database if needed, and returns an HTTP response containing HTML, JSON, or static assets.",
          ],
          code: `Browser -> DNS Lookup -> TCP Handshake (443) -> TLS Handshake -> HTTP GET /dashboard`,
        },
      ],
      lab: {
        title: "Inspect connection timing in DevTools",
        steps: [
          "Open your local Cyber Nexus dev server or `http://localhost:3000` in a browser.",
          "Open Developer Tools -> Network tab, reload the page, and click the first document request to view its Timing breakdown.",
        ],
        expectedOutcome:
          "You see DNS, initial connection, request sent, and TTFB (Time to First Byte) timings.",
      },
      check: {
        question: "In an HTTPS request, which two steps complete BEFORE the browser sends the HTTP GET request?",
        options: [
          "DOM rendering and cookie deletion",
          "TCP handshake and TLS handshake",
          "JSON parsing and SQL execution",
          "CSS layout and image decoding",
        ],
        correctIndex: 1,
        explanation:
          "The client establishes the TCP connection and completes the TLS handshake so the HTTP request itself travels encrypted.",
      },
    },
    {
      slug: "http-requests-and-responses",
      title: "HTTP Requests and Responses",
      summary:
        "Read raw HTTP request and response messages, including start lines, headers, blank-line separators, and bodies.",
      minutes: 16,
      objectives: [
        "Break down an HTTP request (method, target, version, headers, body)",
        "Break down an HTTP response (version, status code, reason, headers, body)",
        "Inspect raw HTTP exchanges with `curl -v`",
      ],
      sections: [
        {
          heading: "Anatomy of HTTP messages",
          paragraphs: [
            "HTTP messages are structured text (or binary-framed in HTTP/2 and HTTP/3) consisting of a start line, key-value headers, a blank line, and an optional body.",
          ],
          code: `# HTTP Request\nGET /api/profile HTTP/1.1\nHost: localhost:3000\nAccept: application/json\n\n# HTTP Response\nHTTP/1.1 200 OK\nContent-Type: application/json\nCache-Control: no-store\n\n{"user":"student","role":"member"}`,
        },
      ],
      lab: {
        title: "Inspect raw headers with curl",
        steps: [
          "Run `curl -i http://localhost:3000/domains` against your local test server (or any local server you own).",
          "Identify the status line and at least three security/response headers.",
        ],
        expectedOutcome:
          "You read the raw HTTP response status line and headers directly in the terminal.",
      },
      check: {
        question: "Which component separates HTTP headers from the message body in HTTP/1.1?",
        options: [
          "A semicolon `;`",
          "An empty blank line (`\\r\\n\\r\\n`)",
          "A `<head>` HTML tag",
          "A JSON bracket `{`",
        ],
        correctIndex: 1,
        explanation:
          "HTTP/1.1 uses a blank line (CRLF) to mark the end of headers and the start of the optional body.",
      },
    },
    {
      slug: "http-methods-status-codes-and-headers",
      title: "HTTP Methods, Status Codes and Headers",
      summary:
        "Understand safe vs. state-changing HTTP methods, status code families, and defensive HTTP response headers.",
      minutes: 18,
      objectives: [
        "Distinguish safe/idempotent methods (GET, HEAD) from state-changing ones (POST, PUT, DELETE)",
        "Interpret 2xx, 3xx, 4xx, and 5xx status codes accurately",
        "Explain core security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`)",
      ],
      sections: [
        {
          heading: "Methods and defensive headers",
          paragraphs: [
            "`GET` should only retrieve data without modifying server state; `POST`, `PUT`, `PATCH`, and `DELETE` modify resources. Never perform state-changing actions like password resets or deletions via `GET`.",
            "Security headers instruct browsers to enforce strict boundaries: `Content-Security-Policy` restricts script/resource origins, `X-Frame-Options: DENY` blocks clickjacking, and `X-Content-Type-Options: nosniff` prevents MIME-type sniffing.",
          ],
          code: `Content-Security-Policy: default-src 'self'; frame-ancestors 'none'\nX-Frame-Options: DENY\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin`,
        },
      ],
      lab: {
        title: "Verify security headers locally",
        steps: [
          "Inspect `next.config.ts` in Cyber Nexus or run `curl -I http://localhost:3000`.",
          "List the five security headers configured and what attack each mitigates.",
        ],
        expectedOutcome:
          "You verify CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy.",
      },
      check: {
        question: "Which HTTP response header helps prevent clickjacking by forbidding a page from being embedded in an `<iframe>`?",
        options: [
          "X-Content-Type-Options: nosniff",
          "X-Frame-Options: DENY (or CSP frame-ancestors 'none')",
          "Cache-Control: public",
          "Accept-Encoding: gzip",
        ],
        correctIndex: 1,
        explanation:
          "`X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` prevent malicious sites from framing your UI.",
      },
    },
    {
      slug: "https-tls-and-secure-communication",
      title: "HTTPS, TLS and Secure Communication",
      summary:
        "Learn how TLS certificates, HSTS, and mixed-content rules protect web traffic against eavesdropping and tampering.",
      minutes: 17,
      objectives: [
        "Explain the three guarantees of TLS: confidentiality, integrity, and server authentication",
        "Understand how `Strict-Transport-Security` (HSTS) prevents HTTP downgrade attacks",
        "Recognize why mixed HTTP content on an HTTPS page weakens security",
      ],
      sections: [
        {
          heading: "Certificates and HSTS",
          paragraphs: [
            "HTTPS wraps HTTP inside TLS. During the handshake, the server presents an X.509 certificate signed by a trusted Certificate Authority (CA) proving it owns the domain.",
            "Sending `Strict-Transport-Security: max-age=31536000; includeSubDomains` instructs browsers to refuse plaintext HTTP connections to that domain.",
          ],
          code: `Strict-Transport-Security: max-age=31536000; includeSubDomains`,
        },
      ],
      lab: {
        title: "Inspect a TLS certificate chain",
        steps: [
          "Run `curl -vI https://example.com 2>&1 | grep -E 'subject:|issuer:|SSL connection'`.",
          "Note the negotiated TLS version (e.g., TLSv1.3) and certificate issuer.",
        ],
        expectedOutcome:
          "You verify TLS 1.2/1.3 negotiation and certificate subject/issuer metadata.",
      },
      check: {
        question: "What problem does HTTP Strict Transport Security (HSTS) solve?",
        options: [
          "It replaces server-side password hashing",
          "It forces browsers to connect only over HTTPS, preventing plaintext HTTP downgrade attacks",
          "It compresses JavaScript bundles",
          "It disables cookies on localhost",
        ],
        correctIndex: 1,
        explanation:
          "HSTS tells browsers never to downgrade to plaintext HTTP for the specified duration.",
      },
    },
    {
      slug: "browser-architecture-and-same-origin-policy",
      title: "Browser Architecture and the Same-Origin Policy",
      summary:
        "Understand how browsers define an origin (`scheme + host + port`) and isolate tabs via the Same-Origin Policy.",
      minutes: 18,
      objectives: [
        "Determine whether two URLs share the same origin",
        "Explain why the Same-Origin Policy (SOP) blocks cross-origin DOM/response reads",
        "Distinguish same-origin from same-site",
      ],
      sections: [
        {
          heading: "What defines an origin?",
          paragraphs: [
            "Two URLs share the **same origin** if and only if their **scheme** (`https`), **host** (`app.example.com`), and **port** (`443`) match exactly.",
            "Without SOP, any malicious tab you open could silently read your email or banking responses in another tab. SOP allows cross-origin embedding in some cases, but blocks scripts from reading cross-origin response bodies unless explicitly permitted.",
          ],
          code: `Base: https://club.example.edu/about\n  https://club.example.edu/join        -> SAME ORIGIN\n  http://club.example.edu/about        -> DIFFERENT (scheme)\n  https://api.club.example.edu/v1      -> DIFFERENT (host)\n  https://club.example.edu:8443/about  -> DIFFERENT (port)`,
        },
      ],
      lab: {
        title: "Evaluate origin pairs",
        steps: [
          "Compare `http://localhost:3000/learn` with `http://localhost:3000/team`, `http://localhost:3001/learn`, and `https://localhost:3000/learn`.",
          "Mark which pairs share the exact same origin.",
        ],
        expectedOutcome:
          "Only `http://localhost:3000/team` shares the exact scheme, host, and port.",
      },
      check: {
        question: "Which pair of URLs shares the SAME origin under the Same-Origin Policy?",
        options: [
          "http://example.com and https://example.com",
          "https://example.com:443/a and https://example.com/b",
          "https://app.example.com and https://api.example.com",
          "http://localhost:3000 and http://localhost:8080",
        ],
        correctIndex: 1,
        explanation:
          "Both use scheme `https`, host `example.com`, and default HTTPS port `443`.",
      },
    },
    {
      slug: "cookies-attributes-and-browser-storage",
      title: "Cookies, Attributes and Browser Storage",
      summary:
        "Inspect cookie flags (`HttpOnly`, `Secure`, `SameSite`, `Max-Age`) and compare cookies against `localStorage`.",
      minutes: 19,
      objectives: [
        "Explain the security role of `HttpOnly`, `Secure`, `SameSite`, `Path`, and `Domain`",
        "Compare `HttpOnly` cookies vs. `localStorage` for storing session tokens",
        "Inspect cookies in Browser DevTools Application tab",
      ],
      sections: [
        {
          heading: "Cookie security attributes",
          paragraphs: [
            "Browsers automatically attach matching cookies to requests. To protect session cookies: set `HttpOnly` (prevents JS `document.cookie` access), `Secure` (HTTPS only), and `SameSite=Lax` or `Strict` (blocks cross-site CSRF).",
            "Never store high-privilege session secrets in `localStorage` if an XSS flaw could read them; `HttpOnly` cookies keep tokens inaccessible to JavaScript.",
          ],
          code: `Set-Cookie: cn_session=opaque_token_here; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=3600`,
        },
      ],
      lab: {
        title: "Inspect local browser storage vs. cookies",
        steps: [
          "Open DevTools -> Application tab on `http://localhost:3000`.",
          "Inspect `Local Storage` (used for non-sensitive UI theme/learning progress) vs. the `Cookies` section.",
        ],
        expectedOutcome:
          "You verify that only non-sensitive client preferences live in `localStorage`.",
      },
      check: {
        question: "Which combination of cookie attributes best protects a session cookie against XSS theft, network sniffing, and CSRF?",
        options: [
          "Domain=*; Path=/",
          "HttpOnly; Secure; SameSite=Lax",
          "Max-Age=99999999 only",
          "Store in localStorage instead",
        ],
        correctIndex: 1,
        explanation:
          "`HttpOnly` blocks JS access, `Secure` enforces HTTPS, and `SameSite=Lax/Strict` mitigates cross-site request forgery.",
      },
    },
    {
      slug: "sessions-and-session-lifecycle",
      title: "Sessions and Session Lifecycle",
      summary:
        "Follow how web apps create, rotate, expire, and revoke sessions securely from login to logout.",
      minutes: 17,
      objectives: [
        "Explain why session IDs must be cryptographically random and opaque",
        "Prevent session fixation by regenerating the session ID upon login",
        "Ensure logout and password changes invalidate sessions server-side",
      ],
      sections: [
        {
          heading: "Full lifecycle security",
          paragraphs: [
            "A secure session lifecycle has four rules: (1) generate high-entropy random IDs (at least 128 bits), (2) issue a **new** session ID after authentication to stop session fixation, (3) enforce both idle and absolute timeouts, and (4) destroy the server-side session record on logout—not just clearing the cookie.",
          ],
        },
      ],
      lab: {
        title: "Audit a session lifecycle checklist",
        steps: [
          "Review a fictional app that keeps the same `sid` cookie before and after login and only removes the cookie in JS on logout.",
          "Identify the two vulnerabilities (session fixation and orphaned server session).",
        ],
        expectedOutcome:
          "You specify regenerating `sid` on login and revoking the token server-side on logout.",
      },
      check: {
        question: "Why should a web application issue a brand-new session identifier immediately after a user logs in?",
        options: [
          "To prevent session fixation attacks where an attacker pre-sets a known session ID",
          "To make the URL shorter",
          "To disable TLS",
          "To allow HTTP caching",
        ],
        correctIndex: 0,
        explanation:
          "Regenerating the session ID on authentication ensures any pre-login token cannot be hijacked after sign-in.",
      },
    },
    {
      slug: "cors-origins-and-cross-origin-requests",
      title: "CORS, Origins and Cross-Origin Requests",
      summary:
        "Understand how Cross-Origin Resource Sharing (CORS) relaxes SOP safely—and how misconfigured wildcards expose data.",
      minutes: 18,
      objectives: [
        "Explain how `Origin` and `Access-Control-Allow-Origin` headers work",
        "Trace a CORS preflight `OPTIONS` request",
        "Identify dangerous CORS misconfigurations (arbitrary Origin reflection + `Allow-Credentials: true`)",
      ],
      sections: [
        {
          heading: "Safe vs. unsafe CORS policies",
          paragraphs: [
            "When `https://app.example.test` fetches from `https://api.example.test`, the browser sends an `Origin` header. The server decides whether to allow reading by returning `Access-Control-Allow-Origin: https://app.example.test`.",
            "Never blindly reflect any incoming `Origin` header alongside `Access-Control-Allow-Credentials: true`—that allows any external website to read authenticated API responses.",
          ],
          code: `# Safe explicit allowlist\nAccess-Control-Allow-Origin: https://club.example.edu\nAccess-Control-Allow-Credentials: true\nVary: Origin`,
        },
      ],
      lab: {
        title: "Simulate a CORS preflight check",
        steps: [
          "Review a curl preflight command: `curl -i -X OPTIONS -H 'Origin: https://evil.test' -H 'Access-Control-Request-Method: POST' http://localhost:3000/api/test`.",
          "State what header must NOT echo `https://evil.test`.",
        ],
        expectedOutcome:
          "`Access-Control-Allow-Origin` must only return trusted allowlisted origins.",
      },
      check: {
        question: "Why is reflecting any arbitrary `Origin` header together with `Access-Control-Allow-Credentials: true` dangerous?",
        options: [
          "It breaks CSS animations",
          "It lets any malicious website make credentialed cross-origin requests and read private user responses",
          "It disables HTTPS",
          "It blocks localhost development",
        ],
        correctIndex: 1,
        explanation:
          "Arbitrary origin reflection with credentials effectively bypasses the Same-Origin Policy for authenticated endpoints.",
      },
    },
    {
      slug: "authentication-vs-authorization-in-web-apps",
      title: "Authentication vs Authorization in Web Applications",
      summary:
        "Enforce server-side authentication and per-resource authorization on every endpoint, never trusting client UI state.",
      minutes: 17,
      objectives: [
        "Distinguish AuthN checks from AuthZ checks in route handlers",
        "Explain why hiding a button in the frontend is NOT authorization",
        "Return accurate `401` vs `403` responses",
      ],
      sections: [
        {
          heading: "Never trust client-side enforcement",
          paragraphs: [
            "Hiding an 'Admin' link in React or disabling a button in HTML only affects the UI. Attackers or automated tools send requests directly to API endpoints with `curl`.",
            "Every protected server route and API handler must independently verify both **who** the caller is (`401` if unauthenticated) and **whether they own or are permitted** to access that exact record (`403` if unauthorized).",
          ],
        },
      ],
      lab: {
        title: "Trace an authorization boundary",
        steps: [
          "Inspect a fictional handler `GET /api/submissions/:id` that checks `if (!session) return 401`, then returns the row.",
          "Identify the missing check (`submission.userId !== session.userId && session.role !== 'admin'`).",
        ],
        expectedOutcome:
          "You add explicit per-record ownership verification before returning data.",
      },
      check: {
        question: "If a user is logged in as a standard member and requests an admin-only API endpoint, which HTTP status code should the server return?",
        options: ["200 OK", "302 Found", "401 Unauthorized", "403 Forbidden"],
        correctIndex: 3,
        explanation:
          "`403 Forbidden` indicates the caller is authenticated, but lacks permission for the requested action.",
      },
    },
    {
      slug: "password-based-authentication-and-mfa",
      title: "Password-Based Authentication and MFA",
      summary:
        "Secure login, rate limiting, MFA verification, and password-reset flows against enumeration and brute force.",
      minutes: 18,
      objectives: [
        "Apply rate limiting and generic error messages on login and password-reset endpoints",
        "Secure password-reset tokens (high entropy, short TTL, single-use, hashed at rest)",
        "Combine password auth with TOTP or WebAuthn/FIDO2 MFA",
      ],
      sections: [
        {
          heading: "Login and recovery pitfalls",
          paragraphs: [
            "Login forms should return a generic `'Invalid credentials'` message instead of revealing `'User does not exist'` vs. `'Wrong password'`. Similarly, password-reset tokens must be single-use, expire quickly (e.g., 15 minutes), and never be leaked in `Referer` headers or URLs logged in analytics.",
          ],
        },
      ],
      lab: {
        title: "Audit a password reset flow",
        steps: [
          "Evaluate a reset link `/reset?token=1042` that never expires and can be reused.",
          "List three fixes: 256-bit random token, 15-minute expiration, and single-use invalidation.",
        ],
        expectedOutcome:
          "Predictable, reusable reset tokens are replaced with short-lived high-entropy single-use tokens.",
      },
      check: {
        question: "Why should a login endpoint return the same generic error message for both unknown emails and wrong passwords?",
        options: [
          "To prevent account enumeration",
          "To reduce JSON size by 2 bytes",
          "Because HTTP forbids detailed messages",
          "To disable rate limiting",
        ],
        correctIndex: 0,
        explanation:
          "Generic error messages prevent attackers from probing which email addresses are registered.",
      },
    },
    {
      slug: "session-tokens-jwts-and-secure-token-handling",
      title: "Session Tokens, JWTs and Secure Token Handling",
      summary:
        "Inspect JSON Web Token (JWT) structure (`header.payload.signature`), understand Base64URL encoding, and avoid common JWT flaws.",
      minutes: 20,
      objectives: [
        "Decode the three dot-separated parts of a JWT",
        "Recognize that JWT payloads are Base64URL-encoded (readable by anyone), NOT encrypted",
        "Verify signature algorithms (`alg` allowlist), `exp`, `iss`, and `aud` server-side",
      ],
      sections: [
        {
          heading: "Inside a JWT",
          paragraphs: [
            "A signed JWT (JWS) has three Base64URL parts: `header.payload.signature`. Anyone holding the token can decode the header and payload—so never put secrets inside a standard JWT.",
            "Server verification must enforce an explicit allowed algorithm (never trust `'alg': 'none'` or confuse HMAC with RSA public keys) and check `exp` expiration.",
          ],
          code: `Header:    {"alg":"HS256","typ":"JWT"}\nPayload:   {"sub":"u_42","role":"member","exp":1797600000}\nSignature: HMACSHA256(base64Url(header) + "." + base64Url(payload), secret)`,
        },
      ],
      lab: {
        title: "Decode a sample JWT payload safely",
        steps: [
          "Inspect the sample payload `eyJzdWIiOiJ1XzQyIiwicm9sZSI6Im1lbWJlciJ9` using `echo '...' | base64 -d` (or Node/Python).",
          "Confirm that decoding requires NO secret key—only signature verification requires the secret.",
        ],
        expectedOutcome:
          "You decode `{\"sub\":\"u_42\",\"role\":\"member\"}` and verify why secrets do not belong in JWT claims.",
      },
      check: {
        question: "Which statement about standard signed JWTs (JWS) is true?",
        options: [
          "The payload is encrypted so the client cannot read it",
          "The payload is Base64URL-encoded and readable by anyone; the signature only protects integrity",
          "JWTs cannot expire",
          "Setting `alg: none` makes a JWT stronger",
        ],
        correctIndex: 1,
        explanation:
          "A standard JWS signs the payload for integrity/authenticity, but its contents are Base64URL-encoded and visible.",
      },
    },
    {
      slug: "access-control-user-roles-and-common-flaws",
      title: "Access Control, User Roles and Common Implementation Flaws",
      summary:
        "Identify and remediate Broken Object Level Authorization (IDOR) and missing function-level access control in local labs.",
      minutes: 19,
      objectives: [
        "Explain Insecure Direct Object Reference (IDOR / BOLA)",
        "Distinguish horizontal privilege escalation from vertical privilege escalation",
        "Implement deny-by-default authorization checks on every handler",
      ],
      sections: [
        {
          heading: "Horizontal vs. vertical escalation",
          paragraphs: [
            "**Horizontal escalation (IDOR/BOLA)** occurs when User A changes `?id=101` to `?id=102` and reads User B's private record. **Vertical escalation** occurs when a standard user accesses an admin-only function such as `/api/admin/export`.",
            "Fix both by deriving the user ID from the verified server session (`session.userId`), scoping database queries (`WHERE id = ? AND owner_id = ?`), and enforcing role checks server-side.",
          ],
        },
      ],
      lab: {
        title: "Patch an IDOR vulnerability in pseudocode",
        steps: [
          "Review: `const doc = db.docs.findById(req.params.id); return res.json(doc);`.",
          "Add an ownership guard checking `doc.ownerId === req.session.userId` (returning `403` otherwise).",
        ],
        expectedOutcome:
          "Users can only retrieve documents they own or are explicitly shared on.",
      },
      check: {
        question: "A logged-in student changes `/api/notes/15` to `/api/notes/16` and views another student's private draft. What is this flaw called?",
        options: [
          "Clickjacking",
          "Broken Object Level Authorization (IDOR)",
          "DNS tunneling",
          "HSTS preload",
        ],
        correctIndex: 1,
        explanation:
          "Accessing another user's object by modifying an identifier without server-side ownership checks is IDOR / BOLA.",
      },
    },
    {
      slug: "rest-apis-json-and-api-authentication",
      title: "REST APIs, JSON and API Authentication",
      summary:
        "Evaluate RESTful JSON endpoints, Bearer token headers, input schema validation, and safe error responses.",
      minutes: 18,
      objectives: [
        "Inspect JSON API requests using `Authorization: Bearer <token>`",
        "Validate incoming JSON payloads strictly with schemas (such as Zod)",
        "Avoid leaking stack traces or internal database errors in API responses",
      ],
      sections: [
        {
          heading: "API boundaries and schema validation",
          paragraphs: [
            "Modern web apps expose JSON APIs. Validate every request body against a strict schema (expected types, lengths, allowed fields) to prevent mass-assignment bugs where an attacker sends `{\"role\": \"admin\"}` in a profile update.",
          ],
          code: `curl -s -X POST http://localhost:3000/api/example \\\n  -H "Authorization: Bearer <token>" \\\n  -H "Content-Type: application/json" \\\n  -d '{"name":"cyber-nexus"}'`,
        },
      ],
      lab: {
        title: "Review an API schema",
        steps: [
          "Inspect `src/lib/schemas/content.ts` in this repository to see how Zod enforces strict field types and URLs.",
          "Note why rejecting unknown or malformed fields early protects downstream logic.",
        ],
        expectedOutcome:
          "You see schema validation applied as a concrete defensive boundary.",
      },
      check: {
        question: "What vulnerability occurs when an API blindly passes all JSON fields from `req.body` into a database update, letting a user set `role: 'admin'`?",
        options: [
          "Mass assignment (excessive property binding)",
          "ARP spoofing",
          "Mixed content",
          "DNS NXDOMAIN",
        ],
        correctIndex: 0,
        explanation:
          "Mass assignment happens when unvalidated request properties overwrite sensitive internal model fields.",
      },
    },
    {
      slug: "understanding-common-web-vulnerabilities",
      title: "Understanding Common Web Application Vulnerabilities",
      summary:
        "Survey key OWASP-aligned web risks—Injection, XSS, CSRF, and SSRF—and their primary engineering defenses.",
      minutes: 20,
      objectives: [
        "Explain SQL/Command Injection and why parameterized queries stop it",
        "Explain Cross-Site Scripting (XSS) and context-aware output encoding",
        "Understand Cross-Site Request Forgery (CSRF) and Server-Side Request Forgery (SSRF)",
      ],
      sections: [
        {
          heading: "Four foundational web flaw classes",
          paragraphs: [
            "**Injection (SQLi/Command):** Untrusted input interpreted as code. Defend with parameterized queries and avoiding shell interpolation. **XSS:** Untrusted input rendered as executable browser script. Defend with auto-escaping frameworks (React) and strict CSP.",
            "**CSRF:** Tricking a logged-in browser into submitting an unintended state-changing request. Defend with `SameSite` cookies and CSRF tokens. **SSRF:** Tricking a server into fetching attacker-chosen internal URLs. Defend with URL allowlists and blocking metadata IPs.",
          ],
        },
      ],
      lab: {
        title: "Match four flaws to their primary defense",
        steps: [
          "Match: SQL Injection, XSS, CSRF, and SSRF.",
          "Pair each with: Parameterized queries, Output escaping + CSP, SameSite + CSRF token, and Outbound URL allowlisting.",
        ],
        expectedOutcome:
          "All four vulnerability classes are paired with their root-cause defense.",
      },
      check: {
        question: "What is the most reliable primary defense against SQL Injection?",
        options: [
          "Hiding the SQL error message only",
          "Parameterized queries (prepared statements) that separate SQL structure from user data",
          "Base64-encoding the username",
          "Adding a CSS border to the input box",
        ],
        correctIndex: 1,
        explanation:
          "Parameterized queries ensure user-supplied values are treated strictly as data, never as executable SQL syntax.",
      },
    },
    {
      slug: "practical-web-application-security-assessment-capstone",
      title: "Capstone: Local Web Application Security Assessment",
      summary:
        "Assess a fictional local web app (`nexus-notes.local`), map routes and boundaries, audit cookies/headers, and document findings.",
      minutes: 25,
      objectives: [
        "Map application routes, APIs, and authentication/authorization boundaries",
        "Audit cookies, CORS, and HTTP security headers",
        "Classify findings by severity and write a concise remediation report",
      ],
      sections: [
        {
          heading: "Fictional target: nexus-notes.local",
          paragraphs: [
            "You are auditing a local student-lab app (`http://nexus-notes.local:4000`) with routes `/login`, `/notes/:id`, and `/api/admin/users`. Inspection reveals: (1) Session cookie `sid` lacks `HttpOnly` and `SameSite`, (2) `GET /api/notes/102` returns another user's private note without checking `note.ownerId === session.userId`, (3) Responses omit `Content-Security-Policy` and `X-Frame-Options`, and (4) `Access-Control-Allow-Origin` echoes any `Origin` with `Allow-Credentials: true`.",
          ],
          code: `Target: http://nexus-notes.local:4000\n  [W-01] IDOR on GET /api/notes/:id (High)\n  [W-02] Arbitrary CORS Origin reflection + Credentials (High)\n  [W-03] Session cookie missing HttpOnly & SameSite=Lax (Medium)\n  [W-04] Missing CSP & X-Frame-Options headers (Medium)`,
        },
        {
          heading: "Assessment rubric & report format",
          paragraphs: [
            "Your report should cover: **1) Attack Surface Map** (routes & auth boundaries), **2) Findings by Severity** (W-01 through W-04 with reproduction evidence in the local lab), and **3) Concrete Remediations** (server-side ownership check, explicit CORS allowlist, `HttpOnly; Secure; SameSite=Lax` cookies, and strict CSP/frame headers).",
          ],
        },
      ],
      lab: {
        title: "Complete the web assessment report",
        steps: [
          "Rank W-01 through W-04 from highest to lowest risk.",
          "Write the exact server-side fix for W-01 (ownership check) and W-02 (CORS allowlist).",
        ],
        expectedOutcome:
          "A structured, severity-ranked web assessment report with actionable engineering fixes.",
      },
      check: {
        question: "In the `nexus-notes.local` capstone, why are W-01 (IDOR) and W-02 (CORS reflection + credentials) rated High severity?",
        options: [
          "They only affect page font rendering",
          "They directly allow unauthorized reading of other users' private application data",
          "They increase image file sizes",
          "They only occur over IPv6",
        ],
        correctIndex: 1,
        explanation:
          "Both flaws break confidentiality boundaries and allow unauthorized access to private user records.",
      },
    },
  ],
};
