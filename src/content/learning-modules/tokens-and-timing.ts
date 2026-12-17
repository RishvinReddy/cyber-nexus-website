import type { LearningModulePath } from "@/content/learning-modules/types";

export const tokensAndTiming: LearningModulePath = {
  slug: "tokens-and-timing",
  title: "Tokens and Timing",
  level: "intermediate",
  category: "Web Security",
  summary:
    "Study token validation, authentication boundaries, request ordering, and race conditions in test environments.",
  description:
    "Broken authentication and concurrency bugs often hide behind valid TLS and clean input escaping. This path explores JWT verification pitfalls, opaque session tokens, authorization checks (IDOR/BOLA), constant-time comparison, and atomic database transactions.",
  prerequisites: ["Web Access", "Web Input"],
  outcomes: [
    "Audit JWT headers, algorithms, expiration, and signature verification",
    "Distinguish authentication (who you are) from authorization (what you may access)",
    "Use constant-time comparison for secrets and tokens",
    "Prevent race conditions (TOCTOU) with atomic database constraints and locks",
  ],
  labSafety:
    "Test all token validation, authorization, and concurrency exercises strictly on localhost or isolated sandbox labs.",
  modules: [
    {
      slug: "session-tokens-and-jwt-anatomy",
      title: "Session Tokens & JWT Anatomy",
      description:
        "Inspect opaque random tokens vs. signed JWTs and verify signatures properly.",
      lessonSlugs: [
        "opaque-tokens-vs-jwts",
        "jwt-header-payload-signature",
        "jwt-alg-none-and-key-confusion",
        "token-expiry-revocation-and-rotation",
      ],
    },
    {
      slug: "authorization-and-access-boundaries",
      title: "Authorization & Access Boundaries",
      description:
        "Enforce object-level and function-level authorization on every endpoint.",
      lessonSlugs: [
        "authn-vs-authz-boundaries",
        "object-level-authorization-idor",
        "mass-assignment-and-field-allowlists",
      ],
    },
    {
      slug: "timing-and-concurrency-flaws",
      title: "Timing & Concurrency Flaws",
      description:
        "Eliminate timing side-channels and time-of-check/time-of-use race conditions.",
      lessonSlugs: [
        "constant-time-comparison-hmac",
        "password-reset-and-otp-throttling",
        "toctou-and-race-conditions",
        "atomic-transactions-and-idempotency",
      ],
    },
    {
      slug: "auth-and-concurrency-capstone",
      title: "Auth & Concurrency Hardening Capstone",
      description:
        "Design and verify a complete token, authorization, and atomic-update workflow.",
      lessonSlugs: [
        "signing-with-hmac-sha256",
        "auditing-multistep-checkout-flows",
        "tokens-and-timing-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "opaque-tokens-vs-jwts",
      title: "Opaque Session Tokens vs. JWTs",
      summary:
        "Compare server-stored random session IDs with stateless signed JSON Web Tokens.",
      minutes: 13,
      objectives: [
        "Explain why opaque tokens must come from a CSPRNG (e.g., secrets.token_urlsafe)",
        "Compare instant revocation of opaque sessions with stateless JWT trade-offs",
      ],
      sections: [
        {
          heading: "Choosing the Right Token Model",
          paragraphs: [
            "An opaque session token is a random 128–256 bit string mapped to a server-side session record. Revoking it on logout is instant: delete the record.",
            "A JWT carries claims in the token itself, signed by the server. Because it is stateless, revoking a stolen JWT before its exp timestamp requires a denylist or short lifetime + refresh rotation.",
          ],
          code: `import secrets\n\nsession_id = secrets.token_urlsafe(32)\nprint(len(session_id), session_id[:12])`,
        },
      ],
      lab: {
        title: "Generate High-Entropy Tokens",
        steps: [
          "Use Python's secrets.token_urlsafe(32) to generate three session tokens.",
          "Contrast why random.randint() must never be used for security tokens.",
        ],
        expectedOutcome: "Cryptographically random URL-safe session tokens.",
      },
      check: {
        question: "Which Python module should generate session IDs and reset tokens?",
        options: ["random", "secrets", "math", "time"],
        correctIndex: 1,
        explanation:
          "Python's secrets module uses the OS CSPRNG, whereas random is predictable.",
      },
    },
    {
      slug: "jwt-header-payload-signature",
      title: "JWT Structure: Header, Payload & Signature",
      summary:
        "Remember that Base64URL encoding is not encryption—anyone can read JWT claims.",
      minutes: 14,
      objectives: [
        "Decode a JWT header and payload with Base64URL",
        "Never place secrets or sensitive PII inside standard unencrypted JWT claims",
      ],
      sections: [
        {
          heading: "Signed, Not Encrypted",
          paragraphs: [
            "A standard JWS JWT has three dot-separated Base64URL parts: header.payload.signature. Anyone holding the token can decode the header and payload immediately.",
            "The signature guarantees integrity and authenticity—proving the claims were not altered—only if the server actually verifies the signature before trusting any claim.",
          ],
          code: `import base64, json\n\ntok = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMSJ9.sig"\nhdr_b64, pay_b64, _ = tok.split(".")\npayload = json.loads(base64.urlsafe_b64decode(pay_b64 + "=="))\nprint(payload)`,
        },
      ],
      lab: {
        title: "Inspect a Sample JWT Payload",
        steps: [
          "Decode the header and payload of the sample token above in Python.",
          "Explain why trusting jwt.decode(..., verify=False) in production is critical failure.",
        ],
        expectedOutcome: "Decoded JSON claims and clear verification requirement.",
      },
      check: {
        question: "What does a standard JWT signature provide?",
        options: [
          "Confidentiality/encryption of the payload",
          "Integrity and authenticity verification that claims were not tampered with",
          "Automatic CSRF protection",
          "Compression of HTTP headers",
        ],
        correctIndex: 1,
        explanation:
          "JWS JWTs are signed (integrity/authenticity), not encrypted; claims remain readable.",
      },
    },
    {
      slug: "jwt-alg-none-and-key-confusion",
      title: "JWT Algorithm Allowlists & Key Confusion",
      summary:
        "Pin accepted signing algorithms on the server rather than trusting the token's alg header.",
      minutes: 15,
      objectives: [
        "Explain why accepting 'alg': 'none' bypasses signature checks",
        "Explain HS256 vs. RS256 key-confusion bugs and how algorithm allowlists stop them",
      ],
      sections: [
        {
          heading: "Never Let the Token Choose the Verifier",
          paragraphs: [
            "Historically, some JWT libraries read the untrusted header's 'alg' field to decide how to verify. If 'alg' was 'none', verification succeeded with an empty signature; if 'alg' switched from RS256 to HS256, the public RSA key could be misused as an HMAC secret.",
            "Always configure an explicit server-side algorithm allowlist (e.g., algorithms=['HS256'] or ['RS256']) and reject everything else.",
          ],
          code: `ALLOWED_ALGS = {"HS256"}\ndef check_alg(header: dict):\n    if header.get("alg") not in ALLOWED_ALGS:\n        raise ValueError("Unsupported JWT algorithm")`,
        },
      ],
      lab: {
        title: "Enforce a Strict Algorithm Allowlist",
        steps: [
          "Test check_alg({'alg': 'HS256'}) vs. check_alg({'alg': 'none'}) in Python.",
          "Verify 'none' and 'RS256' are rejected immediately when only HS256 is expected.",
        ],
        expectedOutcome: "Algorithm allowlist blocks 'none' and unexpected algorithms.",
      },
      check: {
        question: "How do you prevent JWT algorithm confusion attacks?",
        options: [
          "Base64-encode the secret twice",
          "Enforce an explicit server-side allowlist of expected signing algorithms",
          "Put the public key inside the JWT payload",
          "Remove the exp claim",
        ],
        correctIndex: 1,
        explanation:
          "Pinning the expected algorithm(s) on the server prevents an attacker from switching to 'none' or another algorithm.",
      },
    },
    {
      slug: "token-expiry-revocation-and-rotation",
      title: "Token Expiry, Audiences & Refresh Rotation",
      summary:
        "Validate exp, nbf, iss, and aud claims and rotate refresh tokens.",
      minutes: 13,
      objectives: [
        "Verify exp (expiration), iss (issuer), and aud (audience) claims",
        "Use short-lived access tokens paired with revocable refresh tokens",
      ],
      sections: [
        {
          heading: "Lifecycle Hygiene",
          paragraphs: [
            "A valid signature is not enough: a token issued for another service (wrong aud) or an expired token (past exp) must be rejected. Keep access tokens short-lived (minutes) and rotate refresh tokens on use so reuse of an old token can be detected.",
          ],
          code: `import time\n\ndef validate_claims(claims: dict, expected_aud: str):\n    now = time.time()\n    if claims.get("exp", 0) <= now:\n        raise ValueError("Token expired")\n    if claims.get("aud") != expected_aud:\n        raise ValueError("Wrong audience")`,
        },
      ],
      lab: {
        title: "Validate Claim Expiration and Audience",
        steps: [
          "Test validate_claims with an expired timestamp and a mismatched audience.",
          "Verify both raise ValueError cleanly.",
        ],
        expectedOutcome: "Claim validation enforces exp and aud.",
      },
      check: {
        question: "Why validate the 'aud' (audience) claim on a token?",
        options: [
          "To check the user's browser version",
          "To ensure a token issued for one service cannot be replayed against a different service",
          "To encrypt the payload",
          "To extend token lifetime",
        ],
        correctIndex: 1,
        explanation:
          "Checking aud prevents cross-service token replay when multiple apps share an identity provider.",
      },
    },
    {
      slug: "authn-vs-authz-boundaries",
      title: "Authentication vs. Authorization",
      summary:
        "Verify both who the caller is and whether they hold permission for the requested action.",
      minutes: 12,
      objectives: [
        "Distinguish authentication (AuthN) from authorization (AuthZ)",
        "Enforce role and permission checks on admin/privileged endpoints on the server",
      ],
      sections: [
        {
          heading: "Hiding UI Buttons Is Not Authorization",
          paragraphs: [
            "Authentication confirms identity (a valid session or token). Authorization checks whether that identity is allowed to perform an action. Hiding an 'Admin' link in the frontend does nothing if /api/admin/users only checks 'is logged in' without checking role == 'admin'.",
          ],
          code: `def require_admin(user: dict):\n    if not user or user.get("role") != "admin":\n        raise PermissionError("Admin role required")`,
        },
      ],
      lab: {
        title: "Verify Role Enforcement",
        steps: [
          "Test require_admin({'id': 2, 'role': 'member'}) in Python.",
          "Confirm it raises PermissionError even though the user object is authenticated.",
        ],
        expectedOutcome: "Clear separation between logged-in state and role permission.",
      },
      check: {
        question: "What is Broken Function Level Authorization?",
        options: [
          "A syntax error in a Python function",
          "Allowing authenticated low-privilege users to invoke privileged/admin endpoints because role checks are missing",
          "Using HTTPS on login forms",
          "Expiring cookies too quickly",
        ],
        correctIndex: 1,
        explanation:
          "Checking only authentication without verifying role/permissions lets normal users call admin functions.",
      },
    },
    {
      slug: "object-level-authorization-idor",
      title: "Object-Level Authorization (IDOR / BOLA)",
      summary:
        "Scope every database query by both resource ID and authenticated owner ID.",
      minutes: 15,
      objectives: [
        "Explain Insecure Direct Object Reference (IDOR / BOLA)",
        "Scope queries with WHERE id = ? AND owner_id = ?",
      ],
      sections: [
        {
          heading: "Ownership Checks on Every Resource",
          paragraphs: [
            "If /api/invoices/1042 fetches invoice 1042 without checking whether the logged-in user owns it, any user can increment the ID to read others' invoices. Always scope queries by owner_id (or explicit share membership) on the server.",
          ],
          code: `# Safe scoped query:\n# cur.execute("SELECT * FROM notes WHERE id = ? AND owner_id = ?", (note_id, current_user_id))`,
        },
      ],
      lab: {
        title: "Write a Scoped Ownership Check",
        steps: [
          "Create an in-memory sqlite3 table notes(id, owner_id, body) with rows for user 1 and user 2.",
          "Query note 1 as owner_id=2 and confirm 0 rows are returned.",
        ],
        expectedOutcome: "Cross-user object access blocked at the query boundary.",
      },
      check: {
        question: "How do you prevent IDOR/BOLA on a /notes/:id endpoint?",
        options: [
          "Use sequential integers",
          "Verify on the server that the requested resource belongs to the authenticated user (or authorized role)",
          "Hide the ID in a POST body",
          "Base64-encode the ID",
        ],
        correctIndex: 1,
        explanation:
          "Server-side ownership/permission checks—not obscurity or encoding—stop IDOR.",
      },
    },
    {
      slug: "mass-assignment-and-field-allowlists",
      title: "Mass Assignment & Field Allowlists",
      summary:
        "Pick only explicitly allowed fields from JSON request bodies before updating records.",
      minutes: 13,
      objectives: [
        "Explain mass-assignment bugs when spreading req.body directly into DB updates",
        "Extract an explicit allowlist of editable fields",
      ],
      sections: [
        {
          heading: "Never Bind Raw Request Bodies to Models",
          paragraphs: [
            "Passing an entire JSON payload directly into User.update(request.json) lets a user include 'role': 'admin' or 'is_verified': true in a profile-update request. Explicitly copy only approved fields such as display_name and bio.",
          ],
          code: `EDITABLE = {"display_name", "bio"}\nbody = {"display_name": "Alex", "role": "admin"}\nsafe_updates = {k: v for k, v in body.items() if k in EDITABLE}\nprint(safe_updates)  # {'display_name': 'Alex'}`,
        },
      ],
      lab: {
        title: "Filter Editable Profile Fields",
        steps: [
          "Run the EDITABLE filter above on a dict containing 'role': 'admin'.",
          "Confirm 'role' is stripped before any database update.",
        ],
        expectedOutcome: "Only allowlisted fields survive filtering.",
      },
      check: {
        question: "What is mass assignment?",
        options: [
          "Assigning many variables in one line",
          "Automatically binding unvalidated request fields onto internal model properties like 'role' or 'balance'",
          "Bulk-inserting CSV rows",
          "Using TypeScript interfaces",
        ],
        correctIndex: 1,
        explanation:
          "Mass assignment lets callers overwrite protected fields when request bodies are bound wholesale to models.",
      },
    },
    {
      slug: "constant-time-comparison-hmac",
      title: "Constant-Time Comparison with hmac.compare_digest",
      summary:
        "Prevent byte-by-byte timing leaks when comparing signatures, API keys, or HMACs.",
      minutes: 14,
      objectives: [
        "Explain why standard == returns early on the first mismatched byte",
        "Use hmac.compare_digest(a, b) for secret/signature comparisons",
      ],
      sections: [
        {
          heading: "Timing Side Channels",
          paragraphs: [
            "Standard string or bytes equality (==) stops at the first differing byte. Over many measurements, tiny latency differences can leak how many prefix bytes matched.",
            "hmac.compare_digest() runs in constant time relative to length, eliminating early-exit timing leaks.",
          ],
          code: `import hmac\n\nexpected = b"deadbeef"\nprovided = b"deadbeef"\nprint(hmac.compare_digest(expected, provided))`,
        },
      ],
      lab: {
        title: "Use hmac.compare_digest Safely",
        steps: [
          "Test hmac.compare_digest('abc', 'abc') and hmac.compare_digest('abc', 'abd') in Python.",
          "Note that both arguments must be the same type (both str or both bytes).",
        ],
        expectedOutcome: "Constant-time comparison verified.",
      },
      check: {
        question: "Why use hmac.compare_digest() instead of '==' when verifying an API key or HMAC?",
        options: [
          "compare_digest() hashes the key automatically",
          "compare_digest() avoids early-exit timing differences that could leak matching prefix bytes",
          "==' does not work on bytes",
          "compare_digest() is case-insensitive",
        ],
        correctIndex: 1,
        explanation:
          "Constant-time comparison prevents timing side-channel leaks.",
      },
    },
    {
      slug: "password-reset-and-otp-throttling",
      title: "Rate Limiting & Brute-Force Controls",
      summary:
        "Protect login, OTP, and password-reset endpoints against automated guessing.",
      minutes: 13,
      objectives: [
        "Combine per-IP and per-account rate limits on auth endpoints",
        "Keep OTPs short-lived, single-use, and invalidated after failed attempts",
      ],
      sections: [
        {
          heading: "Limiting Guessing Windows",
          paragraphs: [
            "A 6-digit OTP has only 1,000,000 possibilities. Without strict attempt limits (e.g., max 5 tries before invalidating the code) and rate limiting, automated requests can exhaust the space quickly.",
          ],
          code: `MAX_OTP_ATTEMPTS = 5\n# Always invalidate the OTP once attempts >= MAX_OTP_ATTEMPTS`,
        },
      ],
      lab: {
        title: "Implement Attempt Counter Logic",
        steps: [
          "Write a small Python dict tracking attempts remaining for a sample OTP.",
          "Verify the OTP is deleted/invalidated after 5 failed checks.",
        ],
        expectedOutcome: "OTP invalidated after bounded failures.",
      },
      check: {
        question: "Why is rate limiting by IP address alone sometimes insufficient for OTP protection?",
        options: [
          "IPs cannot be logged",
          "Distributed clients or proxies can rotate IPs while targeting the same user account",
          "Rate limiting disables TLS",
          "OTPs are already encrypted",
        ],
        correctIndex: 1,
        explanation:
          "Per-account attempt caps alongside IP rate limits stop distributed guessing against one account.",
      },
    },
    {
      slug: "toctou-and-race-conditions",
      title: "TOCTOU & Concurrency Race Conditions",
      summary:
        "Understand how concurrent requests exploit gaps between checking a balance and updating it.",
      minutes: 15,
      objectives: [
        "Explain Time-of-Check to Time-of-Use (TOCTOU) bugs",
        "Identify non-atomic read-then-write sequences in backend handlers",
      ],
      sections: [
        {
          heading: "The Read-Check-Write Gap",
          paragraphs: [
            "Suppose a coupon handler reads used == False, pauses briefly, and then sets used = True. If two concurrent requests arrive at the same millisecond, both read used == False before either writes used = True, redeeming the single-use coupon twice.",
          ],
          code: `# Non-atomic (vulnerable to race):\n# bal = get_balance(user)\n# if bal >= 50: set_balance(user, bal - 50)`,
        },
      ],
      lab: {
        title: "Simulate a Concurrent Read-Write Race Locally",
        steps: [
          "Use ThreadPoolExecutor(max_workers=4) in Python to increment a shared counter without a lock.",
          "Observe lost updates compared to protecting the critical section with threading.Lock().",
        ],
        expectedOutcome: "Observed race condition fixed by synchronization.",
      },
      check: {
        question: "What does TOCTOU stand for?",
        options: [
          "Token Output Control Unit",
          "Time-of-Check to Time-of-Use",
          "Transport Over Encrypted UDP",
          "Type-Only Casting Utility",
        ],
        correctIndex: 1,
        explanation:
          "TOCTOU describes a race window where state changes between checking a condition and acting on it.",
      },
    },
    {
      slug: "atomic-transactions-and-idempotency",
      title: "Atomic Database Updates & Idempotency Keys",
      summary:
        "Eliminate race conditions using conditional SQL updates and unique constraints.",
      minutes: 15,
      objectives: [
        "Use conditional atomic updates (UPDATE ... SET bal = bal - ? WHERE id = ? AND bal >= ?)",
        "Use UNIQUE constraints and idempotency keys to prevent duplicate side effects",
      ],
      sections: [
        {
          heading: "Let the Database Enforce Atomicity",
          paragraphs: [
            "Instead of reading a balance into Python and writing back a new number, execute an atomic conditional update: UPDATE accounts SET balance = balance - ? WHERE id = ? AND balance >= ?, then check cursor.rowcount == 1.",
            "Similarly, a UNIQUE constraint on (user_id, coupon_id) guarantees at the database level that a coupon can never be redeemed twice.",
          ],
          code: `# Atomic SQL pattern:\n# cur.execute("UPDATE wallets SET bal = bal - ? WHERE id = ? AND bal >= ?", (amt, uid, amt))\n# if cur.rowcount != 1: raise ValueError("Insufficient funds")`,
        },
      ],
      lab: {
        title: "Test an Atomic SQLite Deduction",
        steps: [
          "Create an in-memory sqlite3 wallets(id, bal) table with bal=50.",
          "Run the conditional UPDATE for amt=40 twice and verify rowcount is 1 on the first and 0 on the second.",
        ],
        expectedOutcome: "Second deduction rejected atomically with rowcount == 0.",
      },
      check: {
        question: "Why check cur.rowcount == 1 after 'UPDATE wallets SET bal = bal - 50 WHERE id = ? AND bal >= 50'?",
        options: [
          "To count total users in the table",
          "To confirm atomically that the account existed and had sufficient balance in one operation",
          "To reset the database connection",
          "To bypass transactions",
        ],
        correctIndex: 1,
        explanation:
          "The WHERE condition and balance update execute atomically; rowcount == 0 means the guard failed.",
      },
    },
    {
      slug: "signing-with-hmac-sha256",
      title: "Signing & Verifying Tokens with HMAC-SHA256",
      summary:
        "Implement clean HMAC-SHA256 signing and constant-time verification in Python.",
      minutes: 14,
      objectives: [
        "Compute HMAC-SHA256 signatures using hmac.new(..., hashlib.sha256)",
        "Verify signatures with hmac.compare_digest before trusting payload data",
      ],
      sections: [
        {
          heading: "Authenticated Stateless Tokens",
          paragraphs: [
            "HMAC-SHA256 binds a message and a secret key into a fixed 32-byte tag. Any single-bit change in the message invalidates the tag.",
          ],
          code: `import hashlib, hmac\n\nSECRET = b"local-dev-secret-key"\nmsg = b"user=alex&exp=1900000000"\ntag = hmac.new(SECRET, msg, hashlib.sha256).hexdigest()\nexpected = hmac.new(SECRET, msg, hashlib.sha256).hexdigest()\nprint(hmac.compare_digest(tag, expected))`,
        },
      ],
      lab: {
        title: "Verify Tamper Detection with HMAC",
        steps: [
          "Compute an HMAC-SHA256 tag for b'user=alex' with a secret key.",
          "Modify one byte to b'user=blex' and confirm compare_digest returns False.",
        ],
        expectedOutcome: "Tampered payload rejected via constant-time HMAC check.",
      },
      check: {
        question: "What happens if one byte of an HMAC-protected payload is modified?",
        options: [
          "Only the last byte of the HMAC changes",
          "The recomputed HMAC tag no longer matches and compare_digest returns False",
          "The secret key is revealed",
          "The payload auto-corrects",
        ],
        correctIndex: 1,
        explanation:
          "HMAC-SHA256 is sensitive to every bit of input, so any modification fails verification.",
      },
    },
    {
      slug: "auditing-multistep-checkout-flows",
      title: "Auditing Multi-Step State Machines",
      summary:
        "Ensure multi-step workflows validate prior state transitions on the server.",
      minutes: 13,
      objectives: [
        "Detect step-skipping flaws in multi-step forms or checkouts",
        "Enforce server-side state machines (e.g., pending -> verified -> paid)",
      ],
      sections: [
        {
          heading: "State Lives on the Server",
          paragraphs: [
            "If /step3 trusts a hidden form field or cookie saying 'step2_complete=true', a client can jump straight to step 3. Store workflow state on the server and validate allowed transitions.",
          ],
          code: `VALID_TRANSITIONS = {"draft": {"verified"}, "verified": {"completed"}}\n# Reject any transition not in VALID_TRANSITIONS[current_state]`,
        },
      ],
      lab: {
        title: "Enforce a State Transition Table",
        steps: [
          "Write a transition validator using VALID_TRANSITIONS above.",
          "Verify 'draft' -> 'completed' is rejected while 'draft' -> 'verified' succeeds.",
        ],
        expectedOutcome: "Step-skipping blocked by server-side state machine.",
      },
      check: {
        question: "How do you prevent step-skipping in a multi-step workflow?",
        options: [
          "Use hidden HTML inputs",
          "Track workflow state on the server and validate every state transition",
          "Disable browser back buttons",
          "Use GET requests for all steps",
        ],
        correctIndex: 1,
        explanation:
          "Server-side state tracking and transition validation prevent clients from skipping required steps.",
      },
    },
    {
      slug: "tokens-and-timing-capstone",
      title: "Auth, Tokens & Concurrency Capstone",
      summary:
        "Combine HMAC verification, ownership checks, and atomic updates in a mini local verifier.",
      minutes: 16,
      objectives: [
        "Verify a signed token's algorithm, signature, and expiration",
        "Perform an owner-scoped atomic update in SQLite",
      ],
      sections: [
        {
          heading: "Defense in Depth for Auth & State",
          paragraphs: [
            "Secure session and transaction handling layers four checks: cryptographic token verification (constant-time), claim validation (exp/aud), server-side authorization (role + owner_id), and atomic database updates.",
          ],
          code: `# Layered request pipeline:\n# 1. Verify HMAC/JWT signature + alg allowlist\n# 2. Check exp / aud\n# 3. Enforce owner_id / role\n# 4. Execute atomic SQL update`,
        },
      ],
      lab: {
        title: "Verify the 4-Layer Request Pipeline",
        steps: [
          "Combine hmac.compare_digest, expiration check, and a scoped SQLite UPDATE in one Python script.",
          "Test both a valid request and an expired/unauthorized request.",
        ],
        expectedOutcome: "All four security layers enforced cleanly.",
      },
      check: {
        question: "In what order should an authenticated API endpoint validate a request?",
        options: [
          "Update database first, check token later",
          "Verify token signature and claims, enforce authorization/ownership, then perform atomic state update",
          "Skip authorization if the token is not expired",
          "Trust client-supplied role fields",
        ],
        correctIndex: 1,
        explanation:
          "Authenticate and validate claims first, authorize the action/resource second, and mutate state atomically last.",
      },
    },
  ],
};
