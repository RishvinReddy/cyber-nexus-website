import type { LearningModulePath } from "@/content/learning-modules/types";

export const hashesAndPasswords: LearningModulePath = {
  slug: "hashes-and-passwords",
  title: "Hashes and Passwords",
  level: "beginner",
  category: "Cryptography",
  summary:
    "Identify hash algorithms, understand password-storage practices, and examine weak authentication designs.",
  description:
    "Cryptographic hash functions protect data integrity, yet fast hashes like MD5 or SHA-256 are dangerously weak for storing passwords. This path covers hash properties, collisions, salts, key-stretching (Argon2/bcrypt/PBKDF2), and length-extension risks.",
  prerequisites: ["Crypto CTF Foundations"],
  outcomes: [
    "Explain preimage, second-preimage, and collision resistance",
    "Distinguish fast integrity hashes from slow memory-hard password KDFs",
    "Explain why per-user random salts defeat rainbow tables",
    "Verify passwords and integrity digests safely in Python",
  ],
  labSafety:
    "Test all hashing, salting, and KDF verification examples locally in Python using synthetic passwords.",
  modules: [
    {
      slug: "cryptographic-hash-properties",
      title: "Cryptographic Hash Properties",
      description:
        "Understand avalanche effect, collision resistance, and legacy hash deprecation.",
      lessonSlugs: [
        "one-way-and-avalanche-effect",
        "collisions-and-birthday-bound",
        "md5-sha1-vs-sha256-sha3",
        "hmac-vs-plain-hash",
      ],
    },
    {
      slug: "password-storage-and-kdfs",
      title: "Password Storage & Key Stretching",
      description:
        "Why fast hashes fail for passwords and how salts + KDFs fix them.",
      lessonSlugs: [
        "why-fast-hashes-fail-passwords",
        "salts-and-rainbow-tables",
        "peppers-and-work-factors",
        "pbkdf2-bcrypt-and-argon2",
      ],
    },
    {
      slug: "hash-implementation-pitfalls",
      title: "Implementation Pitfalls & Capstone",
      description:
        "Spot length-extension, timing, and truncation mistakes in authentication designs.",
      lessonSlugs: [
        "length-extension-in-merkle-damgard",
        "timing-safe-hash-verification",
        "password-reset-token-hashing",
        "password-storage-audit-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "one-way-and-avalanche-effect",
      title: "One-Wayness & the Avalanche Effect",
      summary:
        "Observe how a 1-bit input change flips roughly half of a SHA-256 digest's bits.",
      minutes: 12,
      objectives: [
        "Define preimage resistance and the avalanche effect",
        "Compute SHA-256 digests cleanly with Python's hashlib",
      ],
      sections: [
        {
          heading: "Unpredictable Fingerprints",
          paragraphs: [
            "A good cryptographic hash maps arbitrary-length input to a fixed-length output such that changing even one bit completely scrambles the output (avalanche effect), making it infeasible to invert or predict.",
          ],
          code: `import hashlib\n\na = hashlib.sha256(b"cyber1").hexdigest()\nb = hashlib.sha256(b"cyber2").hexdigest()\nprint(a)\nprint(b)`,
        },
      ],
      lab: {
        title: "Measure the Avalanche Effect",
        steps: [
          "Hash b'cyber1' and b'cyber2' with SHA-256 in Python.",
          "XOR their raw .digest() bytes and count differing bits using bin(x).count('1').",
        ],
        expectedOutcome: "Roughly 128 of 256 bits (~50%) differ from a 1-char change.",
      },
      check: {
        question: "What does the avalanche effect guarantee in a cryptographic hash?",
        options: [
          "Larger inputs produce larger hashes",
          "A tiny input change causes a completely uncorrelated, ~50%-bit-flipped digest",
          "Hashes can be decrypted with a password",
          "Collisions occur every 256 inputs",
        ],
        correctIndex: 1,
        explanation:
          "Avalanche ensures similar inputs do not produce similar digests.",
      },
    },
    {
      slug: "collisions-and-birthday-bound",
      title: "Collisions & the Birthday Bound",
      summary:
        "Understand why an n-bit hash only offers n/2 bits of collision security.",
      minutes: 13,
      objectives: [
        "Distinguish preimage resistance (2^n) from collision resistance (2^(n/2))",
        "Explain why 128-bit hashes have only 64-bit collision resistance",
      ],
      sections: [
        {
          heading: "Why Output Size Must Be Double Your Target Security",
          paragraphs: [
            "By the birthday paradox, finding any two colliding inputs (H(x) == H(y)) takes roughly 2^(n/2) work rather than 2^n. That is why modern integrity hashes use at least 256 bits (128-bit collision security).",
          ],
          code: `# SHA-256: 256-bit output -> ~2^128 collision work, ~2^256 preimage work`,
        },
      ],
      lab: {
        title: "Demonstrate a Truncated-Hash Collision",
        steps: [
          "Write a small loop hashing str(i) and keeping only the first 3 hex chars (12 bits).",
          "Count how many iterations it takes to hit a collision (~2^6 = 64 tries).",
        ],
        expectedOutcome: "Collision found in tens of tries instead of 4096.",
      },
      check: {
        question: "Approximately how many hashes are needed to expect a collision in a 64-bit hash?",
        options: ["2^64", "2^32", "64", "2^16"],
        correctIndex: 1,
        explanation:
          "By the birthday bound, expected collision work is roughly 2^(n/2) = 2^32.",
      },
    },
    {
      slug: "md5-sha1-vs-sha256-sha3",
      title: "MD5 & SHA-1 Deprecation vs. SHA-256 / SHA-3",
      summary:
        "Know which hash algorithms are retired and which remain standard.",
      minutes: 12,
      objectives: [
        "Explain why MD5 and SHA-1 are broken for collision resistance",
        "Choose SHA-256, SHA-512, or SHA-3 / BLAKE2 for modern integrity checks",
      ],
      sections: [
        {
          heading: "Retire Legacy Digests",
          paragraphs: [
            "Practical chosen-prefix collision attacks exist against both MD5 and SHA-1. Never use them for digital signatures, certificates, or integrity verification. Use SHA-256, SHA-3, or BLAKE2b instead.",
          ],
          code: `import hashlib\nprint(hashlib.blake2b(b"CyberNexus", digest_size=32).hexdigest())`,
        },
      ],
      lab: {
        title: "Compare SHA-256 and BLAKE2b in hashlib",
        steps: [
          "Compute sha256 and blake2b(digest_size=32) for b'CyberNexus'.",
          "Confirm both produce 64 hex characters (256 bits).",
        ],
        expectedOutcome: "Familiarity with modern hashlib digests.",
      },
      check: {
        question: "Why should SHA-1 no longer be used for TLS certificates or file-integrity signatures?",
        options: [
          "SHA-1 is too slow",
          "Practical collision attacks exist against SHA-1",
          "SHA-1 cannot hash binary files",
          "SHA-1 outputs 512 bits",
        ],
        correctIndex: 1,
        explanation:
          "Chosen-prefix collisions on SHA-1 are practically feasible, breaking collision resistance.",
      },
    },
    {
      slug: "hmac-vs-plain-hash",
      title: "MACs: Why H(key || msg) Is Inferior to HMAC",
      summary:
        "Use HMAC rather than naive hash(secret + message) for message authentication.",
      minutes: 13,
      objectives: [
        "Contrast plain hashes (unkeyed integrity) with HMAC (keyed authenticity)",
        "Use Python's hmac.new(key, msg, hashlib.sha256)",
      ],
      sections: [
        {
          heading: "Keyed Authentication",
          paragraphs: [
            "A plain SHA-256 hash only checks accidental corruption—anyone can recompute SHA-256 on a modified message. HMAC combines a secret key with nested hashing to prove both integrity and authenticity, while resisting length-extension attacks.",
          ],
          code: `import hmac, hashlib\ntag = hmac.new(b"secret", b"payload", hashlib.sha256).hexdigest()\nprint(tag)`,
        },
      ],
      lab: {
        title: "Compute an HMAC-SHA256 Tag",
        steps: [
          "Compute hmac.new(b'key1', b'data', hashlib.sha256).hexdigest().",
          "Verify that changing either key or data produces an unrelated tag.",
        ],
        expectedOutcome: "Authenticated digest computed with standard HMAC.",
      },
      check: {
        question: "What does HMAC provide that plain SHA-256 does not?",
        options: [
          "Compression",
          "Keyed authenticity: only holders of the secret key can produce or verify the tag",
          "Confidentiality of the message",
          "Shorter output",
        ],
        correctIndex: 1,
        explanation:
          "Plain hashes have no secret key; HMAC binds a secret key so attackers cannot forge valid tags.",
      },
    },
    {
      slug: "why-fast-hashes-fail-passwords",
      title: "Why Fast Hashes Fail for Password Storage",
      summary:
        "Understand why GPU speed makes unsalted or fast SHA-256 unsuitable for passwords.",
      minutes: 13,
      objectives: [
        "Explain why integrity hashes are designed to be as fast as possible",
        "Contrast billions of hashes/sec on GPUs with deliberately slow password KDFs",
      ],
      sections: [
        {
          heading: "Speed Is an Enemy for Passwords",
          paragraphs: [
            "SHA-256 and MD5 are engineered to hash gigabytes per second. If a database leaks, modern GPUs can test billions of password guesses per second against fast hashes. Password hashing must be deliberately slow and memory-hard.",
          ],
          code: `# Never store passwords as hashlib.sha256(password.encode()).hexdigest()`,
        },
      ],
      lab: {
        title: "Benchmark Fast Hash vs. KDF Speed",
        steps: [
          "Time 10,000 SHA-256 hashes vs. 1 PBKDF2-HMAC-SHA256 (310,000 iterations) call in Python.",
          "Observe how PBKDF2 enforces deliberate work per password check.",
        ],
        expectedOutcome: "Measured latency difference between fast hash and KDF.",
      },
      check: {
        question: "Why is plain SHA-256 a poor choice for storing user passwords?",
        options: [
          "SHA-256 is reversible",
          "SHA-256 is extremely fast on GPUs, enabling high-speed offline guessing if hashes leak",
          "SHA-256 cannot hash symbols",
          "SHA-256 has a 16-bit output",
        ],
        correctIndex: 1,
        explanation:
          "Fast hashes allow massive offline brute-force rates on leaked password databases.",
      },
    },
    {
      slug: "salts-and-rainbow-tables",
      title: "Per-User Random Salts & Rainbow Tables",
      summary:
        "Defeat precomputed lookup tables and identical-password detection with unique random salts.",
      minutes: 13,
      objectives: [
        "Generate a fresh 16-byte random salt per password using os.urandom or secrets",
        "Explain why a static global salt or username-based salt is weaker than a random salt",
      ],
      sections: [
        {
          heading: "Unique Salts Per Record",
          paragraphs: [
            "Without a salt, two users with the same password have the exact same hash, and a single precomputed rainbow table cracks all users at once. A unique 16-byte random salt stored alongside each hash forces an attacker to attack each user separately.",
          ],
          code: `import os\nsalt = os.urandom(16)\nprint("16-byte salt:", salt.hex())`,
        },
      ],
      lab: {
        title: "Verify Same Password + Different Salts",
        steps: [
          "Hash the same password twice with two different 16-byte os.urandom(16) salts.",
          "Confirm the resulting digests are completely different.",
        ],
        expectedOutcome: "Distinct stored hashes for identical passwords.",
      },
      check: {
        question: "What is the primary security purpose of a unique random salt per password?",
        options: [
          "To encrypt the password with RSA",
          "To defeat precomputed lookup/rainbow tables and hide identical passwords across accounts",
          "To shorten the hash",
          "To make passwords case-insensitive",
        ],
        correctIndex: 1,
        explanation:
          "Unique salts ensure identical passwords produce different hashes and invalidate precomputed tables.",
      },
    },
    {
      slug: "peppers-and-work-factors",
      title: "Work Factors, Memory Hardness & Peppers",
      summary:
        "Tune iteration/memory costs and understand how server-side peppers add defense in depth.",
      minutes: 12,
      objectives: [
        "Explain CPU work factor vs. memory-hardness (resisting GPU/ASIC parallelism)",
        "Distinguish a stored per-user salt from a secret application pepper",
      ],
      sections: [
        {
          heading: "Tunable Costs",
          paragraphs: [
            "As hardware improves, password KDFs let you increase iteration counts or memory usage without changing the algorithm. A pepper is an optional server-side secret key stored outside the database (e.g., in an HSM or env secret), protecting against SQL-only database dumps.",
          ],
          code: `# Stored format includes algorithm, cost params, salt, and hash:\n# e.g. $argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>`,
        },
      ],
      lab: {
        title: "Decode an Argon2id Parameter String",
        steps: [
          "Inspect '$argon2id$v=19$m=65536,t=3,p=4$...' and identify memory (KiB), time iterations, and parallelism.",
          "Explain why storing parameters inside the hash string enables future cost upgrades.",
        ],
        expectedOutcome: "Clear reading of KDF cost metadata.",
      },
      check: {
        question: "Where is a password 'pepper' stored compared to a 'salt'?",
        options: [
          "Salts are secret; peppers are stored in plaintext next to the hash",
          "Salts are stored alongside each hash in the DB; peppers are kept secret in app/key config outside the DB",
          "Both are hardcoded in client JavaScript",
          "Peppers are only for MD5",
        ],
        correctIndex: 1,
        explanation:
          "Salts are public per-user values stored with the hash; a pepper is a secret kept separate from the database.",
      },
    },
    {
      slug: "pbkdf2-bcrypt-and-argon2",
      title: "PBKDF2, bcrypt & Argon2id in Practice",
      summary:
        "Implement and verify PBKDF2-HMAC-SHA256 in Python's stdlib and know when to choose Argon2id.",
      minutes: 15,
      objectives: [
        "Use hashlib.pbkdf2_hmac('sha256', password, salt, iterations)",
        "Explain why Argon2id is preferred over bcrypt and PBKDF2 for new systems",
      ],
      sections: [
        {
          heading: "Standard-Library PBKDF2 & Modern Argon2id",
          paragraphs: [
            "For new applications, Argon2id is the gold standard because it is memory-hard (limiting GPU/ASIC speedups). When only Python's standard library is available, hashlib.pbkdf2_hmac('sha256', ...) with high iteration counts provides solid CPU key stretching.",
          ],
          code: `import hashlib, hmac, os\n\nsalt = os.urandom(16)\ndk = hashlib.pbkdf2_hmac("sha256", b"student-pass", salt, 310_000)\ncheck = hashlib.pbkdf2_hmac("sha256", b"student-pass", salt, 310_000)\nprint(hmac.compare_digest(dk, check))`,
        },
      ],
      lab: {
        title: "Verify PBKDF2-HMAC-SHA256 Round-Trip",
        steps: [
          "Derive a 32-byte key with hashlib.pbkdf2_hmac and verify it with hmac.compare_digest.",
          "Test with a wrong password to confirm verification returns False.",
        ],
        expectedOutcome: "Working stdlib password derivation and constant-time check.",
      },
      check: {
        question: "Why is Argon2id preferred over PBKDF2 for new password storage systems?",
        options: [
          "Argon2id runs faster on GPUs",
          "Argon2id is memory-hard, making massive GPU/ASIC cracking far more expensive",
          "Argon2id does not use salts",
          "PBKDF2 only supports 8-character passwords",
        ],
        correctIndex: 1,
        explanation:
          "Memory-hardness constrains parallel GPU/ASIC brute-forcing far better than CPU-only PBKDF2.",
      },
    },
    {
      slug: "length-extension-in-merkle-damgard",
      title: "Length-Extension Pitfalls in Merkle-Damgard Hashes",
      summary:
        "Understand why H(secret || msg) allows appending data without knowing secret.",
      minutes: 14,
      objectives: [
        "Explain conceptually why Merkle-Damgard hashes (MD5/SHA-1/SHA-256) expose internal state as the digest",
        "Use HMAC or SHA-3/BLAKE2 to eliminate length-extension risks",
      ],
      sections: [
        {
          heading: "Why Naive Keyed Prefixes Break",
          paragraphs: [
            "In Merkle-Damgard constructions (MD5, SHA-1, SHA-256), the final digest is literally the internal state after processing the padded message. Anyone who knows H(secret || msg) and len(secret || msg) can resume hashing extra blocks (padding || extra) without knowing secret.",
            "Using HMAC (or SHA-3 / BLAKE2) prevents length extension completely.",
          ],
          code: `# Vulnerable pattern: hashlib.sha256(SECRET + msg).hexdigest()\n# Safe pattern:       hmac.new(SECRET, msg, hashlib.sha256).hexdigest()`,
        },
      ],
      lab: {
        title: "Contrast Naive Prefix Hash vs. HMAC",
        steps: [
          "Compare sha256(secret + msg) with hmac.new(secret, msg, hashlib.sha256).",
          "Summarize why SHA-3 and HMAC are immune to length extension.",
        ],
        expectedOutcome: "Clear avoidance of H(secret || msg) authentication.",
      },
      check: {
        question: "Which construction is vulnerable to length-extension attacks?",
        options: [
          "HMAC-SHA256(secret, msg)",
          "SHA-256(secret || msg)",
          "SHA3-256(secret || msg)",
          "BLAKE2b(key=secret)",
        ],
        correctIndex: 1,
        explanation:
          "Naive secret-prefix Merkle-Damgard hashing SHA-256(secret || msg) allows appending data via length extension.",
      },
    },
    {
      slug: "timing-safe-hash-verification",
      title: "Timing-Safe Verification & Pre-Hashing Limits",
      summary:
        "Handle bcrypt's 72-byte limit and constant-time digest checks cleanly.",
      minutes: 12,
      objectives: [
        "Use hmac.compare_digest when comparing derived digests",
        "Remember bcrypt's 72-byte input truncation limit",
      ],
      sections: [
        {
          heading: "Subtle Password Edge Cases",
          paragraphs: [
            "Always compare derived hashes in constant time. Also note that classic bcrypt truncates passwords at 72 bytes—if you enforce a max password length (e.g., 128 chars) with Argon2id, you avoid silent truncation surprises.",
          ],
          code: `# Always compare derived bytes with hmac.compare_digest(expected, actual)`,
        },
      ],
      lab: {
        title: "Audit a Password Verifier Function",
        steps: [
          "Check a sample verifier for constant-time comparison and UTF-8 encoding.",
          "Verify empty or very long passwords are handled cleanly without crashes.",
        ],
        expectedOutcome: "Hardened password verification edge cases.",
      },
      check: {
        question: "What happens if you pass an 80-byte password directly to standard bcrypt?",
        options: [
          "It hashes all 80 bytes",
          "Bytes beyond 72 are silently truncated by standard bcrypt",
          "It switches to SHA-256 automatically",
          "It throws a syntax error",
        ],
        correctIndex: 1,
        explanation:
          "Standard bcrypt ignores bytes after the 72nd byte.",
      },
    },
    {
      slug: "password-reset-token-hashing",
      title: "Storing API Keys & Password-Reset Tokens Safely",
      summary:
        "Hash high-entropy tokens with SHA-256 before storing them in the database.",
      minutes: 12,
      objectives: [
        "Explain why high-entropy random tokens (256-bit) can use SHA-256 instead of Argon2",
        "Store only SHA-256(token) in the DB so a DB read leak cannot hijack resets",
      ],
      sections: [
        {
          heading: "High-Entropy Tokens vs. Human Passwords",
          paragraphs: [
            "Human passwords have low entropy and need slow KDFs like Argon2id. By contrast, a 256-bit random reset token or API key has too much entropy to brute-force—so storing sha256(token) in the database is both fast and safe.",
          ],
          code: `import hashlib, secrets\n\nraw_token = secrets.token_urlsafe(32)\nstored_hash = hashlib.sha256(raw_token.encode()).hexdigest()`,
        },
      ],
      lab: {
        title: "Generate and Hash a Reset Token",
        steps: [
          "Generate a 32-byte URL-safe token with secrets.token_urlsafe(32).",
          "Compute its SHA-256 hex digest for simulated DB storage.",
        ],
        expectedOutcome: "Raw token returned once; only SHA-256 digest persisted.",
      },
      check: {
        question: "Why is SHA-256 acceptable for storing 256-bit random API tokens, unlike human passwords?",
        options: [
          "API tokens are public",
          "A 256-bit CSPRNG token cannot be dictionary-guessed, so fast hashing does not enable offline brute force",
          "SHA-256 encrypts API tokens",
          "Argon2 cannot hash ASCII",
        ],
        correctIndex: 1,
        explanation:
          "Key stretching is for low-entropy human secrets; 256-bit random tokens have 2^256 entropy.",
      },
    },
    {
      slug: "password-storage-audit-capstone",
      title: "Authentication & Hash Storage Capstone",
      summary:
        "Review a legacy auth schema and migrate it to salted PBKDF2/Argon2id and hashed reset tokens.",
      minutes: 16,
      objectives: [
        "Spot unsalted fast hashes and plaintext reset tokens in a sample schema",
        "Write a clean PBKDF2-HMAC-SHA256 hash/verify pair with stored salt",
      ],
      sections: [
        {
          heading: "Complete Credential Hygiene",
          paragraphs: [
            "A modern credential store uses Argon2id (or high-iteration PBKDF2) with unique 16-byte random salts for passwords, SHA-256 digests for high-entropy API/reset tokens, and hmac.compare_digest() for every verification.",
          ],
          code: `import hashlib, hmac, os\n\ndef hash_pw(pw: str) -> str:\n    salt = os.urandom(16)\n    dk = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, 310_000)\n    return f"pbkdf2$310000\${salt.hex()}\${dk.hex()}"`,
        },
      ],
      lab: {
        title: "Implement hash_pw and verify_pw",
        steps: [
          "Implement verify_pw(pw: str, stored: str) -> bool parsing the stored salt and digest.",
          "Test both matching and non-matching passwords using hmac.compare_digest.",
        ],
        expectedOutcome: "Complete self-contained password hash and verify module.",
      },
      check: {
        question: "Which combination represents sound password and token storage?",
        options: [
          "MD5 passwords + plaintext reset tokens",
          "Unique salted Argon2id/PBKDF2 for passwords + SHA-256 digests for random reset tokens",
          "Base64 passwords + static salt",
          "SHA-1 passwords + == comparison",
        ],
        correctIndex: 1,
        explanation:
          "Slow salted KDFs protect low-entropy passwords; SHA-256 protects high-entropy random tokens.",
      },
    },
  ],
};
